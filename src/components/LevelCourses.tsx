import Link from "next/link";
import SectorSketch from "@/components/SectorSketch";
import CourseStatusBadge from "@/components/CourseStatusBadge";
import { categoryAccent } from "@/lib/categoryColors";
import { compareLevel, courseLevel, levelLabel, type PickerLevel } from "@/lib/course-levels";
import type { SanityCategory } from "@/sanity/queries";

/** Ready courses for one level (home and /cursos). Exact level first, then the ones that go beyond it. */
export default function LevelCourses({
  level,
  hint,
  categories,
}: {
  level: PickerLevel;
  hint: string;
  categories: SanityCategory[];
}) {
  const spread = (slug: string) => (courseLevel(slug).from === courseLevel(slug).to ? 0 : 1);
  const courses = categories
    .flatMap((cat) => cat.courses)
    .filter((c) => c.lessonCount > 0 && courseLevel(c.slug) && compareLevel(level, courseLevel(c.slug)) === 0)
    .sort((a, b) => spread(a.slug) - spread(b.slug));
  if (!courses.length) return null;

  return (
    <section id={`nivel-${level.toLowerCase()}`} className="scroll-mt-20 py-16 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Cursos para un nivel {level}</h2>
        <p className="mt-3 mb-8 max-w-2xl text-foreground/60">
          {hint}{" "}
          <Link href="/test-nivel" className="font-semibold text-gold underline underline-offset-2">
            Comprueba tu nivel gratis
          </Link>
          .
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => {
            const accent = categoryAccent(c.color);
            return (
              <Link
                key={c.slug}
                href={`/cursos/${c.slug}`}
                className={`group relative overflow-hidden bg-surface rounded-xl border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder} ${accent.hoverShadow}`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <CourseStatusBadge lessonCount={c.lessonCount} />
                  <span className="text-xs font-semibold text-gold">Nivel {levelLabel(c.slug)}</span>
                </div>
                <h3 className={`font-display text-xl font-semibold mb-2 transition-colors ${accent.hoverText}`}>
                  {c.h1.replace("Curso de inglés para ", "Inglés para ")}
                </h3>
                <p className="pr-16 text-sm text-foreground/60">{c.description}</p>
                <SectorSketch
                  slug={c.categorySlug}
                  className="pointer-events-none absolute -bottom-2 right-2 w-20 text-foreground/20 transition-colors duration-300 group-hover:text-gold/70"
                />
                <p className="mt-4 pr-24 text-xs text-foreground/50">
                  {c.lessonCount} lecciones · {c.category}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
