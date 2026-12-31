import SketchIcon from "@/components/SketchIcon";
import { Body, Title } from "@/components/lms/StopLayout";
import type { Experience } from "@/lib/experiences/types";
import { AudioScene } from "./parts";

/** The scene of the crime: what happened, told and drawn, and the minutes that matter. */
export default function CaseFile({ experience }: { experience: Experience }) {
  const { intro, facts, timeline } = experience;
  return (
    <Body className="!max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
        <div className="min-w-0">
          <AudioScene src={intro.audio} label="Escucha qué ha pasado">
            {/* eslint-disable-next-line @next/next/no-img-element -- optimised file */}
            <img src={experience.image} alt={experience.imageAlt} width={1280} height={720} className="aspect-video w-full object-cover" />
          </AudioScene>
          <details className="mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-gold">Leer lo que cuenta</summary>
            <p lang="en" className="whitespace-pre-line rounded-xl border border-line bg-surface p-4 leading-relaxed">{intro.text}</p>
          </details>
          <ul className="mt-2 grid gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <li key={f.en} className="rounded-xl border border-line bg-surface p-3.5">
                <SketchIcon name={f.icon} className="h-7 w-7 text-gold" />
                <p lang="en" className="mt-2 text-[15px] font-medium leading-snug">{f.en}</p>
                <p className="mt-1 text-[13px] leading-snug text-foreground/60">{f.es}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <Title>La noche, minuto a minuto</Title>
          <ol className="mt-4">
            {timeline.map((t, i) => (
              <li key={t.time} className="relative flex gap-4 pb-4 last:pb-0">
                {i < timeline.length - 1 && <span aria-hidden="true" className={`absolute left-[4.35rem] top-3 h-full w-0.5 ${t.key && timeline[i + 1].key ? "bg-gold" : "bg-foreground/20"}`} />}
                <span className={`w-12 shrink-0 text-right font-display text-lg font-semibold leading-tight tabular-nums ${t.key ? "text-gold" : ""}`}>{t.time}</span>
                <span aria-hidden="true" className={`relative mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 ${t.key ? "border-gold bg-gold" : "border-foreground/40 bg-background"}`} />
                <span className="min-w-0">
                  <span lang="en" className="block leading-snug">{t.en}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-foreground/60">{t.es}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex gap-3 rounded-xl border border-gold/40 bg-gold/10 p-4">
            <SketchIcon name="glass" className="h-9 w-9 text-gold" />
            <p className="leading-snug">
              <strong>La copa se quedó sola diez minutos</strong>, de <span className="whitespace-nowrap">11:10</span> a <span className="whitespace-nowrap">11:20</span>. ¿Dónde estaba cada uno?
            </p>
          </div>
        </div>
      </div>
    </Body>
  );
}
