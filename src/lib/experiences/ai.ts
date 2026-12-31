import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { EVALUATOR_MODEL } from "@/lib/practice-eval";
import { HINT_MODEL } from "@/lib/practice-hints";
import type { Experience, GameReport, SuspectCard } from "./types";

/**
 * What Claude does in a game: hears which clues have come out, suggests what
 * to ask and, at the end, writes the report on their English. Server-only.
 */

export type GameLine = { who: "me" | "them"; text: string };

const asText = (lines: GameLine[], name: string) =>
  lines.map((l) => `${l.who === "me" ? "DETECTIVE" : name.toUpperCase()}: ${l.text}`).join("\n");

/** Which of the suspect's clues they have really said. Never the other way round: what the detective claims isn't a clue. */
export async function hearClues(input: {
  clues: { id: string; when: string }[];
  name: string;
  lines: GameLine[];
  timeout?: number;
}): Promise<string[]> {
  const { clues, name, lines, timeout = 5000 } = input;
  if (!clues.length || !lines.some((l) => l.who === "them")) return [];
  const Heard = z.object({ said: z.array(z.enum(clues.map((c) => c.id) as [string, ...string[]])) });
  const response = await new Anthropic({ timeout, maxRetries: 1 }).beta.messages.parse({
    model: HINT_MODEL,
    max_tokens: 500,
    thinking: { type: "disabled" },
    output_config: { format: betaZodOutputFormat(Heard) },
    system: `You follow an interrogation in a mystery game and note which clues have come out. The transcript is speech-to-text: ignore small transcription errors.

"said": the ids of the clues whose condition is met by the words of ${name}. Judge only what ${name} says. If the detective says something and ${name} clearly admits it ("yes, it's true"), it counts; if ${name} denies it or avoids the question, it doesn't. When in doubt, leave it out.`,
    messages: [
      {
        role: "user",
        content: `<clues>\n${clues.map((c) => `${c.id}: ${c.when}`).join("\n")}\n</clues>\n\n<interrogation>\n${asText(lines, name)}\n</interrogation>`,
      },
    ],
  });
  return [...new Set(response.parsed_output?.said ?? [])];
}

const Ideas = z.object({
  suggestions: z
    .array(
      z.object({
        en: z.string().describe("The question, in natural spoken B1 English, max ~14 words"),
        es: z.string().describe("Traducción natural al español"),
      }),
    )
    .min(1)
    .max(3),
});

/** Three questions they could ask now. It only knows what the detective knows: it can't give the case away. */
export async function suggestQuestions(input: {
  experience: Experience;
  suspect: SuspectCard;
  notebook: string[];
  lines: GameLine[];
}): Promise<{ en: string; es: string }[]> {
  const { experience, suspect, notebook, lines } = input;
  const response = await new Anthropic({ timeout: 5000, maxRetries: 1 }).beta.messages.parse({
    model: HINT_MODEL,
    max_tokens: 700,
    thinking: { type: "disabled" },
    output_config: { format: betaZodOutputFormat(Ideas) },
    system: `You help a Spanish-speaking learner of English (B1) who plays the detective in a mystery game. They are interrogating a suspect face to face, and see your ideas on screen while the suspect talks.

Give exactly 3 different questions they could ask NEXT, in simple, natural spoken English (B1), under 14 words each, easy to read aloud. Reply to what the suspect has just said: one that digs into it, one about something they still have to find out, one that uses the notebook if something in it doesn't fit ("But Tom told me that..."). Never ask again something already answered. Use only the facts and the notebook you are given: never invent a fact and never say who you think did it. "es" is the same question in Spanish (Spain), calling the suspect "usted".`,
    messages: [
      {
        role: "user",
        content: [
          `<case>\n${experience.facts.map((f) => `- ${f.en}`).join("\n")}\n${experience.timeline.map((t) => `- ${t.time} pm: ${t.en}`).join("\n")}\n</case>`,
          `<suspect>\n${suspect.name}, ${suspect.role}. ${suspect.bio}\nStill to find out: ${suspect.ask.join("; ")}\n</suspect>`,
          `<notebook>\n${notebook.join("\n") || "(empty)"}\n</notebook>`,
          `<interrogation>\n${asText(lines, suspect.name) || "(It is just starting.)"}\n</interrogation>`,
        ].join("\n\n"),
      },
    ],
  });
  return response.parsed_output?.suggestions ?? [];
}

const Score = z.number().int().min(0).max(10);
const Report = z.object({
  cefr: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]),
  scores: z.object({ fluency: Score, grammar: Score, vocabulary: Score, clarity: Score }),
  summary: z.string(),
  best_question: z.object({ said: z.string(), why: z.string() }).nullable(),
  strengths: z.array(z.string()),
  corrections: z.array(z.object({ said: z.string(), better: z.string(), why: z.string() })),
  next_focus: z.string(),
  level_note: z.string(),
});

const REPORT_SYSTEM = `You grade the spoken English of a Spanish-speaking learner on aprendoingles.online. They have just played a B1 mystery game: they were the detective and interrogated the suspects, one by one, by voice, face to face (up to 4 minutes each). You receive the transcripts (speech-to-text: ignore punctuation, casing and obvious transcription noise; never penalise spelling).

Grade only their English and how they ask, never whether they solved the case. You are not told who did it, and you must not comment on it nor on the clues.

- scores (0-10): fluency (flow, hesitation, turn length), grammar, vocabulary (range), clarity (would a native listener understand without effort). 0-3 blocks communication, 4-5 gets by with clear gaps, 6-7 solid with some slips, 8-9 strong professional level, 10 flawless. A solid B1 is usually between 4 and 6.
- cefr: the CEFR level their speaking shows here.
- summary: 2-3 sentences. Start with what they achieved, then what was missing. Never use words like "suspenso", "fracaso" or "mal".
- best_question: the question that worked best, quoting them word for word, and one short line on why (it was open, it used what another suspect had said, it was well built). null if there isn't one.
- strengths: 2-3 concrete things, quoting them when possible.
- corrections: up to 6, the ones that matter most, the most useful first. Give priority to questions in the past ("Where were you...?", "What did you do...?", "Did you see...?") and to mistakes that repeat across the interrogations. "said" quotes them verbatim, "better" is natural English at their level or just above, "why" is one short line.
- next_focus: one concrete thing to practise next.
- level_note: one sentence about what is already solid for their level and the one thing that would take them to the next.

Write everything except the quotes and "better" in Spanish (Spain), second person (tú), warm and direct, no fluff. When you quote English inside a Spanish text, use «». Say «interrogatorio» or «conversación», never «llamada».`;

export async function gradeEnglish(input: {
  interviews: { name: string; guided: boolean; lines: GameLine[] }[];
  englishLevel: string;
}): Promise<GameReport> {
  const response = await new Anthropic().beta.messages.parse({
    model: EVALUATOR_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-06-01"],
    fallbacks: [{ model: "claude-opus-4-8" }],
    output_config: { effort: "medium", format: betaZodOutputFormat(Report) },
    system: REPORT_SYSTEM,
    messages: [
      {
        role: "user",
        content: [
          `Learner's declared English level: ${input.englishLevel}`,
          ...input.interviews.map(
            (i) =>
              `<interrogation suspect="${i.name}" ideas_on_screen="${i.guided ? "yes: some questions may have been read" : "no"}">\n${asText(i.lines, i.name)}\n</interrogation>`,
          ),
        ].join("\n\n"),
      },
    ],
  });
  if (!response.parsed_output) throw new Error(`Informe sin salida válida (stop_reason: ${response.stop_reason})`);
  return response.parsed_output;
}
