"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ConversationProvider, useConversation } from "@elevenlabs/react";
import { MicIcon, type Line, type Suggestion } from "@/components/lms/CallScreen";
import { Action, Body, MAIN, Title } from "@/components/lms/StopLayout";
import SketchIcon from "@/components/SketchIcon";
import type { Clue, GameView, SuspectCard } from "@/lib/experiences/types";
import { ApiError, ClueDots, ClueNote, Portrait, post } from "./parts";

/**
 * One suspect: who they are and what to find out, the interrogation by voice
 * and, once it is over, what came out of it. The server owns the character,
 * the clues and the rules; this only drives the conversation.
 */

interface Props {
  suspect: SuspectCard;
  /** Null until they open the case. */
  game: GameView | null;
  guided: boolean;
  setGuided: (guided: boolean) => void;
  /** The open game, or a new one. */
  ensureGame: () => Promise<GameView>;
  onGame: (game: GameView) => void;
  next: { label: string; go: () => void };
  /** Pro is on sale: there is somewhere to send them. */
  plansOpen: boolean;
}

type Stage = "brief" | "connecting" | "live" | "closing";

const CLOSE_EVERY_MS = 2000;
/** ElevenLabs takes a few seconds; an unfinished one from another visit, up to the whole conversation. */
const CLOSE_TRIES = 45;

export default function Interview(props: Props) {
  return (
    <ConversationProvider>
      <InterviewInner {...props} />
    </ConversationProvider>
  );
}

