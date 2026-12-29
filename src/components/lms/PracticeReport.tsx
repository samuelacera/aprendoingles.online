import Link from "next/link";
import type { ReactNode } from "react";
import { ANALYSIS_EUR, HINT_EUR, euros, voiceCost } from "@/lib/practice-cost";
import {
  ORDER,
  SCORE_LABELS,
  STATUS,
  points,
  practiceHref,
  stepsSummary,
  wordsFor,
  type Report,
} from "@/lib/practice-report";
import type { PracticeSessionView } from "@/lib/practice-session";
import CostNote from "./CostNote";
import { DoneMark } from "./LessonDone";

const WHEN = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});

/** Encouraging, but never says it went well when it didn't. */
function headline(goalAchieved: boolean | null, pts: number, total: number) {
  if (goalAchieved) return "¡Misión conseguida!";
  if (!total) return "Primer contacto hecho";
  if (pts / total >= 0.5) return "Te ha faltado poco";
  return "Ya has roto el hielo";
}

/**
 * The report of one practice, on its own page: how it went and what to do
 * next on top; the method on the left, the English on the right.
 */
export default function PracticeReport({
  session,
  report,
  showCost,
}: {
  session: PracticeSessionView;
  report: Report;
  showCost: boolean;
}) {
  const { practice, previousSteps, courseSlug, lessonSlug, lessonDone, nextLesson, hintsUsed } = session;
  const w = wordsFor(practice.inPerson);
  const f = report.feedback;
  const secs = Math.round(report.durationSeconds ?? 0);
  const callCost = voiceCost(secs);
  const hintsCost = hintsUsed * HINT_EUR;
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
          {practice.title}, con {practice.characterName} · {WHEN.format(new Date(session.startedAt))} ·{" "}
          {Math.floor(secs / 60)} min {secs % 60} s{session.guided && " · guiada"}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          {headline(report.goalAchieved, points(steps), steps.length)}
        </h1>
        {steps.length > 0 && (
          <>
            <p className="mt-3 text-lg text-foreground/70">
              Tus {steps.length} pasos: <strong className="text-gold">{stepsSummary(steps)}</strong>.
              {improved && " Mejor que la última vez."}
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
            <strong>Imprescindible para la próxima:</strong> {f.must_fix}
          </p>
        )}
        {f?.next_focus && (
          <p className="mt-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">
            <strong>Para la próxima {w.noun}:</strong> {f.next_focus}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={practiceHref(courseSlug, lessonSlug)}
            className="rounded-full bg-gold px-6 py-3 text-center font-semibold text-ink transition hover:bg-gold-light"
          >
            {points(steps) < steps.length ? "Repetir y rematar los pasos" : `Repetir la ${w.noun}`}
          </Link>
          {nextLesson && lessonDone !== null && (
            <Link
              href={`/cursos/${courseSlug}/${nextLesson.slug}`}
              className="rounded-full border border-line px-6 py-3 text-center font-semibold transition hover:border-gold"
            >
              Siguiente lección ›
            </Link>
          )}
          {lessonDone === true && (
            <p className="flex items-center gap-2 font-semibold text-gold">
              <DoneMark className="h-6 w-6" /> Lección hecha
            </p>
          )}
          {lessonDone === false && (
            <p className="text-sm text-foreground/70">Para que la lección cuente como hecha, habla al menos un minuto.</p>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          {steps.length > 0 && (
            <Card title="Tus pasos">
              <ul className="divide-y divide-line">
                {sorted.map((s) => (
                  <li key={s.step} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <span className={`w-4 shrink-0 text-center ${STATUS[s.status].color}`} aria-hidden>
                      {STATUS[s.status].icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">
                        <span className="sr-only">{STATUS[s.status].sr}</span>
                        {s.step}
                      </p>
                      {s.status !== "done" && s.tip && <p className="mt-0.5 text-sm text-foreground/70">{s.tip}</p>}
                      {s.status !== "done" && s.phrase && (
                        <p lang="en" className="mt-1 text-gold">«{s.phrase}»</p>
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
            <Card title="Lo que has hecho bien">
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
            <Card title={report.cefr ? `Tu inglés: nivel ${report.cefr} en esta ${w.noun}` : "Tu inglés"}>
              {f?.level_note && <p className="text-foreground/80">{f.level_note}</p>}
              <p className="mt-3 text-sm">
                <Link href="/mi-cuenta/ingles" className="font-semibold text-gold hover:underline">
                  Cómo hablas en todas tus prácticas ›
                </Link>
              </p>
              {first && (
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-gold">La mejora que más se va a notar</h3>
                  <ul className="mt-2">
                    <Correction c={first} />
                  </ul>
                  {others.length > 0 && (
                    <details className="mt-2">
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
            </Card>
          )}

          {practice.mustUse.length > 0 && (
            <Card title="Expresiones de la lección">
              <ul className="space-y-1.5" lang="en">
                {practice.mustUse.map((p) => {
                  const ok = used.has(p.trim().toLowerCase());
                  return (
                    <li key={p} className={ok ? "" : "text-foreground/60"}>
                      <span aria-hidden className={ok ? "text-green-500" : ""}>{ok ? "✓" : "○"}</span>{" "}
                      <span className="sr-only" lang="es">{ok ? "Usada: " : "Sin usar: "}</span>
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
          <Details title={`Leer la ${w.noun} entera`}>
            <div className="max-w-3xl space-y-3" lang="en">
              {session.transcript.map((t, i) => (
                <p key={i} className={t.role === "user" ? "" : "text-foreground/60"}>
                  <span className="font-semibold">{t.role === "user" ? "Tú" : practice.characterName}:</span> {t.text}
                </p>
              ))}
            </div>
          </Details>
        )}

        {report.scores && (
          <Details title="Ver el detalle por apartados">
            <p className="text-sm text-foreground/60">
              Aquí un 10 es un profesional que habla como un nativo: con un B1, lo normal es moverse entre 4 y 6.
            </p>
            <div className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {SCORE_LABELS.map((s) => (
                <div key={s.key}>
                  <div className="flex justify-between text-sm">
                    <span>
                      {s.label}
                      <span className="ml-1 text-xs text-foreground/60">{s.group === "skill" ? "habilidad" : "inglés"}</span>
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

      {showCost && (
        <div className="mt-6">
          <CostNote>
            Esta {w.noun} de {Math.floor(secs / 60)} min {secs % 60} s ha costado {euros(callCost)}
            {hintsUsed > 0 && <>, las {hintsUsed} rondas de ideas {euros(hintsCost)}</>} y su análisis, {euros(ANALYSIS_EUR)}:{" "}
            <strong className="text-foreground">{euros(callCost + hintsCost + ANALYSIS_EUR)}</strong> en total.
          </CostNote>
        </div>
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

function Correction({ c }: { c: { said: string; better: string; why: string } }) {
  return (
    <li className="rounded-xl border border-line bg-surface-2 p-4">
      <p className="text-sm text-foreground/60">Dijiste: «<span lang="en">{c.said}</span>»</p>
      <p lang="en" className="mt-1 font-semibold">{c.better}</p>
      <p className="mt-1 text-sm text-foreground/60">{c.why}</p>
    </li>
  );
}
