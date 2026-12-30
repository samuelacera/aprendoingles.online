import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCourseSlugs,
  getCourseBySlug,
  getCourseLessons,
  getRelatedCourses,
  getAuthor,
  getCoursePrice,
} from "@/sanity/queries";
import SectorSketch from "@/components/SectorSketch";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import { LessonNumber, SectionCount } from "@/components/lms/LessonDone";
import LessonLock from "@/components/lms/LessonLock";
import EnrollButton from "@/components/lms/EnrollButton";
import ContinueButton from "@/components/lms/ContinueButton";
import CourseCta from "@/components/lms/CourseCta";
import { categoryAccent } from "@/lib/categoryColors";
import CourseStatusBadge from "@/components/CourseStatusBadge";
import CourseRequestForm from "@/components/lms/CourseRequestForm";
import { courseLevel, levelLabel } from "@/lib/course-levels";
import { requestMode } from "@/lib/course-leads";
import { REQUEST_PRICE_EUR, suggestedLevel } from "@/lib/course-requests";
import { proOpen } from "@/lib/billing";
import { INTERVIEW_PACK, PRICES, PRO_MINUTES, price as formatPrice } from "@/lib/plans";
import CoursePath, { PathBar } from "@/components/lms/CoursePath";
import { hasPath } from "@/lib/course-path";
import CourseCelebrities from "@/components/CourseCelebrities";

