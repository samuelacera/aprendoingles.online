/** Shapes of a graded practice, shared by the lesson and its report page. */

import type { CourseCopy } from "@/lib/course-copy";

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
  done: { icon: "✓", color: "text-green-500", fill: "100%" },
  almost: { icon: "◐", color: "text-gold", fill: "50%" },
  pending: { icon: "○", color: "text-foreground/50", fill: "0%" },
} as const;
export const ORDER: Step["status"][] = ["done", "almost", "pending"];

export const count = (steps: Step[], status: Step["status"]) => steps.filter((s) => s.status === status).length;
/** A half-done step counts half. */
export const points = (steps: Step[]) => count(steps, "done") + count(steps, "almost") / 2;

/** "2 conseguidos, 3 a medias y 1 pendiente", in the language of the course. */
export const stepsSummary = (steps: Step[], t: CourseCopy) =>
  t.report.summary(count(steps, "done"), count(steps, "almost"), count(steps, "pending"));

export type ScoreKey = "task" | "skill" | "fluency" | "grammar" | "vocabulary" | "clarity";

/** In the order they are shown; their names are in course-copy.ts. */
export const SCORES: { key: ScoreKey; group: "skill" | "english" }[] = [
  { key: "task", group: "skill" },
  { key: "skill", group: "skill" },
  { key: "fluency", group: "english" },
  { key: "grammar", group: "english" },
  { key: "vocabulary", group: "english" },
  { key: "clarity", group: "english" },
];

/** sessionStorage: { conversationId, theyLeft } of a call that has just ended. */
export const callKey = (sessionId: string) => `practice-call:${sessionId}`;

/** The lesson with its practice open. */
export const practiceHref = (courseSlug: string, lessonSlug: string) =>
  `/cursos/${courseSlug}/${lessonSlug}?practica=1`;
