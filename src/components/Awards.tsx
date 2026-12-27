/**
 * Awards and programmes of ISYFU, the company behind the site. They belong to
 * the company, not to this product: keep the attribution and the exact award
 * category. Source for every line: https://isyfu.com/prensa/
 */
const AWARDS = [
  {
    year: "2026",
    title: "2 Premios Excelencia Educativa",
    detail:
      "Mejor Innovación Educativa en Seguridad mediante IA y Mejor Centro de Formación Online en Seguridad, Emergencias y Defensa.",
  },
  {
    year: "2026",
    title: "Top 101 Spain Up Nation",
    detail: "Entre las 101 startups con más impacto de España, elegidas por Enisa y Foro ADR entre 367 candidaturas.",
  },
  {
    year: "2025",
    title: "Acelerada en Lanzadera",
    detail: "Seleccionada por la aceleradora de Valencia en su promoción de 125 startups.",
  },
  {
    year: "2026",
    title: "Startup certificada por ENISA",
    detail: "Reconocida como empresa emergente según la Ley de Startups.",
  },
];

export default function Awards() {
  return (
    <section className="bg-background text-foreground py-16 border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold text-gold uppercase tracking-[0.2em] mb-3">Quién está detrás</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Una empresa premiada por innovar en educación</h2>
          <p className="mx-auto mt-3 max-w-2xl text-foreground/60">
            aprendoinglés es un proyecto de ISYFU, una startup de formación de Badajoz. Estos reconocimientos son suyos.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((a) => (
            <li key={a.title} className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm font-semibold text-gold">{a.year}</p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{a.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-foreground/60">
          También finalista de los Premios Extremadura Empresarial 2026 e impulsada por Extremadura Open Future.{" "}
          <a href="https://isyfu.com/prensa/" target="_blank" rel="noopener" className="text-gold underline">
            Ver las fuentes
          </a>
        </p>
      </div>
    </section>
  );
}
