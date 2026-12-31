import type { CSSProperties } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import type { CourseCopy } from "@/lib/course-copy";
import { ORDER, points, type Step } from "@/lib/practice-report";
import { DoneMark } from "./LessonDone";

/** The medal: one piece of the ring per step, whole when done and half when almost. */
export function StepsRing({ steps, complete, icon, className = "" }: { steps: Step[]; /** Older reports have no steps, only this. */ complete: boolean; icon: SketchIconName; className?: string }) {
  const sorted = ORDER.flatMap((status) => steps.filter((s) => s.status === status));
  const size = 1000 / (sorted.length || 1);
  const piece = sorted.length > 1 ? size - 16 : size;
  return (
    <div aria-hidden className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" fill="none" className="h-full w-full -rotate-90">
        {!sorted.length && <circle cx="100" cy="100" r="88" strokeWidth="15" className={complete ? "stroke-gold" : "stroke-foreground/10"} />}
        {sorted.map((s, i) => {
          const at = { cx: 100, cy: 100, r: 88, pathLength: 1000, strokeWidth: 15, strokeDashoffset: -i * size - 8 };
          return (
            <g key={s.step}>
              <circle {...at} strokeDasharray={`${piece} 1000`} className="stroke-foreground/10" />
              {s.status !== "pending" && (
                <circle {...at} strokeDasharray={`${piece * points([s])} 1000`} className="ring-draw stroke-gold" style={{ animationDelay: `${i * 0.12}s` }} />
              )}
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        <SketchIcon name={icon} className={sorted.length ? "h-16 w-16 text-gold" : "h-20 w-20 text-gold"} />
        {sorted.length > 0 && (
          <p className="font-display text-3xl font-bold leading-none">
            {steps.filter((s) => s.status === "done").length}
            <span className="text-foreground/50">/{steps.length}</span>
          </p>
        )}
      </div>
    </div>
  );
}

/** Height of the two rows the stops alternate between, on a computer. */
const Y = [32, 68];

/** What they had to do, as a stretch of path: across on a computer, down on a phone. */
export function StepsPath({ steps, t }: { steps: Step[]; t: CourseCopy }) {
  return (
    <ol
      className="lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
      style={{ "--n": steps.length } as CSSProperties}
    >
      {steps.map((s, i) => {
        const done = s.status === "done";
        const last = i === steps.length - 1;
        const line = done ? "stroke-gold" : "stroke-foreground/35";
        const dash = done ? { strokeWidth: 5 } : { strokeWidth: 3, strokeDasharray: "2 10" };
        const [a, b] = [Y[i % 2], Y[(i + 1) % 2]];
        return (
          <li key={s.step} className="relative flex items-center gap-4 pb-6 last:pb-0 lg:block lg:px-2 lg:pb-0 lg:pt-[112px] lg:text-center">
            {!last && (
              <>
                <svg aria-hidden viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" strokeLinecap="round" className="absolute left-[23px] top-1/2 h-full w-2.5 lg:hidden">
                  <path d="M5 0V100" vectorEffect="non-scaling-stroke" className={line} {...dash} />
                </svg>
                <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeLinecap="round" className="absolute left-1/2 top-0 hidden h-[100px] w-full lg:block">
                  <path d={`M0 ${a}C50 ${a} 50 ${b} 100 ${b}`} vectorEffect="non-scaling-stroke" className={line} {...dash} />
                </svg>
              </>
            )}
            <span
              className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-xl font-bold lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 ${i % 2 ? "lg:top-[68px]" : "lg:top-8"} ${
                done ? "border-gold bg-gold text-ink" : s.status === "almost" ? "border-gold bg-surface text-gold" : "border-foreground/30 bg-surface text-foreground/60"
              }`}
            >
              <span aria-hidden>{i + 1}</span>
              {done && <DoneMark label="" className="absolute -bottom-2 -right-2.5 h-6 w-6 border-2 border-surface" />}
            </span>
            <span className="min-w-0 leading-snug">
              <span className="block text-[15px] font-medium">
                <span className="sr-only">{t.report.status[s.status]}: </span>
                {s.step}
              </span>
              {!done && <span aria-hidden className="mt-0.5 block text-sm font-semibold text-gold">{t.report.status[s.status]}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
