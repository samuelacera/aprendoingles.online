"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/** Asks for the analysis to be written and shows it when it's ready. */
export default function SpeakingUpdater({ first }: { first: boolean }) {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    async function ask() {
      // Usually one answer after ~45 s; more only if another tab is on it.
      for (let i = 0; i < 40 && alive; i++) {
        try {
          const r = await fetch("/api/v1/practice/profile", { method: "POST" });
          if (!r.ok) throw new Error(String(r.status));
          if ((await r.json()).ready) {
            if (alive) router.refresh();
            return;
          }
        } catch {
          if (alive) setFailed(true);
          return;
        }
        await new Promise((res) => setTimeout(res, 5000));
      }
      if (alive) setFailed(true);
    }
    // Deferred, so Strict Mode's extra mount doesn't ask twice.
    const t = setTimeout(ask, 0);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [router, attempt]);

  if (failed) {
    return (
      <div role="alert" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <p>No hemos podido {first ? "preparar" : "actualizar"} tu análisis. Tus prácticas están guardadas.</p>
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
          className="mt-3 rounded-full border border-line px-5 py-2 font-semibold transition hover:border-gold"
        >
          Volver a intentarlo
        </button>
      </div>
    );
  }
  return (
    <div role="status" className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-5 sm:p-6">
      <span className="h-8 w-8 shrink-0 animate-spin rounded-full border-4 border-gold/30 border-t-gold" aria-hidden />
      <div>
        <p className="font-semibold">{first ? "Leyendo tus conversaciones" : "Actualizando con tus últimas prácticas"}</p>
        <p className="mt-0.5 text-sm text-foreground/70">
          Tarda cerca de un minuto. {first ? "Buscamos cómo te expresas y qué se repite." : "Mientras, abajo tienes el análisis anterior."}
        </p>
      </div>
    </div>
  );
}
