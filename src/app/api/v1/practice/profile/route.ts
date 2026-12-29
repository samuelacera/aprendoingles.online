import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import { refreshSpeakingProfile } from "@/lib/speaking-profile";

export const dynamic = "force-dynamic";
// Claude reads up to 12 conversations: give it room on Vercel.
export const maxDuration = 180;
export const OPTIONS = apiOptions;

/**
 * POST /api/v1/practice/profile
 *
 * Writes the learner's «Tu inglés» if they have practised since the last
 * one. Answers { ready }: false = another request is writing it, ask again.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const user = await getApiUser(request);
    if (!user) return apiError("unauthorized", "Inicia sesión para continuar.");
    const result = await refreshSpeakingProfile(user);
    if (result === "not_enough") return apiError("conflict", "Aún faltan prácticas para analizar tu inglés.");
    return apiOk({ ready: result === "ready" });
  });
}
