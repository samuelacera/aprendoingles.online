import { apiOptions } from "@/lib/api/response";
import { INTERVIEW_SECONDS } from "@/lib/experiences";
import { withId } from "@/lib/experiences/route";
import { startInterview } from "@/lib/experiences/server";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

/** POST { suspect, guided } → { callId, signedUrl, dynamicVariables, maxSeconds } */
export const POST = withId(async (user, id, body) => ({
  ...(await startInterview(user, id, typeof body.suspect === "string" ? body.suspect : "", body.guided === true)),
  maxSeconds: INTERVIEW_SECONDS,
}));
