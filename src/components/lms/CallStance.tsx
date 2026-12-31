import type { SanityPracticeStance } from "@/sanity/queries";
import type { CourseCopy } from "@/lib/course-copy";

/** What the learner defends, what they can give and what they can't. */
export default function CallStance({ stance, t }: { stance: SanityPracticeStance[]; t: CourseCopy }) {
  if (!stance.length) return null;
  return (
    <div className="rounded-xl border border-line bg-surface-2 p-3 sm:p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gold">{t.practice.position}</p>
      <dl className={`mt-2 grid gap-2 sm:gap-5 ${stance.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {stance.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-foreground/60">{s.label}</dt>
            <dd className="text-[15px] font-semibold leading-snug">{s.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
