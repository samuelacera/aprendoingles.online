"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { createClient } from "@/lib/supabase/client";
import { coursePath } from "@/lib/course-path";
import LessonLock from "./LessonLock";
import { useCourseAccess } from "./useCourseAccess";

/**
 * The syllabus as a path: one stop per lesson, a gold line behind the ones
 * already done and the next one marked. The order is a suggestion: every stop
 * is a link, so a B1 learner can start at the B1 stretch.
 *
 * Links and names are in the static HTML; the progress arrives in the browser.
 */
export interface PathLesson {
  slug: string;
  h1: string;
  section: string;
  duration: string;
  free: boolean;
}

interface Progress {
  loggedIn: boolean;
  done: Set<string>;
  /** Index of the stop to do now; -1 when the course is finished. */
  next: number;
}

function useProgress(courseSlug: string, lessons: PathLesson[]): Progress | null {
  const [rows, setRows] = useState<{ lesson_slug: string; completed_at: string | null }[] | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    let alive = true;
    const supabase = createClient();
    // RLS: own rows only.
    supabase.auth
      .getUser()
      .then(async ({ data }) => {
        if (!data.user) return alive && setRows([]);
        const { data: found } = await supabase
          .from("lesson_progress")
          .select("lesson_slug, completed_at")
          .eq("course_slug", courseSlug);
        if (!alive) return;
        setLoggedIn(true);
        setRows(found ?? []);
      })
      .catch(() => alive && setRows([]));
    return () => {
      alive = false;
    };
  }, [courseSlug]);

  if (!rows) return null;
  const known = new Set(lessons.map((l) => l.slug));
  const finished = rows.filter((r) => r.completed_at && known.has(r.lesson_slug));
  const done = new Set(finished.map((r) => r.lesson_slug));
  // Next: the first one pending after the last completed, wherever they
  // started. If that stretch is finished, whatever is left behind.
  const last = finished.reduce<(typeof finished)[number] | null>(
    (a, b) => (!a || b.completed_at! > a.completed_at! ? b : a),
    null,
  );
  const from = last ? lessons.findIndex((l) => l.slug === last.lesson_slug) : -1;
  const ahead = lessons.findIndex((l, i) => i > from && !done.has(l.slug));
  const next = ahead >= 0 ? ahead : lessons.findIndex((l) => !done.has(l.slug));
  return { loggedIn, done, next };
}

const labelOf = (courseSlug: string, l: PathLesson) =>
  coursePath(courseSlug)?.stops[l.slug]?.label ?? l.h1;

/** Horizontal place of each stop, in % of the path's width. */
const X = [24, 36, 70, 78, 66, 32, 22, 38];
const STEP = 128;
const TOP = 84;
const BOTTOM = 90;

