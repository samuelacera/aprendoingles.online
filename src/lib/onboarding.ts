import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";

/** The level test in welcome mode: first the profile, then the test if they want. */
export const WELCOME_PATH = "/test-nivel?bienvenida=1";
export const ACCOUNT_PATH = "/mi-cuenta";

/**
 * Where to go after signing in. Someone without a profile or a course would
 * land on an empty account page: they get the welcome questions instead.
 * Whoever came for something specific (a lesson, a new password…) goes there,
 * and nobody is asked again after «Ahora no».
 */
export async function landingPath(user: User, next: string): Promise<string> {
  if (next !== ACCOUNT_PATH || user.user_metadata?.onboarding_skipped) return next;

  const admin = createAdminClient();
  const [profile, enrollments, progress] = await Promise.all(
    (["learning_profiles", "enrollments", "lesson_progress"] as const).map((table) =>
      admin.from(table).select("user_id").eq("user_id", user.id).limit(1),
    ),
  );
  const failed = profile.error ?? enrollments.error ?? progress.error;
  if (failed) {
    // Signing in must never break because of this.
    console.error("[onboarding] landing", failed.message);
    return next;
  }
  return profile.data?.length || enrollments.data?.length || progress.data?.length ? next : WELCOME_PATH;
}
