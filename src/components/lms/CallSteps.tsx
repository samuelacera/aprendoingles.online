/**
 * The learner's to-do list for a call: the same steps the report grades.
 * Before calling, a numbered plan; during the call, `done` ticks them off and
 * the first one left is highlighted.
 */
export default function CallSteps({ steps, done }: { steps: string[]; done?: ReadonlySet<number> }) {
  const next = done ? steps.findIndex((_, i) => !done.has(i)) : -1;
  return (
    <ol className={done ? "space-y-1" : "space-y-2"}>
      {steps.map((s, i) => {
        const ok = done?.has(i);
        const now = i === next;
        return (
          <li
            key={s}
            aria-current={now ? "step" : undefined}
            className={`flex items-start gap-2.5 ${
              done ? `rounded-lg border px-2 py-1 sm:py-1.5 ${now ? "border-gold bg-gold/15" : "border-transparent"}` : ""
            }`}
          >
            <span
              aria-hidden
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                ok ? "border-green-600 bg-green-600 text-white" : now ? "border-gold bg-gold text-ink" : "border-gold/60 text-gold"
              }`}
            >
              {ok ? "✓" : i + 1}
            </span>
            <span
              className={`min-w-0 text-[15px] leading-snug sm:text-base ${
                ok ? "text-foreground/50 line-through max-sm:truncate" : now ? "font-semibold" : ""
              }`}
            >
              {ok && <span className="sr-only">Hecho: </span>}
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
