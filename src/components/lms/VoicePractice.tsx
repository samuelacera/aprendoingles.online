"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ConversationProvider, useConversation } from "@elevenlabs/react";
import type { SanityPracticeBrief } from "@/sanity/queries";
import { ANALYSIS_EUR, HINT_EUR, euros, voiceCost } from "@/lib/practice-cost";
import type { PracticeUsage } from "@/lib/practice-usage";
import { PRICES, TOPUP_MINUTES, price } from "@/lib/plans";
import BillingButton from "@/components/billing/BillingButton";
import CallSteps from "./CallSteps";
import { DoneMark } from "./LessonDone";
import { refreshCourseProgress, useCourseProgress } from "./useCourseProgress";
import SpeakButton from "./SpeakButton";

/**
 * "Práctica por voz": a ≤5-minute phone call with the lesson's character
 * (ElevenLabs agent), then a Claude-graded report. The server owns the
 * scenario, the access check and the evaluation; this component only
 * drives the call. Same flow the app will use (API v1).
 */

type Stage = "brief" | "connecting" | "live" | "grading" | "result";

interface Report {
  id: string;
  durationSeconds: number | null;
  overall: number | null;
  goalAchieved: boolean | null;
  cefr: string | null;
  scores: Record<ScoreKey, number> | null;
  feedback: {
    summary: string;
    strengths: string[];
    corrections: { said: string; better: string; why: string }[];
    phrases_used: string[];
    next_focus: string;
    guided?: boolean;
    /** Since 25-12-2026; older sessions don't have them. */
    steps?: Step[];
    level_note?: string;
    must_fix?: string | null;
  } | null;
}

/** One step of the lesson's method, as graded in a session. */
interface Step {
  step: string;
  status: "done" | "almost" | "pending";
  tip: string;
  phrase: string;
}

const STATUS = {
  done: { icon: "✓", color: "text-green-500", sr: "Conseguido: ", fill: "100%" },
  almost: { icon: "◐", color: "text-gold", sr: "A medias: ", fill: "50%" },
  pending: { icon: "○", color: "text-foreground/50", sr: "Pendiente: ", fill: "0%" },
} as const;
const ORDER: Step["status"][] = ["done", "almost", "pending"];

const count = (steps: Step[], status: Step["status"]) => steps.filter((s) => s.status === status).length;
/** A half-done step counts half. */
const points = (steps: Step[]) => count(steps, "done") + count(steps, "almost") / 2;

