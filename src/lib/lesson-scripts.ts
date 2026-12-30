import type { SanityLesson } from "@/sanity/queries";
import { wordsStop, type LessonStop } from "@/lib/lesson-path";

/**
 * What a lesson's path can have of its own, on top of what lesson-path.ts
 * builds by itself: the faces of its videos, stops written for its story and
 * a different ending. Everything is optional.
 */
export interface LessonScript {
  /** Heading over the path. */
  title?: string;
  /** Round picture of each video, in order (208x208, public/caminos/…). */
  photos?: string[];
  /** Replaces the words and phrases stops (videos, exercise and call stay). */
  practice?: (lesson: SanityLesson) => LessonStop[];
  /** Last screen, after the exercise. */
  ending?: { image: string; alt: string; title: string; quote: string; translation: string; text: string };
}

/** Faces of "Inglés para ventas" (the story's cast), one per video. */
const VENTAS: Record<string, string> = {
  "vocabulario-cold-email": "nerea-lunes claire-movil nerea-habla nerea-envia",
  "estructurar-cold-call": "nerea-llama claire-almacen tom-explica claire-habla",
  "superar-gatekeepers": "megan tom nerea-habla megan-ayuda",
  "follow-up-emails": "nerea-espera claire-casa tom-explica claire-responde",
  "preguntas-discovery-spin-bant": "nerea-habla nerea-silencio tom claire-habla",
  "escucha-activa-en-ventas": "nerea-tom-graba nerea-escucha tom-explica leeds",
  "cualificar-oportunidades": "nerea-tom-pizarra claire-oliver tom oliver",
  "estructurar-demo-producto": "nerea-habla claire-movil tom-explica leeds",
  "features-vs-beneficios": "claire-habla nerea-escucha tom claire-oliver",
  "manejar-preguntas-dificiles": "oliver tom-explica nerea-habla nerea-llama",
  "objeciones-de-precio": "claire-oliver tom-calculadora tom-explica nerea-silencio",
  "objeciones-comunes": "oliver nerea-escucha tom oliver-monitor",
  "negociar-condiciones": "nerea-espera oliver-abierto tom-explica claire-oliver",
  "detectar-senales-compra": "claire-movil nerea-escucha tom claire-responde",
  "tecnicas-de-closing": "nerea-silencio nerea-tom-cafe tom-explica claire-oliver",
  "follow-up-post-venta": "claire-casa priya tom nerea-leeds",
};

function coldEmail(lesson: SanityLesson): LessonStop[] {
  const pick = (...terms: string[]) => lesson.vocabulary.filter((v) => terms.some((t) => v.term.startsWith(t)));
  return [
    wordsStop("palabras-1", pick("Bounce rate", "Open rate", "Reply rate"), {
      label: "¿De qué murió el email?",
      rounds: [
        {
          title: "Los tres números de Tom",
          hint: "Une cada número con lo que mide.",
          pairs: [
            ["Bounce rate", "Los que no llegan"],
            ["Open rate", "Los que se abren"],
            ["Reply rate", "Los que se contestan"],
          ],
          done: "Bien. Ahora, a usarlos.",
        },
        {
          title: "¿Quién tiene la culpa?",
          hint: "Cada número señala a un culpable distinto.",
          pairs: [
            ["High bounce rate", "La lista de contactos"],
            ["Low open rate", "El asunto"],
            ["Low reply rate", "El texto del email"],
          ],
          done: "Eso es. Nerea fallaba en los tres.",
        },
      ],
    }),
    wordsStop("palabras-2", pick("Subject line", "Opening line", "Value proposition", "Call to action", "Follow-up"), {
      label: "Las piezas del email",
      rounds: [
        {
          title: "Las cuatro piezas del email",
          hint: "Une cada pieza con la frase de Tom.",
          pairs: [
            ["Subject line", "Your new Leeds depot."],
            ["Opening line", "I noticed that you recently opened a depot in Leeds."],
            ["Value proposition", "We help logistics companies plan their routes in minutes, not hours."],
            ["Call to action", "Would it make sense to set up a quick call?"],
          ],
          rightEn: true,
          done: "Ya tienes las piezas. Luego montarás el email.",
        },
      ],
    }),
    {
      key: "email",
      kind: "mail",
      icon: "exercise",
      label: "Escríbele a Claire",
      meta: "Escribir · 2 min",
      mail: {
        to: "Claire Dawson, Calder & Finch",
        greeting: "Hi Claire,",
        ready: "Claire tiene sesenta emails sin leer. Ahora sabrás si contesta al tuyo.",
        gaps: [
          {
            ask: "¿Qué asunto le pones?",
            options: ["Innovative route optimisation solutions", "Your new Leeds depot"],
            correct: 1,
            why: "Huele a folleto. Claire tiene sesenta emails sin leer.",
          },
          {
            ask: "¿Con qué frase empiezas?",
            options: [
              "I noticed that you recently opened a depot in Leeds. I'll keep this short.",
              "My name is Nerea and I work at Rutalia, the leading company in route optimisation.",
            ],
            correct: 0,
            why: "Eso va sobre ti. Claire ya ha dejado de leer.",
          },
          {
            ask: "¿Qué le ofreces?",
            options: [
              "We are the best route planning software in Spain.",
              "We help logistics companies plan their routes in minutes, not hours.",
            ],
            correct: 1,
            why: "¿Y qué cambia para ella? Habla de su problema.",
          },
          {
            ask: "¿Qué le pides?",
            options: ["Would it make sense to set up a quick call?", "Please read the attached 12-page brochure."],
            correct: 0,
            why: "Doce páginas es mucho pedir. Una sola cosa, y fácil de contestar.",
          },
        ],
      },
    },
  ];
}

const COLD_EMAIL: LessonScript = {
  title: "Que Claire te conteste",
  practice: coldEmail,
  ending: {
    image: "/caminos/ventas/claire-contesta.jpg",
    alt: "Claire sonríe mirando el móvil, con el almacén al atardecer detrás",
    title: "Claire ha contestado",
    quote: "You've done your homework. I'm not sure it's a priority, but my number's below.",
    translation: "Has hecho los deberes. No sé si es una prioridad, pero abajo tienes mi número.",
    text: "Ahora toca marcar ese número, y Claire no se acuerda de ti.",
  },
};

export function lessonScript(courseSlug: string, lessonSlug: string): LessonScript | undefined {
  if (courseSlug !== "ingles-para-ventas" || !VENTAS[lessonSlug]) return undefined;
  return {
    photos: VENTAS[lessonSlug].split(" ").map((n) => `/caminos/ventas/${n}.jpg`),
    ...(lessonSlug === "vocabulario-cold-email" && COLD_EMAIL),
  };
}
