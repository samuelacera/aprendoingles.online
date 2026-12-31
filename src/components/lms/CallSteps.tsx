"use client";

import { useState } from "react";
import type { SanityPracticeBrief, SanityPracticeFact } from "@/sanity/queries";
import type { CourseCopy } from "@/lib/course-copy";

/**
 * The learner's to-do list for a call: the same steps the report grades.
 * Before calling, a numbered plan; during the call, `done` ticks them off and
 * the first one left is highlighted.
 *
 * `notes[i].facts` is the crib sheet of step i: the figures, dates and names the
 * learner needs to say it. They don't work at that company, so without it a
 * step like "go over the agreed scope" can't be done. Before calling every
 * sheet is open; during the call only the current one, and any other opens
 * with a tap.
 */
export default function CallSteps({
  steps,
  notes = [],
  done,
  t,
}: {
  steps: string[];
  notes?: SanityPracticeBrief["notes"];
  done?: ReadonlySet<number>;
  t: CourseCopy;
}) {
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
  const next = done ? steps.findIndex((_, i) => !done.has(i)) : -1;

  const toggle = (i: number) =>
    setOpened((o) => {
      const n = new Set(o);
      if (!n.delete(i)) n.add(i);
      return n;
    });

  return (
    <ol className={done ? "space-y-1" : "space-y-3"}>
      {steps.map((s, i) => {
        const ok = done?.has(i);
        const now = i === next;
        const facts = notes[i]?.facts ?? [];
        const open = facts.length > 0 && (!done || now || opened.has(i));
        const canToggle = !!done && !now && facts.length > 0;
        const row = (
          <>
            <span
              aria-hidden
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                ok ? "border-green-600 bg-green-600 text-white" : now ? "border-gold bg-gold text-ink" : "border-gold/60 text-gold"
              }`}
            >
              {ok ? "✓" : i + 1}
            </span>
            <span
              className={`min-w-0 flex-1 text-[15px] leading-snug sm:text-base ${
                ok ? "text-foreground/50 line-through" : now || (!done && facts.length) ? "font-semibold" : ""
              } ${canToggle && !open ? "max-sm:truncate" : ""}`}
            >
              {ok && <span className="sr-only">{t.practice.stepDone}</span>}
              {s}
            </span>
            {canToggle && (
              <svg
                viewBox="0 0 20 20"
                aria-hidden
                className={`mt-1 h-4 w-4 shrink-0 text-foreground/50 transition-transform ${open ? "rotate-180" : ""}`}
              >
                <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </>
        );
        return (
          <li
            key={s}
            aria-current={now ? "step" : undefined}
            className={done ? `rounded-lg border ${now ? "border-gold bg-gold/15" : "border-transparent"}` : ""}
          >
            {canToggle ? (
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggle(i)}
                className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transition hover:bg-gold/10"
              >
                {row}
              </button>
            ) : (
              <div className={`flex items-start gap-2.5 ${done ? "px-2 py-1.5" : ""}`}>{row}</div>
            )}
            {open && <Facts facts={facts} className={done ? "px-2 pb-2.5 sm:pl-[2.375rem]" : "mt-1.5 pl-[1.875rem]"} />}
          </li>
        );
      })}
    </ol>
  );
}

/** Label in the language of the course, what to say in English (big: it is read mid-sentence). */
function Facts({ facts, className }: { facts: SanityPracticeFact[]; className: string }) {
  return (
    <dl className={`space-y-1.5 ${className}`}>
      {facts.map((f) => (
        <div key={f.label + f.en} className="sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-3">
          <dt className="text-xs text-foreground/60 sm:pt-px sm:text-sm">{f.label}</dt>
          <dd className="leading-snug">
            <span lang="en" className="font-semibold">{f.en}</span>
            {f.es && <span className="block text-xs text-foreground/60 sm:text-sm">{f.es}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
