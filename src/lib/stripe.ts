/** Pinned: without it, the account's default version could change our requests. */
const API_VERSION = "2026-12-16.endive";

/**
 * Test keys on the public web: Stripe's test card would give anyone free Pro
 * (and real voice minutes), so only the emails in STRIPE_TESTERS can pay.
 */
export const testPayments = () =>
  process.env.VERCEL_ENV === "production" && !/^(sk|rk)_live_/.test(process.env.STRIPE_SECRET_KEY ?? "");

export function canPay(email: string | undefined) {
  if (!testPayments()) return true;
  const testers = (process.env.STRIPE_TESTERS ?? "").toLowerCase().split(/[\s,;]+/).filter(Boolean);
  return !!email && testers.includes(email.toLowerCase());
}

export const PAYMENTS_SOON = "Estamos probando los pagos y todavía no se puede comprar. No se ha cobrado nada.";

/** Minimal Stripe client: form-encoded POST, or GET without params. Server only. */
export async function stripe<T = Record<string, unknown>>(
  path: string,
  params?: Record<string, string>,
  idempotencyKey?: string,
): Promise<T> {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: params ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      "Stripe-Version": API_VERSION,
      ...(params && { "Content-Type": "application/x-www-form-urlencoded" }),
      ...(idempotencyKey && { "Idempotency-Key": idempotencyKey }),
    },
    body: params && new URLSearchParams(params),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe ${path.split("?")[0]} ${res.status}: ${data.error?.message ?? ""}`);
  return data as T;
}
