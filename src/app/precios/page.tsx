import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BillingButton from "@/components/billing/BillingButton";
import PlanPicker from "@/components/billing/PlanPicker";
import { proOpen } from "@/lib/billing";
import { testPayments } from "@/lib/stripe";
import { CALL_MINUTES, FREE_CALLS, INTERVIEW_PACK, PRICES, PRO_MINUTES, PURCHASE_TERMS, TOPUP_MINUTES, price } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Precios de aprendoinglés Pro",
  description: `Todos los cursos de inglés profesional y ${PRO_MINUTES} minutos al mes de conversación con corrección. Desde ${price(PRICES.monthly.eur)} al mes, sin permanencia.`,
  alternates: { canonical: "/precios" },
};

const FREE = [
  "La primera lección de cada curso",
  `${FREE_CALLS} llamadas de prueba de hasta ${CALL_MINUTES} minutos, con corrección`,
  "El test de nivel",
];
const PRO = [
  "Todos los cursos, con todas sus lecciones",
  `${PRO_MINUTES} minutos de llamadas al mes, unas ${PRO_MINUTES / CALL_MINUTES} llamadas completas`,
  "Tras cada llamada, qué has conseguido y qué decir mejor",
  `Recargas de ${TOPUP_MINUTES} minutos por ${price(PRICES.topup.eur)}, que no caducan`,
];
const PACK = [
  "El curso de inglés para entrevistas completo: 8 lecciones",
  `${INTERVIEW_PACK.minutes} minutos de llamadas con entrevistadores, unas ${INTERVIEW_PACK.minutes / CALL_MINUTES} completas`,
  "Tras cada llamada, qué has conseguido y qué decir mejor",
  "Un solo pago: ni el curso ni los minutos caducan",
];
const QUESTIONS = [
  {
    q: "¿Qué pasa si gasto mis minutos?",
    a: `Sigues con todos los cursos. Para volver a llamar, esperas al mes siguiente o recargas ${TOPUP_MINUTES} minutos.`,
  },
  {
    q: "¿Se acumulan los minutos del mes?",
    a: "No, los del plan empiezan de cero cada mes. Los de las recargas sí se guardan: solo se gastan cuando se acaban los del plan.",
  },
  {
    q: "¿Cómo cancelo?",
    a: "Desde «Mi cuenta», en dos clics. Mantienes Pro hasta el final de lo que ya has pagado.",
  },
  {
    q: "¿Hay reembolsos?",
    a: `No: el acceso es inmediato. Por eso puedes probar antes, gratis, la primera lección de cada curso y ${FREE_CALLS} llamadas.`,
  },
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span aria-hidden className="font-bold text-gold">
            ✓
          </span>
          <span className="text-foreground/80">{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PricingPage() {
  if (!proOpen()) notFound();
  return (
    <div className="bg-background text-foreground">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Practica el inglés de tu trabajo hablando
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground/70">
          Todos los cursos y {PRO_MINUTES} minutos al mes de llamadas con personajes que se comportan como tus clientes.
        </p>

        {testPayments() && (
          <p className="mt-6 max-w-2xl rounded-lg border border-gold/40 px-4 py-3 text-sm text-foreground/80">
            Estamos probando los pagos: Pro se podrá contratar muy pronto. Mientras tanto, puedes hacer el test de nivel
            y empezar gratis.
          </p>
        )}

        <div className="mt-10 grid items-start gap-6 md:grid-cols-5">
          <div className="rounded-2xl border border-gold/40 bg-surface-2 p-5 sm:p-8 md:col-span-3">
            <h2 className="font-display text-2xl font-semibold">Pro</h2>
            <div className="mt-5">
              <List items={PRO} />
            </div>
            <div className="mt-6">
              <PlanPicker />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8 md:col-span-2">
            <h2 className="font-display text-2xl font-semibold">Gratis</h2>
            <div className="mt-5">
              <List items={FREE} />
            </div>
            <Link
              href="/test-nivel"
              className="mt-6 block rounded-lg border border-line px-5 py-3 text-center font-semibold transition hover:border-gold/50"
            >
              Empezar por el test
            </Link>
          </div>
        </div>

        <div
          id="entrevista"
          className="mt-6 grid scroll-mt-24 gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-8 md:grid-cols-5 md:items-center"
        >
          <div className="md:col-span-3">
            <h2 className="font-display text-2xl font-semibold">{INTERVIEW_PACK.name}</h2>
            <p className="mt-2 text-foreground/70">
              ¿Tienes una entrevista en inglés a la vista? Una lección y una llamada al día, y llegas con las respuestas
              ensayadas en voz alta.
            </p>
            <div className="mt-5">
              <List items={PACK} />
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="mb-4 font-display text-3xl font-bold">
              {price(PRICES.interview.eur)}{" "}
              <span className="font-sans text-sm font-normal text-foreground/60">pago único</span>
            </p>
            <BillingButton action="interview" secondary>
              Preparar mi entrevista
            </BillingButton>
            <p className="mt-3 text-xs text-foreground/60">
              IVA incluido. Sin suscripción.{" "}
              <Link href={PURCHASE_TERMS} target="_blank" className="text-gold underline">Condiciones de compra</Link>.
            </p>
          </div>
        </div>

        <h2 className="mt-16 font-display text-2xl font-semibold">Antes de decidirte</h2>
        <dl className="mt-6 space-y-6">
          {QUESTIONS.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-semibold">{q}</dt>
              <dd className="mt-1 max-w-2xl text-foreground/70">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
