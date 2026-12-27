import type { ReactNode } from "react";
import { LEGAL_UPDATED } from "@/lib/legal";

/** Shared layout of /privacidad, /terminos, /aviso-legal and /cookies. */
export default function LegalPage({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return (
    <div className="bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-foreground/50">Última actualización: {LEGAL_UPDATED}</p>
        <p className="mt-8 rounded-2xl border border-gold/30 bg-surface-2 p-5 text-foreground/80">
          <strong className="text-foreground">En corto:</strong> {summary}
        </p>
        <div className="mt-4 leading-relaxed text-foreground/75 [&_a]:text-gold [&_a]:underline [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:mt-2 [&_p]:mt-3 [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </div>
  );
}
