import type { ReactNode } from "react";

export default function CostNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border-[1.5px] border-dashed border-line px-4 py-3 text-sm text-foreground/70">
      <span className="mb-0.5 block text-xs font-semibold uppercase tracking-wider text-gold">Coste de IA</span>
      {children}
    </p>
  );
}