export async function generateStaticParams() {
  const courses = await getAllCourseSlugs();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};
  return {
    title: course.title,
    alternates: { canonical: `/cursos/${slug}` },
    ...(course.isPrivate && { robots: { index: false, follow: false } }),
    description: course.metaDescription,
    openGraph: {
      title: course.title,
      description: course.metaDescription,
      type: "website",
      locale: "es_ES",
      siteName: "aprendoingles.online",
    },
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, lessons, author, price] = await Promise.all([
    getCourseBySlug(slug),
    getCourseLessons(slug),
    getAuthor(),
    getCoursePrice(slug),
  ]);
  if (!course) notFound();

  const influences = course.influences ?? [];
  const accent = categoryAccent(course.color);
  const related = course.isPrivate
    ? []
    : await getRelatedCourses(course.categorySlug, slug);

  const available = lessons.length > 0;
  const level = available ? courseLevel(slug) : undefined;
  const onDemand = !available && !course.isPrivate ? requestMode() : null;
  const hasFree = lessons.some((l) => l.free);
  const pro = proOpen();
  const isFreeCourse = !pro && (price ?? 0) <= 0;
  const priceLabel = pro ? "Pro" : isFreeCourse ? "Gratis" : `${price} €`;
  const ctaTitle = pro ? "Todos los cursos" : isFreeCourse ? "Empieza gratis" : "Accede al curso";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.h1,
    description: course.metaDescription,
    provider: {
      "@type": "Organization",
      name: "aprendoingles.online",
      sameAs: "https://aprendoingles.online",
    },
    ...(author && {
      instructor: {
        "@type": "Person",
        name: author.name,
        description: author.bio,
      },
    }),
    inLanguage: "es",
    isAccessibleForFree: false,
    offers: {
      "@type": "Offer",
      category: "Paid",
      priceCurrency: "EUR",
    },
    ...(lessons.length > 0 && {
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseSchedule: {
          "@type": "Schedule",
          repeatFrequency: "P1D",
        },
      },
      numberOfCredits: lessons.length,
    }),
  };

  const sections = lessons.reduce<Record<string, typeof lessons>>(
    (acc, lesson) => {
      const key = lesson.section;
      if (!acc[key]) acc[key] = [];
      acc[key].push(lesson);
      return acc;
    },
    {},
  );
  const sectionEntries = Object.entries(sections);
  // On trial: the syllabus as a path of stops, right under the header.
  const asPath = available && hasPath(slug);
  const titles = lessons.map((l) => ({ slug: l.slug, h1: l.h1 }));
  const stops = lessons.map((l) => ({
    slug: l.slug,
    h1: l.h1,
    section: l.section,
    duration: l.duration,
    free: !!l.free,
  }));

  return (
    <div className="bg-background text-foreground pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative z-20 border-b border-line">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className={`absolute -top-32 -right-24 w-[34rem] h-[34rem] rounded-full ${accent.glow} opacity-20 blur-[130px]`} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectorSketch
            slug={course.categorySlug}
            className="pointer-events-none absolute right-2 top-2 w-24 text-foreground/25 xl:-right-44 xl:top-14 xl:w-52 xl:text-foreground/40"
          />
          <Link
            href="/cursos"
            className="inline-flex items-center gap-1 text-foreground/50 hover:text-gold text-sm mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Todos los cursos
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 border border-line text-foreground/80 text-sm px-3 py-1 rounded-full">
              <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
              {course.category}
            </span>
            <CourseStatusBadge lessonCount={lessons.length} />
            {level && (
              <span className="border border-gold/40 text-gold text-sm px-3 py-1 rounded-full">
                Nivel {levelLabel(slug)}
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            {course.h1}
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">{course.description}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {course.tags.map((tag) => (
              <span key={tag} className="border border-line text-foreground/60 text-sm px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          {author && (
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 pt-6 border-t border-line">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/15 text-gold rounded-full flex items-center justify-center text-sm font-bold">
                  JS
                </div>
                <div>
                  <p className="font-semibold text-sm">{author.name}</p>
                  <p className="text-xs text-foreground/50">{author.role}</p>
                </div>
              </div>
              {!course.celebrities?.length && influences.length > 0 && (
                <div className="sm:ml-auto">
                  <p className="text-xs text-foreground/40 italic">
                    Contenido influenciado por los aprendizajes de {influences.slice(0, -1).join(", ")} y {influences[influences.length - 1]}
                  </p>
                </div>
              )}
            </div>
          )}
          {course.celebrities && course.celebrities.length > 0 && (
            <div className="mt-6">
              <CourseCelebrities celebrities={course.celebrities} />
            </div>
          )}
        </div>
      </section>

      {asPath && <div id="temario"><CoursePath courseSlug={slug} lessons={stops} /></div>}

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-semibold mb-4">Qué vas a aprender</h2>
                <ul className="space-y-3">
                  {([
                    ["words", "Vocabulario especializado de tu sector con ejemplos reales"],
                    ["chat", "Expresiones y frases clave para situaciones profesionales"],
                    ["mic", "Simulaciones de escenarios reales de trabajo"],
                    ["doc", "Documentos y plantillas profesionales en inglés"],
                  ] as [SketchIconName, string][]).map(([icon, item]) => (
                    <li key={item} className="group flex items-center gap-4">
                      <SketchIcon name={icon} className="w-8 h-8 text-gold" />
                      <span className="text-foreground/70 group-hover:text-foreground transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold mb-4">Para quién es este curso</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Este curso está diseñado para profesionales del sector de {course.category.toLowerCase()} que
                  necesitan comunicarse en inglés en su día a día laboral, con vocabulario y situaciones
                  relevantes para su trabajo.
                </p>
                {level && (
                  <p className="mt-3 text-foreground/70 leading-relaxed">
                    <strong className="text-foreground">Necesitas al menos un {level.from}</strong>
                    {level.to !== level.from && <>, y hay lecciones que llegan a {level.to}</>}. Las explicaciones
                    están en español.{" "}
                    <Link href="/test-nivel" className="text-gold underline">
                      ¿No sabes tu nivel? Haz el test
                    </Link>
                    .
                  </p>
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold mb-4">Metodología</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: "clock" as const, title: "Lecciones de 15-20 min", desc: "Pensadas para profesionales con poco tiempo disponible" },
                    { icon: "exercise" as const, title: "Ejercicios prácticos", desc: "Basados en situaciones reales de tu sector profesional" },
                    { icon: "chart" as const, title: "Evaluaciones por módulo", desc: "Mide tu progreso y obtén feedback inmediato" },
                    { icon: "devices" as const, title: "Acceso 24/7", desc: "Aprende cuando quieras, desde cualquier dispositivo" },
                  ].map((m) => (
                    <div key={m.title} className="bg-surface border border-line rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5">
                      <SketchIcon name={m.icon} className="mb-3 w-9 h-9 text-gold" />
                      <p className="font-semibold text-foreground mb-1">{m.title}</p>
                      <p className="text-sm text-foreground/50">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              {available ? (
                <div className="sticky top-24 relative overflow-hidden bg-surface-2 border border-gold/30 rounded-2xl p-6 shadow-2xl shadow-gold/10">
                  {/* warm glow inside the CTA card */}
                  <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gold/20 blur-3xl" />
                  <div className="relative">
                    <CourseCta courseSlug={slug} lessons={titles}>
                    <div className="flex items-baseline justify-between mb-1">
                      <h3 className="font-display text-lg font-semibold">{ctaTitle}</h3>
                      <span className={`font-display text-2xl font-bold ${isFreeCourse ? "text-gold" : "text-foreground"}`}>
                        {priceLabel}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/50 mb-6">
                      {lessons.length} lecciones · {pro ? `desde ${formatPrice(PRICES.monthly.eur)} al mes` : hasFree ? "Primera lección gratuita" : "Acceso completo al temario"}
                    </p>
                    <ContinueButton courseSlug={slug} lessons={titles} />
                    <EnrollButton courseSlug={slug} courseName={course.h1} free={hasFree} pro={pro} />
                    {pro && slug === INTERVIEW_PACK.courseSlug && (
                      <Link
                        href="/precios#entrevista"
                        className="mt-3 block rounded-lg border border-line px-4 py-3 text-center text-sm font-semibold transition hover:border-gold/50"
                      >
                        Solo este curso y {INTERVIEW_PACK.minutes} min de llamadas, {formatPrice(PRICES.interview.eur)}
                      </Link>
                    )}
                    <div className="mt-6 space-y-3 text-sm text-foreground/50">
                      {(pro
                        ? ["Primera lección gratis", `${PRO_MINUTES} minutos de llamadas al mes`, "Cancelas cuando quieras"]
                        : ["Sin compromiso", "Acceso desde cualquier dispositivo"]
                      ).map((t) => (
                        <div key={t} className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-gold shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {t}
                        </div>
                      ))}
                    </div>
                    </CourseCta>
                  </div>
                </div>
              ) : onDemand ? (
                <div id="pedir" className="scroll-mt-24 bg-surface-2 border border-gold/30 rounded-2xl p-6">
                  <CourseRequestForm mode={onDemand} courseSlug={slug} price={REQUEST_PRICE_EUR} suggestedLevel={suggestedLevel(slug)} proMonth={pro} />
                </div>
              ) : (
                <div className="sticky top-24 bg-surface-2 border border-line rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 bg-overlay rounded-xl flex items-center justify-center mx-auto mb-4 text-foreground/40">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <CourseStatusBadge lessonCount={0} className="justify-center mb-2" />
                  <h3 className="font-display text-lg font-semibold mb-2">Lo creamos bajo demanda</h3>
                  <p className="text-sm text-foreground/50 mb-6">
                    Muy pronto podrás pedirlo a tu medida. Mientras tanto, explora los cursos ya disponibles de {course.category}.
                  </p>
                  <Link
                    href={`/categorias/${course.categorySlug}`}
                    className="block w-full text-center border border-gold/40 text-gold font-semibold py-3 rounded-lg hover:bg-gold hover:text-ink transition-colors"
                  >
                    Ver cursos disponibles
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {available && !asPath && (
        <section id="temario" className="scroll-mt-16 py-16 bg-surface border-t border-line">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold mb-2">Temario del curso</h2>
            <p className="text-foreground/50 mb-8">
              {lessons.length} lecciones · {sectionEntries.length} secciones
            </p>
            <div className="space-y-6">
              {(() => {
                let lessonCounter = 0;
                return sectionEntries.map(([sectionName, sectionLessons]) => (
                  <div key={sectionName} className="bg-surface-2 border border-line rounded-xl overflow-hidden">
                    <div className="flex items-center gap-4 p-5 bg-overlay">
                      <div className="w-10 h-10 bg-gold/15 rounded-lg flex items-center justify-center text-gold font-bold text-sm shrink-0">
                        {sectionEntries.findIndex(([s]) => s === sectionName) + 1}
                      </div>
                      <h3 className="font-semibold text-foreground">{sectionName}</h3>
                      <SectionCount courseSlug={slug} slugs={sectionLessons.map((l) => l.slug)} />
                    </div>
                    <div className="border-t border-line px-5 pb-4">
                      {sectionLessons.map((lesson) => {
                        lessonCounter++;
                        return (
                          <Link
                            key={lesson.slug}
                            href={`/cursos/${slug}/${lesson.slug}`}
                            className="flex items-start gap-3 py-3 text-sm transition-colors group sm:items-center"
                          >
                            <LessonNumber courseSlug={slug} slug={lesson.slug} n={lessonCounter} />
                            <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
                            <span className="block text-foreground/70 group-hover:text-gold transition-colors sm:flex-1">{lesson.h1}</span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-0 sm:shrink-0">
                            {(lesson.chapterCount ?? 0) > 0 && (
                              <span className="inline-flex items-center gap-1 text-xs text-gold/80 shrink-0">
                                <SketchIcon name="video" className="w-4 h-4" />
                                {lesson.chapterCount} vídeos
                              </span>
                            )}
                            {lesson.hasPractice && (
                              <span className="inline-flex items-center gap-1 text-xs text-gold/80 shrink-0" title="Incluye práctica por voz">
                                <SketchIcon name="mic" className="w-4 h-4" />
                                Práctica
                              </span>
                            )}
                            <span className="text-xs text-foreground/30">{lesson.duration}</span>
                            </span>
                            </span>
                            <LessonLock courseSlug={slug} free={!!lesson.free} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-16 bg-background border-t border-line">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold mb-8">
              Otros cursos de {course.category}
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/cursos/${r.slug}`}
                  className={`group bg-surface rounded-xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder} ${accent.hoverShadow}`}
                >
                  <h3 className={`font-display font-semibold mb-2 transition-colors ${accent.hoverText}`}>
                    {r.h1.replace("Curso de inglés para ", "")}
                  </h3>
                  <p className="text-sm text-foreground/50 line-clamp-2">{r.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky CTA — stays visible during scroll */}
      <div data-bottom-bar className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-background/95 backdrop-blur px-4 py-3">
        {available ? (
          <PathBar courseSlug={slug} lessons={asPath ? stops : []}>
          <CourseCta courseSlug={slug} lessons={titles} compact>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-foreground text-sm leading-tight">{ctaTitle}</p>
              <p className="text-xs text-foreground/50">
                {lessons.length} lecciones · <span className={isFreeCourse ? "text-gold" : "text-foreground/70"}>{priceLabel}</span>
              </p>
            </div>
            <div className="shrink-0">
              <EnrollButton courseSlug={slug} courseName={course.h1} free={hasFree} pro={pro} />
            </div>
          </div>
          </CourseCta>
          </PathBar>
        ) : onDemand ? (
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-foreground text-sm leading-tight">A tu medida en 48 h</p>
              <p className="text-xs text-foreground/60">{REQUEST_PRICE_EUR} € · {onDemand === "email" ? "hoy no pagas nada" : "pagas al recibirlo"}</p>
            </div>
            <a href="#pedir" className="w-32 sm:w-40 shrink-0 text-center bg-gold text-ink text-sm font-bold py-2.5 rounded-lg">
              {onDemand === "email" ? "Solicitar" : "Pedir mi curso"}
            </a>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <CourseStatusBadge lessonCount={0} />
              <p className="text-xs text-foreground/50 leading-tight">Muy pronto podrás pedirlo</p>
            </div>
            <Link
              href={`/categorias/${course.categorySlug}`}
              className="w-32 sm:w-40 shrink-0 text-center border border-gold/40 text-gold text-sm font-semibold py-2.5 rounded-lg"
            >
              Ver disponibles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
