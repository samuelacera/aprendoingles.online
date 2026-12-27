/**
 * Awards and programmes of ISYFU, the company behind the site. They belong to
 * the company, not to this product: keep the attribution line.
 * Source for every one: https://isyfu.com/prensa/
 *
 * The files in /images/premios are used as masks, so each mark takes the text
 * colour and works in both themes. `ratio` is the width / height of the file.
 */
const SEALS = [
  { src: "entidad-premiada.webp", name: "Premios Excelencia Educativa: entidad premiada 2026" },
  { src: "entidad-recomendada.webp", name: "Premios Excelencia Educativa: entidad recomendada, edición 2026" },
];

const LOGOS = [
  { src: "top101.svg", name: "Top 101 Spain Up Nation", caption: "Top 101 startups · 2026", ratio: 5.96, height: 40 },
  { src: "lanzadera.svg", name: "Lanzadera", caption: "Acelerada en Lanzadera · 2025", ratio: 7.79, height: 26 },
  { src: "enisa.svg", name: "ENISA", caption: "Startup certificada · 2026", ratio: 4.69, height: 40 },
  { src: "telefonica.webp", name: "Telefónica", caption: "Extremadura Open Future · 2022", ratio: 4.16, height: 40 },
];

function Mark({ src, name, className, style }: { src: string; name: string; className?: string; style?: React.CSSProperties }) {
  const mask = `url(/images/premios/${src}) center / contain no-repeat`;
  return (
    <span role="img" aria-label={name} className={`block bg-current ${className ?? ""}`} style={{ mask, WebkitMask: mask, ...style }} />
  );
}

export default function Awards() {
  return (
    <section id="premios" className="scroll-mt-16 bg-background text-foreground py-16 border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Detrás hay una empresa premiada</h2>
        <p className="mx-auto mt-3 max-w-xl text-foreground/60">
          aprendoinglés es un proyecto de ISYFU, startup de formación reconocida por su innovación educativa.
        </p>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-16 text-gold">
          {SEALS.map((s) => (
            <li key={s.src}>
              <Mark src={s.src} name={s.name} className="size-36 sm:size-52" />
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {LOGOS.map((l) => (
            <li key={l.src} className="flex flex-col items-center gap-4">
              <span className="flex h-10 w-full items-center justify-center text-foreground/85">
                <Mark src={l.src} name={l.name} className="max-w-full" style={{ height: l.height, width: l.height * l.ratio }} />
              </span>
              <span className="text-xs text-foreground/60">{l.caption}</span>
            </li>
          ))}
        </ul>

        <a href="https://isyfu.com/prensa/" target="_blank" rel="noopener" className="mt-10 inline-block text-sm text-gold underline">
          Ver premios y prensa
        </a>
      </div>
    </section>
  );
}
