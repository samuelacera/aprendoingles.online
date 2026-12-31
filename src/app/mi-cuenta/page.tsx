import { Metadata } from "next";
import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { WELCOME_PATH } from "@/lib/onboarding";
import { logout } from "@/app/auth/actions";
import PlanCard from "@/components/billing/PlanCard";
import { proOpen } from "@/lib/billing";
import SpeakingCard from "@/components/speaking/SpeakingCard";
import { getSpeakingSummary } from "@/lib/speaking-profile";
import { getCourseBySlug } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Mi cuenta",
  description: "Tu panel de aprendizaje en aprendoingles.online",
};

export default async function MiCuentaPage({
  searchParams,
}: {
  searchParams: Promise<{ pago?: string }>;
}) {
  const { pago } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // An extra: the account page must open even if this fails.
  const speaking = await getSpeakingSummary(user.id).catch((e) => {
    console.error("[mi-cuenta] speaking summary", e);
    return null;
  });

  const { data: enrollments } = await supabase
    .from("enrollments")
    .select("*")
    .eq("user_id", user.id)
    .eq("active", true)
    .order("enrolled_at", { ascending: false });

  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user.id);

  // With a subscription nobody enrols: a course is "mine" once it's started.
  const courses: { slug: string; type: string }[] = (enrollments ?? []).map((e) => ({
    slug: e.course_slug,
    type: e.enrollment_type,
  }));
  for (const { course_slug } of progress ?? []) {
    if (!courses.some((c) => c.slug === course_slug)) courses.push({ slug: course_slug, type: "started" });
  }

  // Real titles from Sanity (private courses included: getCourseBySlug checks
  // the session against their allowlist). The slug is only a fallback.
  const titles = new Map(
    await Promise.all(
      courses.map(async ({ slug }) => {
        const course = await getCourseBySlug(slug).catch(() => null);
        return [slug, course?.title ?? null] as const;
      }),
    ),
  );

  // Nothing started yet: point to the course they chose, or ask them.
  let learning: { course_slug: string | null } | null = null;
  let suggested: { slug: string } | null = null;
  if (courses.length === 0) {
    const { data } = await createAdminClient()
      .from("learning_profiles").select("course_slug").eq("user_id", user.id).maybeSingle();
    learning = data;
    if (data?.course_slug && (await getCourseBySlug(data.course_slug).catch(() => null))) {
      suggested = { slug: data.course_slug };
    }
  }

  const progressByCoure = (progress ?? []).reduce<
    Record<string, { completed: number; total_time: number; best_score: number }>
  >((acc, p) => {
    if (!acc[p.course_slug]) acc[p.course_slug] = { completed: 0, total_time: 0, best_score: 0 };
    if (p.completed_at) acc[p.course_slug].completed++;
    acc[p.course_slug].total_time += p.time_spent_seconds;
    if (p.quiz_score && p.quiz_score > acc[p.course_slug].best_score) {
      acc[p.course_slug].best_score = p.quiz_score;
    }
    return acc;
  }, {});

  const displayName = profile?.full_name || user.email?.split("@")[0] || "Alumno";

  return (
    <div className="bg-background text-foreground min-h-screen">
      <section className="border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-14 h-14 shrink-0 bg-gold/15 text-gold rounded-full flex items-center justify-center text-xl font-bold">
              {displayName[0]?.toUpperCase()}
            </div>
            <div className="min-w-0 flex-1 basis-40">
              <h1 className="font-display text-2xl font-bold break-words">Hola, {displayName}</h1>
              <p className="text-foreground/50 text-sm break-all">{user.email}</p>
            </div>
            <form action={logout}>
              <button
                type="submit"
                className="text-sm text-foreground/60 hover:text-foreground border border-line px-4 py-2 rounded-lg transition-colors"
              >
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {proOpen() && (
            <div className="mb-12">
              <h2 className="font-display text-xl font-semibold mb-6">Tu plan</h2>
              <PlanCard user={user} paid={pago} />
            </div>
          )}
          {speaking && (
            <div className="mb-12">
              <h2 className="font-display text-xl font-semibold mb-6">Tu inglés</h2>
              <SpeakingCard count={speaking.count} level={speaking.level} />
            </div>
          )}
          <h2 className="font-display text-xl font-semibold mb-6">Mis cursos</h2>

          {courses.length === 0 ? (
            <div className="bg-surface border border-line rounded-xl p-8 text-center">
              <SketchIcon name="book" className="mx-auto mb-4 h-14 w-14 text-gold" />
              <p className="text-foreground/60 mb-4">
                {learning ? "Aún no has empezado ningún curso." : "Cuéntanos en qué trabajas y te decimos por qué curso empezar."}
              </p>
              <Link
                href={!learning ? WELCOME_PATH : suggested ? `/cursos/${suggested.slug}` : "/cursos"}
                className="inline-flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-lg hover:bg-gold-light transition-colors"
              >
                {!learning ? "Encontrar mi curso" : suggested ? "Ir al curso que elegiste" : "Explorar cursos"}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {courses.map((course) => {
                const courseProgress = progressByCoure[course.slug];
                const totalTime = courseProgress?.total_time ?? 0;
                const hours = Math.floor(totalTime / 3600);
                const minutes = Math.floor((totalTime % 3600) / 60);

                return (
                  <Link
                    key={course.slug}
                    href={`/cursos/${course.slug}`}
                    className="bg-surface border border-line rounded-xl p-6 hover:border-gold/50 transition-colors group"
                  >
                    {course.type !== "started" && (
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          course.type === "free"
                            ? "bg-emerald-500/15 text-emerald-600"
                            : "bg-gold/15 text-gold"
                        }`}>
                          {course.type === "free" ? "Gratuito" : "Premium"}
                        </span>
                      </div>
                    )}
                    <h3 className="font-display font-semibold text-foreground group-hover:text-gold transition-colors mb-2">
                      {titles.get(course.slug) ?? course.slug.replace(/-/g, " ")}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/40">
                      {courseProgress && (
                        <>
                          <span>{courseProgress.completed} {courseProgress.completed === 1 ? "lección hecha" : "lecciones hechas"}</span>
                          {totalTime > 0 && (
                            <span>
                              {hours > 0 ? `${hours}h ` : ""}{minutes}min dedicados
                            </span>
                          )}
                        </>
                      )}
                      {!courseProgress && <span>Sin empezar</span>}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
