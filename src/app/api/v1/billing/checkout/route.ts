import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import { PurchaseNotAllowed, createPurchase, proOpen } from "@/lib/billing";
import { PAYMENTS_SOON, canPay } from "@/lib/stripe";
import { PRICES, type Purchase } from "@/lib/plans";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

/**
 * POST /api/v1/billing/checkout  { purchase: "monthly" | "annual" | "topup" | "interview" }
 *  → { url } of the Stripe Checkout page.
 *
 * Nothing is granted here: access and minutes arrive with the webhook.
 */
export async function POST(request: Request) {
  return guard(async () => {
    if (!proOpen()) return apiError("not_found", "Pro todavía no está disponible.");
    const user = await getApiUser(request);
    if (!user) return apiError("unauthorized", "Inicia sesión para continuar.");

    if (!canPay(user.email)) return apiError("forbidden", PAYMENTS_SOON);

    const body = await request.json().catch(() => null);
    const purchase = body?.purchase;
    if (typeof purchase !== "string" || !Object.hasOwn(PRICES, purchase)) {
      return apiError("bad_request", "Elige un plan.");
    }

    try {
      const url = await createPurchase({
        userId: user.id,
        email: user.email,
        purchase: purchase as Purchase,
        origin: new URL(request.url).origin,
      });
      return apiOk({ url }, { status: 201 });
    } catch (e) {
      if (e instanceof PurchaseNotAllowed) return apiError("conflict", e.message);
      throw e;
    }
  });
}
