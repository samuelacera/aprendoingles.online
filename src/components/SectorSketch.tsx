/**
 * Pencil sketches for the sector cards. Drawn in code (200x200) so they follow
 * the text colour in light and dark themes. `strong` is the outline, `soft`
 * the lighter shading strokes.
 */
const SKETCHES: Record<string, { strong: string[]; soft: string[] }> = {
  negocios: {
    strong: [
      "M28 74q2-9 12-9l122-1q10 0 11 10l1 82q0 11-11 11l-124 1q-11 0-11-11z",
      "M74 64V48q1-9 10-9h33q9 1 9 10v15",
      "M28 104q34 20 62 20M112 124q32-1 61-21",
      "M90 114h22v20H90z",
    ],
    soft: ["M40 152l18-18M50 156l24-25M62 158l20-20M140 156l22-23M150 158l14-14"],
  },
  marketing: {
    strong: [
      "M42 88l24-5 74-41q5-2 6 4l12 96q0 6-6 4l-79-20-24 4q-10 1-12-9l-4-21q-1-10 9-12z",
      "M66 83l7 43",
      "M62 129l10 34q3 7 10 5l8-3q5-3 3-9l-8-25",
      "M166 70l18-11M171 93l21-2M170 115l18 9",
    ],
    soft: ["M84 116l50 15M88 107l46 12M136 58l9 70"],
  },
  ventas: {
    strong: [
      "M102 36l54-4q9 0 10 9l3 53q0 6-4 10l-66 65q-7 6-14 0L33 117q-6-7 0-14l62-63q3-3 7-4z",
      "M142 56a9 9 0 1 0 .2 0z",
      "M142 64q18-34 44-30",
      "M113 91q-16-9-26 3-10 13 0 26 8 9 22 4M72 101l28 1M71 112l25 1",
    ],
    soft: ["M58 130l-12-14M72 144l-12-13M86 158l-12-12"],
  },
  tecnologia: {
    strong: [
      "M44 52q0-8 8-8l98-1q8 0 8 8v77H44z",
      "M22 132h157q-1 17-13 17H36q-13-1-14-17z",
      "M88 134q1 6 6 6h14q5 0 6-6",
      "M80 72L62 87l18 15M122 72l18 15-18 15M107 65L95 110",
    ],
    soft: ["M54 118l14-14M66 119l10-10M134 119l14-15M48 158h108M70 164h62"],
  },
  finanzas: {
    strong: [
      "M30 34v132h144",
      "M48 164v-35h20v35M82 164v-54h20v54M116 164V92h20v72M150 164V72h18v92",
      "M42 104q34-6 56-31 22-24 56-34M136 34l20 4-7 19",
    ],
    soft: ["M50 146l15-14M50 158l16-15M84 128l15-14M84 144l16-15M84 158l16-15M118 112l15-15M118 130l16-15M118 148l16-15M152 94l14-14M152 112l14-14M152 130l14-14"],
  },
  derecho: {
    strong: [
      "M100 34v126M70 165q30-10 61 0M62 172h77",
      "M100 30a7 7 0 1 0 .2 0z",
      "M42 58q30 4 58-6 28-10 58-4",
      "M42 58L22 112M42 58l22 54M18 112h50q-3 21-25 21t-25-21z",
      "M158 48l-21 54M158 48l22 54M133 102h51q-4 21-26 21t-25-21z",
    ],
    soft: ["M30 124l9-10M40 129l14-15M146 114l9-10M155 119l14-15"],
  },
  salud: {
    strong: [
      "M56 34h-9q-6 1-6 8v28q1 28 27 29 27-1 28-29V42q0-7-6-8h-9",
      "M68 99v23q2 40 38 41 36-2 38-40v-12",
      "M144 82a14 14 0 1 0 .2 0z",
      "M144 91a5 5 0 1 0 .2 0z",
      "M143 62q-22-13-21-26 2-11 12-9 7 1 10 9 4-9 12-9 10 1 9 12-2 11-22 23z",
    ],
    soft: ["M50 78q5 12 16 13M82 144q10 11 24 10M130 38l6-6M134 45l8-8"],
  },
  rrhh: {
    strong: [
      "M100 46a21 21 0 1 0 .2 0z",
      "M60 162q-2-60 40-61 42 1 40 61z",
      "M46 68a15 15 0 1 0 .2 0zM154 68a15 15 0 1 0 .2 0z",
      "M54 154H18q-2-44 28-45 11 0 18 8M146 154h36q2-44-28-45-11 0-18 8",
      "M90 102l10 14 10-14",
    ],
    soft: ["M72 152l14-16M84 154l18-20M100 155l18-20M116 154l14-15M28 146l10-11M160 146l10-11"],
  },
  ingenieria: {
    strong: [
      "M74 50l4-15h19l4 15 12 5 14-8 13 13-8 14 5 12 15 4v19l-15 4-5 12 8 14-13 13-14-8-12 5-4 15H78l-4-15-12-5-14 8-13-13 8-14-5-12-15-4V90l15-4 5-12-8-14 13-13 14 8z",
      "M88 76a24 24 0 1 0 .2 0z",
      "M158 128l4-8h9l3 8 8 4 7-2 5 8-6 7 1 8 6 6-5 8-9-2-6 5-2 8h-10l-3-9-7-4-8 2-5-8 6-7-1-7-6-7 5-7 8 2z",
      "M166 143a8 8 0 1 0 .2 0z",
    ],
    soft: ["M50 118l12 14M46 106l28 32M66 66l10-7M62 76l20-15"],
  },
  arquitectura: {
    strong: [
      "M24 98l74-61 28 23V44h18v31l30 25",
      "M42 86v78h114V88",
      "M86 164v-42q14-14 28 0v42",
      "M56 104h18v20H56zM126 104h18v20h-18zM65 104v20M56 114h18M135 104v20M126 114h18",
    ],
    soft: ["M20 164h160M30 172h136M48 156l14-15M56 160l20-22M124 158l20-22M136 160l14-15M78 66l12-10M74 76l26-22"],
  },
  ciencia: {
    strong: [
      "M80 34h42M86 34v50l-44 68q-6 14 9 16h100q15-2 8-16l-43-68V34",
      "M62 122q18-9 38 0 20 8 40-1",
      "M84 138a7 7 0 1 0 .2 0zM116 132a5 5 0 1 0 .2 0zM106 148a6 6 0 1 0 .2 0z",
      "M142 48a8 8 0 1 0 .2 0zM160 28a5 5 0 1 0 .2 0z",
    ],
    soft: ["M54 156l12-20M64 160l10-16M132 160l12-18M144 160l6-9M96 48v30"],
  },
  educacion: {
    strong: [
      "M100 36l82 34-82 35-82-35z",
      "M54 87v33q46 27 92 0V87",
      "M100 70q42 4 62 14v38M162 122q-9 13-6 24h12q3-11-6-24z",
      "M40 150q58-8 106 0v20q-54-8-106 0-8-9 0-20z",
    ],
    soft: ["M62 112l14-13M72 120l18-17M88 124l20-18M106 124l18-16M52 160q44-5 86 0"],
  },
  turismo: {
    strong: [
      "M96 158q12-48 2-90M108 158q12-46-2-90",
      "M102 68Q74 40 42 62q30-4 60 6zM102 68Q66 66 52 100q24-26 50-32zM102 68q4-34 42-36-28 14-42 36zM102 68q38-14 62 14-30-16-62-14zM102 68q30 10 30 42-12-28-30-42z",
      "M34 160q68-18 134 0",
      "M34 26a15 15 0 1 0 .2 0zM34 12v7M62 40h-7M14 40H7M53 21l-5 5M15 21l5 5",
    ],
    soft: ["M100 88l10-3M103 104l10-3M102 120l12-3M100 136l12-3M22 172q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 18 0"],
  },
  "arte-cultura": {
    strong: [
      "M96 48q66-4 74 44 3 30-28 28-24-2-23 14 4 26-24 28-62-2-68-56 2-54 69-58z",
      "M66 84a9 9 0 1 0 .2 0zM100 64a9 9 0 1 0 .2 0zM136 74a9 9 0 1 0 .2 0zM58 118a9 9 0 1 0 .2 0z",
      "M182 34q-46 36-72 82l9 7q38-36 67-85 0-6-4-4z",
      "M110 116q-14 2-15 22 18 0 24-15",
    ],
    soft: ["M62 98l8-9M96 78l8-9M132 88l8-9M54 132l8-9M74 148l14-14M84 153l10-10"],
  },
  administracion: {
    strong: [
      "M24 76l76-42 77 42z",
      "M32 86h136M34 76v10M167 76v10",
      "M46 88v58M62 88v58M92 88v58M108 88v58M138 88v58M154 88v58",
      "M32 148h136v10H32zM22 160h157v11H22z",
      "M100 52a8 8 0 1 0 .2 0z",
    ],
    soft: ["M50 134l9-10M50 118l9-10M96 134l9-10M96 118l9-10M142 134l9-10M142 118l9-10M64 70l14-9M122 70l12-4"],
  },
  habilidades: {
    strong: [
      "M34 38h86q14 1 14 15v36q-1 14-15 14H74l-24 22 2-22H34q-14-1-14-15V52q1-13 14-14z",
      "M146 74h18q14 1 14 15v36q-1 14-14 14h-10l3 23-25-22H92q-13-1-14-14v-10",
      "M42 62q34-4 68 0M42 78q24-3 48 0",
    ],
    soft: ["M106 124q24-3 52 0M120 92l10-11M140 132l24-26M156 132l14-15"],
  },
};

const PENCIL = {
  strong: ["M40 160l12-38L140 34q8-6 16 1l10 10q7 8 0 16L78 148z", "M52 122l26 26M128 46l26 27"],
  soft: ["M68 130l68-68M44 170q50-10 110 0"],
};

/** Shared pencil filters (big sketches and small icons). Rendered once, in the layout. */
export function SketchFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="6" xChannelSelector="R" yChannelSelector="G" result="line" />
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.4" result="grain" />
        <feComposite in="line" in2="grain" operator="in" />
      </filter>
      <filter id="pencil-sm" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="5" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export default function SectorSketch({ slug, className = "" }: { slug: string; className?: string }) {
  const { strong, soft } = SKETCHES[slug] ?? PENCIL;
  const outline = strong.join("");
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <g filter="url(#pencil)">
        <path d={outline} strokeWidth="2.4" />
        {/* Second, looser pass, as when you go over a line by hand */}
        <path d={outline} strokeWidth="1.1" opacity="0.55" transform="rotate(1.2 100 100) translate(1.5 -1.5)" />
        <path d={soft.join("")} strokeWidth="1.3" opacity="0.6" />
      </g>
    </svg>
  );
}
