"use client";

import Link from "next/link";
import { courseCopy } from "@/lib/course-copy";
import { courseLevels } from "@/lib/course-levels";
import { labelOf, useNextLesson, type PathLesson } from "./CoursePath";

/**
 * On top of the course page: which level this is, the others of the same
 * subject and one button into the lesson they are at.
 */
export default function CourseStart({ courseSlug, lessons }: { courseSlug: string; lessons: PathLesson[] }) {
  const t = courseCopy(courseSlug);
  const progress = useNextLesson(courseSlug, lessons);
  const levels = courseLevels(courseSlug);
  const lesson = lessons[Math.max(0, progress?.next ?? 0)];
  const started = !!progress?.done.size;
  return (
    <div className="mt-8 space-y-6">
      {levels.length > 1 && (
        <nav aria-label={t.course.otherLevels}>
          <p className="text-sm text-foreground/60">{t.course.otherLevels}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {levels.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/cursos/${l.slug}`}
                  aria-current={l.slug === courseSlug ? "page" : undefined}
                  className={`flex min-h-11 min-w-16 items-center justify-center rounded-lg border-[1.5px] px-4 font-semibold transition-colors hover:border-gold ${
                    l.slug === courseSlug ? "border-gold bg-gold/10 text-gold" : "border-line text-foreground/80"
                  }`}
                >
                  {l.level}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="flex flex-col gap-x-5 gap-y-2 sm:flex-row sm:items-center">
        <Link
          id="empezar"
          href={`/cursos/${courseSlug}/${lesson.slug}`}
          className="rounded-lg bg-gold px-10 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-gold-light"
        >
          {started ? t.next : t.start}
        </Link>
        <p className="text-sm text-foreground/60">
          {t.lesson.position(lessons.indexOf(lesson) + 1, lessons.length)}: {labelOf(courseSlug, lesson)}
        </p>
      </div>
    </div>
  );
}
