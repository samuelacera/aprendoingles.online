import { apiOptions } from "@/lib/api/response";
import { withId } from "@/lib/experiences/route";
import { accuse } from "@/lib/experiences/server";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

const text = (v: unknown) => (typeof v === "string" && v ? v : null);

/** POST { culprit, motive, proof } → { game }, now with its outcome. */
export const POST = withId(async (user, id, body) => ({
  game: await accuse(user, id, { culprit: text(body.culprit) ?? "", motive: text(body.motive), proof: text(body.proof) }),
}));
