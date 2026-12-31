import Link from "next/link";
import type { ReactNode } from "react";
import {
  ORDER,
  SCORES,
  STATUS,
  points,
  practiceHref,
  stepsSummary,
  type Report,
} from "@/lib/practice-report";
import { courseCopy, talkWords, type CourseCopy } from "@/lib/course-copy";
import { nextLevel } from "@/lib/course-levels";
import { courseLang } from "@/lib/course-levels";
import type { PracticeSessionView } from "@/lib/practice-session";
import { DoneMark } from "./LessonDone";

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

/**
 * The report of one practice, on its own page: how it went and what to do
 * next on top; the method on the left, the English on the right.
 */
export default function PracticeReport({
  session,
  report,
}: {
  session: PracticeSessionView;
  report: Report;
}) {
  const { practice, previousSteps, courseSlug, lessonSlug, lessonDone, nextLesson } = session;
  const copy = courseCopy(courseSlug);
  const up = nextLevel(courseSlug);
  const t = copy.report;
  const w = talkWords(copy, practice.inPerson);
  const f = report.feedback;
  const secs = Math.round(report.durationSeconds ?? 0);
  const used = new Set((f?.phrases_used ?? []).map((p) => p.trim().toLowerCase()));
  const steps = f?.steps ?? [];
  const improved = previousSteps?.length === steps.length && points(steps) > points(previousSteps);
  const sorted = ORDER.flatMap((status) => steps.filter((s) => s.status === status));
  const [first, ...others] = f?.corrections ?? [];

  return (
    <article>
      <Link href={practiceHref(courseSlug, lessonSlug)} className="text-sm text-foreground/60 transition hover:text-gold">
        ‹ {session.lessonTitle}
      </Link>

      <header className="mt-6">
        <p className="text-sm text-foreground/60">
          {t.who(practice.title, practice.characterName)} · {when(session.startedAt, copy)} ·{" "}
          {Math.floor(secs / 60)} min {secs % 60} s{session.guided && t.guided}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          {headline(report.goalAchieved, points(steps), steps.length, t)}
        </h1>
        {steps.length > 0 && (
          <>
            <p className="mt-3 text-lg text-foreground/70">
              {t.yourSteps(steps.length)} <strong className="text-gold">{stepsSummary(steps, copy)}</strong>.
              {improved && t.improved}
            </p>
            <div className="mt-4 flex gap-1.5" aria-hidden>
              {sorted.map((s) => (
                <span key={s.step} className="h-2.5 flex-1 overflow-hidden rounded-full bg-overlay">
                  <span className="block h-full bg-gold" style={{ width: STATUS[s.status].fill }} />
                </span>
              ))}
            </div>
          </>
        )}
        {f?.summary && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/80">{f.summary}</p>}

        {f?.must_fix && (
          <p className="mt-6 rounded-xl border border-gold bg-surface px-4 py-3">
            <strong>{t.mustFix}</strong> {f.must_fix}
          </p>
        )}
        {f?.next_focus && (
          <p className="mt-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">
            <strong>{t.nextFocus(w.noun)}</strong> {f.next_focus}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={practiceHref(courseSlug, lessonSlug)}
            className="rounded-full bg-gold px-6 py-3 text-center font-semibold text-ink transition hover:bg-gold-light"
          >
            {points(steps) < steps.length ? t.repeatSteps : t.repeat(w.noun)}
          </Link>
          {nextLesson && lessonDone !== null && (
            <Link
              href={`/cursos/${courseSlug}/${nextLesson.slug}`}
              className="rounded-full border border-line px-6 py-3 text-center font-semibold transition hover:border-gold"
            >
              {t.nextLesson}
            </Link>
          )}
          {!nextLesson && lessonDone && up && (
            <Link
              href={`/cursos/${up.slug}`}
              className="rounded-full border border-line px-6 py-3 text-center font-semibold transition hover:border-gold"
            >
              {copy.lesson.toLevel(up.level)}
            </Link>
          )}
          {lessonDone === true && (
            <p className="flex items-center gap-2 font-semibold text-gold">
              <DoneMark label={copy.done} className="h-6 w-6" /> {copy.lessonDone}
            </p>
          )}
          {lessonDone === false && (
            <p className="text-sm text-foreground/70">{t.oneMinute}</p>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          {steps.length > 0 && (
            <Card title={t.steps}>
              <ul className="divide-y divide-line">
                {sorted.map((s) => (
                  <li key={s.step} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <span className={`w-4 shrink-0 text-center ${STATUS[s.status].color}`} aria-hidden>
                      {STATUS[s.status].icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">
                        <span className="sr-only">{t.status[s.status]}</span>
                        {s.step}
                      </p>
                      {s.status !== "done" && s.tip && <p className="mt-0.5 text-sm text-foreground/70">{s.tip}</p>}
                      {s.status !== "done" && s.phrase && (
                        <p lang="en" className="mt-1 text-gold">{copy.quote[0]}{s.phrase}{copy.quote[1]}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          {f && f.strengths.length > 0 && (
            <Card title={t.strengths}>
              <ul className="space-y-2">
                {f.strengths.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="text-green-500" aria-hidden>✓</span>
                    <span className="min-w-0">{s}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {(f?.level_note || report.cefr || first) && (
            <Card title={report.cefr ? t.englishAt(report.cefr, w.noun) : t.english}>
              {f?.level_note && <p className="text-foreground/80">{f.level_note}</p>}
              <p className="mt-3 text-sm">
                <Link href="/mi-cuenta/ingles" className="font-semibold text-gold hover:underline">
                  {t.allPractices}
                </Link>
              </p>
              {first && (
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-gold">{t.topFix}</h3>
                  <ul className="mt-2">
                    <Correction t={copy} c={first} />
                  </ul>
                  {others.length > 0 && (
                    <details className="mt-2">
                      <summary className="cursor-pointer py-2 text-sm font-semibold text-gold">
                        {t.moreFixes(others.length)}
                      </summary>
                      <ul className="mt-2 space-y-3">
                        {others.map((c) => (
                          <Correction key={c.said} t={copy} c={c} />
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )}
            </Card>
          )}

          {practice.mustUse.length > 0 && (
            <Card title={t.expressions}>
              <ul className="space-y-1.5" lang="en">
                {practice.mustUse.map((p) => {
                  const ok = used.has(p.trim().toLowerCase());
                  return (
                    <li key={p} className={ok ? "" : "text-foreground/60"}>
                      <span aria-hidden className={ok ? "text-green-500" : ""}>{ok ? "✓" : "○"}</span>{" "}
                      <span className="sr-only" lang={courseLang(courseSlug)}>{ok ? t.used : t.unused}</span>
                      {p}
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-2">
        {session.transcript.length > 0 && (
          <Details title={t.readAll(w.noun)}>
            <div className="max-w-3xl space-y-3" lang="en">
              {session.transcript.map((m, i) => (
                <p key={i} className={m.role === "user" ? "" : "text-foreground/60"}>
                  <span className="font-semibold">{m.role === "user" ? copy.practice.you : practice.characterName}:</span> {m.text}
                </p>
              ))}
            </div>
          </Details>
        )}

        {report.scores && (
          <Details title={t.detail}>
            <p className="text-sm text-foreground/60">
              {t.scale}
            </p>
            <div className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {SCORES.map((s) => (
                <div key={s.key}>
                  <div className="flex justify-between text-sm">
                    <span>
                      {t.scores[s.key]}
                      <span className="ml-1 text-xs text-foreground/60">{s.group === "skill" ? t.skill : t.language}</span>
                    </span>
                    <span className="font-mono">{report.scores![s.key]}/10</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-overlay">
                    <div className="h-full rounded-full bg-gold" style={{ width: `${(report.scores![s.key] ?? 0) * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Details>
        )}
      </div>

      {secs > 0 && (
        <p className="mt-6 text-sm text-foreground/60">
          {t.practised(Math.floor(secs / 60), secs % 60)}
        </p>
      )}
    </article>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <h2 className="mb-4 font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Details({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="rounded-2xl border border-line bg-surface px-4 sm:px-6">
      <summary className="cursor-pointer py-4 font-semibold">{title}</summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}

function Correction({ t, c }: { t: CourseCopy; c: { said: string; better: string; why: string } }) {
  return (
    <li className="rounded-xl border border-line bg-surface-2 p-4">
      <p className="text-sm text-foreground/60">{t.report.youSaid} {t.quote[0]}<span lang="en">{c.said}</span>{t.quote[1]}</p>
      <p lang="en" className="mt-1 font-semibold">{c.better}</p>
      <p className="mt-1 text-sm text-foreground/60">{c.why}</p>
    </li>
  );
}
