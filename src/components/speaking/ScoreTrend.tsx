"use client";

import { useState } from "react";
import type { EnglishKey, Practice } from "@/lib/speaking-report";

const W = 320;
const H = 96;
const PAD = { left: 20, right: 10, top: 8, bottom: 8 };
const DAY = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "Europe/Madrid" });

/**
 * One skill, practice by practice (0-10). The dots are the real scores; the
 * line is the average of each practice and the two before it, because a
 * single call goes up and down with how hard it was.
 */
export default function ScoreTrend({ label, skill, practices }: { label: string; skill: EnglishKey; practices: Practice[] }) {
  const [active, setActive] = useState<number | null>(null);
  const step = (W - PAD.left - PAD.right) / Math.max(1, practices.length - 1);
  const x = (i: number) => PAD.left + i * step;
  const y = (v: number) => PAD.top + (1 - v / 10) * (H - PAD.top - PAD.bottom);
  const value = (i: number) => practices[i].scores[skill];
  const smooth = practices.map((_, i) => {
    const from = Math.max(0, i - 2);
    return practices.slice(from, i + 1).reduce((n, p) => n + p.scores[skill], 0) / (i + 1 - from);
  });
  const p = active === null ? null : practices[active];

  return (
    <div className="relative" onPointerLeave={() => setActive(null)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${label}: evolución en ${practices.length} prácticas. Los datos están en la tabla de abajo.`}
        className="block w-full touch-pan-y"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const i = Math.round((((e.clientX - box.left) / box.width) * W - PAD.left) / step);
          setActive(Math.min(practices.length - 1, Math.max(0, i)));
        }}
      >
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} className="stroke-line" />
            <text x={PAD.left - 5} y={y(v) + 3} textAnchor="end" className="hidden fill-foreground/60 text-[11px] sm:block">{v}</text>
          </g>
        ))}
        {active !== null && <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={H - PAD.bottom} className="stroke-foreground/30" />}
        {practices.map((s, i) => (
          <circle key={s.id} cx={x(i)} cy={y(value(i))} r={i === active ? 4 : 2.5} className={i === active ? "fill-foreground" : "fill-foreground/35"} />
        ))}
        <polyline
          points={smooth.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
          fill="none"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          className="stroke-gold"
        />
      </svg>
      {p && active !== null && (
        <div
          className="pointer-events-none absolute bottom-full z-10 mb-1 w-44 rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs shadow-lg"
          style={{ left: `clamp(0px, calc(${(x(active) / W) * 100}% - 5.5rem), calc(100% - 11rem))` }}
        >
          <strong className="text-sm">{value(active)}/10</strong> · {DAY.format(new Date(p.date))}
          <span className="mt-0.5 block text-foreground/60">{p.title}{p.guided && " (guiada)"}</span>
        </div>
      )}
    </div>
  );
}
