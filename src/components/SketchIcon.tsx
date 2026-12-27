/**
 * Small pencil icons (48x48), same hand as SectorSketch. They take the text
 * colour, so they work on both themes. Always decorative: the text next to
 * them says the same thing.
 */
const ICONS = {
  mic: "M24 5q7 0 7 8v9q0 8-7 8t-7-8v-9q0-8 7-8zM11 21q0 15 13 15t13-15M24 36v7M17 43h14M18 14h5M18 19h5",
  video: "M7 11q0-3 3-3h28q3 0 3 3v21q0 3-3 3H10q-3 0-3-3zM20 15l10 6.5-10 6.5zM16 42h17",
  book: "M24 13Q15 7 5 10v27q10-3 19 3 9-6 19-3V10q-10-3-19 3zM24 13v27M10 18q5-1 9 1M10 25q5-1 9 1M29 19q5-2 9-1M29 26q5-2 9-1",
  words: "M6 14q0-3 3-3h22q3 0 3 3v17q0 3-3 3H9q-3 0-3-3zM14 11l1-3q1-2 4-2h20q3 0 3 3v17q0 3-3 3h-5M14 29l6-13 6 13M16 25h8",
  exercise: "M9 9q0-3 3-3h17q3 0 3 3v8M32 34v5q0 3-3 3H12q-3 0-3-3V9M14 14h12M14 21h9M14 31l3 3 5-6M42 16l-14 15-1 6 6-2 13-15q1-2-1-3-1-2-3-1z",
  chat: "M7 9h23q3 0 3 3v12q0 3-3 3H17l-7 7v-7H7q-3 0-3-3V12q0-3 3-3zM38 18h3q3 0 3 3v12q0 3-3 3h-1v6l-6-6H22q-3 0-3-3M10 15h16M10 20h10",
  doc: "M10 6h19l9 9v24q0 3-3 3H13q-3 0-3-3zM29 6v9h9M16 22h16M16 28h16M16 34h9",
  clock: "M24 6a18 18 0 1 0 .1 0zM24 13v11l8 5M24 8v2M40 24h-2M24 40v-2M8 24h2",
  chart: "M7 6v35h35M13 34l8-10 7 5 11-16M33 12l7 1-1 7",
  devices: "M10 9h26q3 0 3 3v8M27 31H7V12q0-3 3-3M4 31h23q0 5-4 5H8q-4 0-4-5zM31 21h11q2 0 2 2v17q0 2-2 2H31q-2 0-2-2V23q0-2 2-2zM35 38h3",
  target: "M22 9a17 17 0 1 0 .1 0zM22 17a9 9 0 1 0 .1 0zM22 25L38 9M34 6v7h8l-5 5M23 25a1 1 0 1 0 .1 0z",
  briefcase: "M6 16q0-3 3-3h30q3 0 3 3v21q0 3-3 3H9q-3 0-3-3zM17 13V9q0-3 3-3h8q3 0 3 3v4M6 24q9 5 15 5M27 29q7 0 15-5M21 26h6v6h-6z",
  headphones: "M7 30V24Q7 7 24 7t17 17v6M7 27h5q2 0 2 2v9q0 2-2 2-5 0-5-6zM41 27h-5q-2 0-2 2v9q0 2 2 2 5 0 5-6z",
  steps: "M5 41h10v-9h9v-9h9v-9h10M33 14V4l8 3-8 3M5 41h38V14",
  flag: "M11 43V6M11 8q8-4 14 0t14 0v17q-8 4-14 0t-14 0",
  star: "M24 5l6 12 13 2-10 9 3 14-12-7-12 7 3-14-10-9 13-2z",
  question: "M24 5a19 19 0 1 0 .1 0zM18 19q0-7 6-7 7 0 7 6 0 4-4 6-3 2-3 5M24 34v1",
} as const;

export type SketchIconName = keyof typeof ICONS;

export default function SketchIcon({ name, className = "w-6 h-6" }: { name: SketchIconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <g filter="url(#pencil-sm)">
        <path d={ICONS[name]} strokeWidth="2.3" />
        <path d={ICONS[name]} strokeWidth="1" opacity="0.5" transform="rotate(2 24 24) translate(.6 -.6)" />
      </g>
    </svg>
  );
}

/** Hand-drawn underline. Put it inside a `relative inline-block` word. */
export function SketchUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 16"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className={`pointer-events-none absolute left-0 top-full w-full ${className}`}
    >
      <path d="M4 9Q60 2 110 6t86-1" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <path d="M22 13q70-7 150-4" strokeWidth="1.5" opacity="0.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
