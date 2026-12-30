import Link from "next/link";
import type { ReactNode } from "react";
import SectorSketch from "@/components/SectorSketch";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import {
  ENGLISH,
  MIN_PRACTICES,
  MIN_PRACTICE_WORDS,
  REFRESH_EVERY,
  change,
  latest,
  speakingLevel,
  wordsPerTurn,
  type EnglishKey,
  type Practice,
} from "@/lib/speaking-report";
import type { SpeakingProfile as Profile } from "@/lib/speaking-profile";
import LevelSteps from "./LevelSteps";
import ScoreTrend from "./ScoreTrend";
import SpeakingUpdater from "./SpeakingUpdater";

const DAY = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" });
const SHORT = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "Europe/Madrid" });
const one = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 1 });

const SKILL_ICON: Record<EnglishKey, SketchIconName> = {
  fluency: "chat",
  grammar: "exercise",
  vocabulary: "words",
  clarity: "headphones",
};

/** Sketch of each recommended practice, from the course in its link. */
const SKETCH: [RegExp, string][] = [
  [/ventas|negocia/, "ventas"],
  [/ciberseguridad|tecnolog|programa|informatic/, "tecnologia"],
  [/enfermer|salud|medic/, "salud"],
  [/marketing/, "marketing"],
  [/finan|contab/, "finanzas"],
  [/turismo|hotel|hostel/, "turismo"],
  [/derecho|legal|jurid/, "derecho"],
  [/reunion|presenta|entrevista|telefon/, "habilidades"],
];
const sketchOf = (href: string) => SKETCH.find(([re]) => re.test(href.split("/")[2] ?? ""))?.[1] ?? "negocios";

