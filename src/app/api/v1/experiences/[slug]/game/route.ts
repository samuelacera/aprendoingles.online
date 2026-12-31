import { apiOptions } from "@/lib/api/response";
import { experienceBySlug } from "@/lib/experiences";
import { gameRoute } from "@/lib/experiences/route";
import { GameError, currentGame, gameOffer, startGame } from "@/lib/experiences/server";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

type Ctx = { params: Promise<{ slug: string }> };

async function experienceOf({ params }: Ctx) {
  const experience = experienceBySlug((await params).slug);
  if (!experience) throw new GameError("not_found", "No encontramos esta experiencia.");
  return experience;
}

/** GET → { game | null, offer }: where they are and what another game would cost. */
export async function GET(request: Request, ctx: Ctx) {
  return gameRoute(request, async (user) => {
    const experience = await experienceOf(ctx);
    const [game, offer] = await Promise.all([currentGame(user, experience), gameOffer(user, experience)]);
    return { game, offer };
  });
}

/** POST → { game }: the open one, or a new one. */
export async function POST(request: Request, ctx: Ctx) {
  return gameRoute(request, async (user) => ({ game: await startGame(user, await experienceOf(ctx)) }));
}