export default function CoursePath({ courseSlug, lessons }: { courseSlug: string; lessons: PathLesson[] }) {
  const path = coursePath(courseSlug);
  const progress = useProgress(courseSlug, lessons);
  const here = useRef<HTMLDivElement>(null);
  const ready = progress !== null;

  // Coming back from a lesson (…#camino): straight to the stop they are at.
  useEffect(() => {
    if (ready && window.location.hash === "#camino") here.current?.scrollIntoView({ block: "center" });
  }, [ready]);

  const sections = lessons.reduce<{ name: string; items: { lesson: PathLesson; i: number }[] }[]>((acc, lesson, i) => {
    if (acc.at(-1)?.name !== lesson.section) acc.push({ name: lesson.section, items: [] });
    acc.at(-1)!.items.push({ lesson, i });
    return acc;
  }, []);

  // The level on screen: the last one whose start is above the middle.
  const [inView, setInView] = useState(0);
  const total = sections.length;
  useEffect(() => {
    const read = () => {
      let k = 0;
      for (let i = 1; i < total; i++) {
        const top = document.getElementById(`tramo-${i + 1}`)?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight / 2) k = i;
      }
      setInView(k);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [total]);

  const count = progress?.done.size ?? 0;
  const next = progress?.next ?? 0;
  const nextLesson = next >= 0 ? lessons[next] : null;

  return (
    <section id="camino" className="scroll-mt-16 border-b border-line py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Tu camino</h2>
        <p className="mt-2 max-w-xl text-foreground/70">
          {lessons.length} paradas, una conversación en cada una. Empieza por tu nivel: el orden es solo una recomendación.
        </p>

        <div className="mt-6 rounded-2xl border border-gold/40 bg-surface-2 p-5 sm:flex sm:items-center sm:gap-8">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-foreground/60">
              {nextLesson ? (count ? "Tu siguiente parada" : "Primera parada") : "Has llegado al final"}
            </p>
            <p className="font-semibold">
              {nextLesson ? labelOf(courseSlug, nextLesson) : "Has hecho todas las paradas del curso"}
            </p>
            <div
              role="progressbar"
              aria-label="Paradas hechas"
              aria-valuemin={0}
              aria-valuemax={lessons.length}
              aria-valuenow={count}
              className="mt-3 h-2 overflow-hidden rounded-full bg-foreground/15"
            >
              <div className="h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${(count / lessons.length) * 100}%` }} />
            </div>
            <p className="mt-2 text-sm text-foreground/60">
              {count} de {lessons.length} hechas
              {progress && !progress.loggedIn && (
                <>
                  {" · "}
                  <Link href={`/login?next=${encodeURIComponent(`/cursos/${courseSlug}`)}`} className="text-gold underline">
                    Entra para guardar tu avance
                  </Link>
                </>
              )}
            </p>
          </div>
          {nextLesson && (
            <Link
              href={`/cursos/${courseSlug}/${nextLesson.slug}`}
              className="mt-4 block rounded-lg bg-gold px-8 py-3 text-center font-semibold text-ink transition-colors hover:bg-gold-light sm:mt-0"
            >
              {count ? "Seguir" : "Empezar"}
            </Link>
          )}
        </div>

        {/* Levels: a bar on top on phones, a column on the left from tablets up. */}
        <div className="mt-6 md:mt-10 md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <nav
          aria-label="Niveles del curso"
          className="sticky top-16 z-10 -mx-4 flex gap-2 border-b border-line bg-background px-4 py-3 sm:mx-0 sm:px-0 md:top-24 md:flex-col md:self-start md:border-b-0 md:py-0"
        >
          {sections.map((s, k) => (
            <a
              key={s.name}
              href={`#tramo-${k + 1}`}
              aria-current={k === inView ? "true" : undefined}
              className={`flex-1 rounded-lg border px-2 py-1.5 text-center leading-tight transition-colors hover:border-gold md:flex-none md:px-4 md:py-3 md:text-left ${
                k === inView ? "border-gold bg-gold/10" : "border-line"
              }`}
            >
              <span className="block font-semibold">{s.name.split(" · ")[0].replace("Nivel ", "")}</span>
              <span className="mb-1 hidden text-sm md:block">{s.name.split(" · ").slice(1).join(" · ")}</span>
              <span className="text-[13px] text-foreground/60">
                {s.items.filter(({ lesson }) => progress?.done.has(lesson.slug)).length} de {s.items.length}
              </span>
            </a>
          ))}
        </nav>

        <div className="min-w-0">
        {sections.map((s, k) => {
          const art = path?.sections[k];
          const [level, ...rest] = s.name.split(" · ");
          const height = TOP + (s.items.length - 1) * STEP + BOTTOM;
          const points = [
            [50, 0],
            ...s.items.map((_, j) => [X[j % X.length], TOP + j * STEP]),
            [50, height],
          ];
          const piece = (j: number) => {
            const [a, b] = [points[j], points[j + 1]];
            const mid = (a[1] + b[1]) / 2;
            return `M${a[0]} ${a[1]}C${a[0]} ${mid} ${b[0]} ${mid} ${b[0]} ${b[1]}`;
          };
          // The line turns gold when leaving a stop that is done.
          const gold = points.slice(0, -1).map((_, j) => {
            const stop = s.items[Math.max(0, j - 1)];
            return !!progress?.done.has(stop.lesson.slug);
          });
          return (
            <div key={s.name} id={`tramo-${k + 1}`} className="mx-auto max-w-[440px] scroll-mt-36 pt-10 md:scroll-mt-20 md:first:pt-0">
              <div className="text-center">
                {art && (
                  <svg aria-hidden="true" viewBox="0 0 400 130" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-full">
                    <g filter="url(#pencil-sm)">
                      <path d={art.ink} stroke="currentColor" strokeWidth="2" />
                      <path d={art.gold} className="stroke-gold" strokeWidth="3" />
                    </g>
                  </svg>
                )}
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  {level.replace("Nivel ", "")}
                  {rest.length > 0 && `. ${rest.join(" · ")}`}
                </h3>
                {art && <p className="mt-1 text-foreground/60">{art.line}</p>}
              </div>

              <div className="relative mt-3" style={{ height }}>
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 100 ${height}`}
                  preserveAspectRatio="none"
                  fill="none"
                  strokeLinecap="round"
                  className="absolute inset-0 h-full w-full"
                >
                  {gold.map((on, j) =>
                    on ? null : (
                      <path key={j} d={piece(j)} vectorEffect="non-scaling-stroke" className="stroke-foreground/35" strokeWidth="3" strokeDasharray="2 11" />
                    ),
                  )}
                </svg>
                {gold.some(Boolean) && (
                  <svg
                    aria-hidden="true"
                    viewBox={`0 0 100 ${height}`}
                    preserveAspectRatio="none"
                    fill="none"
                    strokeLinecap="round"
                    className="path-draw absolute inset-0 h-full w-full"
                  >
                    {gold.map((on, j) =>
                      on ? <path key={j} d={piece(j)} vectorEffect="non-scaling-stroke" className="stroke-gold" strokeWidth="6" /> : null,
                    )}
                  </svg>
                )}

                <ol>
                  {s.items.map(({ lesson, i }, j) => {
                    const x = X[j % X.length];
                    const left = x > 50;
                    const done = !!progress?.done.has(lesson.slug);
                    const now = ready && i === next;
                    const gap = now ? 62 : 52;
                    return (
                      <li key={lesson.slug} className="absolute inset-x-0" style={{ top: TOP + j * STEP }}>
                        <div ref={now ? here : undefined}>
                          <Link href={`/cursos/${courseSlug}/${lesson.slug}`} className="group" aria-current={now ? "step" : undefined}>
                            <span
                              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] transition-colors ${
                                now
                                  ? "h-[84px] w-[84px] border-gold bg-background text-foreground ring-8 ring-gold/25"
                                  : done
                                    ? "h-[72px] w-[72px] border-gold bg-gold text-ink"
                                    : "h-[72px] w-[72px] border-foreground/30 bg-background text-foreground/70 group-hover:border-gold group-hover:text-gold"
                              }`}
                              style={{ left: `${x}%` }}
                            >
                              <SketchIcon name={path?.stops[lesson.slug]?.icon ?? "book"} className={now ? "h-10 w-10" : "h-8 w-8"} />
                            </span>
                            <span
                              className={`absolute flex -translate-y-1/2 flex-col leading-tight ${left ? "items-end text-right" : "items-start"}`}
                              style={
                                left
                                  ? { left: 0, right: `calc(${100 - x}% + ${gap}px)` }
                                  : { right: 0, left: `calc(${x}% + ${gap}px)` }
                              }
                            >
                              <span className={`transition-colors group-hover:text-gold ${now ? "text-[17px] font-semibold" : "text-[15px] font-medium"}`}>
                                {labelOf(courseSlug, lesson)}
                              </span>
                              <span className={`mt-1 flex items-center gap-2 text-[13px] ${now ? "font-semibold text-gold" : "text-foreground/60"}`}>
                                {done ? "Hecha" : now ? (count ? "Sigue por aquí" : "Empieza aquí") : lesson.duration}
                                {!done && <LessonLock courseSlug={courseSlug} free={lesson.free} />}
                              </span>
                            </span>
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <p className="pt-1 text-center text-sm text-foreground/60">
                <SketchIcon name="flag" className="mx-auto mb-1 h-9 w-9 text-gold" />
                Fin del {level.toLowerCase().replace(/ ([abc][12])$/, (m) => m.toUpperCase())}
              </p>
            </div>
          );
        })}
        </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Fixed bar on phones: with access to the course, the next stop instead of
 * the enrol call to action (`children`).
 */
export function PathBar({
  courseSlug,
  lessons,
  children,
}: {
  courseSlug: string;
  /** Empty for courses without a path: nothing changes. */
  lessons: PathLesson[];
  children: ReactNode;
}) {
  return lessons.length ? (
    <NextStopBar courseSlug={courseSlug} lessons={lessons}>
      {children}
    </NextStopBar>
  ) : (
    children
  );
}

function NextStopBar({ courseSlug, lessons, children }: { courseSlug: string; lessons: PathLesson[]; children: ReactNode }) {
  const access = useCourseAccess(courseSlug);
  const progress = useProgress(courseSlug, lessons);
  const lesson = progress && progress.next >= 0 ? lessons[progress.next] : null;
  if (!access?.hasFullAccess || !lesson) return children;
  return (
    <div className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-foreground/60">Tu siguiente parada</p>
        <p className="text-sm font-semibold leading-tight">{labelOf(courseSlug, lesson)}</p>
      </div>
      <Link href={`/cursos/${courseSlug}/${lesson.slug}`} className="shrink-0 rounded-lg bg-gold px-6 py-3 font-semibold text-ink">
        {progress!.done.size ? "Seguir" : "Empezar"}
      </Link>
    </div>
  );
}
