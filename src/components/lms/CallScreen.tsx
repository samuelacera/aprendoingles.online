import type { SanityPracticeBrief } from "@/sanity/queries";
import CallStance from "./CallStance";
import CallSteps from "./CallSteps";

export interface Suggestion {
  en: string;
  es: string;
}

export type Line = { id: number; who: "me" | "them"; text: string };

interface Props {
  practice: SanityPracticeBrief;
  speaking: boolean;
  remaining: number;
  /** AI cost so far, already formatted; null = not shown. */
  cost: string | null;
  noun: string;
  endLabel: string;
  done: ReadonlySet<number>;
  guided: boolean;
  hints: Suggestion[];
  hintsLoading: boolean;
  /** Lesson expressions not used yet. */
  pending: string[];
  lines: Line[];
  onEnd: () => void;
}

/**
 * What the learner has in front of them during the call. On a computer, all
 * of it at once: their position on top, the steps with their data on the left
 * and what to say on the right. On a phone, in one column: steps, ideas,
 * position, transcript.
 */
export default function CallScreen({
  practice,
  speaking,
  remaining,
  cost,
  noun,
  endLabel,
  done,
  guided,
  hints,
  hintsLoading,
  pending,
  lines,
  onEnd,
}: Props) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold ${
            speaking ? "ring-4 ring-gold/40 animate-pulse" : ""
          }`}
          aria-hidden
        >
          {practice.inPerson ? <MicIcon /> : <PhoneIcon />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">
            {practice.characterName}
            <span className="font-normal text-foreground/60 max-sm:hidden"> · {practice.characterRole}</span>
          </p>
          <p className="text-sm text-foreground/60">{speaking ? "Está hablando…" : "Te escucha"}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
          {cost && (
            <p
              className="rounded-full border border-gold/40 px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-gold max-sm:order-2"
              aria-label={`Coste de IA de esta ${noun}`}
            >
              IA: {cost}
            </p>
          )}
          <p className={`font-mono text-lg tabular-nums ${remaining < 30 ? "text-red-500" : "text-foreground/70"}`}>
            {formatClock(remaining)}
          </p>
          <button
            type="button"
            onClick={onEnd}
            className="rounded-full bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700 max-sm:hidden"
          >
            {endLabel}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 lg:grid lg:grid-cols-2 lg:items-start">
        <div className="order-3 empty:hidden lg:order-none lg:col-span-2">
          <CallStance stance={practice.stance} />
        </div>

        <div className="order-1 rounded-xl border border-gold/40 bg-gold/5 p-3 sm:p-4 lg:order-none">
          <p className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">Tu misión</span>
            {practice.steps.length > 0 && (
              <span className="text-sm font-semibold tabular-nums" role="status">
                {done.size} de {practice.steps.length} pasos
              </span>
            )}
          </p>
          {practice.steps.length > 0 ? (
            <div className="mt-2">
              {/* Without data yet, the situation is all the learner has. */}
              {practice.notes.length === 0 && <p className="mb-2 text-sm text-foreground/70">{practice.brief}</p>}
              <CallSteps steps={practice.steps} notes={practice.notes} done={done} />
              {done.size >= practice.steps.length && (
                <p className="mt-2 text-sm font-semibold text-gold">Ya lo tienes todo. Despídete cuando quieras.</p>
              )}
            </div>
          ) : (
            <p className="mt-1 text-base font-semibold">{practice.mission}</p>
          )}
        </div>

        {/* On a phone its two boxes join the column above. */}
        <div className="contents lg:block lg:space-y-4">
          {guided && (
            <div className="order-2 rounded-xl border border-gold/30 bg-gold/5 p-3 sm:p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                Ideas para responder
                {hintsLoading && (
                  <span
                    className="h-3 w-3 animate-spin rounded-full border-2 border-gold/30 border-t-gold"
                    aria-label="Pensando ideas"
                  />
                )}
              </p>
              {hints.length === 0 ? (
                <p className="mt-2 text-sm text-foreground/50">Preparando ideas…</p>
              ) : (
                <ol className={`mt-2 space-y-2 transition-opacity ${hintsLoading ? "opacity-50" : ""}`}>
                  {hints.map((h) => (
                    <li key={h.en} className="rounded-lg bg-surface px-3 py-2">
                      <p className="font-semibold leading-snug">{h.en}</p>
                      <p className="text-xs text-foreground/50">{h.es}</p>
                    </li>
                  ))}
                </ol>
              )}
              {pending.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-foreground/50">Expresiones que aún no has usado:</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {pending.map((p) => (
                      <li key={p} className="rounded-full border border-line px-2.5 py-0.5 text-xs">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* column-reverse keeps the scroll at the latest line. */}
          <div className="order-4 flex max-h-40 min-h-20 flex-col-reverse overflow-y-auto rounded-xl border border-line bg-surface-2 p-4 lg:max-h-52">
            <div className="space-y-2" aria-live="polite">
              {lines.length === 0 && <p className="text-sm text-foreground/40">La conversación aparecerá aquí…</p>}
              {lines.map((l) => (
                <p key={l.id} className={`text-sm ${l.who === "me" ? "text-foreground" : "text-foreground/60"}`}>
                  <span className="font-semibold">{l.who === "me" ? "Tú" : practice.characterName}:</span> {l.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-30 -mx-4 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur sm:hidden">
        <button
          type="button"
          onClick={onEnd}
          className="w-full rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          {endLabel}
        </button>
      </div>
    </div>
  );
}

function formatClock(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" />
    </svg>
  );
}
