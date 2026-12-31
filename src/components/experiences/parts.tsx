"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import type { Clue, ClueKind, SuspectCard } from "@/lib/experiences/types";

/** Small pieces every screen of a game uses. */

export function Portrait({ suspect, className = "", alt = "" }: { suspect: SuspectCard; className?: string; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 640px files, already optimised
    <img src={suspect.photo} alt={alt} width={640} height={640} className={`aspect-square object-cover ${className}`} />
  );
}

export const KIND: Record<ClueKind, { label: string; icon: SketchIconName }> = {
  alibi: { label: "Coartada", icon: "clock" },
  clue: { label: "Pista", icon: "search" },
  secret: { label: "Secreto", icon: "key" },
};

/** A page of the notebook: English first, the translation small. */
export function ClueNote({ clue, children }: { clue: Clue; children?: ReactNode }) {
  const kind = KIND[clue.kind];
  return (
    <div className="flex gap-3 rounded-xl border border-line bg-surface p-3.5 text-left">
      <SketchIcon name={kind.icon} className="mt-0.5 h-7 w-7 text-gold" />
      <div className="min-w-0">
        <p className="leading-snug">
          <span className="sr-only">{kind.label}: </span>
          <strong lang="en">{clue.title}</strong>
        </p>
        <p lang="en" className="mt-0.5 text-[15px] leading-snug text-foreground/85">{clue.text}</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground/60">{clue.es}</p>
        {clue.checked && <p className="mt-1.5 text-[13px] font-semibold text-gold">✓ {clue.checked}</p>}
        {children}
      </div>
    </div>
  );
}

/** ●●○○○: how many of the clues of a suspect are in the notebook. */
export function ClueDots({ found, total }: { found: number; total: number }) {
  return (
    <span className="inline-flex items-center gap-1.5" role="img" aria-label={`${found} de ${total} pistas`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-2.5 w-2.5 rounded-full border ${i < found ? "border-gold bg-gold" : "border-foreground/40"}`} />
      ))}
    </span>
  );
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Play, pause and where it is. `children`: what sits behind (a picture). */
export function AudioScene({ src, label, onEnded, children, className = "" }: { src: string; label: string; onEnded?: () => void; children?: ReactNode; className?: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);

  useEffect(() => {
    const el = audio.current;
    // The browser may have read the length before React was listening.
    const t = setTimeout(() => el && el.readyState > 0 && setLength(el.duration), 0);
    return () => {
      clearTimeout(t);
      el?.pause();
    };
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-ink ${className}`}>
      {children}
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onEnded={onEnded}
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3 pb-3 pt-12 text-cream sm:px-4 sm:pb-4">
        <button
          type="button"
          onClick={() => (playing ? audio.current?.pause() : audio.current?.play().catch(() => {}))}
          aria-label={playing ? "Pausar" : label}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-light"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          {!playing && at === 0 && <p className="mb-1 text-sm font-semibold">{label}</p>}
          <input
            type="range"
            min={0}
            max={length || 1}
            step={0.1}
            value={at}
            onChange={(e) => {
              if (audio.current) audio.current.currentTime = Number(e.target.value);
              setAt(Number(e.target.value));
            }}
            aria-label="Posición del audio"
            aria-valuetext={`${clock(at)} de ${clock(length)}`}
            className="block h-4 w-full cursor-pointer accent-gold"
          />
        </div>
        <span className="shrink-0 text-xs tabular-nums text-cream/80">{length > 0 && `${clock(at)} / ${clock(length)}`}</span>
      </div>
    </div>
  );
}

export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

/** POST to the API of the games; its messages are ready to be shown. */
export async function post<T>(path: string, body: unknown = {}): Promise<T> {
  const r = await fetch(`/api/v1/experiences/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
  const j = await r?.json().catch(() => null);
  if (!r?.ok || !j) throw new ApiError(r?.status ?? 0, j?.error?.message ?? "No hay conexión con el juego. Inténtalo de nuevo.");
  return j as T;
}
