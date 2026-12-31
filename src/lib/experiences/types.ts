import type { SketchIconName } from "@/components/SketchIcon";
import type { Cefr } from "@/lib/course-levels";

/** Shapes of a game, shared by the server and the screens. */

/** What everybody can see of a game before playing. Lives in the code. */
export interface Experience {
  slug: string;
  title: string;
  level: Cefr;
  minutes: number;
  /** One line, for the list of experiences. */
  tagline: string;
  image: string;
  imageAlt: string;
  /** JPG of 1200x630, for when it is shared. */
  cover: string;
  seo: { title: string; description: string };
  /** What they practise, for its page. */
  practise: { icon: SketchIconName; title: string; text: string }[];
  intro: { audio: string; text: string };
  /** What is known when the detective arrives. */
  facts: { icon: SketchIconName; en: string; es: string }[];
  timeline: { time: string; en: string; es: string; key?: boolean }[];
  suspects: SuspectCard[];
}

export interface SuspectCard {
  id: string;
  name: string;
  role: string;
  age: number;
  photo: string;
  /** What everybody says about them, in English. */
  bio: string;
  bioEs: string;
  /** What to find out, without giving anything away. */
  ask: string[];
  /** Questions that work with them, for whoever gets stuck. */
  questions: { en: string; es: string }[];
}

export type ClueKind = "alibi" | "clue" | "secret";

export interface Clue {
  id: string;
  suspect: string;
  kind: ClueKind;
  title: string;
  text: string;
  es: string;
  /** Somebody else has confirmed it. */
  checked?: string;
}

/** «todo»: not yet; «open»: the call has not been closed; «done»: no more questions. */
export type InterviewState = "todo" | "open" | "done";

export interface Accusation {
  culprit: string;
  /** Ids of clues in the notebook; null = "I'm not sure". */
  motive: string | null;
  proof: string | null;
}

export interface GameReport {
  cefr: Cefr;
  scores: { fluency: number; grammar: number; vocabulary: number; clarity: number };
  summary: string;
  best_question: { said: string; why: string } | null;
  strengths: string[];
  corrections: { said: string; better: string; why: string }[];
  next_focus: string;
  level_note: string;
}

export interface Outcome {
  stars: number;
  accusation: Accusation;
  solved: boolean;
  motiveRight: boolean;
  proofRight: boolean;
  /** Only for what they missed. */
  notes: string[];
  murderer: string;
  explanation: { title: string; es: string; clue: Clue; found: boolean }[];
  innocents: { suspect: string; es: string }[];
  ending: { audio: string | null; lines: { who: string; text: string }[] };
  missed: Clue[];
}

export interface GameView {
  id: string;
  gifted: boolean;
  interviews: Record<string, { state: InterviewState; callId: string | null }>;
  clues: Clue[];
  /** How many clues each suspect has. */
  totals: Record<string, number>;
  outcome: Outcome | null;
  report: GameReport | null;
}

/** Whether they can start another game: free, with their minutes, or not. */
export type Offer = "gift" | "minutes" | "pro" | "topup" | "full";
