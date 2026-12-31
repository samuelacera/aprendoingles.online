import { apiOptions } from "@/lib/api/response";
import { createAdminClient } from "@/lib/supabase/admin";
import { suggestQuestions, type GameLine } from "@/lib/experiences/ai";
import { withId } from "@/lib/experiences/route";
import { GameError, noteClues } from "@/lib/experiences/server";
import { MAX_HINTS_PER_CALL } from "@/lib/practice-hints";

export const dynamic = "force-dynamic";
export const maxDuration = 30;
export const OPTIONS = apiOptions;

const isLine = (l: unknown): l is GameLine =>
  !!l && typeof l === "object" && ["me", "them"].includes((l as GameLine).who) && typeof (l as GameLine).text === "string";

/**
 * POST { lines } → { clues, suggestions }: after each answer, the clues that
 * have just come out and, if they want them, 3 ideas of what to ask.
 */
export const POST = withId(async (user, id, body) => {
  const lines = (Array.isArray(body.lines) ? body.lines : [])
    .filter(isLine)
    .slice(-60)
    .map(({ who, text }) => ({ who, text: text.slice(0, 500) }));
  const { call, experience, suspect, notebook, listen } = await noteClues(user, id, lines);
  const used = call.hints_used ?? 0;
  if (used >= MAX_HINTS_PER_CALL) throw new GameError("forbidden", "No quedan más ideas en esta conversación.");
  await createAdminClient().from("practice_sessions").update({ hints_used: used + 1 }).eq("id", id);

  // Two questions at once: the one with the ideas never sees the clues still hidden.
  const [clues, suggestions] = await Promise.all([
    listen().catch((e) => {
      console.error("[experiences] pistas", id, e);
      return [];
    }),
    call.guided ? suggestQuestions({ experience, suspect, notebook, lines }).catch(() => []) : [],
  ]);
  return { clues, suggestions };
});
