import { apiOptions } from "@/lib/api/response";
import { withId } from "@/lib/experiences/route";
import { closeInterview } from "@/lib/experiences/server";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
export const OPTIONS = apiOptions;

const CONV = /^conv_[a-z0-9]{10,60}$/i;

/** POST { conversationId? } → { game }, or { game: null } until the transcript is ready: ask again. */
export const POST = withId(async (user, id, body) => ({
  game: await closeInterview(user, id, typeof body.conversationId === "string" && CONV.test(body.conversationId) ? body.conversationId : null),
}));
