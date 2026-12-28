import type { createAdminClient } from "@/lib/supabase/admin";

/** A call shorter than this doesn't count as having done the lesson. */
export const MIN_CALL_SECONDS = 60;

/**
 * Marks a lesson as done. Two things count: checking the exercise and holding
 * a real call. The first time wins: the original date is kept and the audit
 * log gets a single "lesson_complete".
 *
 * The caller has already checked that the user can view the lesson.
 */
export async function markLessonDone(
  admin: ReturnType<typeof createAdminClient>,
  userId: string,
  courseSlug: string,
  lessonSlug: string,
) {
  const key = { user_id: userId, course_slug: courseSlug, lesson_slug: lessonSlug };
  const { error: rowError } = await admin
    .from("lesson_progress")
    .upsert(key, { onConflict: "user_id,course_slug,lesson_slug", ignoreDuplicates: true });
  if (rowError) throw rowError;

  const { data: changed, error } = await admin
    .from("lesson_progress")
    .update({ completed_at: new Date().toISOString() })
    .match(key)
    .is("completed_at", null)
    .select("id");
  if (error) throw error;
  if (!changed?.length) return;

  await admin.from("activity_log").insert({ ...key, activity: "lesson_complete" });
}
