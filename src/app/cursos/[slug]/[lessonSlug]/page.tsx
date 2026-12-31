import { Metadata } from "next";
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
import { proOpen } from "@/lib/billing";
import LessonPath from "@/components/lms/LessonPath";
import type { PathLesson } from "@/components/lms/CoursePath";
import { pageTitle } from "@/lib/page-title";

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
    title: pageTitle(lesson.title),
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

  // Metadata only: the index never carries other lessons' content.
  const pathLessons: PathLesson[] = lessons.map((l) => ({
    slug: l.slug,
    h1: l.h1,
    section: l.section,
    duration: l.duration,
    free: !!l.free,
  }));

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

  return (
    <div lang={lang} className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Without access, the lesson's content and video URLs never leave the server. */}
      <LessonPath
        key={lessonSlug}
        courseSlug={slug}
        courseName={course.h1}
        lessonSlug={lessonSlug}
        h1={lesson.h1}
        description={lesson.description}
        duration={lesson.duration}
        free={!!lesson.free}
        lessons={pathLessons}
        lesson={canView ? lesson : null}
        paywall={
          <LessonPaywall
            courseSlug={slug}
            courseName={course.h1}
            loggedIn={loggedIn}
            price={price}
            pro={proOpen()}
            next={`/cursos/${slug}/${lessonSlug}`}
          />
        }
        // With Pro on sale the trial calls work here: no free lesson has a practice.
        trialPractice={!canView && proOpen() ? lesson.practice : null}
        credits={
          author && (
            <>
              {t.lesson.by(author.name)}
              {influences.length > 0 && t.lesson.influencedBy(influences.slice(0, 3))}
            </>
          )
        }
      />
    </div>
  );
}
