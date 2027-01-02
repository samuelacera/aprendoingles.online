import { createAdminClient } from "@/lib/supabase/admin";
import { grantsAccess } from "@/lib/access";
import { stripe } from "@/lib/stripe";
import { INTERVIEW_PACK, PRICES, PURCHASE_TERMS, TOPUP_MINUTES, type Purchase } from "@/lib/plans";

/**
 * aprendoinglés Pro on the web: Stripe Checkout, customer portal and the
 * sync of what Stripe says into `subscriptions` / `practice_credits`.
 *
 * Closed unless PRO_OPEN=1 AND both Stripe secrets are set. While closed
 * nothing changes for learners: free enrolment and no monthly minutes.
 */
export function proOpen() {
  return (
    process.env.PRO_OPEN === "1" && !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET
  );
}

/** The month of Pro that comes with a course on demand (scripts/pedidos.mjs). */
export const INCLUDED_MONTH = "mes_incluido";

export const SUBSCRIPTION_FIELDS =
  "status, provider, store, entitlement, product_id, plan, stripe_customer_id, stripe_subscription_id, current_period_start, current_period_end, cancel_at_period_end, will_renew";

export async function getSubscription(userId: string) {
  const { data, error } = await createAdminClient()
    .from("subscriptions")
    .select(SUBSCRIPTION_FIELDS)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function priceId(lookupKey: string) {
  const { data } = await stripe<{ data: { id: string }[] }>(
    `prices?active=true&lookup_keys[]=${encodeURIComponent(lookupKey)}`,
  );
  if (!data[0]) throw new Error(`No hay precio activo en Stripe para ${lookupKey}`);
  return data[0].id;
}

/** A reason the learner can read, not a failure of ours. */
export class PurchaseNotAllowed extends Error {}

/** What the webhook reads, and where the learner lands after paying. */
const KIND: Record<Purchase, { kind: string; paid: string }> = {
  monthly: { kind: "pro", paid: "pro" },
  annual: { kind: "pro", paid: "pro" },
  topup: { kind: "topup", paid: "recarga" },
  interview: { kind: "pack", paid: "pack" },
};

/** Returns the Stripe Checkout URL for a plan, a top-up or the interview pack. */
export async function createPurchase(o: {
  userId: string;
  email?: string;
  purchase: Purchase;
  origin: string;
}) {
  const sub = await getSubscription(o.userId);
  const active = grantsAccess(sub);
  const included = active && sub?.product_id === INCLUDED_MONTH;

  if (o.purchase === "topup") {
    if (!active) throw new PurchaseNotAllowed("Las recargas son para quien ya tiene Pro.");
    if (sub?.entitlement === "team") throw new PurchaseNotAllowed("Tu cuenta no tiene límite de minutos.");
  } else if (o.purchase === "interview") {
    if (active) throw new PurchaseNotAllowed("Tu plan ya incluye este curso. Si te faltan minutos, añade una recarga.");
  } else if (active && !included) {
    throw new PurchaseNotAllowed("Ya tienes Pro. Puedes cambiar tu plan desde «Mi cuenta».");
  }

  const params: Record<string, string> = {
    locale: "es",
    "allowed_payment_method_types[0]": "card",
    "line_items[0][price]": await priceId(PRICES[o.purchase].lookupKey),
    "line_items[0][quantity]": "1",
    client_reference_id: o.userId,
    "metadata[user_id]": o.userId,
    "metadata[kind]": KIND[o.purchase].kind,
    // Prices include VAT: Stripe works out the part that is tax from the
    // buyer's address (needs the tax registration in the Stripe account).
    "automatic_tax[enabled]": "true",
    // Needs the terms URL in Stripe → Settings → Public details.
    "consent_collection[terms_of_service]": "required",
    "custom_text[terms_of_service_acceptance][message]":
      `Acepto las [condiciones de compra](${o.origin}${PURCHASE_TERMS}) y pido empezar ya. ` +
      "Si desisto en los 14 días siguientes, pagaré solo la parte proporcional de los minutos que haya usado.",
    success_url: `${o.origin}/mi-cuenta?pago=${KIND[o.purchase].paid}`,
    cancel_url: `${o.origin}${o.purchase === "topup" ? "/mi-cuenta" : "/precios"}?pago=cancelado`,
  };
  if (sub?.stripe_customer_id) {
    params.customer = sub.stripe_customer_id;
    params["customer_update[address]"] = "auto";
  } else if (o.email) params.customer_email = o.email;

  if (o.purchase === "topup" || o.purchase === "interview") {
    params.mode = "payment";
  } else {
    params.mode = "subscription";
    params["subscription_data[metadata][user_id]"] = o.userId;
    // Subscribing during the included month: the first charge waits until it
    // ends, so nobody loses days they already paid for (Stripe asks for 48 h).
    const end = sub?.current_period_end ? new Date(sub.current_period_end).getTime() : 0;
    if (included && end > Date.now() + 49 * 3_600_000) {
      params["subscription_data[trial_end]"] = String(Math.floor(end / 1000));
    }
  }

  const { url } = await stripe<{ url: string }>("checkout/sessions", params);
  return url;
}

/** Customer portal: invoices, card, change of plan and cancellation. */
export async function createPortal(userId: string, origin: string) {
  const sub = await getSubscription(userId);
  if (!sub?.stripe_customer_id) throw new PurchaseNotAllowed("Tu cuenta no tiene ningún pago que gestionar.");
  const { url } = await stripe<{ url: string }>("billing_portal/sessions", {
    customer: sub.stripe_customer_id,
    locale: "es",
    return_url: `${origin}/mi-cuenta`,
  });
  return url;
}

// ── What the webhook writes ──

const STATUS: Record<string, string> = {
  active: "active",
  trialing: "trialing",
  past_due: "past_due",
  unpaid: "past_due",
  canceled: "canceled",
  incomplete: "incomplete",
  incomplete_expired: "expired",
  paused: "paused",
};

interface StripeSubscription {
  id: string;
  status: string;
  customer: string;
  livemode: boolean;
  metadata: Record<string, string>;
  cancel_at_period_end: boolean;
  cancel_at: number | null;
  current_period_start?: number;
  current_period_end?: number;
  items: {
    data: {
      current_period_start?: number;
      current_period_end?: number;
      price: { lookup_key: string | null; recurring: { interval: string } | null };
    }[];
  };
}

/**
 * Copies a Stripe subscription into our table. It always asks Stripe for the
 * current state instead of trusting the event, so late, repeated or
 * out-of-order events end in the same place.
 */
export async function syncSubscription(subscriptionId: string) {
  const s = await stripe<StripeSubscription>(`subscriptions/${encodeURIComponent(subscriptionId)}`);
  const userId = s.metadata.user_id;
  if (!userId) return;

  const item = s.items.data[0];
  // The period moved from the subscription to its items in newer API versions.
  const start = item?.current_period_start ?? s.current_period_start;
  const end = item?.current_period_end ?? s.current_period_end;
  const ends = s.cancel_at_period_end || s.cancel_at !== null;
  const iso = (t?: number) => (t ? new Date(t * 1000).toISOString() : null);

  const row = {
    user_id: userId,
    provider: "stripe",
    store: "stripe",
    entitlement: "pro",
    status: STATUS[s.status] ?? "incomplete",
    plan: item?.price.recurring?.interval === "year" ? "annual" : "monthly",
    product_id: item?.price.lookup_key ?? null,
    stripe_customer_id: s.customer,
    stripe_subscription_id: s.id,
    rc_app_user_id: null,
    original_transaction_id: null,
    current_period_start: iso(start),
    current_period_end: iso(end),
    cancel_at_period_end: ends,
    will_renew: !ends && s.status !== "canceled",
    environment: s.livemode ? "production" : "sandbox",
  };

  // One row per learner: the end of an old subscription must not erase the
  // access that comes from another one (a newer one, the app, the team).
  const current = await getSubscription(userId);
  if (current && current.stripe_subscription_id !== s.id && grantsAccess(current) && !grantsAccess(row)) return;

  const { error } = await createAdminClient().from("subscriptions").upsert(row, { onConflict: "user_id" });
  if (error) throwUnlessGone(error);
}

/** Adds the minutes of a paid top-up, once per payment. */
export async function addTopup(userId: string, checkoutId: string) {
  const { error } = await createAdminClient()
    .from("practice_credits")
    .insert({ user_id: userId, seconds: TOPUP_MINUTES * 60, source: "topup", reference: checkoutId });
  if (error && error.code !== "23505") throwUnlessGone(error);
}

/**
 * The interview pack: its minutes (source "course": they work without Pro)
 * and its course, for good. Safe to repeat: both writes end the same.
 */
export async function addInterviewPack(userId: string, checkoutId: string) {
  const admin = createAdminClient();
  const { error } = await admin
    .from("practice_credits")
    .insert({ user_id: userId, seconds: INTERVIEW_PACK.minutes * 60, source: "course", reference: checkoutId });
  if (error && error.code !== "23505") return throwUnlessGone(error);

  const { error: enrollError } = await admin.from("enrollments").upsert(
    {
      user_id: userId,
      course_slug: INTERVIEW_PACK.courseSlug,
      enrollment_type: "individual",
      provider: "stripe",
      store: "stripe",
      product_id: PRICES.interview.lookupKey,
      active: true,
      expires_at: null,
    },
    { onConflict: "user_id,course_slug" },
  );
  if (enrollError) throwUnlessGone(enrollError);
}

/** 23503: the account was deleted. Retrying won't help, so only leave a trace. */
function throwUnlessGone(error: { code?: string; message: string }) {
  if (error.code !== "23503") throw error;
  console.error("[billing] pago de una cuenta que ya no existe:", error.message);
}
