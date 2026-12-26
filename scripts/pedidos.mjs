/**
 * Pedidos de cursos a medida.
 *
 *   node --env-file=.env.local scripts/pedidos.mjs                  lista los pedidos vivos
 *   node --env-file=.env.local scripts/pedidos.mjs --empezar <id>   pasa a «en producción»
 *   node --env-file=.env.local scripts/pedidos.mjs --entregar <id>  COBRA y da acceso al curso
 *   node --env-file=.env.local scripts/pedidos.mjs --cancelar <id>  libera la retención, sin cobrar
 *
 * Entregar exige que el curso tenga lecciones publicadas y precio en Sanity:
 * sin precio, cualquiera podría inscribirse gratis en un curso que otro pagó.
 */
import { createClient } from "@supabase/supabase-js";

const env = process.env;
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const [action, id] = process.argv.slice(2);
const stop = (m) => {
  console.error("✗ " + m);
  process.exit(1);
};
const check = ({ data, error }) => (error ? stop(error.message) : data);

async function stripe(path, body, key) {
  const res = await fetch("https://api.stripe.com/v1/" + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, ...(key && { "Idempotency-Key": key }) },
    body: body && new URLSearchParams(body),
  });
  const data = await res.json();
  if (!res.ok) stop(`Stripe: ${data.error?.message ?? res.status}`);
  return data;
}

if (!action) {
  const rows = check(
    await db.from("course_requests").select("*").in("status", ["authorized", "in_production"]).order("due_at"),
  );
  if (!rows.length) console.log("No hay pedidos vivos.");
  for (const r of rows) {
    const hours = Math.round((new Date(r.due_at) - Date.now()) / 36e5);
    console.log(`\n${r.id}  ${r.course_slug} · ${r.level} · ${r.status} · ${hours < 0 ? "FUERA DE PLAZO" : `quedan ${hours} h`}`);
    console.log(`  Puesto: ${r.role}\n  Para qué: ${r.needs}`);
  }
  process.exit(0);
}

if (!["--empezar", "--entregar", "--cancelar"].includes(action) || !id) stop("Uso: --empezar | --entregar | --cancelar <id>");
const r = check(await db.from("course_requests").select("*").eq("id", id).single());
if (!["authorized", "in_production"].includes(r.status)) stop(`El pedido está en «${r.status}».`);
const setStatus = async (fields) => check(await db.from("course_requests").update(fields).eq("id", id));

/** El curso incluye un mes de Pro; quien ya lo tiene recibe los minutos de ese mes. */
async function giveMonth() {
  const sub = check(await db.from("subscriptions").select("*").eq("user_id", r.user_id).maybeSingle());
  const active =
    sub &&
    ["active", "trialing", "in_grace_period"].includes(sub.status) &&
    (!sub.current_period_end || new Date(sub.current_period_end) > new Date());
  const reference = `pedido-${id}`;
  if (active) {
    // Si se repite la entrega y el mes ya se dio con este pedido, no se da nada más.
    if (sub.original_transaction_id === reference) return;
    const { error } = await db
      .from("practice_credits")
      .insert({ user_id: r.user_id, seconds: 40 * 60, source: "course", reference });
    if (error && error.code !== "23505") stop(error.message);
    return console.log("✓ Ya tenía plan: se lleva 40 minutos extra");
  }
  const start = new Date();
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);
  check(
    await db.from("subscriptions").upsert(
      {
        user_id: r.user_id,
        provider: "stripe",
        store: "promotional",
        entitlement: "pro",
        product_id: "mes_incluido",
        plan: "monthly",
        status: "active",
        original_transaction_id: reference,
        stripe_subscription_id: null,
        current_period_start: start.toISOString(),
        current_period_end: end.toISOString(),
        cancel_at_period_end: true,
        will_renew: false,
      },
      { onConflict: "user_id" },
    ),
  );
  console.log("✓ Un mes de Pro activado");
}

if (action === "--empezar") {
  await setStatus({ status: "in_production" });
  console.log("✓ En producción");
} else if (action === "--cancelar") {
  const pi = await stripe(`payment_intents/${r.stripe_payment_intent}`);
  if (pi.status === "succeeded") stop("Ya está cobrado: hay que devolverlo desde Stripe.");
  if (pi.status !== "canceled") await stripe(`payment_intents/${pi.id}/cancel`, {});
  await setStatus({ status: "canceled" });
  console.log("✓ Cancelado, no se cobra nada");
} else {
  const q = `*[_type=="course"&&slug.current==$slug][0]{price,"n":count(*[_type=="lesson"&&published==true&&course._ref==^._id])}`;
  const url = `https://${env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${env.NEXT_PUBLIC_SANITY_DATASET}?query=${encodeURIComponent(q)}&$slug=${encodeURIComponent(JSON.stringify(r.course_slug))}`;
  const course = (await (await fetch(url)).json()).result;
  if (!course?.n) stop("El curso no tiene lecciones publicadas todavía.");
  if (!(course.price > 0)) stop("El curso no tiene precio en Sanity: cualquiera entraría gratis.");

  const pi = await stripe(`payment_intents/${r.stripe_payment_intent}`);
  if (pi.status === "requires_capture") await stripe(`payment_intents/${pi.id}/capture`, {}, `capture-${id}`);
  else if (pi.status !== "succeeded") stop(`La retención ya no vale (${pi.status}).`);
  // Cobrado. Si algo falla desde aquí, repetir el mismo comando lo termina sin cobrar dos veces.
  check(
    await db.from("enrollments").upsert(
      { user_id: r.user_id, course_slug: r.course_slug, enrollment_type: "individual", stripe_payment_id: pi.id, active: true, expires_at: null },
      { onConflict: "user_id,course_slug" },
    ),
  );
  if (env.PRO_OPEN === "1") await giveMonth();
  await setStatus({ status: "delivered", delivered_at: new Date().toISOString() });
  console.log("✓ Cobrado y con acceso. Falta avisar al alumno por email.");
}
