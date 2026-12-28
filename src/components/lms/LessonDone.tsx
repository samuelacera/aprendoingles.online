"use client";

import { useCourseProgress } from "./useCourseProgress";

/** The one mark for "done" everywhere: a gold disc with a tick. */
export function DoneMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gold text-ink ${className}`}>
      <svg className="h-[70%] w-[70%]" fill="currentColor" viewBox="0 0 20 20" role="img" aria-label="Hecha">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    </span>
  );
}

/** Number of a lesson in the syllabus; the mark once it is done. */
export function LessonNumber({ courseSlug, slug, n }: { courseSlug: string; slug: string; n: number }) {
  const done = useCourseProgress(courseSlug)?.done.has(slug);
  return (
    <span className="flex w-6 shrink-0 justify-end text-foreground/40">{done ? <DoneMark /> : n}</span>
  );
}

/** "8 lecciones", or "3 de 8 hechas" once there is something done. */
export function SectionCount({ courseSlug, slugs }: { courseSlug: string; slugs: string[] }) {
  const progress = useCourseProgress(courseSlug);
  const done = slugs.filter((s) => progress?.done.has(s)).length;
  return done ? (
    <span className="ml-auto shrink-0 text-sm font-medium text-gold">
      {done} de {slugs.length} hechas
    </span>
  ) : (
    <span className="ml-auto shrink-0 text-sm text-foreground/50">{slugs.length} lecciones</span>
  );
}
