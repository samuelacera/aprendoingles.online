"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ConversationProvider, useConversation } from "@elevenlabs/react";
import type { SanityPracticeBrief } from "@/sanity/queries";
import type { PracticeUsage } from "@/lib/practice-usage";
import { callKey, count, stepsSummary, type Step } from "@/lib/practice-report";
import { apiMessage, courseCopy, talkWords, type CourseCopy } from "@/lib/course-copy";
import { courseLang } from "@/lib/course-levels";
import { FREE_CALLS, INTERVIEW_PACK, PRICES, TOPUP_MINUTES, price } from "@/lib/plans";
import { markWatched } from "@/lib/chapterProgress";
import { CALL_STOP } from "@/lib/lesson-path";
import { MIN_CALL_SECONDS } from "@/lib/lesson-progress";
import BillingButton from "@/components/billing/BillingButton";
import CallScreen, { MicIcon, PhoneIcon, type Line, type Suggestion } from "./CallScreen";
import CallStance from "./CallStance";
import CallSteps from "./CallSteps";
import SpeakButton from "./SpeakButton";
import { Action, Body, Title } from "./StopLayout";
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
  /** Without calls left: on with the lesson. */
  onSkip?: () => void;
}

export default function VoicePractice(props: Props) {
  return (
    <ConversationProvider>
      <VoicePracticeInner {...props} />
    </ConversationProvider>
  );
}

