"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import { pathArt, type ArtName } from "@/lib/course-path";
import { DoneMark } from "./LessonDone";

/**
 * The drawn path itself: round stops joined by a line that turns gold behind
 * the ones done. A course uses it with its lessons (links) and a lesson with
 * its parts (buttons).
 */
export interface TrackStop {
  key: string;
  label: string;
  meta: ReactNode;
  icon: SketchIconName;
  /** Round picture instead of the icon (videos). */
  photo?: string;
  video?: boolean;
  done: boolean;
  now: boolean;
  href?: string;
  onSelect?: () => void;
}

/** Horizontal place of each stop, in % of the path's width. */
const X = [26, 40, 72, 76, 64, 30, 26, 42];
const STEP = 132;
const TOP = 88;
const BOTTOM = 92;

export function PathDrawing({ art }: { art: ArtName }) {
  const { ink, gold } = pathArt(art);
  return (
    <svg aria-hidden="true" viewBox="0 0 400 130" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-full">
      <g filter="url(#pencil-sm)">
        <path d={ink} stroke="currentColor" strokeWidth="2" />
        <path d={gold} className="stroke-gold" strokeWidth="3" />
      </g>
    </svg>
  );
}

export default function PathTrack({
  stops,
  offset = 0,
  fresh = null,
  doneLabel,
}: {
  stops: TrackStop[];
  /** Stops before this stretch, so the curve doesn't repeat on each one. */
  offset?: number;
  /** Key of the stop just finished: only the line leaving it is drawn again. */
  fresh?: string | null;
  /** What the tick says to a screen reader, in the language of the course. */
  doneLabel: string;
}) {
  const height = TOP + (stops.length - 1) * STEP + BOTTOM;
  const xOf = (j: number) => X[(j + offset) % X.length];
  const points = [[50, 0], ...stops.map((_, j) => [xOf(j), TOP + j * STEP]), [50, height]];
  const pieces = points.slice(0, -1).map((a, j) => {
    const b = points[j + 1];
    const mid = (a[1] + b[1]) / 2;
    const stop = stops[Math.max(0, j - 1)];
    return {
      d: `M${a[0]} ${a[1]}C${a[0]} ${mid} ${b[0]} ${mid} ${b[0]} ${b[1]}`,
      top: a[1],
      height: b[1] - a[1],
      // The line turns gold when leaving a stop that is done.
      gold: stop.done,
      fresh: j > 0 && stop.key === fresh,
    };
  });
  const svg = { "aria-hidden": true, preserveAspectRatio: "none", fill: "none", strokeLinecap: "round" } as const;

  return (
    <div className="relative mt-3" style={{ height }}>
      <svg {...svg} viewBox={`0 0 100 ${height}`} className="absolute inset-0 h-full w-full">
        {pieces.map((p, j) =>
          p.gold && !p.fresh ? null : (
            <path key={j} d={p.d} vectorEffect="non-scaling-stroke" className="stroke-foreground/35" strokeWidth="3" strokeDasharray="2 11" />
          ),
        )}
      </svg>
      {pieces.some((p) => p.gold) && (
        <svg {...svg} viewBox={`0 0 100 ${height}`} className={`absolute inset-0 h-full w-full ${fresh ? "" : "path-draw"}`}>
          {pieces.map((p, j) =>
            p.gold && !p.fresh ? <path key={j} d={p.d} vectorEffect="non-scaling-stroke" className="stroke-gold" strokeWidth="6" /> : null,
          )}
        </svg>
      )}
      {pieces.map((p, j) =>
        p.gold && p.fresh ? (
          <svg
            key={`${fresh}-${j}`}
            {...svg}
            viewBox={`0 ${p.top} 100 ${p.height}`}
            className="path-draw absolute inset-x-0 w-full"
            style={{ top: p.top, height: p.height }}
          >
            <path d={p.d} vectorEffect="non-scaling-stroke" className="stroke-gold" strokeWidth="6" />
          </svg>
        ) : null,
      )}

      <ol>
        {stops.map((s, j) => {
          const x = xOf(j);
          const left = x > 50;
          const gap = (s.video ? 58 : 50) + (s.now ? 10 : 0);
          const size = s.video ? "h-[92px] w-[92px]" : s.now ? "h-[84px] w-[84px]" : "h-[72px] w-[72px]";
          const look = s.now
            ? "border-gold bg-background text-foreground ring-8 ring-gold/25"
            : s.done
              ? "border-gold bg-gold text-ink"
              : "border-foreground/30 bg-background text-foreground/70 group-hover:border-gold group-hover:text-gold";
          const inside = (
            <>
              <span
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] transition-colors ${size} ${look}`}
                style={{ left: `${x}%` }}
              >
                {s.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- 208px files, already at their size
                  <img src={s.photo} alt="" width={208} height={208} loading="lazy" className="h-full w-full rounded-full object-cover" />
                ) : (
                  <SketchIcon name={s.icon} className={s.now || s.video ? "h-10 w-10" : "h-8 w-8"} />
                )}
                {s.done ? (
                  <DoneMark label={doneLabel} className="absolute -bottom-1.5 -right-1.5 h-8 w-8 border-[3px] border-background" />
                ) : s.photo ? (
                  <span className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-background bg-foreground text-background">
                    <svg viewBox="0 0 14 14" className="h-3 w-3" aria-hidden="true">
                      <path d="M3 1l10 6-10 6z" fill="currentColor" />
                    </svg>
                  </span>
                ) : null}
              </span>
              <span
                className={`absolute flex -translate-y-1/2 flex-col leading-tight ${left ? "items-end text-right" : "items-start text-left"}`}
                style={left ? { left: 0, right: `calc(${100 - x}% + ${gap}px)` } : { right: 0, left: `calc(${x}% + ${gap}px)` }}
              >
                <span className={`max-w-full break-words transition-colors group-hover:text-gold ${s.now ? "text-[17px] font-semibold" : "text-[15px] font-medium"}`}>
                  {s.label}
                </span>
                <span className={`mt-1 flex items-center gap-2 text-[13px] ${s.now || s.done ? "font-semibold text-gold" : "text-foreground/60"}`}>
                  {s.meta}
                </span>
              </span>
            </>
          );
          return (
            <li key={s.key} className="absolute inset-x-0" style={{ top: TOP + j * STEP }} data-now={s.now || undefined}>
              {s.href ? (
                <Link href={s.href} className="group" aria-current={s.now ? "step" : undefined}>
                  {inside}
                </Link>
              ) : (
                <button type="button" onClick={s.onSelect} className="group block w-full cursor-pointer" aria-current={s.now ? "step" : undefined}>
                  {inside}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
