"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ConversationProvider, useConversation } from "@elevenlabs/react";
import type { SanityPracticeBrief } from "@/sanity/queries";
import type { PracticeUsage } from "@/lib/practice-usage";
import { callKey, count, stepsSummary, wordsFor, type Step } from "@/lib/practice-report";
import { FREE_CALLS, INTERVIEW_PACK, PRICES, TOPUP_MINUTES, price } from "@/lib/plans";
import { markWatched } from "@/lib/chapterProgress";
import { CALL_STOP } from "@/lib/lesson-path";
import { MIN_CALL_SECONDS } from "@/lib/lesson-progress";
import BillingButton from "@/components/billing/BillingButton";
import CallScreen, { MicIcon, PhoneIcon, type Line, type Suggestion } from "./CallScreen";
import CallStance from "./CallStance";
import CallSteps from "./CallSteps";
import SpeakButton from "./SpeakButton";
import { useCourseAccess } from "./useCourseAccess";

/**
 * "Práctica por voz": a ≤5-minute phone call with the lesson's character
 * (ElevenLabs agent). Hanging up opens /practica/<session>, which waits for
 * the Claude-graded report and shows it. The server owns the scenario, the
 * access check and the evaluation; this component only drives the call. Same flow the app will use (API v1).
 */

type Stage = "brief" | "connecting" | "live" | "leaving";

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

interface Props {
  courseSlug: string;
  lessonSlug: string;
  practice: SanityPracticeBrief;
}

export default function VoicePractice(props: Props) {
  return (
    <ConversationProvider>
      <VoicePracticeInner {...props} />
    </ConversationProvider>
  );
}

