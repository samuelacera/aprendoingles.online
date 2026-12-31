"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SketchIconName } from "@/components/SketchIcon";
import { DoneMark } from "@/components/lms/LessonDone";
import { Bubble, Correction, Marked, Panel, ScoreBar, Section } from "@/components/lms/ReportParts";
import { Body, MAIN } from "@/components/lms/StopLayout";
import LevelSteps from "@/components/speaking/LevelSteps";
import { COPY } from "@/lib/course-copy";
import { CEFR } from "@/lib/speaking-report";
import type { Experience, GameReport, GameView, Offer, Outcome } from "@/lib/experiences/types";
import { AudioScene, ClueNote, Portrait, post } from "./parts";

const HEADLINE = ["Se te ha escapado", "Caso resuelto", "Buen trabajo, detective", "Caso cerrado, sin una sola duda"];

/** How it ends: the verdict, the last scene, why it was so and how their English did. */
export default function Ending({ experience, game, outcome, offer, plansOpen, onReport, onAgain }: {
  experience: Experience;
  game: GameView;
  outcome: Outcome;
  /** What another game would cost; null until we know. */
  offer: Offer | null;
  plansOpen: boolean;
  onReport: (report: GameReport) => void;
  /** Starts another game; throws what the server says. */
  onAgain: () => Promise<void>;
}) {
  const who = (id: string) => experience.suspects.find((s) => s.id === id)!;
  const murderer = who(outcome.murderer);
  const accused = who(outcome.accusation.culprit);
  const [again, setAgain] = useState<{ busy: boolean; error?: string }>({ busy: false });

  return (
    <Body className="!max-w-5xl !gap-0 pb-12">
      <header className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
        <Portrait suspect={murderer} alt={murderer.name} className="mx-auto w-40 rounded-2xl border-2 border-gold sm:w-52" />
        <div className="min-w-0 max-sm:text-center">
          <p className="flex gap-1.5 text-gold max-sm:justify-center" role="img" aria-label={`${outcome.stars} de 3 estrellas`}>
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 48 48" className="h-9 w-9" fill={i < outcome.stars ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
                <path d="M24 5l6 12 13 2-10 9 3 14-12-7-12 7 3-14-10-9 13-2z" />
              </svg>
            ))}
          </p>
          <h1 className="mt-3 text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">{HEADLINE[outcome.stars]}</h1>
          <p className="mt-2 text-lg text-foreground/80">
            {outcome.solved ? (
              <>Fue <strong lang="en">{murderer.name}</strong>, y lo has visto venir.</>
            ) : (
              <>Has acusado a <span lang="en">{accused.name}</span>, pero fue <strong lang="en">{murderer.name}</strong>.</>
            )}
          </p>
          {outcome.solved && (
            <ul className="mt-3 flex flex-wrap gap-2 max-sm:justify-center">
              {([["Quién", true], ["Por qué", outcome.motiveRight], ["Qué le delata", outcome.proofRight]] as const).map(([label, ok]) => (
                <li key={label} className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[15px] ${ok ? "border-gold bg-gold/10 font-medium" : "border-dashed border-foreground/30 text-foreground/60"}`}>
                  {ok && <DoneMark label="Acertado" className="h-4 w-4" />}
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>
      {outcome.notes.map((n) => <p key={n} className="mt-4 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">{n}</p>)}

      <Section icon="headphones" title="La última escena">
        {outcome.ending.audio && (
          <AudioScene src={outcome.ending.audio} label="Escucha cómo acaba">
            {/* eslint-disable-next-line @next/next/no-img-element -- optimised file */}
            <img src={experience.image} alt="" width={1280} height={720} className="aspect-[5/2] w-full object-cover opacity-80 max-sm:aspect-video" />
          </AudioScene>
        )}
        <details className="mt-2" open={!outcome.ending.audio}>
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-gold">Leer la escena</summary>
          <div lang="en" className="space-y-2.5 rounded-xl border border-line bg-surface p-4 leading-relaxed">
            {outcome.ending.lines.map((l) => (
              <p key={l.text}>{l.who !== "Narrator" && <strong>{l.who}: </strong>}{l.who === "Narrator" ? <em>{l.text}</em> : l.text}</p>
            ))}
          </div>
        </details>
      </Section>

      <Section icon="link" title="Cómo encajaba todo">
        <ol>
          {outcome.explanation.map((e, i) => (
            <li key={e.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < outcome.explanation.length - 1 && <span aria-hidden="true" className="absolute left-5 top-8 h-full w-0.5 -translate-x-1/2 bg-gold/50" />}
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-background font-display text-lg font-bold text-gold">{i + 1}</span>
              <div className="min-w-0 pt-1">
                <p className="font-semibold"><span lang="en">{e.title}</span> {!e.found && <span className="ml-1 text-sm font-normal text-foreground/60">· no la tenías</span>}</p>
                <p className="mt-0.5 leading-relaxed text-foreground/80">{e.es}</p>
              </div>
            </li>
          ))}
        </ol>
        <h3 className="mt-7 font-semibold">Los otros tres también escondían algo</h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {outcome.innocents.map((x) => (
            <li key={x.suspect} className="flex gap-3 rounded-xl border border-line bg-surface p-3.5">
              <Portrait suspect={who(x.suspect)} className="h-14 w-14 shrink-0 rounded-full" />
              <div className="min-w-0">
                <p lang="en" className="font-semibold leading-tight">{who(x.suspect).name}</p>
                <p className="mt-1 text-[15px] leading-snug text-foreground/75">{x.es}</p>
              </div>
            </li>
          ))}
        </ul>
        {outcome.missed.length > 0 && (
          <details className="mt-3">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-gold">
              {outcome.missed.length === 1 ? "Ver la pista que se te escapó" : `Ver las ${outcome.missed.length} pistas que se te escaparon`}
            </summary>
            <div className="mt-1 grid gap-3 sm:grid-cols-2">{outcome.missed.map((c) => <ClueNote key={c.id} clue={c} />)}</div>
          </details>
        )}
      </Section>

      <Report key={game.id} game={game} onReport={onReport} />

      <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        <Link href="/cursos" className={MAIN}>Seguir con un curso</Link>
        {(offer === "gift" || offer === "minutes") && <button
          type="button"
          disabled={again.busy}
          onClick={async () => {
            setAgain({ busy: true });
            try {
              await onAgain();
            } catch (e) {
              setAgain({ busy: false, error: e instanceof Error ? e.message : "No se ha podido empezar." });
            }
          }}
          className="min-h-11 rounded-lg border border-line px-6 py-3 font-semibold transition-colors hover:border-gold disabled:opacity-50"
        >
          {offer === "minutes" ? "Jugar otra vez, con tus minutos" : "Jugar otra vez"}
        </button>}
        {(offer === "pro" || offer === "topup") && plansOpen && (
          <Link href="/precios" className="py-3 text-center font-semibold text-gold hover:underline">Jugar otra vez con el plan Pro</Link>
        )}
      </div>
      {again.error && (
        <p role="alert" className="mt-3 text-[15px]">
          {again.error}
        </p>
      )}
    </Body>
  );
}

const SCORES: { key: keyof GameReport["scores"]; icon: SketchIconName }[] = [
  { key: "fluency", icon: "chat" },
  { key: "grammar", icon: "exercise" },
  { key: "vocabulary", icon: "words" },
  { key: "clarity", icon: "headphones" },
];

/** How they spoke: written once, the first time they get here. */
function Report({ game, onReport }: { game: GameView; onReport: (report: GameReport) => void }) {
  const [failed, setFailed] = useState(false);
  const report = game.report;
  const save = useRef(onReport);
  useEffect(() => {
    save.current = onReport;
  }, [onReport]);

  useEffect(() => {
    if (report || failed) return;
    let alive = true;
    (async () => {
      // One request writes it (up to a minute); a second tab just waits.
      for (let i = 0, errors = 0; i < 40 && alive; i++) {
        try {
          const { report: ready } = await post<{ report: GameReport | null }>(`games/${game.id}/report`);
          if (!alive) return;
          if (ready) return save.current(ready);
        } catch (e) {
          console.error("[experiences]", e);
          if (++errors > 1) break;
        }
        await new Promise((r) => setTimeout(r, 4000));
      }
      if (alive) setFailed(true);
    })();
    return () => {
      alive = false;
    };
  }, [game.id, report, failed]);

  const t = COPY.es;
  if (!report) {
    return (
      <Section icon="chart" title="Tu inglés">
        <div role="status" className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
          {failed ? (
            <p>
              Tu informe está tardando más de la cuenta. Tus conversaciones están guardadas.{" "}
              <button type="button" onClick={() => setFailed(false)} className="font-semibold text-gold underline">Volver a intentarlo</button>
            </p>
          ) : (
            <>
              <span className="h-6 w-6 shrink-0 animate-spin rounded-full border-[3px] border-gold/30 border-t-gold" aria-hidden="true" />
              <p>Repasando cómo has preguntado en los cuatro interrogatorios. Tarda menos de un minuto.</p>
            </>
          )}
        </div>
      </Section>
    );
  }

  const [top, ...more] = report.corrections;
  return (
    <>
      <Section icon="chart" title={`Tu inglés: nivel ${report.cefr} en este caso`}>
        <div className="grid gap-x-10 gap-y-6 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
          <LevelSteps level={report.cefr} next={CEFR[CEFR.indexOf(report.cefr) + 1] ?? null} label={t.report.ladder(report.cefr)} className="mx-auto w-full max-w-sm pt-4" />
          <div>
            <p className="leading-relaxed text-foreground/85"><Marked>{report.summary}</Marked></p>
            <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {SCORES.map(({ key, icon }) => <ScoreBar key={key} icon={icon} label={t.report.scores[key]} value={report.scores[key]} />)}
            </ul>
          </div>
          <p className="border-t border-line pt-5 text-foreground/80 lg:col-span-2"><Marked>{report.level_note}</Marked></p>
        </div>
      </Section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {report.best_question && (
          <Panel icon="star" title="Tu mejor pregunta" className="border-line bg-surface">
            <Bubble tone="gold">{report.best_question.said}</Bubble>
            <p className="mt-2 text-foreground/75"><Marked>{report.best_question.why}</Marked></p>
          </Panel>
        )}
        <Panel icon="target" title="Para la próxima" className="border-gold/30 bg-gold/10">
          <p className="leading-relaxed"><Marked>{report.next_focus}</Marked></p>
        </Panel>
      </div>

      <div className="grid gap-x-6 lg:grid-cols-2 lg:items-start">
        {top && (
          <Section icon="exercise" title={t.report.topFix}>
            <ul><Correction t={t} c={top} /></ul>
            {more.length > 0 && (
              <details className="mt-2">
                <summary className="cursor-pointer py-2 text-sm font-semibold text-gold">{t.report.moreFixes(more.length)}</summary>
                <ul className="mt-2 space-y-3">{more.map((c) => <Correction key={c.said} t={t} c={c} />)}</ul>
              </details>
            )}
          </Section>
        )}
        {report.strengths.length > 0 && (
          <Section icon="star" title={t.report.strengths}>
            <ul className="space-y-3">
              {report.strengths.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                  <DoneMark label="" className="mt-0.5 h-5 w-5" />
                  <span className="min-w-0"><Marked>{s}</Marked></span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </>
  );
}
