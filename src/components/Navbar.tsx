"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar({ showPricing }: { showPricing?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // The path the menu was opened on: any navigation closes it.
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null);
  const mobileOpen = mobileOpenOn === pathname;
  const closeMobile = () => setMobileOpenOn(null);
  const [user, setUser] = useState<User | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Login and logout are server actions: they change the cookie without telling
  // this client, and the navbar survives the redirect. Read it on every page.
  useEffect(() => {
    let alive = true;
    createClient().auth.getUser().then(({ data }) => {
      if (alive) setUser(data.user);
    });
    return () => {
      alive = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur border-line"
          : "bg-background border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-1.5" onClick={closeMobile}>
            <span className="text-xl font-bold text-foreground tracking-tight">aprendo</span>
            <span className="text-xl font-bold text-gold tracking-tight">inglés</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button onClick={() => setOpen(true)} className="py-3 text-sm font-medium text-foreground/80 hover:text-foreground flex items-center gap-1 transition-colors">
                Cursos
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open && (
                <div onClick={() => setOpen(false)} className="absolute top-full left-0 w-56 bg-surface-2 rounded-lg shadow-2xl border border-line py-2">
                  <Link href="/cursos" className="block px-4 py-2 text-sm font-medium text-gold hover:bg-overlay">
                    Ver todos los cursos
                  </Link>
                  <hr className="my-1 border-line" />
                  {[
                    ["Negocios", "negocios"],
                    ["Marketing", "marketing"],
                    ["Ventas", "ventas"],
                    ["Tecnología", "tecnologia"],
                    ["Finanzas", "finanzas"],
                    ["Derecho", "derecho"],
                  ].map(([label, slug]) => (
                    <Link key={slug} href={`/categorias/${slug}`} className="block px-4 py-2 text-sm text-foreground/70 hover:bg-overlay hover:text-foreground">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/experiencias" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Experiencias
            </Link>
            {showPricing && (
              <Link href="/precios" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                Precios
              </Link>
            )}
            <Link href="/blog" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Blog
            </Link>

            <ThemeToggle />

            {user ? (
              <Link
                href="/mi-cuenta"
                className="flex items-center gap-2 bg-gold text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gold-light transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Mi cuenta
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                  Iniciar sesión
                </Link>
                <Link
                  href="/test-nivel"
                  className="bg-gold text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gold-light transition-colors"
                >
                  Empezar ahora
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              className="-mr-2 p-2.5 text-foreground"
              onClick={() => setMobileOpenOn(mobileOpen ? null : pathname)}
              aria-label="Menú"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div data-scroll-lock="menu" className="md:hidden absolute inset-x-0 top-full">
        <button type="button" aria-label="Cerrar menú" onClick={closeMobile} className="absolute inset-x-0 top-0 h-dvh bg-black/60" />
        <div className="relative max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-y border-line bg-background px-4 py-3 space-y-1">
          <Link href="/cursos" className="block py-2.5 text-sm font-medium text-gold" onClick={closeMobile}>
            Todos los cursos
          </Link>
          <Link href="/experiencias" className="block py-2.5 text-sm text-foreground/80 hover:text-foreground" onClick={closeMobile}>
            Experiencias
          </Link>
          {showPricing && (
            <Link href="/precios" className="block py-2.5 text-sm text-foreground/80 hover:text-foreground" onClick={closeMobile}>
              Precios
            </Link>
          )}
          <Link href="/blog" className="block py-2.5 text-sm text-foreground/80 hover:text-foreground" onClick={closeMobile}>
            Blog
          </Link>
          <hr className="my-3 border-line" />
          {user ? (
            <Link
              href="/mi-cuenta"
              className="block text-center bg-gold text-ink text-sm font-semibold px-5 py-3 rounded-full"
              onClick={closeMobile}
            >
              Mi cuenta
            </Link>
          ) : (
            <>
              <Link href="/login" className="block text-center text-sm font-medium text-foreground/80 py-3" onClick={closeMobile}>
                Iniciar sesión
              </Link>
              <Link
                href="/test-nivel"
                className="block text-center bg-gold text-ink text-sm font-semibold px-5 py-3 rounded-full"
                onClick={closeMobile}
              >
                Empezar ahora
              </Link>
            </>
          )}
        </div>
        </div>
      )}
    </nav>
  );
}
