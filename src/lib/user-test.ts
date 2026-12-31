/**
 * User test questionnaire (/tu-opinion). One list for the form, the API and
 * the email. Answers are stored with the wording of their question, so old
 * answers stay readable when the questions change.
 *
 * Wording rules: ask about what they did, not what they would do; never
 * suggest the answer; as much room for the bad as for the good.
 */
export interface Question {
  id: string;
  type: "text" | "long" | "one" | "many" | "scale";
  label: string;
  hint?: string;
  required?: boolean;
  options?: string[];
  /** Scale 1–5: what each end means. */
  ends?: [string, string];
  autoComplete?: string;
  /** Only asked when another answer includes this option. */
  onlyIf?: { id: string; includes: string };
}

export type Answers = Record<string, string | string[] | number>;
export type SavedAnswer = { id: string; question: string; answer: string };

const TALKED = "Hablar con un personaje";
const ifTalked = { id: "did", includes: TALKED };

export const STEPS: { eyebrow: string; title: string; sub?: string; questions: Question[] }[] = [
  {
    eyebrow: "Sobre ti",
    title: "Primero, ¿quién eres?",
    sub: "Para entender tus respuestas en su contexto.",
    questions: [
      { id: "name", type: "text", label: "Tu nombre", hint: "Si prefieres no decirlo, déjalo en blanco.", autoComplete: "given-name" },
      { id: "job", type: "text", label: "¿A qué te dedicas?" },
      {
        id: "level", type: "one", required: true, label: "¿Cómo te manejas en inglés?",
        options: ["Empiezo de cero", "Me defiendo lo justo", "Me apaño", "Me desenvuelvo bien", "Casi como un nativo"],
      },
      {
        id: "lastNeed", type: "one", required: true, label: "¿Cuándo fue la última vez que necesitaste el inglés?",
        options: ["Esta semana", "Este mes", "Este año", "Hace más de un año", "Nunca"],
      },
    ],
  },
  {
    eyebrow: "Tu visita",
    title: "¿Qué has visto y qué has hecho?",
    questions: [
      {
        id: "what", type: "long", required: true, label: "Con tus palabras: ¿qué es esta web y para quién es?",
        hint: "De memoria, sin volver a mirarla. No hay respuesta incorrecta.",
      },
      {
        id: "did", type: "many", required: true, label: "¿Qué has hecho en ella?", hint: "Marca todo lo que hayas probado.",
        options: [
          "Mirar los cursos", "Hacer el test de nivel", "Crear una cuenta", "Ver el vídeo de una lección",
          "Hacer ejercicios", TALKED, "Ver «Tu inglés» en mi cuenta", "Solo echar un vistazo",
        ],
      },
      { id: "lesson", type: "text", label: "¿Qué curso o lección abriste?", hint: "Si lo recuerdas." },
      { id: "device", type: "one", required: true, label: "¿Desde dónde la has usado?", options: ["Móvil", "Ordenador", "Tableta", "Varios"] },
    ],
  },
  {
    eyebrow: "Tu experiencia",
    title: "¿Cómo ha sido usarla?",
    sub: "Si algo no se entiende, el fallo es de la web, no tuyo.",
    questions: [
      {
        id: "ease", type: "scale", required: true, label: "En general, usar la web te ha resultado…",
        ends: ["Muy difícil", "Muy fácil"],
      },
      {
        id: "stuck", type: "long", label: "¿Hubo algún momento en el que dudaste, te perdiste o algo falló?",
        hint: "Qué querías hacer, qué esperabas y qué pasó. Si no lo hubo, déjalo en blanco.",
      },
      {
        id: "callFeel", type: "many", onlyIf: ifTalked, label: "¿Cómo te sentiste hablando con el personaje?", hint: "Puedes marcar varias.",
        options: ["A gusto", "Con nervios", "Con vergüenza", "Con ganas de repetir", "Con frustración", "Con indiferencia"],
      },
      {
        id: "callUseful", type: "scale", onlyIf: ifTalked, label: "La valoración que recibiste al terminar te pareció…",
        ends: ["Nada útil", "Muy útil"],
      },
    ],
  },
  {
    eyebrow: "Lo bueno y lo malo",
    title: "Sin paños calientes",
    sub: "Lo que no te ha gustado nos ayuda tanto como lo que sí.",
    questions: [
      { id: "liked", type: "long", required: true, label: "¿Qué es lo que más te ha gustado?", hint: "Si no hay nada, dilo también." },
      { id: "disliked", type: "long", required: true, label: "¿Y lo que menos?" },
      { id: "change", type: "long", label: "Si solo pudieras cambiar una cosa, ¿cuál sería?" },
    ],
  },
  {
    eyebrow: "Para terminar",
    title: "¿Te sirve de verdad?",
    questions: [
      {
        id: "miss", type: "one", required: true, label: "Si mañana cerrase la web, ¿cómo te quedarías?",
        options: ["Me fastidiaría mucho", "Me fastidiaría un poco", "Me daría igual"],
      },
      { id: "today", type: "text", label: "¿Qué usas hoy para aprender o practicar inglés?", hint: "Una app, una academia, series, nada…" },
      { id: "pay", type: "long", label: "¿Qué tendría que darte para que pagaras por ella?" },
      { id: "tell", type: "long", label: "¿A quién se la recomendarías y qué le dirías?", hint: "Si no se la recomendarías a nadie, cuéntanos por qué." },
      {
        id: "contact", type: "text", label: "¿Podemos llamarte un cuarto de hora para que nos cuentes más?",
        hint: "Si te parece bien, déjanos tu teléfono o tu email.",
      },
    ],
  },
];

export const MAX_LENGTH = { text: 200, long: 2000 };

export const isAsked = (q: Question, a: Answers) => {
  if (!q.onlyIf) return true;
  const other = a[q.onlyIf.id];
  return Array.isArray(other) && other.includes(q.onlyIf.includes);
};

/** The answer as text, or "" when it is missing or isn't valid for that question. */
export function answerText(q: Question, value: unknown): string {
  switch (q.type) {
    case "one":
      return typeof value === "string" && q.options!.includes(value) ? value : "";
    case "many":
      return Array.isArray(value) ? q.options!.filter((o) => value.includes(o)).join(", ") : "";
    case "scale":
      return typeof value === "number" && [1, 2, 3, 4, 5].includes(value)
        ? `${value} de 5 (1 = ${q.ends![0].toLowerCase()}, 5 = ${q.ends![1].toLowerCase()})`
        : "";
    default:
      return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH[q.type]) : "";
  }
}

/** Required questions of a list that are still unanswered. */
export const missing = (questions: Question[], a: Answers) =>
  questions.filter((q) => q.required && isAsked(q, a) && !answerText(q, a[q.id])).map((q) => q.id);