function VoicePracticeInner({ courseSlug, lessonSlug, practice, onSkip }: Props) {
  const t = courseCopy(courseSlug);
  const w = talkWords(t, practice.inPerson);
  const cutOff = t.practice.cutOff(w.noun);
  const [stage, setStage] = useState<Stage>("brief");
  /** Before the call, one thing at a time: the mission, the phrases and the call itself. */
  const [step, setStep] = useState<0 | 1 | 2 | null>(null);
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
      if (alive.current) setError(cutOff);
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

  // During the call the path makes room: the call uses the whole width.
  useEffect(() => {
    if (stage !== "live") return;
    document.documentElement.classList.add("in-call");
    // The steps have to be in sight from the first second.
    section.current?.closest("[data-stop-scroll]")?.scrollTo(0, 0);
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
      setError(t.practice.noMic);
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
      if (!r.ok) throw new Error(apiMessage(t, j) || t.practice.unavailable);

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
      setError(e instanceof Error ? e.message : t.practice.unavailable);
      setStage("brief");
    }
  }

  const remaining = Math.max(0, maxSeconds - seconds);
  const pending = practice.mustUse.filter((p) => !saidIt(p, mySpeech));
  const lastSteps = history[0]?.steps?.length ? history[0].steps : null;

  // Whoever has already called comes to call again: straight to the last step.
  const now = step ?? (history.length ? 2 : 0);
  const button = "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gold px-8 py-3 font-semibold text-ink transition-colors hover:bg-gold-light disabled:opacity-60 sm:min-w-52";

  return (
    <section ref={section} aria-labelledby="practice-title" className="flex flex-1 flex-col">
      <h2 id="practice-title" className="sr-only">{practice.title}</h2>

      {/* ── Before the call ── */}
      {(stage === "brief" || stage === "connecting") && (
        <>
          <Body>
            <ol className="flex gap-2">
              {t.practice.tabs.map((label, i) => (
                <li key={label} className="flex-1">
                  <button
                    type="button"
                    aria-current={now === i ? "step" : undefined}
                    onClick={() => setStep(i as 0 | 1 | 2)}
                    className={`min-h-11 w-full border-b-2 px-1 text-left text-[15px] transition-colors hover:text-gold ${
                      now === i ? "border-gold font-semibold text-foreground" : i < now ? "border-gold/40 text-foreground/70" : "border-line text-foreground/60"
                    }`}
                  >
                    {i + 1}. {label}
                  </button>
                </li>
              ))}
            </ol>

            {now === 0 && (
              <div className={practice.image ? "grid gap-6 lg:grid-cols-[2fr_3fr]" : "grid gap-4"}>
                {practice.image && (
                  // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN resizes it
                  <img
                    src={`${practice.image}?w=1200&h=675&fit=crop&auto=format`}
                    alt={practice.imageAlt || ""}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="aspect-video w-full rounded-xl object-cover max-lg:max-h-48 lg:aspect-square"
                  />
                )}
                <div className="flex min-w-0 flex-col gap-4">
                  <Title>{practice.title}</Title>
                  <p className="max-w-2xl text-foreground/80">{practice.brief}</p>
                  <p>
                    <span className="text-foreground/60">{t.practice.talkingTo} </span>
                    <strong>{practice.characterName}</strong>
                    <span className="text-foreground/60"> · {practice.characterRole}</span>
                  </p>
                  <div className="rounded-xl border border-gold/40 bg-gold/10 p-4">
                    <p className="text-sm text-gold">{t.practice.mission}</p>
                    <p className="mt-1 text-lg font-semibold leading-snug">{practice.mission}</p>
                  </div>
                  <CallStance t={t} stance={practice.stance} />
                </div>
              </div>
            )}

            {now === 1 && (
              <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                {practice.mustUse.length > 0 && (
                  <div>
                    <Title>{t.practice.tryThese}</Title>
                    <p className="mt-1 text-foreground/60">{t.practice.tryTheseHint}</p>
                    <ul className="mt-4 space-y-2">
                      {practice.mustUse.map((p) => (
                        <li key={p} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface py-2.5 pl-4 pr-2.5">
                          <span lang="en" className="min-w-0 font-medium">{p}</span>
                          <SpeakButton courseSlug={courseSlug} lessonSlug={lessonSlug} text={p} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {practice.steps.length > 0 && (
                  <div className="rounded-xl border border-line p-4">
                    <p className="font-semibold">{t.practice.steps(practice.steps.length)}</p>
                    <p className="mb-3 mt-0.5 text-sm text-foreground/60">{t.practice.stepsHint(practice.notes.length > 0)}</p>
                    <CallSteps t={t} steps={practice.steps} notes={practice.notes} />
                  </div>
                )}
              </div>
            )}

            {now === 2 && (
              <div className="flex max-w-2xl flex-col gap-4">
                {!locked && (
                  <>
                    <fieldset>
                      <legend className="font-display text-2xl font-semibold leading-tight sm:text-[28px]">{w.how}</legend>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          { value: true, title: t.practice.guided[0], text: t.practice.guided[1] },
                          { value: false, title: t.practice.free[0], text: t.practice.free[1] },
                        ].map((o) => {
                          const active = (guided ?? true) === o.value;
                          return (
                            <button
                              key={o.title}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setGuided(o.value)}
                              className={`rounded-xl border-[1.5px] p-4 text-left transition-colors ${
                                active ? "border-gold bg-gold/10" : "border-line hover:border-gold"
                              }`}
                            >
                              <span className="flex items-center gap-2 font-semibold">
                                <span className={`h-4 w-4 rounded-full border-2 ${active ? "border-gold bg-gold" : "border-line"}`} aria-hidden />
                                {o.title}
                              </span>
                              <span className="mt-1 block text-[15px] text-foreground/60">{o.text}</span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <p className="text-[15px] text-foreground/70">
                      {t.practice.rule(w.noun)} {practice.characterName} {w.leaves} {t.practice.ruleReport}
                    </p>

                    {usage && <UsageNote usage={usage} courseSlug={courseSlug} noun={w.noun} plural={w.plural} />}

                    {error && !usage?.needs && (
                      <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm">
                        {error}
                      </p>
                    )}
                    {needsLogin && (
                      <p className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm">
                        {t.practice.expired}{" "}
                        <Link
                          href={`/login?next=/cursos/${courseSlug}/${lessonSlug}`}
                          className="font-semibold text-gold underline"
                        >
                          {t.practice.loginAgain}
                        </Link>
                        .
                      </p>
                    )}
                    <p className="text-[13px] text-foreground/60">
                      {t.practice.aiNotice(w.noun)}{" "}
                      <Link href="/privacidad" target="_blank" className="text-gold underline">
                        {t.practice.privacy}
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
                {history.length > 0 && <History t={t} w={w} history={history} />}
              </div>
            )}
          </Body>

          <Action
            message={
              now === 2 && lastSteps ? (
                <span className="text-foreground/60">
                  {t.practice.lastTime}{" "}
                  <strong className="text-foreground">{stepsSummary(lastSteps, t)}</strong>
                </span>
              ) : null
            }
          >
            {now < 2 ? (
              <button type="button" onClick={() => setStep((now + 1) as 1 | 2)} className={button}>
                {t.next}
              </button>
            ) : !locked ? (
              <button
                type="button"
                onClick={call}
                disabled={!access || stage === "connecting" || !!usage?.needs}
                className={button}
              >
                {practice.inPerson ? <MicIcon /> : <PhoneIcon />}
                {stage === "connecting" ? t.practice.connecting : history.length ? w.again : w.start}
              </button>
            ) : onSkip ? (
              <button type="button" onClick={onSkip} className={button}>
                {t.practice.skip}
              </button>
            ) : null}
          </Action>
        </>
      )}

      {/* ── Live call ── */}
      {stage === "live" && (
        <div className="mx-auto w-full max-w-6xl p-4 sm:p-6">
        <CallScreen
          t={t}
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
        </div>
      )}

      {stage === "leaving" && (
        <p role="status" className="py-16 text-center font-semibold">{t.practice.opening}</p>
      )}

    </section>
  );
}

/** The calls already made in this lesson, each one a link to its report. */
function History({ t, w, history }: { t: CourseCopy; w: CourseCopy["call"]; history: HistoryItem[] }) {
  return (
    <div className="border-t border-line pt-4">
      <p className="text-sm font-semibold">{t.practice.history(w.plural)}</p>
      <ol className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {[...history].reverse().map((h, i) => (
          <li key={h.id} className="shrink-0">
            <Link
              href={`/practica/${h.id}`}
              aria-label={t.practice.reportOf(w.noun, i + 1)}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm transition-colors hover:border-gold"
            >
              <span className="text-foreground/50">#{i + 1}</span>
              <span className="font-semibold">{h.goal_achieved ? "✓" : h.steps?.length ? "◐" : "–"}</span>
              {h.steps?.length ? <span className="text-foreground/60">{t.practice.achieved(count(h.steps, "done"))}</span> : null}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

const dayOf = (iso: string, t: CourseCopy) =>
  new Intl.DateTimeFormat(t.dateLocale, { day: "numeric", month: "long", timeZone: "Europe/Madrid" }).format(new Date(iso));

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
  const t = courseCopy(courseSlug).practice;
  const link = "font-semibold text-gold underline";
  const next = `?next=/cursos/${courseSlug}/${lessonSlug}`;
  if (!loggedIn) {
    return (
      <div className="space-y-3 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm">
        <p>
          <strong>{t.trial(FREE_CALLS, plural)}</strong> {t.trialRest}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={`/registro${next}`}
            className="w-full rounded-lg bg-gold px-6 py-3 text-center text-base font-semibold text-ink transition-colors hover:bg-gold-light sm:w-auto"
          >
            {t.createAccount}
          </Link>
          <Link href={`/login${next}`} className={link}>
            {t.haveAccount}
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-2 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
      <p>
        <strong>{t.trialUsed(FREE_CALLS, plural)}</strong>{" "}
        {plansOpen ? (
          <>
            <Link href="/precios" className={link}>
              {t.seePro}
            </Link>
            {/* That course is in Spanish. */}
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
          t.plansClosed
        )}
      </p>
      <p className="text-foreground/70">
        {t.meanwhile}
      </p>
    </div>
  );
}

/** Minutes left, or what to do to be able to call. */
function UsageNote({ usage, courseSlug, noun, plural }: { usage: PracticeUsage; courseSlug: string; noun: string; plural: string }) {
  const copy = courseCopy(courseSlug);
  const t = copy.practice;
  if (usage.plan === "team") return null;
  if (usage.plan === "free") {
    if (!usage.trialLeft) return null;
    return (
      <p className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
        <strong>
          {t.trialLeft(usage.trialLeft, noun, plural)}
        </strong>{" "}
        {t.trialLeftRest}
      </p>
    );
  }
  const left = Math.floor((usage.remaining ?? 0) / 60);
  return (
    <div className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm">
      {usage.needs === "topup" && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong>{t.noMinutes}</strong> {t.noMinutesRest(dayOf(usage.monthly!.resetsAt, copy))}
          </p>
          <div className="shrink-0">
            <BillingButton
              action="topup"
              {...(courseLang(courseSlug) !== "es" && { busyLabel: t.topupBusy, errorLabel: t.topupError })}
            >
              {t.topup(TOPUP_MINUTES, price(PRICES.topup.eur, courseLang(courseSlug)))}
            </BillingButton>
          </div>
        </div>
      )}
      {!usage.needs && usage.plan === "pack" && (
        <p>
          <strong>{t.minutesLeft(left)}</strong> {t.neverExpire}
        </p>
      )}
      {!usage.needs && usage.plan === "pro" && (
        <p>
          <strong>{t.minutesLeft(left)}</strong> {t.renews(dayOf(usage.monthly!.resetsAt, copy))}
        </p>
      )}
    </div>
  );
}
