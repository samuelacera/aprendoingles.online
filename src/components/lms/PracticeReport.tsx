import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import LevelSteps from "@/components/speaking/LevelSteps";
import { courseCopy, talkWords, type CourseCopy } from "@/lib/course-copy";
import { nextLevel, type Cefr } from "@/lib/course-levels";
import { coursePath } from "@/lib/course-path";
import { SCORES, points, practiceHref, stepsSummary, type Report, type ScoreKey } from "@/lib/practice-report";
import type { PracticeSessionView } from "@/lib/practice-session";
import { CEFR } from "@/lib/speaking-report";
import { DoneMark } from "./LessonDone";
import { StepsPath, StepsRing } from "./PracticeSteps";

const when = (iso: string, t: CourseCopy) =>
  new Intl.DateTimeFormat(t.dateLocale, {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Madrid",
  }).format(new Date(iso));

/** Encouraging, but never says it went well when it didn't. */
function headline(goalAchieved: boolean | null, pts: number, total: number, t: CourseCopy["report"]) {
  if (goalAchieved) return t.goal;
  if (!total) return t.contact;
  if (pts / total >= 0.5) return t.close;
  return t.iceBroken;
}

const SCORE_ICON: Record<ScoreKey, SketchIconName> = {
  task: "flag",
  skill: "checklist",
  fluency: "chat",
  grammar: "exercise",
  vocabulary: "words",
  clarity: "headphones",
};

const words = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/**
 * The report of one practice, on its own page. Drawings and numbers first
 * (how it went, the steps as a path, the level), the words further down.
 */
