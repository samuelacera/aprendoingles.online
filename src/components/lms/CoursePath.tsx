"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { courseCopy } from "@/lib/course-copy";
import { coursePath } from "@/lib/course-path";
import LessonLock from "./LessonLock";
import PathTrack, { PathDrawing } from "./PathTrack";
import { useCourseAccess } from "./useCourseAccess";
import { useCourseProgress } from "./useCourseProgress";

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

/** `next`: index of the stop to do now; -1 when the course is finished. */
export function useNextLesson(courseSlug: string, lessons: { slug: string }[]) {
  const progress = useCourseProgress(courseSlug);
  if (!progress) return null;
  const done = new Set(lessons.map((l) => l.slug).filter((s) => progress.done.has(s)));
  // Next: the first one pending after the last completed, wherever they
  // started. If that stretch is finished, whatever is left behind.
  const from = lessons.findIndex((l) => l.slug === progress.last);
  const ahead = lessons.findIndex((l, i) => i > from && !done.has(l.slug));
  const next = ahead >= 0 ? ahead : lessons.findIndex((l) => !done.has(l.slug));
  return { loggedIn: progress.loggedIn, done, next };
}

export const labelOf = (courseSlug: string, l: PathLesson) =>
  coursePath(courseSlug)?.stops[l.slug]?.label ?? l.h1;

/** Lessons grouped by section, in the order of the course. */
export function courseSections(lessons: PathLesson[]) {
  return lessons.reduce<{ name: string; items: { lesson: PathLesson; i: number }[] }[]>((acc, lesson, i) => {
    if (acc.at(-1)?.name !== lesson.section) acc.push({ name: lesson.section, items: [] });
    acc.at(-1)!.items.push({ lesson, i });
    return acc;
  }, []);
}

/** "Nivel A2 · Soporte y avisos" (or "Level A2 · …") → ["A2", "Soporte y avisos"]; others, as they are. */
function sectionTitle(name: string): { level: string | null; title: string } {
  const m = name.match(/^(?:Nivel|Level) (\S+)(?: · (.*))?$/);
  return m ? { level: m[1], title: m[2] ?? "" } : { level: null, title: name };
}

/** Every stretch of the course: drawing, name and its lessons as stops. */
export function CourseStretches({
  courseSlug,
  lessons,
  current,
}: {
  courseSlug: string;
  lessons: PathLesson[];
  /** Lesson being viewed, if any. */
  current?: string;
}) {
  const path = coursePath(courseSlug);
  const t = courseCopy(courseSlug);
  const progress = useNextLesson(courseSlug, lessons);
  const sections = courseSections(lessons);
  const count = progress?.done.size ?? 0;
  return sections.map((s, k) => {
    const look = path?.sections[k];
    const { level, title } = sectionTitle(s.name);
    const last = k === sections.length - 1;
    return (
      <div key={`${s.name}-${k}`} id={`tramo-${k + 1}`} className="mx-auto max-w-[440px] scroll-mt-36 pt-10 md:scroll-mt-20 md:first:pt-0">
        <div className="text-center">
          {look && <PathDrawing art={look.art} />}
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {[level, title].filter(Boolean).join(". ")}
          </h3>
          {look && <p className="mt-1 text-foreground/60">{look.line}</p>}
        </div>
        <PathTrack
          doneLabel={t.done}
          offset={s.items[0].i}
          stops={s.items.map(({ lesson, i }) => {
            const done = !!progress?.done.has(lesson.slug);
            const now = progress !== null && i === progress.next;
            return {
              key: lesson.slug,
              label: labelOf(courseSlug, lesson),
              icon: path?.stops[lesson.slug]?.icon ?? "book",
              done,
              now,
              href: `/cursos/${courseSlug}/${lesson.slug}`,
              meta: (
                <>
                  {lesson.slug === current
                    ? done ? t.path.doneAndHere : t.path.youAreHere
                    : done ? t.done : now ? (count ? t.path.carryOnHere : t.path.startHere) : lesson.duration}
                  {!done && <LessonLock courseSlug={courseSlug} free={lesson.free} />}
                </>
              ),
            };
          })}
        />
        {(level || last) && (
          <p className="pt-1 text-center text-sm text-foreground/60">
            <SketchIcon name="flag" className="mx-auto mb-1 h-9 w-9 text-gold" />
            {level ? t.path.endOfLevel(level) : t.endOfCourse}
          </p>
        )}
      </div>
    );
  });
}

