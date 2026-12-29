import { canViewLesson, getCourseAccessForUser } from "@/lib/access";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Report, Step } from "@/lib/practice-report";
import { getCourseLessons, getLesson, type SanityPracticeBrief } from "@/sanity/queries";

/**
 * Everything the report page (/practica/<session>) shows. `null` when the
 * session doesn't exist or isn't this learner's.
 *
 * Server-only.
 */
export interface PracticeSessionView {
  id: string;
  courseSlug: string;
  lessonSlug: string;
  lessonTitle: string;
  practice: SanityPracticeBrief;
  startedAt: string;
  guided: boolean;
  hintsUsed: number;
  /** null = not graded yet. */
  report: Report | null;
  failed: boolean;
  transcript: { role: "user" | "agent"; text: string }[];
  previousSteps: Step[] | null;
  /** null = a trial call: the lesson can't be marked as done. */
  lessonDone: boolean | null;
  nextLesson: { slug: string; title: string } | null;
}

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function getPracticeSession(
  id: string,
  user: { id: string; email?: string | null },
): Promise<PracticeSessionView | null> {
  if (!UUID.test(id)) return null;
  const admin = createAdminClient();
  const { data: row, error } = await admin.from("practice_sessions").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!row || row.user_id !== user.id) return null;

  const { course_slug: courseSlug, lesson_slug: lessonSlug } = row;
  const email = user.email ?? null;
  const [lesson, lessons, access, before, progress] = await Promise.all([
    getLesson(courseSlug, lessonSlug, email),
    getCourseLessons(courseSlug, email),
    getCourseAccessForUser(user.id, courseSlug),
    admin
      .from("practice_sessions")
      .select("steps:feedback->steps")
      .eq("user_id", user.id)
      .eq("course_slug", courseSlug)
      .eq("lesson_slug", lessonSlug)
      .eq("status", "evaluated")
      .lt("started_at", row.started_at)
      .order("started_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    admin
      .from("lesson_progress")
      .select("completed_at")
      .eq("user_id", user.id)
      .eq("course_slug", courseSlug)
      .eq("lesson_slug", lessonSlug)
      .maybeSingle(),
  ]);
  if (!lesson?.practice) return null;

  const next = lessons[lessons.findIndex((l) => l.slug === lessonSlug) + 1];
  return {
    id,
    courseSlug,
    lessonSlug,
    lessonTitle: lesson.h1,
    practice: lesson.practice,
    startedAt: row.started_at,
    guided: row.guided === true,
    hintsUsed: row.guided === true ? row.hints_used ?? 0 : 0,
    failed: row.status === "failed",
    report:
      row.status === "evaluated"
        ? {
            id,
            durationSeconds: row.duration_seconds,
            overall: row.overall_score,
            goalAchieved: row.goal_achieved,
            cefr: row.cefr_estimate,
            scores: row.scores,
            feedback: row.feedback,
          }
        : null,
    transcript: (Array.isArray(row.transcript) ? row.transcript : []).filter(
      (t: { text?: string | null }) => t.text?.trim() && t.text.trim() !== "...",
    ),
    previousSteps: (before.data?.steps as Step[] | null | undefined) ?? null,
    lessonDone: canViewLesson(access, lesson.free) ? !!progress.data?.completed_at : null,
    nextLesson: next ? { slug: next.slug, title: next.h1 } : null,
  };
}
