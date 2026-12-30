import type { SketchIconName } from "@/components/SketchIcon";
import type { SanityChapter, SanityLesson } from "@/sanity/queries";
import { formatDuration } from "@/lib/chapterProgress";
import { lessonScript } from "@/lib/lesson-scripts";

/**
 * A lesson as a path of stops. The stops come out of the lesson itself, so
 * every lesson in Sanity gets its path without extra work:
 * videos, words (one or two groups), phrases, exercise and call, alternating
 * watching and doing. A lesson can have its own stops: see lesson-scripts.ts.
 */

type Vocab = SanityLesson["vocabulary"][number];
type Phrase = SanityLesson["keyPhrases"][number];

/** Pair the left column with the right one. */
export interface MatchRound {
  title: string;
  hint: string;
  pairs: [string, string][];
  /** The right column is English too. */
  rightEn?: boolean;
  /** Said when it's finished. */
  done: string;
}

/** Put the words of a sentence in order. */
export interface OrderRound {
  es: string;
  en: string;
}

/** Write an email choosing the right line for each gap. */
export interface MailRound {
  to: string;
  greeting: string;
  /** First the subject, then the lines of the body. */
  gaps: { ask: string; options: string[]; correct: number; why: string }[];
  ready: string;
}

interface StopBase {
  /** Stable: it is what the browser remembers as done. */
  key: string;
  label: string;
  meta: string;
  icon: SketchIconName;
}

export type LessonStop = StopBase &
  (
    | { kind: "video"; chapter: SanityChapter; photo?: string }
    | { kind: "words"; cards: Vocab[]; rounds: MatchRound[] }
    | { kind: "phrases"; cards: Phrase[]; match: MatchRound | null; order: OrderRound[] }
    | { kind: "mail"; mail: MailRound }
    | { kind: "quiz" }
    | { kind: "call" }
  );

/** Key of the call's stop: VoicePractice marks it when the call is long enough. */
export const CALL_STOP = "llamada";
export const QUIZ_STOP = "ejercicio";

/** Beginner lessons carry the example inside the definition. */
const shortDefinition = (d: string) => d.split(/\s*Ejemplo:/)[0].trim();

const words = (n: number) => `${n} ${n === 1 ? "palabra" : "palabras"}`;

/** "Link, sender, fake…": the first terms that fit. */
function termsLabel(cards: Vocab[]) {
  const terms = cards.map((c) => c.term.replace(/\s*\(.*?\)/g, "").trim());
  let out = terms[0];
  let n = 1;
  while (n < terms.length && `${out}, ${terms[n]}`.length <= 30) out += `, ${terms[n++].replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`;
  return n < terms.length ? `${out}…` : out;
}

export function wordsStop(key: string, cards: Vocab[], over: { label?: string; rounds?: MatchRound[] } = {}): LessonStop {
  return {
    key,
    kind: "words",
    icon: "words",
    label: over.label ?? termsLabel(cards),
    meta: words(cards.length),
    cards,
    rounds: over.rounds ?? [
      {
        title: "Une cada palabra con su significado",
        hint: "Toca una en inglés y después su significado.",
        // A term listed twice would have two right answers: only its first meaning.
        pairs: cards
          .filter((c, i) => cards.findIndex((o) => o.term.toLowerCase() === c.term.toLowerCase()) === i)
          .map((c) => [c.term, shortDefinition(c.definition)]),
        done: cards.length === 1 ? "Eso es." : "Todas. Ahora, a usarlas.",
      },
    ],
  };
}

const wordCount = (s: string) => s.split(/\s+/).length;
/** Whole sentences, short enough to be put in order on a phone. */
const canOrder = (p: Phrase) =>
  !/\.\.\.|…|_{2,}|[[\]/—]/.test(p.phrase) && wordCount(p.phrase) >= 4 && wordCount(p.phrase) <= 9;

function phrasesStop(cards: Phrase[]): LessonStop {
  const short = [...cards].sort((a, b) => a.phrase.length - b.phrase.length).slice(0, 4);
  const order = cards.filter(canOrder).slice(0, 2);
  return {
    key: "frases",
    kind: "phrases",
    icon: "chat",
    label: "Las frases que usarás",
    meta: `${cards.length} ${cards.length === 1 ? "frase" : "frases"}`,
    cards,
    match:
      short.length > 1
        ? {
            title: "¿Qué significa cada frase?",
            hint: "Toca una en inglés y después su traducción.",
            pairs: short.map((p) => [p.phrase, p.translation]),
            done: "Eso es.",
          }
        : null,
    order: order.map((p) => ({ es: p.translation, en: p.phrase })),
  };
}

export function buildLessonPath(courseSlug: string, lesson: SanityLesson): LessonStop[] {
  const script = lessonScript(courseSlug, lesson.slug);
  const vocabulary = lesson.vocabulary ?? [];
  const phrases = lesson.keyPhrases ?? [];

  const videos: LessonStop[] = (lesson.chapters ?? []).map((chapter, i) => ({
    key: chapter.key,
    kind: "video",
    icon: "video",
    label: chapter.title,
    meta: ["Vídeo", formatDuration(chapter.durationSeconds)].filter(Boolean).join(" · "),
    chapter,
    photo: script?.photos?.[i],
  }));

  let practice = script?.practice?.(lesson);
  if (!practice) {
    practice = [];
    // Up to five words fit in one stop; more than that, two halves.
    const half = vocabulary.length > 5 ? Math.ceil(vocabulary.length / 2) : vocabulary.length;
    if (vocabulary.length) practice.push(wordsStop("palabras-1", vocabulary.slice(0, half)));
    if (vocabulary.length > half) practice.push(wordsStop("palabras-2", vocabulary.slice(half)));
    if (phrases.length) practice.push(phrasesStop(phrases));
  }

  // Watch, do, watch, do… and whatever is left of either, before the exercise.
  const stops: LessonStop[] = [];
  for (let i = 0; i < Math.max(videos.length, practice.length); i++) {
    if (videos[i]) stops.push(videos[i]);
    if (practice[i]) stops.push(practice[i]);
  }
  const questions = lesson.exercise?.questions?.length ?? 0;
  if (questions) {
    stops.push({
      key: QUIZ_STOP,
      kind: "quiz",
      icon: "checklist",
      label: lesson.practice ? "Ponte a prueba" : "Ejercicio final",
      meta: `${questions} ${questions === 1 ? "pregunta" : "preguntas"}`,
    });
  }
  if (lesson.practice) {
    stops.push({
      key: CALL_STOP,
      kind: "call",
      icon: "mic",
      label: lesson.practice.title,
      meta: `${lesson.practice.inPerson ? "Conversación" : "Llamada"} · 5 min`,
    });
  }
  return stops;
}

/** Same order on every render, and never the original one (from 3 items up). */
export function shuffled<T>(items: T[]): T[] {
  return items
    .map((item, i) => ({ item, at: (i * 7 + 3) % 11 }))
    .sort((a, b) => a.at - b.at)
    .map((x) => x.item);
}
