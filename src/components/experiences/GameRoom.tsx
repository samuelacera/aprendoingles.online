"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SketchIcon from "@/components/SketchIcon";
import PathStop from "@/components/lms/PathStop";
import { Action, MAIN } from "@/components/lms/StopLayout";
import type { Experience, GameView, Offer } from "@/lib/experiences/types";
import Accusation from "./Accusation";
import CaseFile from "./CaseFile";
import Ending from "./Ending";
import Interview from "./Interview";
import Notebook from "./Notebook";
import { post } from "./parts";

const CASE = "caso";
const NOTEBOOK = "libreta";
const ACCUSE = "acusacion";
const END = "desenlace";

const OFFER: Record<Offer, { text: string; plans?: boolean }> = {
  gift: { text: "Esta partida es gratis." },
  minutes: { text: "Usa minutos de tu plan: 16 como mucho." },
  full: { text: "Hoy ya se han repartido todas las partidas gratis. Vuelve mañana: la tuya te espera." },
  pro: { text: "Ya has jugado tu partida gratis.", plans: true },
  topup: { text: "Te has quedado sin minutos para otra partida.", plans: true },
};

/**
 * A game, one screen high, like a lesson: the case on the left (the scene, the
 * suspects, the notebook, the accusation) and what they are at on the right.
 */
