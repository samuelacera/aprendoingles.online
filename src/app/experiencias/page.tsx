import type { Metadata } from "next";
import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { EXPERIENCES } from "@/lib/experiences";

const TITLE = "Experiencias: juegos para aprender inglés hablando";
const DESCRIPTION =
  "Historias que se juegan hablando inglés: tú preguntas de viva voz y los personajes te contestan. Empieza por The Last Toast, un misterio de nivel B1.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/experiencias" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", locale: "es_ES", siteName: "aprendoingles.online", images: [EXPERIENCES[0].cover] },
};

export default function ExperiencesPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h1 className="max-w-3xl text-balance font-display text-4xl font-bold leading-tight sm:text-6xl">Aquí el inglés se juega hablando</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">
          Historias en las que tú eres el protagonista. Hablas de viva voz, los personajes te contestan y lo que preguntes cambia lo que descubres.
        </p>

        <ul className="mt-12 space-y-8">
          {EXPERIENCES.map((e) => (
            <li key={e.slug}>
              <Link href={`/experiencias/${e.slug}`} className="group grid overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-gold lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- optimised file */}
                <img src={e.image} alt={e.imageAlt} width={1280} height={720} className="aspect-video h-full w-full object-cover" />
                <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
                  <h2 lang="en" className="font-display text-3xl font-bold leading-tight sm:text-4xl">{e.title}</h2>
                  <p className="text-lg leading-relaxed text-foreground/80">{e.tagline}</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-foreground/70">
                    <li className="flex items-center gap-2"><SketchIcon name="steps" className="h-6 w-6 text-gold" /> Nivel {e.level}</li>
                    <li className="flex items-center gap-2"><SketchIcon name="clock" className="h-6 w-6 text-gold" /> {e.minutes} minutos</li>
                    <li className="flex items-center gap-2"><SketchIcon name="mic" className="h-6 w-6 text-gold" /> {e.suspects.length} conversaciones</li>
                  </ul>
                  <span className="mt-2 w-fit rounded-lg bg-gold px-7 py-3 font-semibold text-ink transition-colors group-hover:bg-gold-light">Ver el caso</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