function InterviewInner({ suspect, game, guided, setGuided, ensureGame, onGame, next, plansOpen }: Props) {
  const interview = game?.interviews[suspect.id];
  const [stage, setStage] = useState<Stage>(interview?.state === "open" ? "closing" : "brief");
  const [error, setError] = useState<{ text: string; plans?: boolean } | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [ideas, setIdeas] = useState<Suggestion[]>([]);
  const [thinking, setThinking] = useState(false);
  /** Heard in this conversation, the newest first. */
  const [heard, setHeard] = useState<Clue[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [maxSeconds, setMaxSeconds] = useState(240);

  const callId = useRef<string | null>(interview?.state === "open" ? interview.callId : null);
  const conversationId = useRef<string | null>(null);
  const startedAt = useRef(0);
  const lineId = useRef(0);
  const allLines = useRef<Line[]>([]);
  const seq = useRef(0);
  const alive = useRef(true);
  const first = suspect.name.replace(/^Dr /, "").split(" ")[0];

  /** After each answer: which clues have come out and, if they want them, what to ask now. */
  const listen = useCallback(async () => {
    const id = callId.current;
    if (!id) return;
    const mine = ++seq.current;
    setThinking(true);
    try {
      const j = await post<{ clues: Clue[]; suggestions: Suggestion[] }>(`calls/${id}/hint`, {
        lines: allLines.current.map(({ who, text }) => ({ who, text })),
      });
      if (!alive.current || id !== callId.current) return;
      setHeard((h) => [...j.clues.filter((c) => !h.some((x) => x.id === c.id)), ...h]);
      if (mine === seq.current && j.suggestions.length) setIdeas(j.suggestions);
    } catch {
      // A missed idea is not worth an error in the middle of a conversation.
    } finally {
      if (mine === seq.current && alive.current) setThinking(false);
    }
  }, []);

  /** Waits for the transcript; the clues in it are the ones that count. */
  const close = useCallback(async () => {
    const id = callId.current;
    if (!id) return setStage("brief");
    setStage("closing");
    for (let i = 0; i < CLOSE_TRIES && alive.current; i++) {
      try {
        const { game: closed } = await post<{ game: GameView | null }>(`calls/${id}/complete`, { conversationId: conversationId.current });
        if (!alive.current) return;
        if (closed) {
          callId.current = null;
          setStage("brief");
          if (closed.interviews[suspect.id].state === "todo") {
            setError({ text: `La conversación con ${first} se ha cortado muy pronto, así que no cuenta. Puedes volver a entrar.` });
          }
          return onGame(closed);
        }
      } catch (e) {
        console.error("[experiences]", e);
        // A rule won't change by asking again; the network might.
        if (e instanceof ApiError && e.status >= 400 && e.status < 500) break;
      }
      await new Promise((r) => setTimeout(r, CLOSE_EVERY_MS));
    }
    if (!alive.current) return;
    setStage("brief");
    setError({ text: "Lo que ha dicho está guardado, pero tarda en llegar. Recarga la página en un minuto." });
  }, [first, onGame, suspect.id]);

  // Set back to true on mount: React in dev mounts, unmounts and mounts again.
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // They left in the middle of it (closed the tab): finish closing it now.
  useEffect(() => {
    if (!callId.current) return;
    const t = setTimeout(close, 0);
    return () => clearTimeout(t);
  }, [close]);

  const conv = useConversation({
    onConnect: ({ conversationId: cid }) => {
      conversationId.current = cid;
      startedAt.current = Date.now();
      setStage("live");
    },
    onDisconnect: () => {
      if (!alive.current) return;
      if (conversationId.current) return void close();
      // It never got to connect: nothing has been used up.
      setError({ text: "No se ha podido conectar. Comprueba tu conexión y vuelve a entrar." });
      setStage("brief");
    },
    onError: (message) => console.error("[experiences]", message),
    onMessage: ({ message, role }) => {
      // Expressive voices leave tags like "[slow]" in the text.
      const text = message?.replace(/\[[a-z][a-z ]{0,24}\]\s*/gi, "").trim();
      if (!text || text === "...") return;
      const line: Line = { id: lineId.current++, who: role === "user" ? "me" : "them", text };
      allLines.current = [...allLines.current, line];
      setLines(allLines.current.slice(-8));
      if (line.who === "them") listen();
    },
  });
  const convRef = useRef(conv);
  useEffect(() => {
    convRef.current = conv;
  }, [conv]);
  useEffect(
    () => () => {
      try {
        convRef.current.endSession();
      } catch {}
    },
    [],
  );

  // The interrogation takes the whole width, like the calls of the lessons.
  useEffect(() => {
    if (stage !== "live") return;
    document.documentElement.classList.add("in-call");
    const t = setInterval(() => setSeconds(Math.round((Date.now() - startedAt.current) / 1000)), 500);
    return () => {
      clearInterval(t);
      document.documentElement.classList.remove("in-call");
    };
  }, [stage]);

  async function start() {
    setError(null);
    setLines([]);
    setHeard([]);
    setIdeas(suspect.questions.slice(0, 3));
    setSeconds(0);
    allLines.current = [];
    conversationId.current = null;
    callId.current = null;
    seq.current++;
    setStage("connecting");
    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      mic.getTracks().forEach((t) => t.stop());
    } catch {
      setError({ text: "Necesito permiso para usar el micrófono. Actívalo en el navegador y vuelve a entrar." });
      return setStage("brief");
    }
    try {
      const { id } = await ensureGame();
      const j = await post<{ callId: string; signedUrl: string; dynamicVariables: Record<string, string>; maxSeconds: number }>(
        `games/${id}/calls`,
        { suspect: suspect.id, guided },
      );
      callId.current = j.callId;
      setMaxSeconds(j.maxSeconds);
      conv.startSession({ signedUrl: j.signedUrl, connectionType: "websocket", dynamicVariables: j.dynamicVariables });
    } catch (e) {
      setError({ text: e instanceof Error ? e.message : "No se ha podido empezar.", plans: e instanceof ApiError && e.status === 402 });
      setStage("brief");
    }
  }

  const total = game?.totals[suspect.id];
  const known = (game?.clues ?? []).filter((c) => c.suspect === suspect.id);
  const remaining = Math.max(0, maxSeconds - seconds);

  if (stage === "live") {
    const found = known.length + heard.filter((h) => !known.some((k) => k.id === h.id)).length;
    return (
      <div className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <div className="flex items-center gap-4 lg:block">
            <Portrait
              suspect={suspect}
              className={`w-24 rounded-2xl transition-shadow duration-300 sm:w-32 lg:w-full ${conv.isSpeaking ? "ring-4 ring-gold" : "ring-1 ring-line"}`}
            />
            <div className="min-w-0 flex-1 lg:mt-4 lg:flex lg:items-center lg:justify-between lg:gap-4">
              <div className="min-w-0">
                <p lang="en" className="truncate font-display text-xl font-semibold leading-tight sm:text-2xl">{suspect.name}</p>
                <p className="text-sm text-foreground/60">{conv.isSpeaking ? "Está hablando…" : "Te escucha. Pregunta."}</p>
              </div>
              <div className="flex items-center gap-4 max-lg:mt-1">
                <p className={`font-mono text-2xl tabular-nums ${remaining < 30 ? "text-red-500" : ""}`}>
                  <span className="sr-only">Tiempo que queda: </span>
                  {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
                </p>
                <button type="button" onClick={() => conv.endSession()} className="rounded-full bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 max-sm:hidden">
                  Terminar
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <section className="rounded-2xl border border-gold/40 bg-gold/5 p-4">
              <p className="flex items-center justify-between gap-3 font-semibold">
                <span className="flex items-center gap-2"><SketchIcon name="search" className="h-6 w-6 text-gold" /> Tu libreta</span>
                {total && <ClueDots found={found} total={total} />}
              </p>
              <div aria-live="polite" className="mt-3 grid max-h-56 gap-2 overflow-y-auto sm:grid-cols-2">
                {heard.map((c, i) => <div key={c.id} className={i ? "max-sm:hidden" : ""}><ClueNote clue={c} /></div>)}
              </div>
              {!heard.length && <p className="text-sm text-foreground/60">Lo importante que diga se apunta solo.</p>}
            </section>

            {guided && (
              <section className="rounded-2xl border border-line p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-gold">
                  Si no sabes qué preguntar
                  {thinking && <span className="h-3 w-3 animate-spin rounded-full border-2 border-gold/30 border-t-gold" aria-hidden="true" />}
                </p>
                <ul className="mt-2 grid gap-2">
                  {ideas.map((q) => (
                    <li key={q.en} className="rounded-lg bg-surface px-3 py-2">
                      <p lang="en" className="font-semibold leading-snug">{q.en}</p>
                      <p className="text-[13px] text-foreground/60">{q.es}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* column-reverse keeps the scroll at the latest line. */}
            <section aria-label="Lo que se ha dicho" className="flex max-h-44 min-h-16 flex-col-reverse overflow-y-auto rounded-2xl border border-line bg-surface p-4">
              <div className="space-y-2">
                {!lines.length && <p className="text-sm text-foreground/60">Aquí verás lo que se dice.</p>}
                {lines.map((l) => (
                  <p key={l.id} lang="en" className={`text-[15px] leading-snug ${l.who === "me" ? "text-foreground/60" : ""}`}>
                    <span className="font-semibold">{l.who === "me" ? "You" : first}:</span> {l.text}
                  </p>
                ))}
              </div>
            </section>
          </div>
        </div>
        <div className="sticky bottom-0 -mx-4 mt-4 border-t border-line bg-background/95 px-4 py-3 backdrop-blur sm:hidden">
          <button type="button" onClick={() => conv.endSession()} className="w-full rounded-full bg-red-600 px-6 py-3 font-semibold text-white">
            Terminar el interrogatorio
          </button>
        </div>
      </div>
    );
  }

  const done = interview?.state === "done";
  return (
    <>
      <Body className="!max-w-5xl">
        <div className="grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
          <div className="min-w-0 max-sm:flex max-sm:items-center max-sm:gap-4">
            <Portrait suspect={suspect} className="w-28 rounded-2xl border border-line sm:w-full" />
            <div className="min-w-0 sm:mt-4">
              <h2 lang="en" className="text-balance font-display text-2xl font-semibold leading-tight sm:text-3xl">{suspect.name}</h2>
              <p lang="en" className="text-foreground/60">{suspect.role}, {suspect.age}</p>
            </div>
          </div>

          {done ? (
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Title>Lo que has sacado en claro</Title>
                {total && <ClueDots found={known.length} total={total} />}
              </div>
              <div className="mt-4 grid gap-3">
                {known.map((c) => <ClueNote key={c.id} clue={c} />)}
                {!known.length && <p className="text-foreground/70">No ha soltado prenda. Tendrás que tirar de los demás.</p>}
              </div>
              {total && known.length < total && known.length > 0 && (
                <p className="mt-4 text-foreground/70">Algo se ha callado. A ver qué cuentan los demás.</p>
              )}
            </div>
          ) : (
            <div className="flex min-w-0 flex-col gap-5">
              <div>
                <p lang="en" className="text-lg leading-snug">{suspect.bio}</p>
                <p className="mt-1 text-[15px] text-foreground/60">{suspect.bioEs}</p>
              </div>
              <div className="rounded-xl border border-gold/40 bg-gold/10 p-4">
                <p className="font-semibold">Averigua</p>
                <ul className="mt-2 space-y-1.5">
                  {suspect.ask.map((a) => (
                    <li key={a} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{a}</li>
                  ))}
                </ul>
              </div>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" checked={guided} onChange={(e) => setGuided(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-gold" />
                <span>
                  <span className="block font-medium">Ver ideas de preguntas mientras hablo</span>
                  <span className="block text-sm text-foreground/60">Tres en cada turno, en inglés y con su traducción.</span>
                </span>
              </label>
              <p className="flex items-center gap-3 text-[15px] text-foreground/75">
                <SketchIcon name="clock" className="h-7 w-7 text-gold" />
                Cuatro minutos como mucho, y una sola conversación con {first}.
              </p>
              <p className="text-[13px] text-foreground/60">
                Hablas con un personaje de inteligencia artificial, que procesa y transcribe tu voz.{" "}
                <Link href="/privacidad" target="_blank" className="text-gold underline">Cómo tratamos tus datos</Link>
              </p>
            </div>
          )}
        </div>
        {error && (
          <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[15px]">
            {error.text}{" "}
            {error.plans && plansOpen && <Link href="/precios" className="font-semibold text-gold underline">Ver el plan Pro</Link>}
          </p>
        )}
      </Body>
      <Action message={stage === "closing" ? "Pasando a limpio lo que ha dicho…" : null}>
        {done ? (
          <button type="button" onClick={next.go} className={MAIN}>{next.label}</button>
        ) : (
          <button type="button" onClick={start} disabled={stage !== "brief"} className={`${MAIN} inline-flex items-center justify-center gap-2`}>
            <MicIcon />
            {stage === "connecting" ? "Entrando…" : stage === "closing" ? "Un momento…" : `Interrogar a ${first}`}
          </button>
        )}
      </Action>
    </>
  );
}
