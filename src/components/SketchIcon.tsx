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
  lock: "M11 21h26q2 0 2 2v17q0 2-2 2H11q-2 0-2-2V23q0-2 2-2zM15 21v-6q0-9 9-9t9 9v6M24 29v6",
  phone: "M16 5h16q3 0 3 3v32q0 3-3 3H16q-3 0-3-3V8q0-3 3-3zM21 38h6M18 20h2M23 20h2M28 20h2M18 26h12",
  mail: "M7 11h34q2 0 2 2v23q0 2-2 2H7q-2 0-2-2V13q0-2 2-2zM6 13l18 14 18-14M6 36l12-12M42 36L30 24",
  lostPhone: "M12 5h14q3 0 3 3v32q0 3-3 3H12q-3 0-3-3V8q0-3 3-3zM17 38h4M35 16q0-5 4-5 5 0 5 4 0 3-3 5-2 1-2 4M39 30v1",
  refresh: "M40 20A17 17 0 0 0 9 17M8 8v10h10M8 28a17 17 0 0 0 31 3M40 40V30H30",
  alert: "M24 6L44 40H4zM24 18v11M24 34v1",
  hook: "M27 5v22q0 11-9 11-8 0-8-9l6 5M27 5a3 3 0 1 0 .1 0M34 14h9M34 21h6",
  shield: "M24 5q8 6 16 6 1 23-16 32Q7 34 8 11q8 0 16-6zM16 24l6 6 11-12",
  key: "M15 15a9 9 0 1 0 .1 0zM22 21L42 21v7M34 21v6",
  speaker: "M8 41V30q0-6 8-6t8 6v11M16 9a5 5 0 1 0 .1 0M29 8h13v13H33l-4 4z",
  database: "M8 11q0-6 16-6t16 6-16 6-16-6zM8 11v26q0 6 16 6t16-6V11M8 24q0 6 16 6t16-6",
  checklist: "M9 6h30v36H9zM14 15l3 3 5-6M27 15h7M14 28l3 3 5-6M27 28h7",
  call: "M14 6l7 9-5 5q4 8 12 12l5-5 9 7q0 8-8 8Q8 38 6 14q0-8 8-8zM30 8q8 2 10 10M30 15q3 1 4 4",
  scale: "M24 6v35M14 41h20M9 13l30-3M9 13L3 28h12zM39 10l-6 15h12zM3 28q6 6 12 0M33 25q6 6 12 0",
  screen: "M6 8h36v25H6zM24 33v8M15 41h18M13 26l7-8 6 5 9-9",
  eye: "M4 24Q24 4 44 24 24 44 4 24zM24 17a7 7 0 1 0 .1 0z",
  coin: "M24 6a18 18 0 1 0 .1 0zM31 17q-3-3-7-3-7 0-7 10t7 10q4 0 7-3M13 21h11M13 27h11",
  people: "M8 41V32q0-7 8-7t8 7v9M16 11a5 5 0 1 0 .1 0M27 25q2-2 5-2 8 0 8 7v11M32 8a5 5 0 1 0 .1 0",
  plate: "M24 9a15 15 0 1 0 .1 0zM24 16a8 8 0 1 0 .1 0zM5 8v9q0 4 3 4M8 8v34M43 8q-4 4-4 14h4v20",
  glass: "M13 6h22l-3 18q-1 7-8 7t-8-7zM24 31v11M15 42h18M14 15h20",
  door: "M12 42V6h24v36M6 42h36M30 23v4M17 12h14M17 18h8",
  pill: "M12 26l14-14q5-5 10 0t0 10L22 36q-5 5-10 0t0-10zM19 19l10 10",
  pulse: "M24 41Q5 28 5 17q0-9 9-9 7 0 10 7 3-7 10-7 9 0 9 9 0 11-19 24zM12 23h7l3-6 5 11 3-5h7",
  search: "M20 7a13 13 0 1 0 .1 0zM30 29l12 12M14 20h12M14 15h8",
  link: "M21 30l-5 5q-5 4-9 0t0-9l8-8q5-4 9 0M27 18l5-5q5-4 9 0t0 9l-8 8q-5 4-9 0M18 30l12-12",
  pin: "M24 43Q9 28 9 19 9 5 24 5t15 14q0 9-15 24zM24 13a6 6 0 1 0 .1 0z",
  robot: "M10 15h28v22H10zM24 15V8M24 4a2 2 0 1 0 .1 0M18 23v3M30 23v3M18 32h12M5 22v8M43 22v8",
  pie: "M22 8a17 17 0 1 0 17 17H22zM28 5v14h14Q41 6 28 5z",
  bank: "M5 18L24 6l19 12zM10 18v18M19 18v18M29 18v18M38 18v18M7 36h34M4 42h40",
  tree: "M17 6h14v9H17zM4 32h12v9H4zM18 32h12v9H18zM32 32h12v9H32zM24 15v17M10 32v-8h28v8",
  plant: "M24 42V20M24 26Q8 28 8 13q15 0 16 13M24 20q0-12 16-13 1 15-16 13M14 42h20",
  bolt: "M27 4L10 27h12l-3 17 19-25H26z",
  page: "M9 6h30v36H9zM9 14h30M14 20h12v8H14zM30 20h5M30 25h5M14 33h20M14 37h12",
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
