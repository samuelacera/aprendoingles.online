import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import { PurchaseNotAllowed, createPortal } from "@/lib/billing";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

/**
 * POST /api/v1/billing/portal → { url } of the Stripe customer portal.
 * It works even with Pro closed to new sales: whoever pays can always cancel.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const user = await getApiUser(request);
    if (!user) return apiError("unauthorized", "Inicia sesión para continuar.");
    try {
      return apiOk({ url: await createPortal(user.id, new URL(request.url).origin) });
    } catch (e) {
      if (e instanceof PurchaseNotAllowed) return apiError("conflict", e.message);
      throw e;
    }
  });
}