/** «Tu inglés»: how the learner speaks across all their practices. */
export default function SpeakingProfile({ profile }: { profile: Profile }) {
  const { practices, analysis: a, analysedAt, newPractices, stale } = profile;
  const level = speakingLevel(practices);
  if (practices.length < MIN_PRACTICES || !level) return <NotYet count={practices.length} />;

  const dates = new Map(practices.map((p) => [p.id, p.date]));
  const missing = REFRESH_EVERY - newPractices;

  return (
    <article>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Así hablas inglés hoy</h1>

      {/* At a glance: drawings and numbers first, the words further down. */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section className="flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <p className="font-display text-7xl font-bold leading-none text-gold">{level.level}</p>
            <div>
              <h2 className="font-semibold">Tu nivel hablando</h2>
              <p className="text-sm text-foreground/60">
                Lo dan {level.matching} de tus últimas {level.of} prácticas
              </p>
            </div>
          </div>
          <LevelSteps level={level.level} next={level.next} className="mx-auto mt-auto w-full max-w-md pt-4" />
        </section>
        <div className="grid gap-4 sm:grid-cols-2">
          {ENGLISH.map((s) => (
            <Trend key={s.key} skill={s} practices={practices} />
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-foreground/60">
        Nota sobre 10, media de tus tres últimas prácticas. Cada punto es una práctica; si es más difícil, la nota baja aunque hables igual de bien.
      </p>

      <ul className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-line bg-surface px-3 py-5 sm:gap-6 sm:px-6">
        <Fact icon="mic" value={practices.length} label="prácticas" />
        <Fact icon="speaker" value={practices.reduce((n, p) => n + p.words, 0)} label="palabras dichas en total" />
        <Fact icon="chat" value={wordsPerTurn(practices)} label="palabras cada vez que hablas" />
      </ul>

      {stale && (
        <div className="mt-8">
          <SpeakingUpdater first={!a} />
        </div>
      )}

      {a && (
        <>
          <p className="mt-10 flex items-start gap-4 sm:items-center sm:gap-6">
            <SketchIcon name="star" className="h-10 w-10 text-gold sm:h-14 sm:w-14" />
            <span className="font-display text-xl font-semibold leading-snug sm:text-3xl">{a.headline}</span>
          </p>

          <Section icon="target" title="Qué hacer ahora" note="Por orden: la primera es la que más se va a notar.">
            <ol className="grid gap-4 lg:grid-cols-3">
              {a.ideas.map((idea, i) => (
                <li key={idea.title} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
                  <div className="flex items-start justify-between" aria-hidden>
                    <p className="font-display text-3xl font-bold text-gold">{i + 1}</p>
                    <SectorSketch slug={idea.lesson ? sketchOf(idea.lesson.href) : "educacion"} className="h-24 w-24 text-foreground/70" />
                  </div>
                  <h3 className="mt-1 text-lg font-semibold">{idea.title}</h3>
                  <p className="mt-2 flex-1 text-foreground/75">{idea.how}</p>
                  {idea.lesson && (
                    <div className="mt-4 border-t border-line pt-4">
                      <p className="text-sm text-foreground/60">{idea.lesson.course}</p>
                      <p className="text-sm font-semibold">{idea.lesson.title}</p>
                      <Link
                        href={idea.lesson.href}
                        aria-label={`Practicarlo: ${idea.lesson.title}`}
                        className={`mt-3 inline-block rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                          i === 0 ? "bg-gold text-ink hover:bg-gold-light" : "border border-line hover:border-gold"
                        }`}
                      >
                        Practicarlo
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          <div className="grid gap-x-6 lg:grid-cols-2 lg:items-start">
            <Section icon="chat" title="Cómo te expresas">
              <Card>
                <p className="leading-relaxed text-foreground/85">{a.portrait}</p>
                {a.strengths.length > 0 && (
                  <>
                    <Sub icon="star">Lo que ya te sale</Sub>
                    <ul className="mt-3 space-y-4">
                      {a.strengths.map((s) => (
                        <li key={s.said}>
                          <p>{s.point}</p>
                          <Said id={s.practiceId} text={s.said} date={dates.get(s.practiceId)} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {a.habits.length > 0 && (
                  <>
                    <Sub icon="refresh">Costumbres al hablar</Sub>
                    <ul className="mt-3 space-y-4">
                      {a.habits.map((h) => (
                        <li key={h.said}>
                          <p>{h.point}</p>
                          <Said id={h.practiceId} text={h.said} date={dates.get(h.practiceId)} />
                          <Better text={h.instead} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Card>
            </Section>

            <div>
              <Section icon="steps" title={level.next ? `Del ${level.level} al ${level.next}` : `Tu ${level.level}`}>
                <Card>
                  <p className="text-foreground/85">{a.level_why}</p>
                  <Sub icon="flag">{level.next ? "Lo que te falta" : "Lo que lo puliría"}</Sub>
                  <ul className="mt-2 space-y-2">
                    {a.next_level.map((n) => (
                      <li key={n} className="flex gap-3">
                        <span aria-hidden className="text-gold">○</span>
                        <span className="min-w-0">{n}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Section>

              <Section icon="refresh" title="Errores que repites">
                {a.patterns.length ? (
                  <div className="space-y-3">
                    {a.patterns.map((p, i) => (
                      <details key={p.title} open={i === 0} className="rounded-2xl border border-line bg-surface px-5">
                        <summary className="cursor-pointer py-4 font-semibold">{p.title}</summary>
                        <div className="pb-5">
                          <p className="text-foreground/75">{p.why}</p>
                          <ul className="mt-4 space-y-4">
                            {p.examples.map((e) => (
                              <li key={e.said}>
                                <Said id={e.practiceId} text={e.said} date={dates.get(e.practiceId)} />
                                <Better text={e.better} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </details>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <p className="text-foreground/75">Ningún error aparece en varias prácticas. Los sueltos los tienes en el resumen de cada una.</p>
                  </Card>
                )}
              </Section>
            </div>
          </div>
        </>
      )}

      <Section icon="chart" title="Práctica a práctica">
        <details className="rounded-2xl border border-line bg-surface px-5">
          <summary className="cursor-pointer py-4 font-semibold">Ver todas tus prácticas</summary>
          <div className="overflow-x-auto pb-5">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="text-foreground/60">
                <tr>
                  <th scope="col" className="py-2 pr-4 font-normal">Práctica</th>
                  <th scope="col" className="py-2 pr-4 font-normal">Nivel</th>
                  {ENGLISH.map((s) => (
                    <th key={s.key} scope="col" className="py-2 pr-4 text-right font-normal">{s.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[...practices].reverse().map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 pr-4">
                      <Link href={`/practica/${p.id}`} className="font-semibold hover:text-gold">{p.title}</Link>
                      <span className="block text-foreground/60">{SHORT.format(new Date(p.date))}{p.guided && " · guiada"}</span>
                    </td>
                    <td className="py-2 pr-4">{p.cefr}</td>
                    {ENGLISH.map((s) => (
                      <td key={s.key} className="py-2 pr-4 text-right tabular-nums">{p.scores[s.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Section>

      <footer className="mt-10 max-w-3xl space-y-2 text-sm text-foreground/60">
        <p>
          Este análisis lo escribe una inteligencia artificial a partir del texto de tus conversaciones. No tiene en cuenta la
          pronunciación, porque solo lee lo que dices, no lo escucha, y el nivel es una orientación, no un título oficial. Las prácticas guiadas
          cuentan la mitad para el nivel.
        </p>
        {a && analysedAt && !stale && (
          <p>
            Escrito el {DAY.format(new Date(analysedAt))}. Lo renovamos cada {REFRESH_EVERY} prácticas:{" "}
            {missing === 1 ? "te falta 1" : `te faltan ${missing}`}.
          </p>
        )}
      </footer>
    </article>
  );
}

/** One skill: drawing, mark, how far it has come and its line. */
function Trend({ skill, practices }: { skill: (typeof ENGLISH)[number]; practices: Practice[] }) {
  const c = change(practices, skill.key);
  const diff = c ? c.now - c.before : 0;
  return (
    <section className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-line bg-surface p-4 sm:block sm:p-5">
      <div>
        <div className="flex items-center gap-2 sm:gap-3">
          <SketchIcon name={SKILL_ICON[skill.key]} className="h-7 w-7 text-gold sm:h-9 sm:w-9" />
          <div>
            <h2 className="font-semibold">{skill.label}</h2>
            <p className="hidden text-sm text-foreground/60 sm:block">{skill.hint}</p>
          </div>
        </div>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-4xl font-bold">{one(latest(practices, skill.key))}</span>
          {c && (
            <span className="text-sm text-foreground/70">
              {Math.abs(diff) < 0.5 ? "= Estable" : `${diff > 0 ? "▲ Sube" : "▼ Baja"} ${one(Math.abs(diff))}`}
              <span className="sr-only sm:not-sr-only"> desde el principio</span>
            </span>
          )}
        </p>
      </div>
      <div className="sm:mt-2">
        <ScoreTrend label={skill.label} skill={skill.key} practices={practices} />
      </div>
    </section>
  );
}

function Fact({ icon, value, label }: { icon: SketchIconName; value: number; label: string }) {
  return (
    <li className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left">
      <SketchIcon name={icon} className="h-8 w-8 text-gold sm:h-10 sm:w-10" />
      <span>
        <span className="block font-display text-2xl font-bold leading-tight sm:text-3xl">{value.toLocaleString("es-ES", { useGrouping: "always" })}</span>
        <span className="block text-xs text-foreground/60 sm:text-sm">{label}</span>
      </span>
    </li>
  );
}

function NotYet({ count }: { count: number }) {
  const left = MIN_PRACTICES - count;
  return (
    <div className="mx-auto max-w-xl py-10 text-center">
      <SketchIcon name="mic" className="mx-auto h-16 w-16 text-gold" />
      <h1 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
        {left === 1 ? "Te falta una práctica" : `Te faltan ${left} prácticas`} para conocer tu inglés
      </h1>
      <p className="mt-4 text-foreground/70">
        Con {MIN_PRACTICES} conversaciones ya se ve cómo te expresas, qué nivel tienes hablando, qué errores repites y qué te
        conviene trabajar.
      </p>
      <div className="mx-auto mt-6 flex max-w-xs gap-1.5" role="img" aria-label={`${count} de ${MIN_PRACTICES} prácticas`}>
        {Array.from({ length: MIN_PRACTICES }, (_, i) => (
          <span key={i} className={`h-2.5 flex-1 rounded-full ${i < count ? "bg-gold" : "bg-overlay"}`} />
        ))}
      </div>
      <p className="mt-3 text-sm text-foreground/60">Cuentan aquellas en las que dices al menos {MIN_PRACTICE_WORDS} palabras.</p>
      <Link href="/cursos" className="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-light">
        Elegir una práctica
      </Link>
    </div>
  );
}

function Section({ icon, title, note, children }: { icon: SketchIconName; title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 font-display text-2xl font-semibold">
        <SketchIcon name={icon} className="h-8 w-8 text-gold" />
        {title}
      </h2>
      {note && <p className="mt-1 max-w-3xl text-sm text-foreground/60">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">{children}</div>;
}

function Sub({ icon, children }: { icon: SketchIconName; children: ReactNode }) {
  return (
    <h3 className="mt-6 flex items-center gap-2 font-semibold text-gold">
      <SketchIcon name={icon} className="h-5 w-5" />
      {children}
    </h3>
  );
}

/** The same thing, well said. */
function Better({ text }: { text: string }) {
  return (
    <p className="mt-2 flex gap-2 rounded-xl rounded-tl-none bg-gold/15 px-3 py-2">
      <span aria-hidden className="text-gold">✓</span>
      <span className="min-w-0">
        <span className="sr-only">Mejor: </span>
        <span lang="en" className="font-semibold">{text}</span>
      </span>
    </p>
  );
}

/** Their own words, linked to the practice where they said them. */
function Said({ id, text, date }: { id: string; text: string; date?: string }) {
  return (
    <p className="mt-1 text-sm text-foreground/60">
      Dijiste: «<span lang="en">{text}</span>»{" "}
      <Link href={`/practica/${id}`} className="whitespace-nowrap underline decoration-line underline-offset-2 hover:text-gold">
        {date ? SHORT.format(new Date(date)) : "ver"}
      </Link>
    </p>
  );
}
