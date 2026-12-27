"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const LEVELS = [
  { value: "A2", label: "A2 · Básico", hint: "Me apaño con frases sencillas" },
  { value: "B1", label: "B1 · Intermedio", hint: "Me defiendo, pero me atasco" },
  { value: "B2", label: "B2 · Intermedio alto", hint: "Hablo con soltura y quiero afinar" },
  { value: "C1", label: "C1 · Avanzado", hint: "Busco matices y sonar como un experto" },
];

const FIELD =
  "mt-1 w-full rounded-lg border border-line bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-foreground/40 outline-none focus:border-transparent focus:ring-2 focus:ring-gold/60";

/**
 * Order a course that isn't built yet. "pay": card hold, charged on delivery.
 * "email": request without payment or account, answered by email.
 */
export default function CourseRequestForm({
  mode,
  courseSlug,
  price,
  suggestedLevel,
  proMonth,
}: {
  mode: "pay" | "email";
  courseSlug: string;
  price: number;
  suggestedLevel: string;
  /** A month of Pro comes with the course. */
  proMonth?: boolean;
}) {
  const router = useRouter();
  const draftKey = `aprendoingles:pedido:${courseSlug}`;
  const [level, setLevel] = useState(suggestedLevel);
  const [role, setRole] = useState("");
  const [needs, setNeeds] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  // Back from Stripe, or from signing up with the form half filled. Read after
  // mount: the page is static and the server knows neither.
  useEffect(() => {
    const id = setTimeout(() => {
      setResult(new URLSearchParams(window.location.search).get("pedido"));
      try {
        const d = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
        if (d) {
          setLevel(d.level);
          setRole(d.role);
          setNeeds(d.needs);
          setEmail(d.email ?? "");
        }
      } catch {}
      // Coming from the level picker of a category (?nivel=a2).
      const picked = new URLSearchParams(window.location.search).get("nivel")?.toUpperCase();
      if (LEVELS.some((l) => l.value === picked)) setLevel(picked!);
    });
    return () => clearTimeout(id);
  }, [draftKey]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ level, role, needs, email }));
    } catch {}
    try {
      if (mode === "pay") {
        const { data } = await createClient().auth.getUser();
        if (!data.user) {
          router.push(`/registro?next=/cursos/${courseSlug}`);
          return;
        }
      }
      const res = await fetch("/api/v1/course-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, level, role, needs, accepted, email, website }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message);
      if (mode === "email") {
        try {
          sessionStorage.removeItem(draftKey);
        } catch {}
        setResult("enviado");
        return;
      }
      window.location.assign(json.url);
    } catch (err) {
      setError((err instanceof Error && err.message) || "No se ha podido enviar. Inténtalo de nuevo.");
      setSending(false);
    }
  }

  if (mode === "email" && result === "enviado") {
    return (
      <div role="status">
        <h3 className="font-display text-xl font-semibold">¡Solicitud recibida!</h3>
        <p className="mt-2 text-sm text-foreground/70">
          Te escribimos a {email} para confirmar los detalles. Hasta entonces no pagas nada.
        </p>
      </div>
    );
  }

  if (result === "ok") {
    return (
      <div role="status">
        <h3 className="font-display text-xl font-semibold">¡Pedido recibido!</h3>
        <p className="mt-2 text-sm text-foreground/70">
          Nos ponemos con tu curso. Lo tendrás en esta misma página en 48 horas laborables.
        </p>
        <p className="mt-2 text-sm text-foreground/70">
          Todavía no te hemos cobrado: tu banco puede mostrar los {price} € como retenidos hasta la entrega.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-semibold">Pídelo a tu medida</h3>
        <span className="font-display text-2xl font-bold text-gold">{price}&nbsp;€</span>
      </div>
      <p className="mt-1 text-sm text-foreground/60">
        {mode === "email"
          ? "Cuéntanos qué necesitas y te escribimos. Cuando lo confirmemos contigo, lo creamos en 48 horas laborables."
          : "Lo creamos para ti en 48 horas laborables. Pagas cuando lo recibes."}
        {proMonth && " Incluye un mes de Pro para practicarlo hablando."}
      </p>

      {result === "cancelado" && (
        <p className="mt-4 rounded-lg border border-line px-3 py-2 text-sm text-foreground/70">
          No se ha completado el pedido y no se ha retenido nada. Aquí sigue lo que habías escrito.
        </p>
      )}

      <label className="mt-5 block text-sm font-medium">
        ¿A qué te dedicas?
        <input
          required
          minLength={2}
          maxLength={120}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Recepcionista en un hotel"
          className={FIELD}
        />
      </label>

      <label className="mt-4 block text-sm font-medium">
        ¿Para qué necesitas el inglés?
        <textarea
          required
          minLength={10}
          maxLength={800}
          rows={3}
          value={needs}
          onChange={(e) => setNeeds(e.target.value)}
          placeholder="Atender quejas y explicar la factura a clientes británicos"
          className={FIELD}
        />
      </label>

      <label className="mt-4 block text-sm font-medium">
        Tu nivel
        <select value={level} onChange={(e) => setLevel(e.target.value)} className={FIELD}>
          {LEVELS.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
        <span className="mt-1 block text-xs font-normal text-foreground/60">
          {LEVELS.find((l) => l.value === level)?.hint}.{" "}
          <a href="/test-nivel" target="_blank" className="text-gold underline">
            No lo sé
          </a>
        </span>
      </label>

      {mode === "email" ? (
        <>
          <label className="mt-4 block text-sm font-medium">
            Tu email
            <input
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className={FIELD}
            />
            <span className="mt-1 block text-xs font-normal text-foreground/60">
              Lo usamos solo para responder a esta solicitud.{" "}
              <a href="/privacidad" target="_blank" className="text-gold underline">
                Privacidad
              </a>
            </span>
          </label>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
          />
        </>
      ) : (
      <label className="mt-4 flex items-start gap-2 text-xs text-foreground/70">
        <input
          type="checkbox"
          required
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
        />
        <span>
          Entiendo que hoy se retienen {price} € en mi tarjeta, que se cobran al entregarme el curso y que, si no llega
          a tiempo, no pago.
        </span>
      </label>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-lg border border-red-500/40 px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-5 w-full rounded-lg bg-gold px-5 py-3.5 font-bold text-ink transition hover:bg-gold-light disabled:opacity-60"
      >
        {sending ? "Un momento…" : mode === "email" ? "Solicitar mi curso" : "Pedir mi curso"}
      </button>
    </form>
  );
}
