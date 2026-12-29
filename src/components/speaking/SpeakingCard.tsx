import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { MIN_PRACTICES } from "@/lib/speaking-report";

/** Way into «Tu inglés» from the account page. */
export default function SpeakingCard({ count, level }: { count: number; level: string | null }) {
  return (
    <Link
      href="/mi-cuenta/ingles"
      className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-gold/50 sm:gap-6 sm:p-6"
    >
      {level ? (
        <span className="shrink-0 font-display text-4xl font-bold text-gold sm:text-5xl">{level}</span>
      ) : (
        <SketchIcon name="mic" className="h-12 w-12 shrink-0 text-gold" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">
          {level ? "Así hablas inglés hoy" : "Descubre cómo hablas inglés"}
        </span>
        <span className="mt-1 block text-sm text-foreground/60">
          {level
            ? `Tu nivel hablando, los errores que repites y qué hacer ahora, a partir de ${count} prácticas.`
            : `Con ${MIN_PRACTICES} prácticas por voz analizamos cómo te expresas. Llevas ${count}.`}
        </span>
      </span>
      <span aria-hidden className="text-xl text-gold">›</span>
    </Link>
  );
}
