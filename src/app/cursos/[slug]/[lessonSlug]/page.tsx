import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllLessonParams,
  getCourseBySlug,
  getCourseLessons,
  getLesson,
  getAuthor,
  getCoursePrice,
} from "@/sanity/queries";
import { getCourseAccess, canViewLesson } from "@/lib/access";
import { courseCopy } from "@/lib/course-copy";
import { courseLang } from "@/lib/course-levels";
import LessonPaywall from "@/components/lms/LessonPaywall";
import VoicePractice from "@/components/lms/VoicePractice";
import { proOpen } from "@/lib/billing";
import LessonPath from "@/components/lms/LessonPath";
import type { PathLesson } from "@/components/lms/CoursePath";

type Params = { slug: string; lessonSlug: string };

export async function generateStaticParams() {
  return getAllLessonParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug, lessonSlug } = await params;
  const [lesson, course] = await Promise.all([
    getLesson(slug, lessonSlug),
    getCourseBySlug(slug),
  ]);
  if (!lesson) return {};
  return {
    title: lesson.title,
    alternates: { canonical: `/cursos/${slug}/${lessonSlug}` },
    ...(course?.isPrivate && { robots: { index: false, follow: false } }),
    description: lesson.metaDescription,
    openGraph: {
      title: lesson.title,
      description: lesson.metaDescription,
      type: "article",
      locale: courseCopy(slug).ogLocale,
      siteName: "aprendoingles.online",
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug, lessonSlug } = await params;
  const [course, lessons, lesson, author] = await Promise.all([
    getCourseBySlug(slug),
    getCourseLessons(slug),
    getLesson(slug, lessonSlug),
    getAuthor(),
  ]);

  if (!course || !lesson) notFound();

  // Free lessons render fully for everyone and read NO cookies, so they stay
  // statically generated (SEO). Only paid lessons read the session to gate
  // access, which makes just those paths dynamic.
  let canView = true;
  let loggedIn = false;
  let price = 0;
  if (!lesson.free) {
    const [access, coursePrice] = await Promise.all([
      getCourseAccess(slug),
      getCoursePrice(slug),
    ]);
    loggedIn = !!access.userId;
    price = coursePrice ?? 0;
    canView = canViewLesson(access, lesson.free);
  }

  const lang = courseLang(slug);
  const t = courseCopy(slug);
  const influences = course.influences ?? [];
  const currentIndex = lessons.findIndex((l) => l.slug === lessonSlug);

  // Metadata only: the index never carries other lessons' content.
  const pathLessons: PathLesson[] = lessons.map((l) => ({
    slug: l.slug,
    h1: l.h1,
    section: l.section,
    duration: l.duration,
    free: !!l.free,
  }));
  const videoCount = lesson.chapters?.length ?? 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: lesson.h1,
    description: lesson.metaDescription,
    ...(author && {
      author: { "@type": "Person", name: author.name },
    }),
    publisher: {
      "@type": "Organization",
      name: "aprendoingles.online",
    },
    inLanguage: lang,
    isPartOf: {
      "@type": "Course",
      name: course.h1,
      url: `https://aprendoingles.online/cursos/${slug}`,
    },
    isAccessibleForFree: lesson.free,
    timeRequired: `PT${parseInt(lesson.duration)}M`,
  };

  const header = (
    <>
      <nav aria-label={t.lesson.breadcrumb} className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/60">
        <Link href={`/cursos/${slug}`} className="transition-colors hover:text-gold">
          {course.h1}
        </Link>
        <span className="font-semibold text-gold">
          {t.lesson.position(currentIndex + 1, lessons.length)}
        </span>
      </nav>
      <h1 className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">{lesson.h1}</h1>
      <p className="mt-3 text-foreground/70">{lesson.description}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-foreground/60">
        {lesson.duration}
        {videoCount > 0 && ` · ${t.lesson.videos(videoCount)}`}
        {lesson.free && <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[13px] font-medium text-gold">{t.free}</span>}
      </p>
    </>
  );

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-6">
        {/* Without access, the lesson's content and video URLs never leave the server. */}
        <LessonPath
          key={lessonSlug}
          courseSlug={slug}
          lessonSlug={lessonSlug}
          duration={lesson.duration}
          header={header}
          lessons={pathLessons}
          lesson={canView ? lesson : null}
          paywall={
            <div key="paywall" className="space-y-6">
              <LessonPaywall
                courseSlug={slug}
                courseName={course.h1}
                loggedIn={loggedIn}
                price={price}
                pro={proOpen()}
                next={`/cursos/${slug}/${lessonSlug}`}
              />
              {/* With Pro on sale the trial calls work here: no free lesson has a practice. */}
              {!canView && proOpen() && lesson.practice && (
                <VoicePractice courseSlug={slug} lessonSlug={lessonSlug} practice={lesson.practice} />
              )}
            </div>
          }
        />
        {author && (
          <p className="mt-12 text-sm text-foreground/60">
            {t.lesson.by(author.name)}
            {influences.length > 0 && t.lesson.influencedBy(influences.slice(0, 3))}
          </p>
        )}
      </div>
    </div>
  );
}
