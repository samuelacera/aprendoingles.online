import type { Cefr } from "@/lib/course-levels";

/** Shapes and numbers of «Tu inglés» (/mi-cuenta/ingles). Safe on the client. */

/** Practices with enough speech before there is an analysis. */
export const MIN_PRACTICES = 3;
/** Fewer words than this say little about how somebody speaks. */
export const MIN_PRACTICE_WORDS = 40;
/** The words are written again after this many new practices (the numbers, always). */
export const REFRESH_EVERY = 3;
/** The level comes from the latest ones, not from months ago. */
const LEVEL_WINDOW = 6;

export type EnglishKey = "fluency" | "grammar" | "vocabulary" | "clarity";

export const ENGLISH: { key: EnglishKey; label: string; hint: string }[] = [
  { key: "fluency", label: "Fluidez", hint: "Hablar seguido, sin atascarte" },
  { key: "grammar", label: "Gramática", hint: "Construir bien las frases" },
  { key: "vocabulary", label: "Vocabulario", hint: "Tener la palabra adecuada" },
  { key: "clarity", label: "Claridad", hint: "Que te entiendan sin esfuerzo" },
];

/** One practice that counts, oldest first in every list. */
export interface Practice {
  id: string;
  date: string;
  title: string;
  guided: boolean;
  cefr: Cefr;
  scores: Record<EnglishKey, number>;
  words: number;
  turns: number;
}

export interface Quote {
  practiceId: string;
  said: string;
}

/** What Claude writes, once checked against the real transcripts. */
export interface Analysis {
  headline: string;
  portrait: string;
  level_why: string;
  next_level: string[];
  strengths: (Quote & { point: string })[];
  habits: (Quote & { point: string; instead: string })[];
  patterns: { title: string; why: string; examples: (Quote & { better: string })[] }[];
  ideas: { title: string; how: string; lesson: { href: string; title: string; course: string } | null }[];
}

export const CEFR: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

/**
 * The level of the latest practices: their weighted average. A guided one
 * counts half, because part of it may have been read from the screen.
 */
export function speakingLevel(practices: Practice[]) {
  const recent = practices.slice(-LEVEL_WINDOW);
  if (!recent.length) return null;
  const weight = (p: Practice) => (p.guided ? 0.5 : 1);
  const total = recent.reduce((n, p) => n + weight(p), 0);
  const mean = recent.reduce((n, p) => n + CEFR.indexOf(p.cefr) * weight(p), 0) / total;
  const level = CEFR[Math.round(mean)];
  return {
    level,
    next: CEFR[CEFR.indexOf(level) + 1] ?? null,
    /** How many of the latest ones showed exactly that level. */
    matching: recent.filter((p) => p.cefr === level).length,
    of: recent.length,
  };
}

const average = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** First practices against the latest: null until the two groups don't overlap. */
export function change(practices: Practice[], key: EnglishKey) {
  if (practices.length < MIN_PRACTICES * 2) return null;
  const of = (ps: Practice[]) => average(ps.map((p) => p.scores[key]));
  return { before: of(practices.slice(0, MIN_PRACTICES)), now: of(practices.slice(-MIN_PRACTICES)) };
}

/** Where a skill is now: the average of the latest practices. */
export const latest = (practices: Practice[], key: EnglishKey) =>
  average(practices.slice(-MIN_PRACTICES).map((p) => p.scores[key]));

export const wordsPerTurn = (practices: Practice[]) =>
  Math.round(practices.reduce((n, p) => n + p.words, 0) / Math.max(1, practices.reduce((n, p) => n + p.turns, 0)));
