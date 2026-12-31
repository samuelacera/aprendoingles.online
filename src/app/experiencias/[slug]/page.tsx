import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import { EXPERIENCES, experienceBySlug } from "@/lib/experiences";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EXPERIENCES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = experienceBySlug((await params).slug);
  if (!e) return {};
  return {
    ...e.seo,
    alternates: { canonical: `/experiencias/${e.slug}` },
    openGraph: { ...e.seo, type: "website", locale: "es_ES", siteName: "aprendoingles.online", images: [e.cover] },
  };
}

const HOW: { icon: SketchIconName; title: string; text: string }[] = [
  { icon: "book", title: "Lee el caso", text: "Qué ha pasado, a qué hora y quién estaba en la casa." },
  { icon: "mic", title: "Interroga a los cuatro", text: "Hablas con cada uno hasta cuatro minutos. Solo una vez." },
  { icon: "search", title: "Ata cabos", text: "Lo que confiesan se apunta solo en tu libreta. Busca lo que no encaja." },
  { icon: "target", title: "Acusa", text: "Quién fue, por qué y qué le delata. Una sola oportunidad." },
];

const FAQ = [
  { q: "¿Tengo nivel para jugar?", a: "Está pensado para un B1: frases cortas y palabras de todos los días. Si te quedas en blanco, tienes ideas de preguntas en pantalla, con su traducción." },
  { q: "¿Y si no me entienden?", a: "Te lo dicen y lo vuelves a intentar, como con cualquiera. Un verbo mal conjugado no estropea un interrogatorio." },
  { q: "¿Qué necesito?", a: "Un móvil o un ordenador con micrófono, un sitio tranquilo y unos 25 minutos. Si tienes que parar entre un sospechoso y otro, tu partida te espera." },
  { q: "¿Cuánto cuesta?", a: "La primera partida es gratis. Solo tienes que crear tu cuenta." },
];

export default async function ExperiencePage({ params }: Props) {
  const e = experienceBySlug((await params).slug);
  if (!e) notFound();
  const play = `/experiencias/${e.slug}/jugar`;
  const button = "inline-block rounded-lg bg-gold px-8 py-3.5 text-center text-lg font-semibold text-ink transition-colors hover:bg-gold-light";

  return (
    <div className="bg-background text-foreground">
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        {/* eslint-disable-next-line @next/next/no-img-element -- optimised file */}
        <img src={e.image} alt={e.imageAlt} width={1280} height={720} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20 sm:bg-gradient-to-r sm:from-ink sm:via-ink/75 sm:to-transparent" />
        <div className="mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 pb-12 pt-40 sm:justify-center sm:px-6 sm:py-20 lg:min-h-[38rem] lg:px-8">
          <h1 className="max-w-xl">
            <span lang="en" className="block font-display text-5xl font-bold leading-[1.05] sm:text-7xl">{e.title}</span>
            <span className="mt-4 block text-xl font-medium leading-snug sm:text-2xl">Un juego de misterio en inglés, nivel {e.level}, que se resuelve hablando</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-cream/85">{e.tagline}</p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={play} className={button}>Jugar gratis</Link>
            <p className="text-[15px] text-cream/80">Unos {e.minutes} minutos, con micrófono</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <section>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Cuatro sospechosos. Los cuatro esconden algo.</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {e.suspects.map((s) => (
              <li key={s.id}>
                {/* eslint-disable-next-line @next/next/no-img-element -- optimised file */}
                <img src={s.photo} alt={s.name} width={640} height={640} loading="lazy" className="aspect-square w-full rounded-2xl border border-line object-cover" />
                <h3 lang="en" className="mt-3 font-display text-xl font-semibold leading-tight">{s.name}</h3>
                <p lang="en" className="text-sm text-gold">{s.role}</p>
                <p className="mt-1.5 text-[15px] leading-snug text-foreground/75">{s.bioEs}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Cómo se juega</h2>
          <ol className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW.map((h, i) => (
              <li key={h.title} className="relative flex gap-4 lg:block">
                {i < HOW.length - 1 && <span aria-hidden="true" className="absolute left-20 right-0 top-8 hidden h-0.5 bg-gold/40 lg:block" />}
                <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-background">
                  <SketchIcon name={h.icon} className="h-8 w-8" />
                </span>
                <div className="lg:mt-4">
                  <h3 className="text-lg font-semibold">{h.title}</h3>
                  <p className="mt-1 leading-relaxed text-foreground/75">{h.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Lo que practicas sin darte cuenta</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {e.practise.map((x) => (
              <li key={x.title}>
                <SketchIcon name={x.icon} className="h-12 w-12 text-gold" />
                <h3 className="mt-3 text-lg font-semibold">{x.title}</h3>
                <p className="mt-1 leading-relaxed text-foreground/75">{x.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-line pt-6 text-foreground/80">
            Al cerrar el caso recibes un informe con tu nivel, tu mejor pregunta y lo que más te conviene corregir.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Antes de entrar</h2>
          <dl className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="text-lg font-semibold">{f.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-foreground/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="text-center">
          <p lang="en" className="text-balance font-display text-3xl font-bold sm:text-4xl">The killer is still inside.</p>
          <Link href={play} className={`${button} mt-6`}>Empezar a interrogar</Link>
        </section>
      </div>
    </div>
  );
}
