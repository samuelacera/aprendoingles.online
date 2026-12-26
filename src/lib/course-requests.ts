import { createHmac, timingSafeEqual } from "node:crypto";
import { stripe } from "@/lib/stripe";

/**
 * Courses on demand: the learner orders a course that isn't built yet, we
 * hold the price on their card and only capture it on delivery.
 *
 * Closed unless COURSE_REQUESTS_OPEN=1 AND both Stripe secrets are set, so
 * this code can be deployed before payments and legal pages are ready.
 */
export const REQUEST_PRICE_EUR = 49;
/** Orders in progress at once: the bottleneck is reviewing, not writing. */
export const MAX_OPEN_REQUESTS = 3;
export const REQUEST_LEVELS = ["A2", "B1", "B2", "C1"] as const;

/**
 * Every course without lessons can be ordered. This is only the level we
 * suggest when it isn't B1 (the learner can change it).
 */
const SUGGESTED_LEVEL: Record<string, (typeof REQUEST_LEVELS)[number]> = {
  "ingles-para-hosteleria": "A2",
  "ingles-para-hoteles": "A2",
  "ingles-para-retail": "A2",
  "ingles-para-logistica": "A2",
  "ingles-para-emails": "A2",
};

export function requestsOpen() {
  return (
    process.env.COURSE_REQUESTS_OPEN === "1" &&
    !!process.env.STRIPE_SECRET_KEY &&
    !!process.env.STRIPE_WEBHOOK_SECRET
  );
}

export const suggestedLevel = (courseSlug: string) => SUGGESTED_LEVEL[courseSlug] ?? "B1";

/** 48 hours that don't run on Saturday or Sunday (Madrid). Ignores public holidays. */
export function dueDate(from: Date) {
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Madrid", weekday: "short" });
  const HOUR = 3_600_000;
  let t = from.getTime();
  for (let left = 48; left > 0; t += HOUR) {
    if (!["Sat", "Sun"].includes(day.format(t))) left--;
  }
  return new Date(t);
}

/** Creates the Checkout page. The card is authorized, not charged. */
export async function createCheckout(o: {
  requestId: string;
  courseSlug: string;
  courseName: string;
  email?: string;
  origin: string;
}) {
  const page = `${o.origin}/cursos/${o.courseSlug}`;
  const params: Record<string, string> = {
    mode: "payment",
    locale: "es",
    "allowed_payment_method_types[0]": "card",
    "payment_intent_data[capture_method]": "manual",
    "payment_intent_data[metadata][request_id]": o.requestId,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(REQUEST_PRICE_EUR * 100),
    "line_items[0][price_data][product_data][name]": o.courseName,
    "custom_text[submit][message]":
      "Hoy solo retenemos el importe. Te lo cobramos cuando tu curso esté listo.",
    client_reference_id: o.requestId,
    "metadata[request_id]": o.requestId,
    success_url: `${page}?pedido=ok#pedir`,
    cancel_url: `${page}?pedido=cancelado#pedir`,
  };
  if (o.email) params.customer_email = o.email;

  return stripe<{ id: string; url: string }>("checkout/sessions", params, `course-request-${o.requestId}`);
}

/** Stripe-Signature check: HMAC-SHA256 of "timestamp.body", five minutes of tolerance. */
export function validStripeSignature(raw: string, header: string | null, secret: string) {
  const parts = (header ?? "").split(",").map((p) => p.trim().split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!t || !(Math.abs(Date.now() / 1000 - Number(t)) <= 300)) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${raw}`).digest();
  return parts.some(([k, v]) => {
    if (k !== "v1" || !v) return false;
    const got = Buffer.from(v, "hex");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}

/** Tells the team in Discord. No personal data: the details are in the database. */
export async function notifyTeam(r: { id: string; course_slug: string; level: string; due_at: string }) {
  const url = process.env.COURSE_REQUESTS_DISCORD_WEBHOOK;
  if (!url) return;
  const due = new Date(r.due_at).toLocaleString("es-ES", {
    timeZone: "Europe/Madrid",
    dateStyle: "full",
    timeStyle: "short",
  });
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: `**Nuevo pedido de curso**\n${r.course_slug} · nivel ${r.level}\nEntrega: ${due}\nPedido: ${r.id}`,
      allowed_mentions: { parse: [] },
    }),
  }).catch((e) => console.error("[course-requests] aviso", e));
}
