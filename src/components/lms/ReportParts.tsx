import { Fragment, type ReactNode } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import type { CourseCopy } from "@/lib/course-copy";

/** The pieces of a report: the one of a practice and the one of a game. */

export function Fact({ icon, value, label }: { icon: SketchIconName; value: string; label: string }) {
  return (
    <li className="flex flex-1 flex-col items-center gap-1 text-center sm:flex-none sm:flex-row sm:gap-3 sm:text-left">
      <SketchIcon name={icon} className="h-9 w-9 text-gold" />
      <span>
        <span className="block font-display text-2xl font-bold leading-tight">{value}</span>
        <span className="block text-xs text-foreground/60 sm:text-sm">{label}</span>
      </span>
    </li>
  );
}

export function ScoreBar({ icon, label, value }: { icon: SketchIconName; label: string; value: number }) {
  return (
    <li className="flex items-center gap-3">
      <SketchIcon name={icon} className="h-9 w-9 text-gold" />
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline justify-between gap-2">
          <span>{label}</span>
          <span className="font-display text-2xl font-bold leading-none">
            {value}<span className="sr-only">/10</span>
          </span>
        </p>
        <div aria-hidden className="mt-1.5 h-2 overflow-hidden rounded-full bg-foreground/10">
          <div className="h-full rounded-full bg-gold" style={{ width: `${value * 10}%` }} />
        </div>
      </div>
    </li>
  );
}

export function Section({ icon, title, aside, children }: { icon: SketchIconName; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-10">
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="flex items-center gap-3 font-display text-2xl font-semibold leading-tight">
          <SketchIcon name={icon} className="h-8 w-8 text-gold" />
          {title}
        </h2>
        {aside && <p className="rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold">▲ {aside}</p>}
      </div>
      {children}
    </section>
  );
}

export function Panel({ icon, title, className, children }: { icon: SketchIconName; title: string; className: string; children: ReactNode }) {
  return (
    <section className={`flex gap-4 rounded-2xl border p-5 sm:gap-6 sm:p-6 ${className}`}>
      <SketchIcon name={icon} className="h-10 w-10 text-gold sm:h-14 sm:w-14" />
      <div className="min-w-0">
        <h2 className="mb-1.5 font-display text-xl font-semibold">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** The quotes inside a text, marked: they are what is worth saying aloud. */
export function Marked({ children }: { children: string }) {
  return children.split(/(«[^»]+»|“[^”]+”)/).map((part, i) =>
    i % 2 ? (
      <span key={i} lang="en" className="rounded bg-gold/15 box-decoration-clone px-1 font-medium text-foreground">{part}</span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Bubble({ tone, children }: { tone: "gold" | "plain"; children: ReactNode }) {
  return (
    <p lang="en" className={`mt-2 w-fit rounded-2xl px-4 py-2.5 ${tone === "gold" ? "rounded-br-none bg-gold/20 font-semibold" : "rounded-bl-none bg-foreground/[0.07] text-foreground/75"}`}>
      {children}
    </p>
  );
}

export function Correction({ t, c }: { t: CourseCopy; c: { said: string; better: string; why: string } }) {
  return (
    <li className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <p className="text-sm text-foreground/60">{t.report.youSaid}</p>
      <Bubble tone="plain">{c.said}</Bubble>
      <div className="mt-3 flex flex-col items-end">
        <p className="text-sm font-semibold text-gold">{t.report.better}</p>
        <Bubble tone="gold">{c.better}</Bubble>
      </div>
      <p className="mt-3 border-t border-line pt-3 text-[15px] text-foreground/70"><Marked>{c.why}</Marked></p>
    </li>
  );
}