function VoicePracticeInner({ courseSlug, lessonSlug, practice }: Props) {
  const w = wordsFor(practice.inPerson);
  const [stage, setStage] = useState<Stage>("brief");
  const router = useRouter();
  const access = useCourseAccess(courseSlug);
  /** Calls cost money: without a plan or trial calls left there is no button. */
  const locked = !!access && !access.canPractice;
  const [error, setError] = useState<string | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [guided, setGuided] = useState<boolean | null>(null);
  const [hints, setHints] = useState<Suggestion[]>([]);
  /** Steps done so far in this call. Only grows: a tick is never taken back. */
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  const [hintsLoading, setHintsLoading] = useState(false);
  const [liveGuided, setLiveGuided] = useState(false);
  const [mySpeech, setMySpeech] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [maxSeconds, setMaxSeconds] = useState(300);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  /** null = no limits to show (private course, or not logged in). */
  const [usage, setUsage] = useState<PracticeUsage | null>(null);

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
    } catch {
      // A missed suggestion is not worth an error on screen mid-call.
    } finally {
      if (seq === hintSeq.current && alive.current) setHintsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const conv = useConversation({
    onConnect: ({ conversationId: cid }) => {
      conversationId.current = cid;
      startedAt.current = Date.now();
      setStage("live");
      askHints();
    },
    onDisconnect: (d) => {
      if (!alive.current || !conversationId.current) return;
      const id = sessionId.current;
      if (!id) return;
      // Long enough to count: the last stop of the lesson's path is done.
      if (Date.now() - startedAt.current >= MIN_CALL_SECONDS * 1000) markWatched(courseSlug, lessonSlug, CALL_STOP);
      // The report page needs to know which call it was, also after a reload.
      try {
        sessionStorage.setItem(
          callKey(id),
          JSON.stringify({ conversationId: conversationId.current, theyLeft: d.reason === "agent" }),
        );
      } catch {}
      setStage("leaving");
      router.push(`/practica/${id}?c=${conversationId.current}`);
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
    setSeconds(0);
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

  return (
    <section ref={section} aria-labelledby="practice-title" className="scroll-mt-18 rounded-2xl border border-line bg-surface p-4 sm:p-7">
      {/* During the call the room is for the steps, their data and the ideas. */}
      <p className={`text-xs font-semibold uppercase tracking-wider text-gold ${stage === "live" ? "hidden" : ""}`}>
        Práctica por voz · 5 min
      </p>
      <h2
        id="practice-title"
        className={`mt-1 font-display text-xl font-bold sm:text-2xl ${stage === "live" ? "sr-only" : ""}`}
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
                    Son {practice.steps.length} pasos{practice.notes.length > 0 && ", con los datos que necesitas en cada uno"}. Los
                    tendrás delante mientras hablas y se marcan según los haces.
                  </p>
                  <CallSteps steps={practice.steps} notes={practice.notes} />
                </div>
              )}
            </div>
          </div>

          <CallStance stance={practice.stance} />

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

          {!locked && (
          <>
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

          {usage && <UsageNote usage={usage} noun={w.noun} plural={w.plural} />}

          {error && !usage?.needs && (
            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm">
              {error}
            </p>
          )}
          {needsLogin && (
            <p className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm">
              Tu sesión ha caducado.{" "}
              <Link
                href={`/login?next=/cursos/${courseSlug}/${lessonSlug}`}
                className="font-semibold text-gold underline"
              >
                Vuelve a iniciar sesión
              </Link>
              .
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={call}
              disabled={!access || stage === "connecting" || !!usage?.needs}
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
          </>
          )}
          {locked && (
            <LockedNote
              plural={w.plural}
              loggedIn={access.loggedIn}
              plansOpen={access.plansOpen}
              courseSlug={courseSlug}
              lessonSlug={lessonSlug}
            />
          )}
        </div>
      )}

      {/* ── Live call ── */}
      {stage === "live" && (
        <CallScreen
          practice={practice}
          speaking={conv.isSpeaking}
          remaining={remaining}
          endLabel={w.end}
          done={done}
          guided={liveGuided}
          hints={hints}
          hintsLoading={hintsLoading}
          pending={pending}
          lines={lines}
          onEnd={() => conv.endSession()}
        />
      )}

      {stage === "leaving" && (
        <p role="status" className="py-16 text-center font-semibold">Abriendo tu resumen…</p>
      )}

      {history.length > 0 && stage !== "live" && stage !== "leaving" && (
        <div className="mt-8 border-t border-line pt-5">
          <p className="text-sm font-semibold">Tus {w.plural} en esta lección</p>
          <p className="text-sm text-foreground/60">Abre cualquiera para volver a ver su resumen.</p>
          <ol className="mt-3 flex flex-wrap gap-2">
            {[...history].reverse().map((h, i) => (
              <li key={h.id}>
                <Link
                  href={`/practica/${h.id}`}
                  aria-label={`Resumen de la ${w.noun} ${i + 1}`}
                  className="block rounded-lg border border-line bg-surface-2 px-3 py-2 text-center text-xs transition hover:border-gold"
                >
                <span className="block text-foreground/50">#{i + 1}</span>
                <span className="block font-mono text-base font-semibold">
                  {h.goal_achieved ? "✓" : h.steps?.length ? "◐" : "–"}
                </span>
                {h.steps?.length ? (
                  <span className="block text-[10px] text-foreground/60">{count(h.steps, "done")} conseguidos</span>
                ) : null}
                {h.guided && <span className="block text-[10px] text-gold">guiada</span>}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

const DAY = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" });

/** Instead of the button: no account yet, or trial calls used up. */
function LockedNote({
  plural,
  loggedIn,
  plansOpen,
  courseSlug,
  lessonSlug,
}: {
  plural: string;
  loggedIn: boolean;
  plansOpen: boolean;
  courseSlug: string;
  lessonSlug: string;
}) {
  const link = "font-semibold text-gold underline";
  const next = `?next=/cursos/${courseSlug}/${lessonSlug}`;
  if (!loggedIn) {
    return (
      <div className="space-y-3 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm">
        <p>
          <strong>Tienes {FREE_CALLS} {plural} de prueba con tu cuenta gratuita.</strong> Al terminar cada una ves qué has
          conseguido y qué decir mejor.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={`/registro${next}`}
            className="w-full rounded-full bg-gold px-6 py-3 text-center text-base font-semibold text-ink transition hover:bg-gold-light sm:w-auto"
          >
            Crear cuenta gratis
          </Link>
          <Link href={`/login${next}`} className={link}>
            Ya tengo cuenta
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-2 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
      <p>
        <strong>Has usado tus {FREE_CALLS} {plural} de prueba.</strong>{" "}
        {plansOpen ? (
          <>
            <Link href="/precios" className={link}>
              Ver Pro
            </Link>
            {courseSlug === INTERVIEW_PACK.courseSlug && (
              <>
                {" "}o el{" "}
                <Link href="/precios#entrevista" className={link}>
                  pack de {INTERVIEW_PACK.minutes} minutos
                </Link>
              </>
            )}
            .
          </>
        ) : (
          "Los planes para seguir practicando todavía no están a la venta."
        )}
      </p>
      <p className="text-foreground/70">
        Mientras, ensaya los pasos en voz alta con la chuleta: el resto de la lección lo tienes entero.
      </p>
    </div>
  );
}

/** Minutes left, or what to do to be able to call. */
function UsageNote({ usage, noun, plural }: { usage: PracticeUsage; noun: string; plural: string }) {
  if (usage.plan === "team") return null;
  if (usage.plan === "free") {
    if (!usage.trialLeft) return null;
    return (
      <p className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
        <strong>
          {usage.trialLeft === 1 ? `Te queda 1 ${noun} de prueba.` : `Te quedan ${usage.trialLeft} ${plural} de prueba.`}
        </strong>{" "}
        Sirven para cualquier lección: lee tu misión antes de empezar.
      </p>
    );
  }
  const left = Math.floor((usage.remaining ?? 0) / 60);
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
      {!usage.needs && usage.plan === "pack" && (
        <p>
          <strong>Te quedan {left} minutos.</strong> No caducan.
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
