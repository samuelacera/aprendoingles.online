"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CourseStatusBadge from "@/components/CourseStatusBadge";
import { PICKER_LEVELS, compareLevel, toPickerLevel, type Cefr, type PickerLevel } from "@/lib/course-levels";
import { savedTestLevel } from "@/lib/level-test/saved";

export interface LevelCourse {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  ready: boolean;
  /** Only for ready courses. */
  level?: { from: Cefr; to: Cefr };
}

const HINTS: Record<PickerLevel, string> = {
  A2: "Me apaño con frases sencillas",
  B1: "Me defiendo, pero me atasco",
  B2: "Hablo con soltura",
  C1: "Quiero pulir matices",
};

const GRID = "grid sm:grid-cols-2 lg:grid-cols-3 gap-4";

/** Courses of a category, filtered by the learner's level (A2 to C1). */
export default function CoursesByLevel({
  courses,
  categoryName,
  accent,
}: {
  courses: LevelCourse[];
  categoryName: string;
  accent: { hoverText: string; hoverBorder: string; hoverShadow: string };
}) {
  const [level, setLevel] = useState<PickerLevel | null>(null);
  const [tested, setTested] = useState<PickerLevel | null>(null);

  // ?nivel=a2 in the link, or the result of the level test. Read after mount:
  // the page is static, so it always starts with every course.
  useEffect(() => {
    const id = setTimeout(() => {
      const mine = toPickerLevel(savedTestLevel());
      setTested(mine);
      setLevel(toPickerLevel(new URLSearchParams(window.location.search).get("nivel")) ?? mine);
    });
    return () => clearTimeout(id);
  }, []);

  function pick(next: PickerLevel | null) {
    setLevel(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("nivel", next.toLowerCase());
    else url.searchParams.delete("nivel");
    window.history.replaceState(window.history.state, "", url);
  }

  const ready = courses.filter((c) => c.ready);
  const toOrder = courses.filter((c) => !c.ready);
  const at = (n: number) => ready.filter((c) => level && c.level && compareLevel(level, c.level) === n);

  const card = (c: LevelCourse) => (
    <Link
      key={c.slug}
      href={`/cursos/${c.slug}${!c.ready && level ? `?nivel=${level.toLowerCase()}` : ""}`}
      className={`group relative bg-surface rounded-xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder} ${accent.hoverShadow}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <CourseStatusBadge lessonCount={c.ready ? 1 : 0} />
        <span className="text-xs font-semibold text-gold">
          {c.level
            ? `Nivel ${c.level.from === c.level.to ? c.level.from : `${c.level.from}-${c.level.to}`}`
            : !c.ready && (level ? `En ${level}` : "A2 a C1")}
        </span>
      </div>
      <h3 className={`font-display text-lg font-semibold mb-2 transition-colors ${accent.hoverText}`}>{c.name}</h3>
      <p className="text-sm text-foreground/50 line-clamp-2 mb-3">{c.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {c.tags.map((tag) => (
          <span key={tag} className="text-xs border border-line text-foreground/50 px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );

  const group = (title: string, sub: string, list: LevelCourse[]) =>
    list.length > 0 && (
      <section key={title}>
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="mt-1 mb-5 text-sm text-foreground/60">{sub}</p>
        <div className={GRID}>{list.map(card)}</div>
      </section>
    );

  const chip = (value: PickerLevel | null, title: string, sub: string) => (
    <button
      key={title}
      type="button"
      aria-pressed={level === value}
      onClick={() => pick(value)}
      className={`flex flex-col rounded-xl border px-4 py-3 text-left transition-colors ${
        level === value ? "border-gold bg-gold/10" : "border-line hover:border-gold/50"
      } ${value ? "" : "col-span-2 sm:col-span-1"}`}
    >
      <span className={`block font-semibold ${level === value ? "text-gold" : ""}`}>{title}</span>
      <span className="block text-xs text-foreground/60">{sub}</span>
    </button>
  );

  return (
    <>
      <div className="mb-12 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold">¿Qué nivel de inglés tienes?</h2>
        <p className="mt-1 mb-4 text-sm text-foreground/60">
          {tested ? (
            <>Tu test de nivel dice {tested}. Puedes mirar cualquier otro.</>
          ) : (
            <>
              Elige el tuyo y te enseñamos qué puedes seguir. ¿No lo sabes?{" "}
              <Link href="/test-nivel" className="font-semibold text-gold underline underline-offset-2">
                Haz el test gratis
              </Link>
              .
            </>
          )}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" role="group" aria-label="Filtrar por nivel">
          {PICKER_LEVELS.map((l) => chip(l, l, HINTS[l]))}
          {chip(null, "Todos", `${courses.length} cursos`)}
        </div>
      </div>

      <div className="space-y-14">
        {!level ? (
          <section>
            <h2 className="sr-only">Todos los cursos de {categoryName}</h2>
            <div className={GRID}>{[...ready, ...toOrder].map(card)}</div>
          </section>
        ) : (
          <>
            {group(`Listos para tu ${level}`, "Puedes empezar ahora mismo.", at(0))}
            {group(
              `Bajo demanda, en ${level}`,
              at(0).length > 0
                ? `Los creamos adaptados a tu nivel ${level}.`
                : `Todavía no hay un curso ${level} listo en ${categoryName}. Estos los creamos adaptados a ese nivel.`,
              toOrder,
            )}
            {group("Para cuando subas de nivel", `Ahora te costarían: piden más que un ${level}.`, at(-1))}
            {group("Por debajo de tu nivel", "Te sirven para repasar el vocabulario del sector.", at(1))}
          </>
        )}
      </div>
    </>
  );
}
