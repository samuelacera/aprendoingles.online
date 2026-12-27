import { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/sanity/queries";
import { categoryAccent } from "@/lib/categoryColors";
import SectorSketch from "@/components/SectorSketch";
import CourseStatusBadge from "@/components/CourseStatusBadge";
import LevelCourses from "@/components/LevelCourses";
import { levelLabel } from "@/lib/course-levels";

/** Ready first, then the ones made to order. */
const rank = (c: { lessonCount: number }) => (c.lessonCount > 0 ? 1 : 0);

export const metadata: Metadata = {
  alternates: { canonical: "/cursos" },
  title: "Todos los cursos de inglés profesional | aprendoingles.online",
  description:
    "Más de 100 cursos de inglés especializados por sector profesional: negocios, marketing, tecnología, finanzas, derecho, medicina y mucho más. Encuentra el tuyo.",
  openGraph: {
    title: "Todos los cursos de inglés profesional | aprendoingles.online",
    description:
      "Más de 100 cursos de inglés especializados por sector profesional. Encuentra el curso exacto para tu carrera.",
    type: "website",
    locale: "es_ES",
    siteName: "aprendoingles.online",
  },
};

export default async function CursosPage() {
  const categories = await getCategories();
  const totalCourses = categories.reduce((acc, cat) => acc + cat.courses.length, 0);

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/3 w-[40rem] h-[40rem] rounded-full bg-gold/10 blur-[130px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
            El catálogo completo
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mb-5 leading-tight">
            Todos los cursos de inglés profesional
          </h1>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            {totalCourses} cursos especializados en {categories.length} sectores profesionales.
            Encuentra el inglés exacto que tu carrera necesita.
          </p>
        </div>
      </section>

      <LevelCourses level="B1" hint="Te defiendes, pero en una reunión te atascas. Con estos puedes empezar hoy: explicaciones en español y frases que usarás en el trabajo." categories={categories} />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap gap-2 mb-16 justify-center">
            {categories.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="text-sm border border-line hover:border-gold/50 hover:text-gold text-foreground/70 px-4 py-2 rounded-full transition-colors"
              >
                {cat.name}
                <span className="ml-1.5 text-foreground/30">{cat.courses.length}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-20">
            {categories.map((cat) => {
              const accent = categoryAccent(cat.color);
              return (
                <div key={cat.slug} id={cat.slug} className="scroll-mt-24">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-8 sm:flex-nowrap">
                    <SectorSketch slug={cat.slug} className="-my-2 w-14 shrink-0 text-gold sm:w-16" />
                    <Link
                      href={`/categorias/${cat.slug}`}
                      className={`min-w-0 flex-1 basis-[calc(100%-5rem)] font-display text-2xl sm:flex-initial sm:basis-auto sm:text-3xl font-semibold transition-colors ${accent.hoverText}`}
                    >
                      {cat.name}
                    </Link>
                    <span className="shrink-0 pl-17 text-sm text-foreground/30 sm:pl-0">{cat.courses.length} cursos</span>
                    <Link
                      href={`/categorias/${cat.slug}`}
                      className="ml-auto text-sm text-gold hover:text-gold-light transition-colors shrink-0"
                    >
                      Ver categoría →
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {[...cat.courses]
                      .sort((a, b) => rank(b) - rank(a))
                      .map((course) => (
                      <Link
                        key={course.slug}
                        href={`/cursos/${course.slug}`}
                        className={`group relative bg-surface rounded-xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder} ${accent.hoverShadow}`}
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                  <CourseStatusBadge lessonCount={course.lessonCount} />
                  {course.lessonCount > 0 && levelLabel(course.slug) && (
                    <span className="text-xs font-semibold text-gold">Nivel {levelLabel(course.slug)}</span>
                  )}
                </div>
                        <h3 className={`font-display text-lg font-semibold mb-2 transition-colors ${accent.hoverText}`}>
                          {course.h1.replace("Curso de inglés para ", "")}
                        </h3>
                        <p className="text-sm text-foreground/50 line-clamp-2 mb-3">{course.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {course.tags.map((tag) => (
                            <span key={tag} className="text-xs border border-line text-foreground/50 px-2 py-0.5 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
