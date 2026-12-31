import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { CourseLang } from "@/lib/course-levels";
import { learnerSheet, type PracticeScenario } from "@/lib/practice";

/**
 * Grades one role-play call with Claude. Two things at once, as the course
 * promises: the English (fluency, grammar, vocabulary) and the work skill
 * (did the cold call follow the method of the lesson?). Feedback is written
 * for the learner in Spanish, or in simple English if the course is in English
 * (same fields either way); corrections quote their own words.
 *
 * Scores are 0-10 per dimension; `overall` is 0-100. Keep the field names
 * stable: dashboards (learner and company) read them from
 * practice_sessions.scores / .feedback.
 */

export const EVALUATOR_MODEL = "claude-opus-5-5";

const Score = z.number().int().min(0).max(10);

export const Evaluation = z.object({
  overall: z.number().int().min(0).max(100),
  goal_achieved: z.boolean(),
  cefr_estimate: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]),
  scores: z.object({
    task: Score,
    skill: Score,
    fluency: Score,
    grammar: Score,
    vocabulary: Score,
    clarity: Score,
  }),
  summary: z.string(),
  strengths: z.array(z.string()),
  corrections: z.array(
    z.object({ said: z.string(), better: z.string(), why: z.string() }),
  ),
  phrases_used: z.array(z.string()),
  next_focus: z.string(),
  steps: z.array(z.object({ step: z.string(), status: z.enum(["done", "almost", "pending"]), tip: z.string(), phrase: z.string() })),
  level_note: z.string(),
  must_fix: z.string().nullable(),
});

export type EvaluationResult = z.infer<typeof Evaluation>;

/** The parts of the prompt that depend on the language of the feedback. */
const FEEDBACK = {
  es: {
    write: "in Spanish (Spain), second person (tú), warm and direct, no fluff",
    in: "in Spanish",
    line: "Spanish ",
    step: `in Spanish, max 8 words, infinitive ("Preguntar por las alergias y la reacción")`,
    avoid: `"suspenso", "fracaso" or "mal"`,
    faceToFace: "In your Spanish feedback say «conversación», never «llamada» nor «colgar».",
    guided: " (in Spanish)",
    last: "",
  },
  en: {
    write: `in simple English (B2 level: short sentences, everyday words), speaking to the learner as "you", warm and direct, no fluff`,
    in: "in simple English",
    line: "",
    step: `in English, max 8 words, starting with a verb ("Ask about allergies and the reaction")`,
    avoid: `"fail", "failure" or "bad"`,
    faceToFace: `In your feedback say "conversation", never "call" nor "hang up".`,
    guided: "",
    last: `

This course is entirely in English: every field you write is in English. Never write Spanish, not even to translate or explain a mistake that comes from Spanish.`,
  },
} satisfies Record<CourseLang, Record<string, string>>;

const system = (f: (typeof FEEDBACK)[CourseLang]) => `You grade short spoken role-play calls on aprendoingles.online, where Spanish-speaking professionals learn English and a work skill at the same time. A learner has just finished a phone call (max 5 minutes) with an AI character, right after a short lesson.

You receive the lesson, the scenario, the skill criteria, the expressions they were asked to use and the transcript (speech-to-text, so ignore punctuation, casing and obvious transcription noise; never penalise spelling).

Grade both halves, honestly and specifically:
- English: fluency (flow, hesitation, turn length), grammar, vocabulary (range and register for the job), clarity (would a native listener understand without effort).
- Skill: did they apply the method of the lesson (the skill criteria)? task = did they reach the mission.

Scale for each 0-10 score: 0-3 blocks communication or ignores the method, 4-5 gets by with clear gaps, 6-7 solid with some slips, 8-9 strong professional level, 10 flawless. overall (0-100) weighs skill+task 50% and English 50%. If the learner barely spoke (fewer than ~4 turns or ~40 words), score low, say so in the summary and do not invent strengths.

cefr_estimate: the CEFR level their speaking shows in THIS call.

Write summary, strengths, corrections.why and next_focus ${f.write}. summary: 2-3 sentences. strengths: 2-3 concrete things, quoting them when possible. corrections: up to 5, the ones that matter most for a professional; "said" quotes the learner verbatim from the transcript, "better" is the natural English a native professional would use, "why" one short line ${f.in}. phrases_used: the requested expressions they actually used (or a close variant of), each copied exactly as written in the list, character for character; if a key part is missing (they asked the name but not the date of birth), it was not used. next_focus: one concrete thing to practise on the next call.

The learner does not see the numbers first: they see which steps of the method they completed and what to do next. They must leave knowing what worked and wanting to try again, without being told anything false.
- steps: exactly one per skill criterion, in the same order. step: the criterion as a short action ${f.step}. status: "done" = they did what matters in that criterion, even with imperfect English or a minor detail missing; "almost" = they did a real part of it but something that matters is missing (asked about allergies but not what the reaction was); "pending" = they didn't do it, or did the opposite. Be honest: "almost" is not a consolation prize. tip: if not "done", one short ${f.line}line on exactly what was missing, starting from what they did do when there is something; if "done", "". phrase: if not "done", one natural English sentence, at their level, that would have completed it; if "done", "".
- corrections: order them by importance, the single most useful one first. Never invent names for the learner: write [your name].
- level_note: one ${f.line}sentence about their English measured against their OWN level, not a native's: what is already solid at that level and the one thing that would take them to the next.
- must_fix: only if they said something that would be unsafe or seriously harmful in the real job (false reassurance about a new symptom, a wrong dose, a guarantee they can't give): one calm ${f.line}sentence with what to do instead. Otherwise null.
- summary: start with what they achieved, then what was missing. Never use words like ${f.avoid}.${f.last}`;

