import { COPY } from "@/lib/course-copy";
import type { CourseLang } from "@/lib/course-levels";

/**
 * Shows whether a course is ready ("Disponible") or made to order
 * ("Bajo demanda", lib/course-requests.ts). A course is considered available when it has at least one
 * published lesson — so the badge updates automatically as content is added.
 */
export default function CourseStatusBadge({
  lessonCount,
  className = "",
  lang = "es",
}: {
  lessonCount: number;
  className?: string;
  /** Only the course's own page follows its language; the catalog is in Spanish. */
  lang?: CourseLang;
}) {
  const available = lessonCount > 0;

  if (available) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-400 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {COPY[lang].course.available}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gold ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
      {COPY[lang].course.onDemand}
    </span>
  );
}
