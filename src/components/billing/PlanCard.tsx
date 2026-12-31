import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { getSubscription } from "@/lib/billing";
import { getPracticeUsage } from "@/lib/practice-usage";
import { FREE_CALLS, INTERVIEW_PACK, PRICES, TOPUP_MINUTES, price } from "@/lib/plans";
import BillingButton from "./BillingButton";
import WaitForPayment from "./WaitForPayment";

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" });
const minutes = (s: number) => Math.floor(s / 60);

/** "Tu plan" in Mi cuenta. `paid`: which purchase we are coming back from. */
export default async function PlanCard({ user, paid }: { user: User; paid?: string }) {
  const [sub, usage] = await Promise.all([getSubscription(user.id), getPracticeUsage(user)]);
  const pro = usage.plan === "pro";

  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-lg font-semibold">
          {pro
            ? `Pro${sub?.store === "stripe" ? (sub.plan === "annual" ? " anual" : " mensual") : ""}`
            : usage.plan === "team"
              ? "Equipo"
              : usage.plan === "pack"
                ? INTERVIEW_PACK.name
              : "Gratis"}
        </h3>
        {pro && sub?.current_period_end && (
          <p className="text-sm text-foreground/60">
            {sub.will_renew ? "Se renueva" : "Termina"} el {day(sub.current_period_end)}
          </p>
        )}
      </div>

      {((paid === "pro" && !pro) || (paid === "pack" && usage.plan === "free")) && (
        <div className="mt-3">
          <WaitForPayment />
        </div>
      )}

      {pro && usage.monthly && (
        <div className="mt-5">
          <p className="text-sm">
            <strong className="text-2xl">{minutes(usage.remaining!)}</strong> minutos de llamadas disponibles
          </p>
          <div
            role="progressbar"
            aria-label="Minutos del mes usados"
            aria-valuemin={0}
            aria-valuemax={minutes(usage.monthly.included)}
            aria-valuenow={minutes(usage.monthly.used)}
            className="mt-3 h-2 overflow-hidden rounded-full bg-overlay"
          >
            <div
              className="h-full rounded-full bg-gold"
              style={{ width: `${(usage.monthly.used / usage.monthly.included) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-foreground/60">
            {minutes(usage.monthly.used)} de {minutes(usage.monthly.included)} usados este mes. Se renuevan el{" "}
            {day(usage.monthly.resetsAt)}.
            {usage.extra! > 0 && <> Además te quedan {minutes(usage.extra!)} minutos extra, que no caducan.</>}
          </p>
          {paid === "recarga" && (
            <p role="status" className="mt-2 text-sm text-foreground/80">
              Recarga pagada. Si aún no ves los minutos, recarga la página en unos segundos.
            </p>
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <BillingButton action="topup" secondary={usage.needs !== "topup"}>
              Añadir {TOPUP_MINUTES} min por {price(PRICES.topup.eur)}
            </BillingButton>
            {sub?.stripe_subscription_id ? (
              <BillingButton action="portal" secondary>
                Facturas, tarjeta y cancelar
              </BillingButton>
            ) : (
              <Link
                href="/precios"
                className="rounded-lg border border-line px-5 py-3 text-center font-semibold transition hover:border-gold/50"
              >
                Seguir con Pro después
              </Link>
            )}
          </div>
        </div>
      )}

      {usage.plan === "team" && (
        <p className="mt-2 text-sm text-foreground/60">Todos los cursos y llamadas sin límite mensual.</p>
      )}

      {usage.plan === "pack" && (
        <>
          <p className="mt-5 text-sm">
            <strong className="text-2xl">{minutes(usage.remaining!)}</strong> minutos de llamadas disponibles. No caducan.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/cursos/${INTERVIEW_PACK.courseSlug}`}
              className="rounded-lg bg-gold px-5 py-3 text-center font-semibold text-ink transition hover:bg-gold-light"
            >
              Preparar mi entrevista
            </Link>
            <Link
              href="/precios"
              className="rounded-lg border border-line px-5 py-3 text-center font-semibold transition hover:border-gold/50"
            >
              Ver Pro
            </Link>
          </div>
        </>
      )}

      {usage.plan === "free" && paid !== "pro" && paid !== "pack" && (
        <>
          <p className="mt-2 text-sm text-foreground/60">
            La primera lección de cada curso y el test de nivel.{" "}
            {usage.trialLeft
              ? `Llamadas de prueba que te quedan: ${usage.trialLeft} de ${FREE_CALLS}.`
              : `Ya has usado tus ${FREE_CALLS} llamadas de prueba: las siguientes van con Pro.`}
          </p>
          {sub?.status === "past_due" && (
            <p className="mt-2 text-sm">Tu último pago no ha salido. Revisa la tarjeta para recuperar Pro.</p>
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href="/precios"
              className="rounded-lg bg-gold px-5 py-3 text-center font-semibold text-ink transition hover:bg-gold-light"
            >
              Ver Pro
            </Link>
            {sub?.stripe_customer_id && (
              <BillingButton action="portal" secondary>
                Facturas y tarjeta
              </BillingButton>
            )}
          </div>
        </>
      )}
    </div>
  );
}
