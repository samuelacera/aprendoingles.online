"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { courseCopy } from "@/lib/course-copy";
import { readLastInCourse, subscribe } from "@/lib/chapterProgress";
import { useNextLesson } from "./CoursePath";
import { useCourseAccess } from "./useCourseAccess";

interface Lesson {
  slug: string;
  h1: string;
}

const never = () => () => {};
const hasSession = () => /(^|; )sb-/.test(document.cookie);

/**
 * The course's sales box (or its bar on phones), for whoever hasn't joined.
 * Learners who already have the course get their progress and the way to their
 * next lesson instead. The box stays in the static HTML; while we find out,
 * someone with a session sees it blank rather than an offer they don't need.
 */
export default function CourseCta({
  courseSlug,
  lessons,
  compact,
  children,
}: {
  courseSlug: string;
  lessons: Lesson[];
  /** The bar at the bottom, on phones. */
  compact?: boolean;
  children: ReactNode;
}) {
  const access = useCourseAccess(courseSlug);
  const progress = useNextLesson(courseSlug, lessons);
  const session = useSyncExternalStore(never, hasSession, () => false);
  const chapter = useSyncExternalStore(subscribe, () => readLastInCourse(courseSlug), () => "");

  const member = !!access && (access.isEnrolled || access.hasFullAccess);
  if ((access === null && session) || (member && !progress)) {
    return <div className="invisible" aria-hidden inert>{children}</div>;
  }
  if (!member || !progress) return children;

  const count = progress.done.size;
  // Nothing done yet: the lesson whose video they left halfway, if any.
  const [openSlug, openChapter] = chapter.split("|");
  const opened = count ? -1 : lessons.findIndex((l) => l.slug === openSlug);
  const i = opened >= 0 ? opened : progress.next;
  const lesson = i >= 0 ? lessons[i] : null;
  const href = lesson
    ? `/cursos/${courseSlug}/${lesson.slug}${lesson.slug === openSlug && openChapter ? `?cap=${encodeURIComponent(openChapter)}` : ""}`
    : null;

  return (
    <CourseProgressCard
      courseSlug={courseSlug}
      compact={compact}
      count={count}
      total={lessons.length}
      started={count > 0 || opened >= 0}
      next={lesson && href ? { n: i + 1, title: lesson.h1, href } : null}
    />
  );
}

export function CourseProgressCard({
  courseSlug,
  compact,
  count,
  total,
  started,
  next,
}: {
  courseSlug: string;
  compact?: boolean;
  count: number;
  total: number;
  started: boolean;
  /** null = every lesson is done. */
  next: { n: number; title: string; href: string } | null;
}) {
  const t = courseCopy(courseSlug);
  const bar = (
    <div
      role="progressbar"
      aria-label={t.progress.lessonsDone}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={count}
      className="h-2 overflow-hidden rounded-full bg-foreground/15"
    >
      <div className="h-full rounded-full bg-gold" style={{ width: `${(count / total) * 100}%` }} />
    </div>
  );
  const cta = next && (
    <Link
      href={next.href}
      className={`block rounded-lg bg-gold text-center font-semibold text-ink transition-colors hover:bg-gold-light ${
        compact ? "px-6 py-2.5 text-sm" : "px-5 py-3"
      }`}
    >
      {started ? t.progress.carryOn : t.start}
    </Link>
  );

  if (compact) {
    return (
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="mb-1.5 truncate text-sm font-semibold">
            {next ? t.progress.lesson(next.n, next.title) : t.progress.courseDone}
          </p>
          {bar}
        </div>
        <div className="shrink-0">{cta}</div>
      </div>
    );
  }
  return (
    <div>
      <h3 className="font-display text-lg font-semibold">{t.progress.yourCourse}</h3>
      <p className="mb-3 mt-1 text-sm text-foreground/60">
        {t.progress.count(count, total)}
      </p>
      {bar}
      {next ? (
        <>
          <p className="mt-6 text-sm text-foreground/60">{started ? t.nextLesson : t.progress.firstLesson}</p>
          <p className="mb-4 mt-0.5 font-semibold leading-snug">
            {next.n}. {next.title}
          </p>
          {cta}
        </>
      ) : (
        <p className="mt-6 font-semibold">{t.progress.allDone}</p>
      )}
      <a href="#temario" className="mt-4 block text-center text-sm text-gold hover:text-gold-light">
        {t.progress.seeSyllabus}
      </a>
    </div>
  );
}
