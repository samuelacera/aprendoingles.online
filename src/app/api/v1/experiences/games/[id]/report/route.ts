import { apiOptions } from "@/lib/api/response";
import { withId } from "@/lib/experiences/route";
import { reportOf } from "@/lib/experiences/server";

export const dynamic = "force-dynamic";
// One Claude call over the whole game.
export const maxDuration = 120;
export const OPTIONS = apiOptions;

/** POST → { report }, or { report: null } while another request writes it. */
export const POST = withId(async (user, id) => ({ report: await reportOf(user, id) }));
