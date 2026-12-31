import type { Cefr } from "@/lib/course-levels";
import { CEFR } from "@/lib/speaking-report";

const STEP = 54;
const RISE = 34;
const LEFT = 18;
const FLOOR = 274;
const top = (i: number) => FLOOR - 36 - i * RISE;
const left = (i: number) => LEFT + i * STEP;

/** The six levels as a pencil staircase: the learner on theirs, the flag on the next one. */
export default function LevelSteps({ level, next, label, className = "" }: { level: Cefr; next: Cefr | null; /** For a screen reader, if not in Spanish. */ label?: string; className?: string }) {
  const at = CEFR.indexOf(level);
  const outline = `M${LEFT} ${FLOOR}` + CEFR.map((_, i) => `V${top(i)}h${STEP}`).join("") + `V${FLOOR}z`;
  const x = left(at) + STEP / 2;
  const y = top(at);
  const flag = next ? left(at + 1) + STEP / 2 - 6 : 0;

  return (
    <svg
      viewBox="0 0 360 282"
      role="img"
      aria-label={label ?? `Escalera de niveles, del A1 al C2. Estás en el ${level}${next ? `; el siguiente es el ${next}` : ""}.`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible ${className}`}
    >
      <g filter="url(#pencil-sm)">
        {CEFR.slice(0, at + 1).map((c, i) => (
          <rect key={c} x={left(i)} y={top(i)} width={STEP} height={FLOOR - top(i)} className={i === at ? "fill-gold" : "fill-gold/20"} />
        ))}
        <path d={outline} strokeWidth="2.2" className="stroke-foreground/70" />
        <path d={outline} strokeWidth="1" transform="translate(1.5 -1.5)" className="stroke-foreground/30" />
        {/* The learner, with something to say */}
        <g strokeWidth="2.4" className="stroke-foreground">
          <path d={`M${x} ${y - 48}a7 7 0 1 0 .1 0zM${x} ${y - 34}v18M${x} ${y - 16}l-7 15M${x} ${y - 16}l8 15M${x - 11} ${y - 19}l11-10 11-7`} />
          <path d={`M${x - 46} ${y - 62}h24q4 0 4 4v11q0 4-4 4h-3l1 7-8-7h-14q-4 0-4-4v-11q0-4 4-4zM${x - 43} ${y - 55}h18M${x - 43} ${y - 49}h11`} strokeWidth="1.8" className="stroke-gold" />
        </g>
        {next && (
          <path
            d={`M${flag} ${top(at + 1)}v-40M${flag} ${top(at + 1) - 38}q7-4 12 0t12 0v15q-6 4-12 0t-12 0`}
            strokeWidth="2.2"
            className="stroke-gold"
          />
        )}
      </g>
      {CEFR.map((c, i) => (
        <text
          key={c}
          x={left(i) + STEP / 2}
          y={top(i) + 24}
          textAnchor="middle"
          className={`font-sans text-[15px] ${i === at ? "fill-ink font-bold" : i < at ? "fill-foreground/80" : "fill-foreground/60"}`}
        >
          {c}
        </text>
      ))}
    </svg>
  );
}
