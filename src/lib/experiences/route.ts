import type { User } from "@supabase/supabase-js";
import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, guard } from "@/lib/api/response";
import { GameError } from "./server";

const UUID = /^[0-9a-f-]{36}$/i;
type Ctx = { params: Promise<{ id: string }> };

/** What every route of a game shares: who asks, about what, and rules told as such. */
export async function gameRoute<T>(request: Request, handler: (user: User, body: Record<string, unknown>) => Promise<T>) {
  return guard(async () => {
    const user = await getApiUser(request);
    if (!user) return apiError("unauthorized", "Inicia sesión para jugar.");
    const body = request.method === "GET" ? {} : await request.json().catch(() => ({}));
    try {
      return apiOk(await handler(user, body && typeof body === "object" ? body : {}));
    } catch (e) {
      if (e instanceof GameError) return apiError(e.code, e.message);
      throw e;
    }
  });
}

export const withId = (handler: (user: User, id: string, body: Record<string, unknown>) => Promise<unknown>) =>
  async (request: Request, { params }: Ctx) =>
    gameRoute(request, async (user, body) => {
      const { id } = await params;
      if (!UUID.test(id)) throw new GameError("bad_request", "Petición incompleta.");
      return handler(user, id, body);
    });
