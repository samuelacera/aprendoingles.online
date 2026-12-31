"use client";

import Link from "next/link";
import { login, register } from "@/app/auth/actions";
import GoogleButton, { OrEmail } from "@/components/auth/GoogleButton";
import SignupTerms from "@/components/auth/SignupTerms";
import SubmitButton from "@/components/auth/SubmitButton";

interface AuthFormProps {
  mode: "login" | "register";
  redirectTo?: string;
  /** Supabase accepts Google (lib/google-login.ts). */
  google: boolean;
}

// A failed attempt comes back as a new page: keep the email they had typed.
let lastEmail = "";

export default function AuthForm({ mode, redirectTo, google }: AuthFormProps) {
  const isLogin = mode === "login";
  const next = redirectTo ? `?next=${encodeURIComponent(redirectTo)}` : "";

  return (
    <div className="bg-surface-2 border border-line rounded-2xl p-5 sm:p-8">
      {google && <GoogleButton redirectTo={redirectTo} />}
      {isLogin && (
      <div className="mt-3">
        <div className="relative">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full flex items-center justify-center gap-3 border border-line rounded-lg px-4 py-3 text-sm font-medium text-foreground/40 cursor-not-allowed bg-overlay"
          >
            <svg className="w-5 h-5 opacity-40" viewBox="0 0 24 24" fill="#0A66C2">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Continuar con LinkedIn
          </button>
          <span className="absolute -top-2 right-3 text-[10px] font-semibold uppercase tracking-wide bg-surface-2 border border-line text-foreground/60 px-2 py-0.5 rounded-full">
            Próximamente
          </span>
        </div>
      </div>
      )}
      {(google || isLogin) && <OrEmail />}

      <form
        action={isLogin ? login : register}
        onSubmit={(e) => {
          lastEmail = String(new FormData(e.currentTarget).get("email") ?? "");
        }}
        className="space-y-4"
      >
        <input type="hidden" name="redirectTo" value={redirectTo || "/mi-cuenta"} />


        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={lastEmail}
            className="w-full bg-background border border-line text-foreground placeholder:text-foreground/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-gold/60 focus:border-transparent outline-none transition-shadow"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="password" className="block text-sm font-medium text-foreground/80">
              Contraseña
            </label>
            {isLogin && (
              <Link href="/recuperar" className="-my-2 py-2 text-xs text-gold hover:text-gold-light">
                ¿La has olvidado?
              </Link>
            )}
          </div>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete={isLogin ? "current-password" : "new-password"}
            className="w-full bg-background border border-line text-foreground placeholder:text-foreground/30 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-gold/60 focus:border-transparent outline-none transition-shadow"
            placeholder={isLogin ? "Tu contraseña" : "Mínimo 6 caracteres"}
          />
        </div>

        <SubmitButton>{isLogin ? "Iniciar sesión" : "Crear cuenta"}</SubmitButton>
        {(!isLogin || google) && <SignupTerms />}
      </form>

      <p className="text-center text-sm text-foreground/50 mt-6">
        {isLogin ? (
          <>
            ¿No tienes cuenta?{" "}
            <Link href={`/registro${next}`} className="text-gold hover:text-gold-light font-medium">
              Regístrate gratis
            </Link>
          </>
        ) : (
          <>
            ¿Ya tienes cuenta?{" "}
            <Link href={`/login${next}`} className="text-gold hover:text-gold-light font-medium">
              Inicia sesión
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
