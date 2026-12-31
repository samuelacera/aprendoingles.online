import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { CourseLang } from "@/lib/course-levels";
import { learnerSheet, type PracticeScenario } from "@/lib/practice";

/**
 * Live help, once per turn while the character talks: which steps of the
 * lesson the learner has already done (both modes) and, in "modo guiado",
 * 3 short things they could say next. Speed matters more than depth (the
 * learner is on the phone), so it runs on Haiku with a tiny output.
 *
 * Server-only.
 */

export const HINT_MODEL = "claude-haiku-5-5";

/** Rounds per call (cost guard: a 5-minute call has ~15 turns). */
export const MAX_HINTS_PER_CALL = 40;

const Progress = z.object({
  done: z.array(z.number().int()).describe("Numbers of the steps the learner has already completed; [] if none"),
});
const hintsSchema = (hint: string) =>
  Progress.extend({
    suggestions: z
      .array(
        z.object({
          en: z.string().describe("What to say, in natural spoken English, max ~18 words"),
          es: z.string().describe(hint),
        }),
      )
      .min(1)
      .max(3),
  });
/**
 * In a course in English, `es` carries the hint in English: the web and the
 * app read that field, so its name doesn't change.
 */
const Hints: Record<CourseLang, ReturnType<typeof hintsSchema>> = {
  es: hintsSchema("Pista en español: para qué sirve, máximo 8 palabras"),
  en: hintsSchema("Hint in simple English: what the option is for, 8 words at most"),
};
export type HintResult = z.infer<typeof Progress> & Partial<z.infer<ReturnType<typeof hintsSchema>>>;

const DONE = `"done": the numbers of the steps the LEARNER has already completed in this call. Judge only the learner's own words, never what the other person says. Imperfect English counts if a listener would understand it. A step with two parts counts only when both are done. A step about tone or about not doing something (stay calm, don't blame) counts only once the situation it is about has come up and the learner has handled it well. When in doubt, leave it out.`;

const PROGRESS_SYSTEM = `You follow a Spanish-speaking professional live during a short English role-play and tick off the steps of the lesson they have completed so far. The transcript is speech-to-text: ignore small transcription errors.

${DONE}`;

const HINT_RULE: Record<CourseLang, string> = {
  es: `"es" is a very short hint in Spanish (Spain) about what the option does, e.g. "Pide permiso", "Responde a la objeción", "Propón día y hora".`,
  en: `"es" is a very short hint in simple English (B2 level) about what the option does, e.g. "Ask for permission", "Answer the objection", "Suggest a day and time". This course is entirely in English: despite the name of the field, never write Spanish.`,
};

const system = (lang: CourseLang) => `You coach a Spanish-speaking professional live, during a short English phone role-play. They can see your suggestions on screen while the other person talks.

Give exactly 3 different options for what the learner could say NEXT, as the learner (first person), in natural spoken English a native professional would use. Each one moves the call towards the mission using the method of the lesson. Make them distinct: e.g. one safe, one that asks a question, one that pushes to the next step. Keep each under ~18 words, easy to read aloud at a glance, at about the learner's level. Prefer the lesson's expressions when they fit and haven't been used yet. Reply to what the other person actually just said, and aim at the first steps that are not done yet. When there is a list of facts the learner has on screen, build the options with those exact figures, dates and names, and stay within their position; never invent a fact, and if one is missing leave it out.

${HINT_RULE[lang]}

${DONE}`;

export async function suggestNext(input: {
  scenario: PracticeScenario;
  englishLevel: string;
  learnerName: string;
  lines: { who: "me" | "them"; text: string }[];
  /** false = "modo libre": only which steps are done. */
  guided: boolean;
  lang: CourseLang;
}): Promise<HintResult> {
  const { scenario, englishLevel, learnerName, lines, guided, lang } = input;
  // Usually 1-2 s. When one gets stuck, a second try beats waiting for it.
  const client = new Anthropic({ timeout: 5000, maxRetries: 1 });

  const sheet = learnerSheet(scenario);
  const context = [
    `Learner's first name (use it if they introduce themselves): ${learnerName}`,
    `Learner's English level: ${englishLevel}`,
    `The learner is talking to: ${scenario.characterName}, ${scenario.characterRole}`,
    `Situation (learner's side): ${scenario.brief}`,
    `Mission: ${scenario.mission}`,
    ...(scenario.inPerson
      ? ["Setting: FACE-TO-FACE conversation, not a phone call. Never suggest phone expressions."]
      : []),
    "Steps of the lesson:",
    ...scenario.skillCriteria.map((c, i) => `${i + 1}. ${c}`),
    ...(sheet.length ? ["Facts the learner has on screen, and their position:", ...sheet] : []),
    "Lesson expressions:",
    ...scenario.mustUse.map((p) => `- ${p}`),
  ].join("\n");

  const transcript = lines.length
    ? lines
        .map((l) => `${l.who === "me" ? "LEARNER" : scenario.characterName.toUpperCase()}: ${l.text}`)
        .join("\n")
    : "(It is just starting. Nobody has spoken yet.)";

  const response = await client.beta.messages.parse({
    model: HINT_MODEL,
    max_tokens: 1500,
    thinking: { type: "disabled" },
    output_config: { format: betaZodOutputFormat<z.ZodType<HintResult>>(guided ? Hints[lang] : Progress) },
    system: guided ? system(lang) : PROGRESS_SYSTEM,
    messages: [
      {
        role: "user",
        content: `<lesson>\n${context}\n</lesson>\n\n<call_so_far>\n${transcript}\n</call_so_far>`,
      },
    ],
  });

  if (!response.parsed_output) {
    throw new Error(`Sugerencias sin salida válida (stop_reason: ${response.stop_reason})`);
  }
  return response.parsed_output;
}
