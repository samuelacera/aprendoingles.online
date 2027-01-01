import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { googleLoginOpen } from "@/lib/google-login";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description: "Accede a tu cuenta de aprendoingles.online para continuar tu formación en inglés profesional.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/mi-cuenta");

  const { error, next } = await searchParams;

  const errorMessage =
    error === "auth" || error === "oauth"
      ? "No se pudo completar la autenticación. Inténtalo de nuevo."
      : error === "link"
        ? "Este enlace ya se ha usado o ha caducado. Si ya confirmaste tu cuenta, entra con tu email y tu contraseña."
        : error?.toLowerCase().includes("invalid")
          ? "Email o contraseña incorrectos. Si acabas de registrarte, confirma tu cuenta desde el email."
          : error
            ? "No se pudo iniciar sesión. Inténtalo de nuevo."
            : null;

  return (
    <section className="bg-background text-foreground min-h-[calc(100svh-64px)] flex items-center justify-center py-10 sm:py-16">
      <div className="w-full max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold">Inicia sesión</h1>
          <p className="text-foreground/50 mt-2">Accede a tus cursos y continúa aprendiendo</p>
        </div>
        {errorMessage && (
          <div role="alert" className="bg-rose-500/10 border border-rose-500/40 text-foreground text-sm rounded-lg p-4 mb-6">
            {errorMessage}
          </div>
        )}
        <AuthForm mode="login" redirectTo={next} google={await googleLoginOpen()} />
      </div>
    </section>
  );
}
