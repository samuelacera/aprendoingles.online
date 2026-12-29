/** Shapes and words of a graded practice, shared by the lesson and its report page. */

export interface Report {
  id: string;
  durationSeconds: number | null;
  overall: number | null;
  goalAchieved: boolean | null;
  cefr: string | null;
  scores: Record<ScoreKey, number> | null;
  feedback: {
    summary: string;
    strengths: string[];
    corrections: { said: string; better: string; why: string }[];
    phrases_used: string[];
    next_focus: string;
    guided?: boolean;
    /** Since 25-12-2026; older sessions don't have them. */
    steps?: Step[];
    level_note?: string;
    must_fix?: string | null;
  } | null;
}

/** One step of the lesson's method, as graded in a session. */
export interface Step {
  step: string;
  status: "done" | "almost" | "pending";
  tip: string;
  phrase: string;
}

export const STATUS = {
  done: { icon: "✓", color: "text-green-500", sr: "Conseguido: ", fill: "100%" },
  almost: { icon: "◐", color: "text-gold", sr: "A medias: ", fill: "50%" },
  pending: { icon: "○", color: "text-foreground/50", sr: "Pendiente: ", fill: "0%" },
} as const;
export const ORDER: Step["status"][] = ["done", "almost", "pending"];

export const count = (steps: Step[], status: Step["status"]) => steps.filter((s) => s.status === status).length;
/** A half-done step counts half. */
export const points = (steps: Step[]) => count(steps, "done") + count(steps, "almost") / 2;

/** "2 conseguidos, 3 a medias y 1 pendiente" */
export function stepsSummary(steps: Step[]) {
  const d = count(steps, "done");
  const a = count(steps, "almost");
  const p = count(steps, "pending");
  const parts = [
    d && `${d} ${d === 1 ? "conseguido" : "conseguidos"}`,
    a && `${a} a medias`,
    p && `${p} ${p === 1 ? "pendiente" : "pendientes"}`,
  ].filter(Boolean) as string[];
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} y ${parts.at(-1)}` : parts[0];
}

/** Words for a phone call or for a face-to-face scene (practice.inPerson). */
export function wordsFor(inPerson?: boolean) {
  return inPerson
    ? {
        noun: "conversación",
        plural: "conversaciones",
        how: "¿Cómo quieres practicar?",
        leaves: "puede dar por terminada la conversación, como en la vida real.",
        prepare: "Prepárala antes de empezar y aprovéchala.",
        start: "Empezar la conversación",
        again: "Repetir la conversación",
        end: "Terminar",
        theyLeft: "ha terminado la conversación.",
        finished: "Conversación terminada.",
      }
    : {
        noun: "llamada",
        plural: "llamadas",
        how: "¿Cómo quieres llamar?",
        leaves: "puede colgarte, como en la vida real.",
        prepare: "Prepárala antes de marcar y aprovéchala.",
        start: "Llamar ahora",
        again: "Volver a llamar",
        end: "Colgar",
        theyLeft: "ha colgado.",
        finished: "Llamada terminada.",
      };
}

export type ScoreKey = "task" | "skill" | "fluency" | "grammar" | "vocabulary" | "clarity";

export const SCORE_LABELS: { key: ScoreKey; label: string; group: "skill" | "english" }[] = [
  { key: "task", label: "Misión", group: "skill" },
  { key: "skill", label: "Método", group: "skill" },
  { key: "fluency", label: "Fluidez", group: "english" },
  { key: "grammar", label: "Gramática", group: "english" },
  { key: "vocabulary", label: "Vocabulario", group: "english" },
  { key: "clarity", label: "Claridad", group: "english" },
];

/** sessionStorage: { conversationId, theyLeft } of a call that has just ended. */
export const callKey = (sessionId: string) => `practice-call:${sessionId}`;

/** The lesson with its practice open. */
export const practiceHref = (courseSlug: string, lessonSlug: string) =>
  `/cursos/${courseSlug}/${lessonSlug}?practica=1`;