/** "2 conseguidos, 3 a medias y 1 pendiente" */
function stepsSummary(steps: Step[]) {
  const d = count(steps, "done");
  const a = count(steps, "almost");
  const p = count(steps, "pending");
  const parts = [
    d && `${d} ${d === 1 ? "conseguido" : "conseguidos"}`,
    a && `${a} a medias`,
    p && `${p} ${p === 1 ? "pendiente" : "pendientes"}`,
  ].filter(Boolean) as string[];
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} y ${parts.at(-1)}` : parts[0];
}

interface Suggestion {
  en: string;
  es: string;
}

type Line = { id: number; who: "me" | "them"; text: string };

/** Loose match: did the learner say (most of) this expression? */
function saidIt(expression: string, said: string) {
  const norm = (t: string) =>
    t.toLowerCase().replace(/\.{3}|…/g, " ").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
  const words = norm(expression).split(" ").slice(0, 5).join(" ");
  return words.length > 0 && norm(said).includes(words);
}

interface HistoryItem {
  id: string;
  started_at: string;
  overall_score: number | null;
  goal_achieved: boolean | null;
  guided?: boolean | null;
  steps?: Step[] | null;
}

/** Words for a phone call or for a face-to-face scene (practice.inPerson). */
function wordsFor(inPerson?: boolean) {
  return inPerson
    ? {
        noun: "conversación",
        plural: "conversaciones",
        how: "¿Cómo quieres practicar?",
        leaves: "puede dar por terminada la conversación, como en la vida real.",
        prepare: "Prepárala antes de empezar y aprovéchala.",
        start: "Empezar la conversación",
        again: "Repetir la conversación",
        end: "Terminar",
        theyLeft: "ha terminado la conversación.",
        finished: "Conversación terminada.",
      }
    : {
        noun: "llamada",
        plural: "llamadas",
        how: "¿Cómo quieres llamar?",
        leaves: "puede colgarte, como en la vida real.",
        prepare: "Prepárala antes de marcar y aprovéchala.",
        start: "Llamar ahora",
        again: "Volver a llamar",
        end: "Colgar",
        theyLeft: "ha colgado.",
        finished: "Llamada terminada.",
      };
}

type ScoreKey = "task" | "skill" | "fluency" | "grammar" | "vocabulary" | "clarity";

const SCORE_LABELS: { key: ScoreKey; label: string; group: "skill" | "english" }[] = [
  { key: "task", label: "Misión", group: "skill" },
  { key: "skill", label: "Método", group: "skill" },
  { key: "fluency", label: "Fluidez", group: "english" },
  { key: "grammar", label: "Gramática", group: "english" },
  { key: "vocabulary", label: "Vocabulario", group: "english" },
  { key: "clarity", label: "Claridad", group: "english" },
];

interface Props {
  courseSlug: string;
  lessonSlug: string;
  practice: SanityPracticeBrief;
  /** Shown under the paywall of a locked lesson, for the free call. */
  trial?: boolean;
}

export default function VoicePractice(props: Props) {
  return (
    <ConversationProvider>
      <VoicePracticeInner {...props} />
    </ConversationProvider>
  );
}

function VoicePracticeInner({ courseSlug, lessonSlug, practice, trial }: Props) {
  const w = wordsFor(practice.inPerson);
  const [stage, setStage] = useState<Stage>("brief");
  const lessonDone = useCourseProgress(courseSlug)?.done.has(lessonSlug);
  const [error, setError] = useState<string | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [guided, setGuided] = useState<boolean | null>(null);
  const [hints, setHints] = useState<Suggestion[]>([]);
  /** Steps done so far in this call. Only grows: a tick is never taken back. */
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  const [hintsLoading, setHintsLoading] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [liveGuided, setLiveGuided] = useState(false);
  const [mySpeech, setMySpeech] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [maxSeconds, setMaxSeconds] = useState(300);
  const [hungUpBy, setHungUpBy] = useState<"me" | "them" | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  /** null = no limits to show (Pro closed, or not logged in). */
  const [usage, setUsage] = useState<PracticeUsage | null>(null);
  // With a plan the learner counts minutes: euros would read as an extra charge.
  const showCost = !usage && !trial;

  const sessionId = useRef<string | null>(null);
  const conversationId = useRef<string | null>(null);
  const startedAt = useRef(0);
  const lineId = useRef(0);
  const allLines = useRef<Line[]>([]);
  const guidedCall = useRef(false);
  const hintSeq = useRef(0);
  const section = useRef<HTMLElement>(null);
  const alive = useRef(true);

  const loadHistory = useCallback(async () => {
    const r = await fetch(
      `/api/v1/practice/sessions?courseSlug=${courseSlug}&lessonSlug=${lessonSlug}`,
      { cache: "no-store" },
    ).catch(() => null);
    if (!r?.ok) return;
    const j = await r.json();
    if (!alive.current) return;
    setHistory(j.sessions ?? []);
    setUsage(j.usage ?? null);
    // First call guided by default; after that, the last choice wins.
    setGuided((g) => g ?? (j.sessions ?? []).length === 0);
  }, [courseSlug, lessonSlug]);

  /** Which steps are done and, in modo guiado, 3 options of what to say next. */
  const askHints = useCallback(async () => {
    const id = sessionId.current;
    // In modo libre there is nothing to tick until the learner has spoken.
    if (!id || (!guidedCall.current && !allLines.current.some((l) => l.who === "me"))) return;
    const seq = ++hintSeq.current;
    setHintsLoading(true);
    try {
      const r = await fetch(`/api/v1/practice/sessions/${id}/hint`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: allLines.current.map(({ who, text }) => ({ who, text })) }),
      });
      const j = await r.json();
      if (!r.ok || !alive.current || id !== sessionId.current) return;
      setDone((d) => new Set([...d, ...(j.done ?? [])]));
      // Suggestions: the latest wins.
      if (!guidedCall.current || seq !== hintSeq.current) return;
      setHints(j.suggestions ?? []);
      setHintsUsed((n) => n + 1);
    } catch {
      // A missed suggestion is not worth an error on screen mid-call.
    } finally {
      if (seq === hintSeq.current && alive.current) setHintsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const grade = useCallback(async () => {
    const id = sessionId.current;
    if (!id) return;
    setStage("grading");
    // ElevenLabs closes the transcript a few seconds after hanging up;
    // the evaluation itself takes ~10-20 s. Poll for up to ~2 minutes.
    for (let i = 0; i < 40 && alive.current; i++) {
      try {
        const r = await fetch(`/api/v1/practice/sessions/${id}/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId: conversationId.current }),
        });
        const j = await r.json();
        if (!r.ok) throw new Error(j?.error?.message || "Error al evaluar");
        if (j.ready) {
          if (!alive.current) return;
          setReport(j.session);
          refreshCourseProgress(); // a real call marks the lesson as done
          setStage("result");
          loadHistory();
          return;
        }
      } catch (e) {
        if (!alive.current) return;
        setError(e instanceof Error ? e.message : `No se pudo evaluar la ${practice.inPerson ? "conversación" : "llamada"}.`);
        setStage("brief");
        return;
      }
      await new Promise((res) => setTimeout(res, 3000));
    }
    if (alive.current) {
      setError("La nota está tardando más de la cuenta. Recarga en un minuto: la práctica queda guardada.");
      setStage("brief");
    }
  }, [loadHistory, practice.inPerson]);
  const gradeRef = useRef(grade);
  useEffect(() => {
    gradeRef.current = grade;
  }, [grade]);

  const conv = useConversation({
    onConnect: ({ conversationId: cid }) => {
      conversationId.current = cid;
      startedAt.current = Date.now();
      setStage("live");
      askHints();
    },
    onDisconnect: (d) => {
      if (!alive.current || !conversationId.current) return;
      setHungUpBy(d.reason === "agent" ? "them" : d.reason === "user" ? "me" : null);
      gradeRef.current();
    },
    onError: (message) => {
      console.error("[practice]", message);
      if (alive.current) setError(`Se ha cortado la ${w.noun}. Revisa tu conexión y el micrófono.`);
    },
    onMessage: ({ message, role }) => {
      // Expressive TTS leaves audio tags like "[slow]" in the text.
      const text = message?.replace(/\[[a-z][a-z ]{0,24}\]\s*/gi, "").trim();
      if (!text || text === "...") return;
      const line: Line = { id: lineId.current++, who: role === "user" ? "me" : "them", text };
      allLines.current = [...allLines.current, line];
      setLines(allLines.current.slice(-6));
      if (line.who === "me") setMySpeech((t) => `${t} ${text}`);
      // Suggestions for the reply arrive while the character is still speaking.
      if (line.who === "them") askHints();
    },
  });
  const convRef = useRef(conv);
  useEffect(() => {
    convRef.current = conv;
  }, [conv]);

  // Leaving the page mid-call hangs up. `alive` is set back to true on mount:
  // React (Strict Mode in dev) mounts, unmounts and remounts, and a flag that
  // stayed false would silently skip grading after the call.
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      try {
        convRef.current.endSession();
      } catch {}
    };
  }, []);

  // During the call the lesson's bottom bar (Anterior · Índice · Siguiente)
  // gives way to the hang-up bar: leaving the page would end the call anyway.
  useEffect(() => {
    if (stage !== "live") return;
    document.documentElement.classList.add("in-call");
    // The steps have to be in sight from the first second.
    section.current?.scrollIntoView({ block: "start" });
    return () => document.documentElement.classList.remove("in-call");
  }, [stage]);

  useEffect(() => {
    if (stage !== "live") return;
    const t = setInterval(
      () => setSeconds(Math.round((Date.now() - startedAt.current) / 1000)),
      500,
    );
    return () => clearInterval(t);
  }, [stage]);

  async function call() {
    setError(null);
    setNeedsLogin(false);
    setLines([]);
    allLines.current = [];
    guidedCall.current = guided === true;
    setLiveGuided(guided === true);
    setMySpeech("");
    hintSeq.current++;
    setHints([]);
    setDone(new Set());
    setHintsLoading(false);
    setHintsUsed(0);
    setSeconds(0);
    setHungUpBy(null);
    setReport(null);
    sessionId.current = null;
    conversationId.current = null;
    setStage("connecting");

    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      mic.getTracks().forEach((t) => t.stop());
    } catch {
      setError("Necesito permiso para usar el micrófono. Actívalo en el navegador y vuelve a llamar.");
      return setStage("brief");
    }

    try {
      const r = await fetch("/api/v1/practice/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, lessonSlug, platform: "web", guided: guided === true }),
      });
      const j = await r.json();
      if (r.status === 401) {
        setNeedsLogin(true);
        return setStage("brief");
      }
      if (r.status === 402) loadHistory();
      if (!r.ok) throw new Error(j?.error?.message || "La práctica no está disponible ahora.");

      sessionId.current = j.sessionId;
      setMaxSeconds(j.maxSeconds ?? 300);
      conv.startSession({
        signedUrl: j.signedUrl,
        connectionType: "websocket",
        dynamicVariables: j.dynamicVariables,
        overrides: {
          ...(j.overrides?.firstMessage && { agent: { firstMessage: j.overrides.firstMessage } }),
          ...(j.overrides?.voiceId && { tts: { voiceId: j.overrides.voiceId } }),
        },
      });
    } catch (e) {
      console.error("[practice]", e);
      setError(e instanceof Error ? e.message : "La práctica no está disponible ahora.");
      setStage("brief");
    }
  }

  const remaining = Math.max(0, maxSeconds - seconds);
  const pending = practice.mustUse.filter((p) => !saidIt(p, mySpeech));
  const lastSteps = history[0]?.steps?.length ? history[0].steps : null;
  const previous = history.find((h) => h.id !== report?.id);

  return (
    <section ref={section} aria-labelledby="practice-title" className="scroll-mt-18 rounded-2xl border border-line bg-surface p-4 sm:p-7">
      {/* On a phone, during the call the room is for the steps and the ideas. */}
      <p className={`text-xs font-semibold uppercase tracking-wider text-gold ${stage === "live" ? "max-sm:hidden" : ""}`}>
        Práctica por voz · 5 min
      </p>
      <h2
        id="practice-title"
        className={`mt-1 font-display text-xl font-bold sm:text-2xl ${stage === "live" ? "max-sm:sr-only" : ""}`}
      >
        {practice.title}
      </h2>

      {/* ── Brief ── */}
      {(stage === "brief" || stage === "connecting") && (
        <div className="mt-5 space-y-5">
          {practice.image && (
            // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN resizes it
            <img
              src={`${practice.image}?w=1200&h=675&fit=crop&auto=format`}
              alt={practice.imageAlt || ""}
              width={1200}
              height={675}
              loading="lazy"
              className="aspect-video w-full rounded-xl border border-line object-cover"
            />
          )}
          <p className="text-foreground/80">{practice.brief}</p>

          <div className={`grid gap-3 ${practice.steps.length ? "" : "sm:grid-cols-2"}`}>
            <div className="rounded-xl border border-line bg-surface-2 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/50">Hablas con</p>
              <p className="mt-1 font-semibold">{practice.characterName}</p>
              <p className="text-sm text-foreground/60">{practice.characterRole}</p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Tu misión</p>
              <p className="mt-1 font-semibold">{practice.mission}</p>
              {practice.steps.length > 0 && (
                <div className="mt-4 border-t border-gold/30 pt-4">
                  <p className="mb-3 text-sm text-foreground/70">
                    Son {practice.steps.length} pasos. Los tendrás delante mientras hablas y se marcan según los haces.
                  </p>
                  <CallSteps steps={practice.steps} />
                </div>
              )}
            </div>
          </div>

          {practice.mustUse.length > 0 && (
            <div>
              <p className="text-sm font-semibold">Intenta usar estas expresiones</p>
              <p className="text-sm text-foreground/60">Escúchalas y repítelas en voz alta antes de llamar.</p>
              <ul className="mt-3 space-y-2">
                {practice.mustUse.map((p) => (
                  <li
                    key={p}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-2 py-2 pl-4 pr-2 text-sm"
                  >
                    <span className="min-w-0">{p}</span>
                    <SpeakButton courseSlug={courseSlug} lessonSlug={lessonSlug} text={p} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <fieldset>
            <legend className="text-sm font-semibold">{w.how}</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {[
                { value: true, title: "Guiada", text: "Ves tus pasos y te salen ideas de qué decir. Ideal para empezar." },
                { value: false, title: "Libre", text: "Solo ves tus pasos: las palabras las pones tú. Para ver tu nivel de verdad." },
              ].map((o) => {
                const active = (guided ?? true) === o.value;
                return (
                  <button
                    key={o.title}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGuided(o.value)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active ? "border-gold bg-gold/10" : "border-line bg-surface-2 hover:border-gold/40"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <span
                        className={`h-4 w-4 rounded-full border-2 ${active ? "border-gold bg-gold" : "border-line"}`}
                        aria-hidden
                      />
                      {o.title}
                    </span>
                    <span className="mt-1 block text-sm text-foreground/60">{o.text}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <ul className="space-y-1 text-sm text-foreground/60">
            <li>· La {w.noun} es en inglés y dura 5 minutos como máximo.</li>
            <li>· {practice.characterName} {w.leaves}</li>
            <li>· Al terminar ves qué pasos has conseguido y cómo mejorar tu inglés y la habilidad.</li>
          </ul>

{showCost && (
          <CostNote>
            Cada minuto de {w.noun} cuesta {euros(voiceCost(60))} y su análisis,{" "}
            {euros(ANALYSIS_EUR)}: una {w.noun} entera sale por hasta{" "}
            {euros(voiceCost(maxSeconds) + ANALYSIS_EUR)}
            {(guided ?? true) && <>, más {euros(HINT_EUR)} por cada ronda de ideas en modo guiado</>}. {w.prepare}
          </CostNote>
          )}

          {usage && <UsageNote usage={usage} />}

          {error && !usage?.needs && (
            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm">
              {error}
            </p>
          )}
          {needsLogin && (
            <p className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm">
              Para practicar necesitas una cuenta gratuita.{" "}
              <Link
                href={`/login?next=/cursos/${courseSlug}/${lessonSlug}`}
                className="font-semibold text-gold underline"
              >
                Inicia sesión o regístrate
              </Link>
              .
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={call}
              disabled={stage === "connecting" || !!usage?.needs}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-light disabled:opacity-60 sm:w-auto"
            >
              {practice.inPerson ? <MicIcon /> : <PhoneIcon />}
              {stage === "connecting" ? "Conectando…" : history.length ? w.again : w.start}
            </button>
            {lastSteps && (
              <span className="text-sm text-foreground/60">
                La última vez:{" "}
                <strong className="text-foreground">{stepsSummary(lastSteps)}</strong>
              </span>
            )}
          </div>
          <p className="text-xs text-foreground/60">
            Hablas con una inteligencia artificial. La {w.noun} se transcribe y se conserva para poder corregirte.
            No des datos reales de otras personas.{" "}
            <Link href="/privacidad" target="_blank" className="text-gold underline">
              Cómo tratamos tus datos
            </Link>
          </p>
        </div>
      )}

      {/* ── Live call ── */}
      {stage === "live" && (
        <div className="space-y-3 sm:mt-5 sm:space-y-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <span
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold sm:h-14 sm:w-14 ${
                conv.isSpeaking ? "ring-4 ring-gold/40 animate-pulse" : ""
              }`}
              aria-hidden
            >
              {practice.inPerson ? <MicIcon /> : <PhoneIcon />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{practice.characterName}</p>
              <p className="text-sm text-foreground/60">
                {conv.isSpeaking ? "Está hablando…" : "Te escucha"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className={`font-mono text-lg tabular-nums ${remaining < 30 ? "text-red-500" : "text-foreground/70"}`}>
                {formatClock(remaining)}
              </p>
              {showCost && (
              <p
                className="mt-1 rounded-full border border-gold/40 px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-gold"
                aria-label={`Coste de IA de esta ${w.noun}`}
              >
                IA: {euros(voiceCost(seconds) + hintsUsed * HINT_EUR)}
              </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-gold/40 bg-gold/5 p-3 sm:p-4">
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
                <CallSteps steps={practice.steps} done={done} />
                {done.size >= practice.steps.length && (
                  <p className="mt-2 text-sm font-semibold text-gold">Ya lo tienes todo. Despídete cuando quieras.</p>
                )}
              </div>
            ) : (
              <p className="mt-1 text-base font-semibold">{practice.mission}</p>
            )}
          </div>

          {liveGuided && (
            <div className="rounded-xl border border-gold/30 bg-gold/5 p-3 sm:p-4">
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
          <div className="flex max-h-40 min-h-20 flex-col-reverse overflow-y-auto rounded-xl border border-line bg-surface-2 p-4 sm:max-h-none">
            <div className="space-y-2" aria-live="polite">
              {lines.length === 0 && <p className="text-sm text-foreground/40">La conversación aparecerá aquí…</p>}
              {lines.map((l) => (
                <p key={l.id} className={`text-sm ${l.who === "me" ? "text-foreground" : "text-foreground/60"}`}>
                  <span className="font-semibold">{l.who === "me" ? "Tú" : practice.characterName}:</span> {l.text}
                </p>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 z-30 -mx-4 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
            <button
              type="button"
              onClick={() => conv.endSession()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 sm:w-auto"
            >
              {w.end}
            </button>
          </div>
        </div>
      )}

      {/* ── Grading ── */}
      {stage === "grading" && (
        <div className="mt-8 flex flex-col items-center gap-3 py-8 text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-gold/30 border-t-gold" aria-hidden />
          <p className="font-semibold">
            {hungUpBy === "them" ? `${practice.characterName} ${w.theyLeft}` : w.finished} Corrigiendo…
          </p>
          <p className="text-sm text-foreground/60">Revisamos tu inglés y cómo has llevado la {w.noun}. Tarda unos segundos.</p>
        </div>
      )}

      {/* ── Result ── */}
      {stage === "result" && report && (
        <ResultView
          report={report}
          practice={practice}
          previousSteps={previous?.steps ?? null}
          fallbackSeconds={seconds}
          hintsUsed={hintsUsed}
          showCost={showCost}
          onRetry={() => setStage("brief")}
        >
          {!trial && lessonDone !== undefined && (
            lessonDone ? (
              <p className="mt-3 flex items-center gap-2 font-semibold text-gold">
                <DoneMark className="h-6 w-6" /> Lección hecha
              </p>
            ) : (
              <p className="mt-3 text-sm text-foreground/70">
                Para que la lección cuente como hecha, habla al menos un minuto.
              </p>
            )
          )}
        </ResultView>
      )}

      {history.length > 1 && stage !== "live" && (
        <div className="mt-8 border-t border-line pt-5">
          <p className="text-sm font-semibold">Tus {w.plural} en esta lección</p>
          <ol className="mt-3 flex flex-wrap gap-2">
            {[...history].reverse().map((h, i) => (
              <li key={h.id} className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-center text-xs">
                <span className="block text-foreground/50">#{i + 1}</span>
                <span className="block font-mono text-base font-semibold">
                  {h.goal_achieved ? "✓" : h.steps?.length ? "◐" : "–"}
                </span>
                {h.steps?.length ? (
                  <span className="block text-[10px] text-foreground/60">{count(h.steps, "done")} conseguidos</span>
                ) : null}
                {h.guided && <span className="block text-[10px] text-gold">guiada</span>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

/** Encouraging, but never says it went well when it didn't. */
function headline(goalAchieved: boolean | null, pts: number, total: number) {
  if (goalAchieved) return "¡Misión conseguida!";
  if (!total) return "Primer contacto hecho";
  if (pts / total >= 0.5) return "Te ha faltado poco";
  return "Ya has roto el hielo";
}

function ResultView({
  report,
  practice,
  previousSteps,
  fallbackSeconds,
  hintsUsed,
  showCost,
  onRetry,
  children,
}: {
  report: Report;
  practice: SanityPracticeBrief;
  previousSteps: Step[] | null;
  fallbackSeconds: number;
  hintsUsed: number;
  showCost: boolean;
  onRetry: () => void;
  /** Under the headline: whether the lesson counts as done. */
  children?: ReactNode;
}) {
  const w = wordsFor(practice.inPerson);
  const f = report.feedback;
  const secs = Math.round(report.durationSeconds ?? fallbackSeconds);
  const callCost = voiceCost(secs);
  const hintsCost = hintsUsed * HINT_EUR;
  const used = new Set((f?.phrases_used ?? []).map((p) => p.trim().toLowerCase()));
  const steps = f?.steps ?? [];
  const improved = previousSteps?.length === steps.length && points(steps) > points(previousSteps);
  const sorted = ORDER.flatMap((status) => steps.filter((s) => s.status === status));
  const [first, ...others] = f?.corrections ?? [];
  return (
    <div className="mt-6 space-y-6">
      <div>
        <h3 className="font-display text-2xl font-bold sm:text-3xl">
          {headline(report.goalAchieved, points(steps), steps.length)}
        </h3>
        {steps.length > 0 && (
          <>
            <p className="mt-1 text-foreground/70">
              Tus {steps.length} pasos: <strong className="text-gold">{stepsSummary(steps)}</strong>.
              {improved && " Mejor que la última vez."}
            </p>
            <div className="mt-3 flex gap-1.5" aria-hidden>
              {sorted.map((s) => (
                <span key={s.step} className="h-2 flex-1 overflow-hidden rounded-full bg-overlay">
                  <span className="block h-full bg-gold" style={{ width: STATUS[s.status].fill }} />
                </span>
              ))}
            </div>
          </>
        )}
        {children}
      </div>

      {f?.summary && <p className="text-foreground/80">{f.summary}</p>}

      {f && f.strengths.length > 0 && (
        <div>
          <h4 className="font-semibold">Lo que has hecho bien</h4>
          <ul className="mt-2 space-y-1 text-sm text-foreground/80">
            {f.strengths.map((s) => (
              <li key={s}>✓ {s}</li>
            ))}
          </ul>
        </div>
      )}

      {steps.length > 0 && (
        <div>
          <h4 className="font-semibold">Tus pasos</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {sorted.map((s) => (
              <li key={s.step} className="flex gap-3 rounded-xl border border-line bg-surface-2 p-3">
                <span className={STATUS[s.status].color} aria-hidden>
                  {STATUS[s.status].icon}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">
                    <span className="sr-only">{STATUS[s.status].sr}</span>
                    {s.step}
                  </p>
                  {s.status !== "done" && s.tip && <p className="mt-0.5 text-foreground/70">{s.tip}</p>}
                  {s.status !== "done" && s.phrase && <p className="mt-1 text-gold">«{s.phrase}»</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {f?.must_fix && (
        <p className="rounded-xl border border-gold bg-surface-2 px-4 py-3 text-sm">
          <strong>Imprescindible para la próxima:</strong> {f.must_fix}
        </p>
      )}

      {(f?.level_note || report.cefr) && (
        <div>
          <h4 className="font-semibold">Tu inglés{report.cefr && <>: nivel {report.cefr} en esta {w.noun}</>}</h4>
          {f?.level_note && <p className="mt-1 text-sm text-foreground/80">{f.level_note}</p>}
        </div>
      )}

      {first && (
        <div>
          <h4 className="font-semibold">La mejora que más se va a notar</h4>
          <ul className="mt-3">
            <Correction c={first} />
          </ul>
          {others.length > 0 && (
            <details className="mt-3">
              <summary className="cursor-pointer py-2 text-sm font-semibold text-gold">
                Ver {others.length === 1 ? "otra mejora" : `otras ${others.length} mejoras`}
              </summary>
              <ul className="mt-2 space-y-3">
                {others.map((c) => (
                  <Correction key={c.said} c={c} />
                ))}
              </ul>
            </details>
          )}
        </div>
      )}

      {practice.mustUse.length > 0 && (
        <div>
          <h4 className="font-semibold">Expresiones de la lección</h4>
          <ul className="mt-2 space-y-1 text-sm">
            {practice.mustUse.map((p) => {
              const ok = used.has(p.trim().toLowerCase());
              return (
                <li key={p} className={ok ? "text-foreground" : "text-foreground/50"}>
                  {ok ? "✓" : "○"} {p}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {f?.next_focus && (
        <p className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
          <strong>Para la próxima {w.noun}:</strong> {f.next_focus}
        </p>
      )}

      <button
        type="button"
        onClick={onRetry}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold sm:w-auto px-6 py-3 font-semibold text-ink transition hover:bg-gold-light"
      >
        {!practice.inPerson && <PhoneIcon />}
        {points(steps) < steps.length ? "Repetir y rematar los pasos" : `Repetir la ${w.noun}`}
      </button>

      {report.scores && (
        <details>
          <summary className="cursor-pointer py-2 text-sm text-foreground/60">Ver el detalle por apartados</summary>
          <p className="mt-1 text-sm text-foreground/60">
            Aquí un 10 es un profesional que habla como un nativo: con un B1, lo normal es moverse entre 4 y 6.
          </p>
          <div className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {SCORE_LABELS.map((s) => (
              <div key={s.key}>
                <div className="flex justify-between text-sm">
                  <span>
                    {s.label}
                    <span className="ml-1 text-xs text-foreground/40">
                      {s.group === "skill" ? "habilidad" : "inglés"}
                    </span>
                  </span>
                  <span className="font-mono">{report.scores![s.key]}/10</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-overlay">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${(report.scores![s.key] ?? 0) * 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        </details>
      )}

      {showCost && (
      <CostNote>
        Esta {w.noun} de {Math.floor(secs / 60)} min {secs % 60} s ha costado {euros(callCost)}
        {hintsUsed > 0 && <>, las {hintsUsed} rondas de ideas {euros(hintsCost)}</>} y su análisis,{" "}
        {euros(ANALYSIS_EUR)}:{" "}
        <strong className="text-foreground">{euros(callCost + hintsCost + ANALYSIS_EUR)}</strong> en total.
      </CostNote>
      )}
    </div>
  );
}

const DAY = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" });

/** Minutes left, or what to do to be able to call. */
function UsageNote({ usage }: { usage: PracticeUsage }) {
  if (usage.plan === "team") return null;
  const left = Math.floor((usage.remaining ?? 0) / 60);
  const link = "font-semibold text-gold underline";
  return (
    <div className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
      {usage.needs === "topup" && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong>Has gastado tus minutos.</strong> Los del plan vuelven el {DAY.format(new Date(usage.monthly!.resetsAt))}.
          </p>
          <div className="shrink-0">
            <BillingButton action="topup">
              Añadir {TOPUP_MINUTES} min por {price(PRICES.topup.eur)}
            </BillingButton>
          </div>
        </div>
      )}
      {usage.needs === "pro" && (
        <p>
          <strong>Ya has usado tu llamada gratis.</strong>{" "}
          <Link href="/precios" className={link}>
            Hazte Pro
          </Link>{" "}
          y practica cada mes.
        </p>
      )}
      {usage.needs === "level_test" && (
        <p>
          <strong>Tienes una llamada gratis.</strong> Antes,{" "}
          <Link href="/test-nivel" className={link}>
            haz el test de nivel
          </Link>
          : así el personaje te habla a tu altura.
        </p>
      )}
      {usage.needs === "confirm_email" && (
        <p>
          <strong>Tienes una llamada gratis.</strong> Para hacerla, confirma tu email con el enlace que te enviamos.
        </p>
      )}
      {!usage.needs && usage.plan === "free" && (
        <p>
          <strong>Esta es tu llamada gratis.</strong> Solo hay una, así que lee tu misión antes de empezar.
        </p>
      )}
      {!usage.needs && usage.plan === "pro" && (
        <p>
          <strong>Te quedan {left} minutos.</strong> Los del plan se renuevan el{" "}
          {DAY.format(new Date(usage.monthly!.resetsAt))}.
        </p>
      )}
    </div>
  );
}

function Correction({ c }: { c: { said: string; better: string; why: string } }) {
  return (
    <li className="rounded-xl border border-line bg-surface-2 p-4 text-sm">
      <p className="text-foreground/60">Dijiste: «{c.said}»</p>
      <p className="mt-1 font-semibold">{c.better}</p>
      <p className="mt-1 text-foreground/60">{c.why}</p>
    </li>
  );
}

function CostNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border-[1.5px] border-dashed border-line px-4 py-3 text-sm text-foreground/70">
      <span className="mb-0.5 block text-xs font-semibold uppercase tracking-wider text-gold">Coste de IA</span>
      {children}
    </p>
  );
}

function formatClock(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" />
    </svg>
  );
}