export default function GameRoom({ experience, initialGame, initialOffer, plansOpen }: { experience: Experience; initialGame: GameView | null; initialOffer: Offer; plansOpen: boolean }) {
  const { suspects } = experience;
  const [game, setGame] = useState(initialGame);
  const [offer, setOffer] = useState<Offer | null>(initialOffer);
  const [guided, setGuided] = useState(true);
  const [menu, setMenu] = useState(false);
  const [moved, setMoved] = useState(false);

  const isDone = (id: string) => game?.interviews[id].state === "done";
  const pending = suspects.find((s) => !isDone(s.id));
  const [view, setView] = useState<string>(() => {
    if (!initialGame) return CASE;
    if (initialGame.outcome) return END;
    // An interrogation left open comes first: it closes itself on that screen.
    const state = (id: string) => initialGame.interviews[id].state;
    const open = suspects.find((s) => state(s.id) === "open");
    if (!open && suspects.every((s) => state(s.id) === "todo")) return CASE;
    return (open ?? suspects.find((s) => state(s.id) === "todo"))?.id ?? NOTEBOOK;
  });

  const panel = useRef<HTMLDivElement>(null);
  const go = useCallback((to: string) => {
    setView(to);
    setMenu(false);
    setMoved(true);
  }, []);
  useEffect(() => {
    if (!moved) return;
    panel.current?.scrollTo(0, 0);
    panel.current?.focus({ preventScroll: true });
  }, [view, moved]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const open = useCallback(async () => {
    const { game: started } = await post<{ game: GameView }>(`${experience.slug}/game`);
    setGame(started);
    return started;
  }, [experience.slug]);

  const suspect = suspects.find((s) => s.id === view);
  const over = !!game?.outcome;
  const interviewed = suspects.filter((s) => isDone(s.id)).length;
  const found = (id: string) => game?.clues.filter((c) => c.suspect === id).length ?? 0;
  /** Whether they can start talking to somebody right now. */
  const blocked = !game && offer !== "gift" && offer !== "minutes";
  const terms = offer && OFFER[offer];
  const toPlans = !!terms?.plans && plansOpen;

  const next = over
    ? { label: "Ver el desenlace", go: () => go(END) }
    : pending
      ? { label: `Ir a por ${pending.name}`, go: () => go(pending.id) }
      : { label: "Hacer mi acusación", go: () => go(ACCUSE) };

  const heading = suspect ? `Sospechoso ${suspects.indexOf(suspect) + 1} de ${suspects.length}` : { [CASE]: "El caso", [NOTEBOOK]: "Tu libreta", [ACCUSE]: "Tu acusación", [END]: "Desenlace" }[view];

  return (
    <div data-lesson-room className="flex h-[calc(100dvh-4rem-1px)] min-h-[26rem]">
      <aside
        data-lesson-side
        id="camino"
        aria-label="El caso, paso a paso"
        className={`w-full shrink-0 flex-col overflow-y-auto overscroll-contain bg-background px-5 pb-5 pt-5 lg:flex lg:w-[19rem] lg:border-r lg:border-line ${
          menu ? "flex max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:top-16 max-lg:z-40" : "hidden"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <Link href={`/experiencias/${experience.slug}`} className="text-sm text-foreground/60 transition-colors hover:text-gold">‹ Experiencias</Link>
          <button type="button" onClick={() => setMenu(false)} aria-label="Cerrar" className="-mr-2 -mt-2 flex h-11 w-11 items-center justify-center text-foreground/70 lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <h1 lang="en" className="mt-3 font-display text-2xl font-semibold leading-tight">{experience.title}</h1>
        <p className="mt-1 text-[13px] text-foreground/60">
          {over ? "Caso cerrado" : interviewed ? `${interviewed} de ${suspects.length} interrogados` : `Inglés ${experience.level} · unos ${experience.minutes} minutos`}
        </p>

        <ol className="mt-4">
          <PathStop icon="book" label="El caso" now={view === CASE} done={!!game} doneLabel="Leído" onSelect={() => go(CASE)} />
          {suspects.map((s) => (
            <PathStop
              key={s.id}
              icon="mic"
              photo={s.photo}
              label={s.name}
              meta={isDone(s.id) ? `${found(s.id)} de ${game!.totals[s.id]} pistas` : s.role}
              now={view === s.id}
              done={isDone(s.id)}
              doneLabel="Interrogado"
              onSelect={() => go(s.id)}
            />
          ))}
          <PathStop
            icon={over ? "flag" : pending ? "lock" : "target"}
            label={over ? "El desenlace" : "Tu acusación"}
            meta={over ? undefined : pending ? "Cuando hables con los cuatro" : "Ya puedes acusar"}
            now={view === ACCUSE || view === END}
            done={over}
            doneLabel="Hecha"
            last
            onSelect={() => go(over ? END : ACCUSE)}
          />
        </ol>

        <div className="mt-4 border-t border-line pt-2">
          <button
            type="button"
            onClick={() => go(NOTEBOOK)}
            aria-current={view === NOTEBOOK ? "page" : undefined}
            className={`flex min-h-11 w-full items-center gap-3 text-left text-[15px] transition-colors hover:text-gold ${view === NOTEBOOK ? "font-semibold text-gold" : "text-foreground/80"}`}
          >
            <SketchIcon name="doc" className="h-6 w-6" />
            <span className="flex-1">Tu libreta</span>
            {!!game?.clues.length && <span className="text-[13px] text-foreground/60">{game.clues.length} {game.clues.length === 1 ? "pista" : "pistas"}</span>}
          </button>
        </div>
        <p className="mt-auto flex gap-4 pt-4 text-xs text-foreground/50">
          <Link href="/aviso-legal" className="hover:text-gold">Aviso legal</Link>
          <Link href="/privacidad" className="hover:text-gold">Privacidad</Link>
          <Link href="/cookies" className="hover:text-gold">Cookies</Link>
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div data-lesson-top className="flex h-12 shrink-0 items-center gap-4 border-b border-line px-4 sm:px-8">
          <button type="button" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="camino" className="-ml-1 flex h-11 items-center gap-2 text-sm font-semibold text-gold lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 5v14M6 5h.01M6 12h.01M6 19h.01M11 5h8M11 12h8M11 19h8" /></svg>
            Sospechosos
          </button>
          <p className="text-sm text-foreground/60">{heading}</p>
          {view !== NOTEBOOK && !!game?.clues.length && (
            <button type="button" onClick={() => go(NOTEBOOK)} className="ml-auto flex h-11 items-center gap-1.5 text-sm font-semibold text-gold lg:hidden">
              <SketchIcon name="doc" className="h-5 w-5" /> Libreta
            </button>
          )}
        </div>

        <div ref={panel} data-stop-scroll tabIndex={-1} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain outline-none">
          {view === CASE && (
            <>
              <CaseFile experience={experience} />
              <Action
                message={
                  game ? null : (
                    <span className="text-foreground/70">
                      {terms?.text} {toPlans && <Link href="/precios" className="font-semibold text-gold underline">Ver planes</Link>}
                    </span>
                  )
                }
              >
                <button type="button" onClick={next.go} disabled={blocked} className={MAIN}>{game ? next.label : "Conocer a los sospechosos"}</button>
              </Action>
            </>
          )}
          {suspect && !blocked && (
            <Interview
              key={suspect.id}
              suspect={suspect}
              game={game}
              guided={guided}
              setGuided={setGuided}
              ensureGame={async () => game ?? open()}
              onGame={setGame}
              next={next}
              plansOpen={plansOpen}
            />
          )}
          {suspect && blocked && (
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-start gap-4 px-4 py-6 sm:px-8">
              <SketchIcon name="clock" className="h-14 w-14 text-gold" />
              <p className="max-w-xl text-lg">{terms?.text}</p>
              {toPlans && <Link href="/precios" className={MAIN}>Ver planes</Link>}
            </div>
          )}
          {view === NOTEBOOK && (
            <>
              <Notebook experience={experience} game={game} />
              <Action><button type="button" onClick={next.go} disabled={blocked} className={MAIN}>{next.label}</button></Action>
            </>
          )}
          {view === ACCUSE &&
            (game && !pending ? (
              <Accusation
                experience={experience}
                game={game}
                onGame={(closed) => {
                  setGame(closed);
                  go(END);
                  // What the next one would cost has just changed.
                  setOffer(null);
                  fetch(`/api/v1/experiences/${experience.slug}/game`, { cache: "no-store" })
                    .then((r) => (r.ok ? r.json() : null))
                    .then((j) => setOffer(j?.offer ?? null))
                    .catch(() => {});
                }}
              />
            ) : (
              <>
                <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-start gap-4 px-4 py-6 sm:px-8">
                  <SketchIcon name="lock" className="h-14 w-14 text-gold" />
                  <h2 className="font-display text-2xl font-semibold">Aún es pronto para acusar</h2>
                  <p className="max-w-xl text-foreground/75">Habla antes con los cuatro. Lo que calla uno lo suele contar otro.</p>
                </div>
                <Action><button type="button" onClick={next.go} disabled={blocked} className={MAIN}>{next.label}</button></Action>
              </>
            ))}
          {view === END && game?.outcome && (
            <Ending
              experience={experience}
              game={game}
              outcome={game.outcome}
              offer={offer}
              plansOpen={plansOpen}
              onReport={(report) => setGame((g) => (g ? { ...g, report } : g))}
              onAgain={async () => {
                await open();
                go(CASE);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