/** ElevenLabs' expressive TTS leaves audio tags like "[slow]" in the text. */
export function stripAudioTags(text: string) {
  return text.replace(/\[[a-z][a-z ]{0,24}\]\s*/gi, "").trim();
}

function formatTranscript(
  transcript: { role: "user" | "agent"; message: string | null; time_in_call_secs: number }[],
  characterName: string,
) {
  return transcript
    .filter((t) => t.message && t.message.trim() && t.message.trim() !== "...")
    .map((t) => `${t.role === "user" ? "LEARNER" : characterName.toUpperCase()}: ${stripAudioTags(t.message!)}`)
    .join("\n");
}

export function countLearnerWords(
  transcript: { role: "user" | "agent"; message: string | null }[],
) {
  return transcript
    .filter((t) => t.role === "user" && t.message)
    .reduce((n, t) => n + t.message!.trim().split(/\s+/).filter(Boolean).length, 0);
}

export async function evaluateCall(input: {
  scenario: PracticeScenario;
  englishLevel: string;
  guided?: boolean;
  lang: CourseLang;
  transcript: { role: "user" | "agent"; message: string | null; time_in_call_secs: number }[];
  durationSeconds: number;
}): Promise<EvaluationResult> {
  const { scenario, englishLevel, guided, lang, transcript, durationSeconds } = input;
  const f = FEEDBACK[lang];
  const client = new Anthropic();

  const sheet = learnerSheet(scenario);
  const brief = [
    `Course: ${scenario.courseTitle}`,
    `Lesson: ${scenario.lessonTitle}`,
    `Learner's declared English level: ${englishLevel}`,
    `Call duration: ${durationSeconds}s`,
    ...(scenario.inPerson
      ? [`Setting: this role-play is a FACE-TO-FACE conversation, not a phone call. ${f.faceToFace}`]
      : []),
    guided
      ? `Guided mode: ON. The learner saw on-screen suggestions of what to say during the call. Grade what they said as usual, but weigh fluency and vocabulary knowing some lines may be read from screen, and in the summary note briefly${f.guided} that it was a guided call and suggest trying it without help when ready.`
      : "Guided mode: OFF (they only saw the list of steps, no suggestions of what to say).",
    "",
    `Character: ${scenario.characterName} — ${scenario.persona}`,
    `Scenario: ${scenario.scenario}`,
    `Mission: ${scenario.learnerGoal}`,
    "",
    "Skill criteria:",
    ...scenario.skillCriteria.map((c) => `- ${c}`),
    ...(sheet.length ? ["", "Facts and position the learner had on screen (in both modes):", ...sheet] : []),
    "",
    "Expressions they were asked to use:",
    ...scenario.mustUse.map((p) => `- ${p}`),
  ].join("\n");

  const response = await client.beta.messages.parse({
    model: EVALUATOR_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-06-01"],
    fallbacks: [{ model: "claude-opus-4-8" }],
    output_config: { effort: "medium", format: betaZodOutputFormat(Evaluation) },
    system: system(f),
    messages: [
      {
        role: "user",
        content: `<lesson>\n${brief}\n</lesson>\n\n<transcript>\n${formatTranscript(transcript, scenario.characterName)}\n</transcript>`,
      },
    ],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("La evaluación fue rechazada por el modelo");
  }
  if (!response.parsed_output) {
    throw new Error(`Evaluación sin salida válida (stop_reason: ${response.stop_reason})`);
  }
  const result = response.parsed_output;
  // The report names the steps exactly as the learner saw them in the call.
  if (scenario.steps.length === result.steps.length) {
    result.steps = result.steps.map((s, i) => ({ ...s, step: scenario.steps[i] }));
  }
  return result;
}