export default function PracticeReport({
  session,
  report,
}: {
  session: PracticeSessionView;
  report: Report;
}) {
  const { practice, previousSteps, courseSlug, lessonSlug, lessonDone, nextLesson, transcript } = session;
  const copy = courseCopy(courseSlug);
  const t = copy.report;
  const w = talkWords(copy, practice.inPerson);
  const f = report.feedback;
  const secs = Math.round(report.durationSeconds ?? 0);
  const used = new Set((f?.phrases_used ?? []).map((p) => p.trim().toLowerCase()));
  const expressions = practice.mustUse.map((text) => ({ text, ok: used.has(text.trim().toLowerCase()) }));
  const spoken = transcript.reduce((n, m) => n + (m.role === "user" ? words(m.text) : 0), 0);
  const steps = f?.steps ?? [];
  const left = steps.filter((s) => s.status !== "done" && (s.tip || s.phrase));
  const complete = report.goalAchieved === true || (steps.length > 0 && points(steps) === steps.length);
  const improved = previousSteps?.length === steps.length && points(steps) > points(previousSteps);
  const cefr = CEFR.includes(report.cefr as Cefr) ? (report.cefr as Cefr) : null;
  const [first, ...others] = f?.corrections ?? [];

  // One main button: on to what comes next, or again if something is missing.
  const up = nextLevel(courseSlug);
  const onwards =
    nextLesson && lessonDone !== null
      ? { href: `/cursos/${courseSlug}/${nextLesson.slug}`, label: t.nextLesson }
      : !nextLesson && lessonDone && up
        ? { href: `/cursos/${up.slug}`, label: copy.lesson.toLevel(up.level) }
        : null;
  const again = { href: practiceHref(courseSlug, lessonSlug), label: complete || !steps.length ? t.repeat(w.noun) : t.repeatSteps };
  const [main, second] = onwards && complete && lessonDone ? [onwards, again] : [again, onwards];

  return (
    <article>
      <Link href={practiceHref(courseSlug, lessonSlug)} className="text-sm text-foreground/60 transition hover:text-gold">
        ‹ {session.lessonTitle}
      </Link>

      <header className="mt-5 grid items-center gap-6 rounded-3xl border border-line bg-surface p-5 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 lg:px-12">
        <StepsRing
          steps={steps}
          complete={complete}
          icon={complete ? "flag" : (coursePath(courseSlug)?.stops[lessonSlug]?.icon ?? "mic")}
          className="mx-auto h-44 w-44 lg:h-56 lg:w-56"
        />
        <div className="min-w-0 max-md:text-center">
          <h1 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl">
            {headline(report.goalAchieved, points(steps), steps.length, t)}
          </h1>
          {steps.length > 0 && (
            <p className="mt-2 text-lg text-foreground/75">
              {t.yourSteps(steps.length)} <strong>{stepsSummary(steps, copy)}</strong>.
            </p>
          )}
          <p className="mt-2 text-sm text-foreground/60">
            {t.who(practice.title, practice.characterName)} · {when(session.startedAt, copy)}
            {session.guided && t.guided}
          </p>

          <ul className="mt-5 flex justify-center gap-3 sm:gap-8 md:justify-start">
            {secs > 0 && <Fact icon="clock" value={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`} label={t.facts.time} />}
            {spoken > 0 && <Fact icon="speaker" value={String(spoken)} label={t.facts.words} />}
            {expressions.length > 0 && (
              <Fact icon="words" value={`${expressions.filter((e) => e.ok).length}/${expressions.length}`} label={t.facts.expressions} />
            )}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center max-md:sm:justify-center">
            <Link href={main.href} className="rounded-full bg-gold px-7 py-3 text-center font-semibold text-ink transition hover:bg-gold-light">
              {main.label}
            </Link>
            {second && (
              <Link href={second.href} className="rounded-full border border-line px-6 py-3 text-center font-semibold transition hover:border-gold">
                {second.label}
              </Link>
            )}
            {lessonDone === true && (
              <p className="flex items-center gap-2 font-semibold text-gold max-md:justify-center">
                <DoneMark label="" className="h-6 w-6" /> {copy.lessonDone}
              </p>
            )}
          </div>
          {lessonDone === false && <p className="mt-3 text-sm text-foreground/70">{t.oneMinute}</p>}
        </div>
      </header>

      {steps.length > 0 && (
        <Section icon="steps" title={t.steps} aside={improved && t.improved}>
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <StepsPath steps={steps} t={copy} />
          </div>
          {left.length > 0 && (
            <>
              <h3 className="mt-6 font-semibold">{t.toFinish}</h3>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {left.map((s) => (
                  <li key={s.step} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
                    <span aria-hidden className="font-display text-2xl font-bold leading-tight text-gold">{steps.indexOf(s) + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{s.step}</p>
                      {s.tip && <p className="mt-0.5 text-foreground/70"><Marked>{s.tip}</Marked></p>}
                      {s.phrase && <Bubble tone="gold">{s.phrase}</Bubble>}
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Section>
      )}

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {f?.must_fix && (
          <Panel icon="alert" title={t.mustFix} className="border-gold bg-surface lg:col-span-2">
            <p className="text-lg"><Marked>{f.must_fix}</Marked></p>
          </Panel>
        )}
        {f?.next_focus && (
          <Panel icon="target" title={t.nextFocus(w.noun)} className="items-center border-gold/30 bg-gold/10">
            <p className="text-lg leading-relaxed"><Marked>{f.next_focus}</Marked></p>
          </Panel>
        )}
        {f?.summary && (
          <Panel icon="chat" title={t.howItWent} className="border-line bg-surface">
            <p className="leading-relaxed text-foreground/80"><Marked>{f.summary}</Marked></p>
          </Panel>
        )}
      </div>

      {(cefr || report.scores || f?.level_note) && (
        <Section icon="chart" title={report.cefr ? t.englishAt(report.cefr, w.noun) : t.english}>
          <div className={`grid gap-x-10 gap-y-6 rounded-2xl border border-line bg-surface p-5 sm:p-6 ${cefr && report.scores ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center" : ""}`}>
            {cefr && (
              <LevelSteps level={cefr} next={CEFR[CEFR.indexOf(cefr) + 1] ?? null} label={t.ladder(cefr)} className="mx-auto w-full max-w-sm pt-4" />
            )}
            {report.scores && (
              <div>
                <h3 className="font-semibold">{t.marks}</h3>
                <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {SCORES.map(({ key }) => (
                    <li key={key} className="flex items-center gap-3">
                      <SketchIcon name={SCORE_ICON[key]} className="h-9 w-9 text-gold" />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-baseline justify-between gap-2">
                          <span>{t.scores[key]}</span>
                          <span className="font-display text-2xl font-bold leading-none">
                            {report.scores![key] ?? 0}<span className="sr-only">/10</span>
                          </span>
                        </p>
                        <div aria-hidden className="mt-1.5 h-2 overflow-hidden rounded-full bg-foreground/10">
                          <div className="h-full rounded-full bg-gold" style={{ width: `${(report.scores![key] ?? 0) * 10}%` }} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-foreground/60">{t.scale}</p>
              </div>
            )}
            {f?.level_note && (
              <p className={`text-foreground/80 ${cefr && report.scores ? "border-t border-line pt-5 lg:col-span-2" : ""}`}><Marked>{f.level_note}</Marked></p>
            )}
          </div>
          <p className="mt-3 text-sm">
            <Link href="/mi-cuenta/ingles" className="font-semibold text-gold hover:underline">
              {t.allPractices}
            </Link>
          </p>
        </Section>
      )}

      <div className="grid gap-x-6 lg:grid-cols-2 lg:items-start">
        {first && (
          <Section icon="exercise" title={t.topFix}>
            <ul>
              <Correction t={copy} c={first} />
            </ul>
            {others.length > 0 && (
              <details className="mt-2">
                <summary className="cursor-pointer py-2 text-sm font-semibold text-gold">{t.moreFixes(others.length)}</summary>
                <ul className="mt-2 space-y-3">
                  {others.map((c) => (
                    <Correction key={c.said} t={copy} c={c} />
                  ))}
                </ul>
              </details>
            )}
          </Section>
        )}

        <div>
          {f && f.strengths.length > 0 && (
            <Section icon="star" title={t.strengths}>
              <ul className="space-y-3">
                {f.strengths.map((s) => (
                  <li key={s} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                    <DoneMark label="" className="mt-0.5 h-5 w-5" />
                    <span className="min-w-0"><Marked>{s}</Marked></span>
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {expressions.length > 0 && (
            <Section icon="words" title={t.expressions}>
              <ul className="flex flex-wrap gap-2">
                {expressions.map(({ text, ok }) => (
                  <li
                    key={text}
                    className={`flex items-center gap-2 rounded-2xl border px-4 py-2 ${ok ? "border-gold bg-gold/10 font-medium" : "border-dashed border-foreground/30 text-foreground/60"}`}
                  >
                    {ok && <DoneMark label="" className="h-4 w-4" />}
                    <span className="sr-only">{ok ? t.used : t.unused}</span>
                    <span lang="en">{text}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      </div>

      {transcript.length > 0 && (
        <details className="mt-10 rounded-2xl border border-line bg-surface px-4 sm:px-6">
          <summary className="cursor-pointer py-4 font-semibold">{t.readAll(w.noun)}</summary>
          <ol className="mx-auto max-w-2xl space-y-3 pb-6">
            {transcript.map((m, i) => {
              const you = m.role === "user";
              return (
                <li key={i} className={`flex ${you ? "justify-end" : ""}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${you ? "rounded-br-none bg-gold/15" : "rounded-bl-none bg-foreground/[0.07]"}`}>
                    <p className="text-xs font-semibold text-foreground/60">{you ? copy.practice.you : practice.characterName}</p>
                    <p lang="en">{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </details>
      )}
    </article>
  );
}

function Fact({ icon, value, label }: { icon: SketchIconName; value: string; label: string }) {
  return (
    <li className="flex flex-1 flex-col items-center gap-1 text-center sm:flex-none sm:flex-row sm:gap-3 sm:text-left">
      <SketchIcon name={icon} className="h-9 w-9 text-gold" />
      <span>
        <span className="block font-display text-2xl font-bold leading-tight">{value}</span>
        <span className="block text-xs text-foreground/60 sm:text-sm">{label}</span>
      </span>
    </li>
  );
}

function Section({ icon, title, aside, children }: { icon: SketchIconName; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-10">
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="flex items-center gap-3 font-display text-2xl font-semibold leading-tight">
          <SketchIcon name={icon} className="h-8 w-8 text-gold" />
          {title}
        </h2>
        {aside && <p className="rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold">▲ {aside}</p>}
      </div>
      {children}
    </section>
  );
}

function Panel({ icon, title, className, children }: { icon: SketchIconName; title: string; className: string; children: ReactNode }) {
  return (
    <section className={`flex gap-4 rounded-2xl border p-5 sm:gap-6 sm:p-6 ${className}`}>
      <SketchIcon name={icon} className="h-10 w-10 text-gold sm:h-14 sm:w-14" />
      <div className="min-w-0">
        <h2 className="mb-1.5 font-display text-xl font-semibold">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** The quotes inside a text, marked: they are what is worth saying aloud. */
function Marked({ children }: { children: string }) {
  return children.split(/(«[^»]+»|“[^”]+”)/).map((part, i) =>
    i % 2 ? (
      <span key={i} lang="en" className="rounded bg-gold/15 box-decoration-clone px-1 font-medium text-foreground">{part}</span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Bubble({ tone, children }: { tone: "gold" | "plain"; children: ReactNode }) {
  return (
    <p lang="en" className={`mt-2 w-fit rounded-2xl px-4 py-2.5 ${tone === "gold" ? "rounded-br-none bg-gold/20 font-semibold" : "rounded-bl-none bg-foreground/[0.07] text-foreground/75"}`}>
      {children}
    </p>
  );
}

function Correction({ t, c }: { t: CourseCopy; c: { said: string; better: string; why: string } }) {
  return (
    <li className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <p className="text-sm text-foreground/60">{t.report.youSaid}</p>
      <Bubble tone="plain">{c.said}</Bubble>
      <div className="mt-3 flex flex-col items-end">
        <p className="text-sm font-semibold text-gold">{t.report.better}</p>
        <Bubble tone="gold">{c.better}</Bubble>
      </div>
      <p className="mt-3 border-t border-line pt-3 text-[15px] text-foreground/70"><Marked>{c.why}</Marked></p>
    </li>
  );
}