export default function CoursePath({ courseSlug, lessons }: { courseSlug: string; lessons: PathLesson[] }) {
  const progress = useNextLesson(courseSlug, lessons);
  const here = useRef<HTMLDivElement>(null);
  const ready = progress !== null;

  // Coming back from a lesson (…#camino): straight to the stop they are at.
  useEffect(() => {
    if (ready && window.location.hash === "#camino") here.current?.querySelector("[data-now]")?.scrollIntoView({ block: "center" });
  }, [ready]);

  const sections = courseSections(lessons);
  const leveled = sections.every((s) => sectionTitle(s.name).level);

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
  // On phones the stretches are a row that scrolls: keep the current one in it.
  const row = useRef<HTMLElement>(null);
  useEffect(() => {
    const link = row.current?.children[inView] as HTMLElement | undefined;
    if (link) row.current?.scrollTo({ left: link.offsetLeft - 16 });
  }, [inView]);

  const count = progress?.done.size ?? 0;
  const next = progress?.next ?? 0;
  const nextLesson = next >= 0 ? lessons[next] : null;
  const t = courseCopy(courseSlug);

  return (
    <section id="camino" className="scroll-mt-16 border-b border-line py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{t.yourPath}</h2>
        <p className="mt-2 max-w-xl text-foreground/70">
          {t.path.intro(lessons.length, leveled)}
        </p>

        <div className="mt-6 rounded-2xl border border-gold/40 bg-surface-2 p-5 sm:flex sm:items-center sm:gap-8">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-foreground/60">
              {nextLesson ? (count ? t.nextStop : t.firstStop) : t.theEnd}
            </p>
            <p className="font-semibold">
              {nextLesson ? labelOf(courseSlug, nextLesson) : t.path.allStopsDone}
            </p>
            <div
              role="progressbar"
              aria-label={t.stopsDone}
              aria-valuemin={0}
              aria-valuemax={lessons.length}
              aria-valuenow={count}
              className="mt-3 h-2 overflow-hidden rounded-full bg-foreground/15"
            >
              <div className="h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${(count / lessons.length) * 100}%` }} />
            </div>
            <p className="mt-2 text-sm text-foreground/60">
              {t.path.count(count, lessons.length)}
              {progress && !progress.loggedIn && (
                <>
                  {" · "}
                  <Link href={`/login?next=${encodeURIComponent(`/cursos/${courseSlug}`)}`} className="text-gold underline">
                    {t.path.loginToSave}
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
              {count ? t.next : t.start}
            </Link>
          )}
        </div>

        {/* Stretches: a bar on top on phones, a column on the left from tablets up. */}
        <div className={sections.length > 1 ? "mt-6 md:mt-10 md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-10" : "mt-6"}>
          {sections.length > 1 && (
            <nav
              ref={row}
              aria-label={leveled ? t.path.levels : t.path.stretches}
              className="sticky top-16 z-10 -mx-4 flex gap-2 overflow-x-auto border-b border-line bg-background px-4 py-3 sm:mx-0 sm:px-0 md:top-24 md:flex-col md:self-start md:border-b-0 md:py-0"
            >
              {sections.map((s, k) => {
                const { level, title } = sectionTitle(s.name);
                return (
                  <a
                    key={`${s.name}-${k}`}
                    href={`#tramo-${k + 1}`}
                    aria-current={k === inView ? "true" : undefined}
                    className={`shrink-0 rounded-lg border px-3 py-1.5 leading-tight transition-colors hover:border-gold md:px-4 md:text-left ${
                      leveled ? "flex-1 text-center md:flex-none md:py-3" : "md:py-2"
                    } ${k === inView ? "border-gold bg-gold/10" : "border-line"}`}
                  >
                    <span className={`block ${leveled ? "font-semibold" : "whitespace-nowrap text-sm font-medium md:whitespace-normal"}`}>{level ?? title}</span>
                    {level && <span className="mb-1 hidden text-sm md:block">{title}</span>}
                    <span className="text-[13px] text-foreground/60">
                      {t.of(s.items.filter(({ lesson }) => progress?.done.has(lesson.slug)).length, s.items.length)}
                    </span>
                  </a>
                );
              })}
            </nav>
          )}
          <div ref={here} className="min-w-0">
            <CourseStretches courseSlug={courseSlug} lessons={lessons} />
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
  const progress = useNextLesson(courseSlug, lessons);
  const lesson = progress && progress.next >= 0 ? lessons[progress.next] : null;
  if (!access?.hasFullAccess || !lesson) return children;
  const t = courseCopy(courseSlug);
  return (
    <div className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-foreground/60">{t.nextStop}</p>
        <p className="text-sm font-semibold leading-tight">{labelOf(courseSlug, lesson)}</p>
      </div>
      <Link href={`/cursos/${courseSlug}/${lesson.slug}`} className="shrink-0 rounded-lg bg-gold px-6 py-3 font-semibold text-ink">
        {progress!.done.size ? t.next : t.start}
      </Link>
    </div>
  );
}
