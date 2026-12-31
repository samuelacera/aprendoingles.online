import { Body, Title } from "@/components/lms/StopLayout";
import type { Experience, GameView } from "@/lib/experiences/types";
import { ClueNote, Portrait } from "./parts";

/** The detective's notebook: where each one says they were and, below, everything that has come out. */
export default function Notebook({ experience, game }: { experience: Experience; game: GameView | null }) {
  const clues = game?.clues ?? [];
  return (
    <Body className="!max-w-6xl">
      <div>
        <Title>¿Dónde estaba cada uno a las 11:15?</Title>
        <p className="mt-1 text-foreground/60">Es lo que dicen ellos. No todos dicen la verdad.</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {experience.suspects.map((s) => {
          const alibi = clues.find((c) => c.suspect === s.id && c.kind === "alibi");
          return (
            <li key={s.id} className={`overflow-hidden rounded-xl border ${alibi ? "border-gold/50" : "border-dashed border-foreground/30"}`}>
              <Portrait suspect={s} className={`!aspect-[4/3] w-full object-[50%_20%] ${alibi ? "" : "opacity-50"}`} />
              <div className="p-3">
                <p lang="en" className="font-semibold leading-tight">{s.name}</p>
                {alibi ? (
                  <>
                    <p lang="en" className="mt-1 text-[15px] leading-snug">{alibi.text}</p>
                    <p className="mt-1 text-[13px] leading-snug text-foreground/60">{alibi.es}</p>
                    {alibi.checked && <p className="mt-1 text-[13px] font-semibold text-gold">✓ {alibi.checked}</p>}
                  </>
                ) : (
                  <p className="mt-1 text-[15px] text-foreground/60">Aún no lo sabes</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 space-y-7 pb-4">
        {experience.suspects.map((s) => {
          const mine = clues.filter((c) => c.suspect === s.id && c.kind !== "alibi");
          const left = game ? game.totals[s.id] - clues.filter((c) => c.suspect === s.id).length : null;
          if (!mine.length && game?.interviews[s.id].state !== "done") return null;
          return (
            <section key={s.id}>
              <h3 className="flex flex-wrap items-baseline gap-x-3 font-display text-xl font-semibold">
                <span>Lo que ha contado <span lang="en">{s.name}</span></span>
                {!!left && <span className="font-sans text-sm font-normal text-foreground/60">Se te {left === 1 ? "escapa 1 pista" : `escapan ${left} pistas`}</span>}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {mine.map((c) => <ClueNote key={c.id} clue={c} />)}
              </div>
            </section>
          );
        })}
        {!clues.length && <p className="text-foreground/70">Tu libreta está en blanco. Se llena sola mientras interrogas.</p>}
      </div>
    </Body>
  );
}
