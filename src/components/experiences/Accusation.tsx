"use client";

import { useState } from "react";
import { Action, Body, MAIN, Title } from "@/components/lms/StopLayout";
import type { Clue, Experience, GameView } from "@/lib/experiences/types";
import { ClueNote, KIND, Portrait, post } from "./parts";

const STEPS = ["Quién ha sido", "Por qué", "Qué le delata"];

/** Name, motive and proof, picked from their own notebook. Only once: it closes the case. */
export default function Accusation({ experience, game, onGame }: { experience: Experience; game: GameView; onGame: (game: GameView) => void }) {
  const [step, setStep] = useState(0);
  const [culprit, setCulprit] = useState<string | null>(null);
  /** undefined = not answered yet; null = "I'm not sure". */
  const [motive, setMotive] = useState<string | null | undefined>();
  const [proof, setProof] = useState<string | null | undefined>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const suspect = experience.suspects.find((s) => s.id === culprit);
  const answered = [culprit !== null, motive !== undefined, proof !== undefined];

  async function send() {
    setBusy(true);
    setError(null);
    try {
      onGame((await post<{ game: GameView }>(`games/${game.id}/accuse`, { culprit, motive: motive ?? null, proof: proof ?? null })).game);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se ha podido enviar.");
      setBusy(false);
    }
  }

  return (
    <>
      <Body className="!max-w-5xl">
        <ol className="flex gap-2">
          {STEPS.map((label, i) => (
            <li key={label} className="flex-1">
              <button
                type="button"
                aria-current={step === i ? "step" : undefined}
                disabled={i > 0 && !answered[i - 1]}
                onClick={() => setStep(i)}
                className={`min-h-11 w-full border-b-2 px-1 text-left text-[15px] transition-colors enabled:hover:text-gold ${step === i ? "border-gold font-semibold" : answered[i] ? "border-gold/40 text-foreground/70" : "border-line text-foreground/60"}`}
              >
                {i + 1}. {label}
              </button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <fieldset>
            <legend><Title>¿A quién acusas?</Title></legend>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {experience.suspects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={culprit === s.id}
                  onClick={() => setCulprit(s.id)}
                  className={`overflow-hidden rounded-2xl border-2 text-left transition ${culprit === s.id ? "border-gold ring-4 ring-gold/25" : `border-line hover:border-gold ${culprit ? "opacity-60" : ""}`}`}
                >
                  <Portrait suspect={s} className="w-full" />
                  <span className="block p-3">
                    <span lang="en" className="block font-semibold leading-tight">{s.name}</span>
                    <span lang="en" className="text-sm text-foreground/60">{s.role}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {step === 1 && (
          <Pick
            key="motive"
            title={`¿Por qué lo haría ${suspect?.name}?`}
            hint="Elige en tu libreta la pista que explica el motivo."
            clues={game.clues}
            value={motive}
            onPick={setMotive}
          />
        )}
        {step === 2 && (
          <Pick
            key="proof"
            title={`¿Qué demuestra que ${suspect?.name} miente?`}
            hint="Busca la pista que no encaja con lo que cuenta."
            clues={game.clues}
            value={proof}
            onPick={setProof}
          />
        )}
        {error && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">{error}</p>}
      </Body>
      <Action message={step === 2 ? <span className="text-foreground/70">Solo puedes acusar una vez.</span> : null}>
        {step < 2 ? (
          <button type="button" disabled={!answered[step]} onClick={() => setStep(step + 1)} className={MAIN}>Seguir</button>
        ) : (
          <button type="button" disabled={!answered.every(Boolean) || busy} onClick={send} className={MAIN}>
            {busy ? "Reuniendo a todos…" : `Acusar a ${suspect?.name}`}
          </button>
        )}
      </Action>
    </>
  );
}

function Pick({ title, hint, clues, value, onPick }: { title: string; hint: string; clues: Clue[]; value: string | null | undefined; onPick: (id: string | null) => void }) {
  const look = (on: boolean) => `rounded-xl border-2 text-left transition-colors ${on ? "border-gold bg-gold/10" : "border-transparent hover:border-gold/50"}`;
  return (
    <fieldset>
      <legend><Title>{title}</Title></legend>
      <p className="mt-1 text-foreground/60">{hint}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {[...clues].sort((a, b) => Object.keys(KIND).indexOf(b.kind) - Object.keys(KIND).indexOf(a.kind)).map((c) => (
          <button key={c.id} type="button" aria-pressed={value === c.id} onClick={() => onPick(c.id)} className={look(value === c.id)}>
            <ClueNote clue={c} />
          </button>
        ))}
        <button type="button" aria-pressed={value === null} onClick={() => onPick(null)} className={look(value === null)}>
          <span className="flex h-full min-h-16 items-center rounded-xl border border-dashed border-foreground/30 px-4 font-medium">No lo tengo claro</span>
        </button>
      </div>
    </fieldset>
  );
}
