import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";

const reasons: { icon: SketchIconName; title: string; description: string }[] = [
  {
    icon: "briefcase",
    title: "Inglés de tu sector, no genérico",
    description:
      "Cada curso está diseñado con el vocabulario, situaciones y documentos reales de tu profesión. Aprendes lo que vas a usar mañana en tu trabajo.",
  },
  {
    icon: "clock",
    title: "Aprende a tu ritmo",
    description:
      "Contenido disponible 24/7. Lecciones de 15-20 minutos pensadas para profesionales con agenda apretada. Sin horarios fijos.",
  },
  {
    icon: "chart",
    title: "Progreso medible",
    description:
      "Evaluaciones por módulo, seguimiento de tu avance y certificado al completar cada nivel. Sabes exactamente dónde estás.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-surface text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-gold uppercase tracking-[0.2em] mb-4">
            Por qué elegirnos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            Inglés profesional con resultados reales
          </h2>
          <p className="text-foreground/60 mt-5 max-w-2xl mx-auto text-lg">
            No es otro curso de inglés. Es formación diseñada para que tu carrera avance.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group bg-surface-2 rounded-2xl border border-line p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl hover:shadow-gold/10"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-gold bg-gold/10 mb-6 group-hover:bg-gold group-hover:text-ink group-hover:scale-110 transition-all">
                <SketchIcon name={r.icon} className="w-9 h-9" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{r.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
