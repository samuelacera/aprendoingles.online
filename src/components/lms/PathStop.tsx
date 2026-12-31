import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import { DoneMark } from "./LessonDone";

/** One stop of the path, joined to the next by a line that is gold once done. */
export default function PathStop({
  icon,
  photo,
  label,
  meta,
  now,
  done = false,
  doneLabel,
  last,
  onSelect,
}: {
  icon: SketchIconName;
  photo?: string;
  label: string;
  meta?: string;
  now: boolean;
  done?: boolean;
  doneLabel: string;
  last?: boolean;
  onSelect: () => void;
}) {
  return (
    <li className="relative">
      {!last && <span aria-hidden="true" className={`absolute left-5 top-6 h-full w-0.5 -translate-x-1/2 ${done ? "bg-gold" : "bg-foreground/20"}`} />}
      <button type="button" onClick={onSelect} aria-current={now ? "step" : undefined} className="group relative flex min-h-[3.25rem] w-full items-center gap-3 py-1 text-left">
        <span
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            now
              ? "border-gold bg-background text-foreground ring-4 ring-gold/25"
              : done
                ? "border-gold bg-gold text-ink"
                : "border-foreground/30 bg-background text-foreground/70 group-hover:border-gold group-hover:text-gold"
          }`}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- 208px files, already at their size
            <img src={photo} alt="" width={208} height={208} loading="lazy" className="h-full w-full rounded-full object-cover" />
          ) : (
            <SketchIcon name={icon} className="h-5 w-5" />
          )}
          {done && <DoneMark label={doneLabel} className="absolute -bottom-1 -right-1 h-[18px] w-[18px] border-2 border-background" />}
        </span>
        <span className="min-w-0 leading-tight">
          <span className={`block text-[15px] transition-colors group-hover:text-gold ${now ? "font-semibold text-gold" : "font-medium"}`}>{label}</span>
          {meta && <span className="mt-0.5 block text-[13px] text-foreground/60">{meta}</span>}
        </span>
      </button>
    </li>
  );
}
