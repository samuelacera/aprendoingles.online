import { Metadata } from "next";
import { getCategories } from "@/sanity/queries";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { googleLoginOpen } from "@/lib/google-login";
import LevelTest, { type TestCategory } from "@/components/level-test/LevelTest";

export const metadata: Metadata = {
  title: "Test de nivel de inglés profesional gratis",
  description:
    "Descubre tu nivel de inglés en 4 minutos con un test adaptado a tu sector: gramática, vocabulario técnico, expresiones reales y listening con acentos. Resultado al momento.",
  alternates: { canonical: "/test-nivel" },
};

const ERRORS: Record<string, string> = {
  "User already registered": "Ya existe una cuenta con este email. Inicia sesión y guarda tu resultado.",
};

export default async function TestNivelPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; bienvenida?: string }>;
}) {
  const [{ error, bienvenida }, categories, supabase, google] = await Promise.all([
    searchParams,
    getCategories(),
    createClient(),
    googleLoginOpen(),
  ]);
  const { data: { user } } = await supabase.auth.getUser();

  // Just signed up without a profile (lib/onboarding.ts): the test welcomes them.
  let welcome: { name: string | null } | undefined;
  if (bienvenida && user) {
    const { data: row } = await createAdminClient()
      .from("learning_profiles").select("user_id").eq("user_id", user.id).maybeSingle();
    const name = user.user_metadata?.full_name;
    if (!row) welcome = { name: typeof name === "string" ? name.trim().split(/\s+/)[0] || null : null };
  }

  const data: TestCategory[] = categories
    .filter((c) => c.courses.length > 0)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      courses: c.courses
        .map((co) => ({ slug: co.slug, h1: co.h1, lessonCount: co.lessonCount ?? 0 }))
        .sort((a, b) => Number(b.lessonCount > 0) - Number(a.lessonCount > 0)),
    }));

  return (
    <LevelTest
      categories={data}
      loggedIn={!!user}
      google={google}
      welcome={welcome}
      error={error ? (ERRORS[error] ?? "No se pudo crear la cuenta. Revisa los datos e inténtalo de nuevo.") : undefined}
    />
  );
}
