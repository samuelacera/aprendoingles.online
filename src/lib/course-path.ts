import type { SketchIconName } from "@/components/SketchIcon";

/**
 * Courses whose syllabus is drawn as a path of stops (see CoursePath) instead
 * of a list. On trial with one course: to add another, give it an entry here.
 */
interface PathCourse {
  /** Short name and icon of each stop, by lesson slug. */
  stops: Record<string, { label: string; icon: SketchIconName }>;
  /** Pencil drawing (400x130) and one line for each section, in order. */
  sections: { line: string; ink: string; gold: string }[];
}

const PATHS: Record<string, PathCourse> = {
  "ingles-para-ciberseguridad": {
    stops: {
      "contestar-en-soporte": { label: "Contestar y saber quién llama", icon: "headphones" },
      "preguntar-por-el-equipo": { label: "Qué equipo usa y qué ve", icon: "devices" },
      "cambiar-una-contrasena": { label: "Cambiar una contraseña", icon: "lock" },
      "el-codigo-del-movil": { label: "El código del móvil", icon: "phone" },
      "un-correo-sospechoso": { label: "Un correo sospechoso", icon: "mail" },
      "movil-perdido": { label: "He perdido el móvil", icon: "lostPhone" },
      "actualizar-el-ordenador": { label: "Pedir una actualización", icon: "refresh" },
      "abrir-un-aviso": { label: "Abrir un aviso", icon: "doc" },
      "explicar-una-alerta": { label: "Explicar una alerta", icon: "alert" },
      "investigar-un-phishing": { label: "Investigar un phishing", icon: "hook" },
      "relevo-de-turno": { label: "El relevo de turno", icon: "clock" },
      "vulnerabilidades-y-parches": { label: "Pedir un parche", icon: "shield" },
      "pedir-y-negar-accesos": { label: "Decir que no a un acceso", icon: "key" },
      "formar-a-los-empleados": { label: "Una charla que se recuerde", icon: "chat" },
      "escribir-el-informe": { label: "El informe del incidente", icon: "exercise" },
      "entrevista-de-analista": { label: "La entrevista de analista", icon: "briefcase" },
      "primera-hora-de-un-ransomware": { label: "La primera hora de un ransomware", icon: "lock" },
      "informar-a-direccion": { label: "Informar a dirección", icon: "speaker" },
      "brecha-de-datos": { label: "Una brecha de datos", icon: "database" },
      "presentar-un-pentest": { label: "Presentar un pentest", icon: "target" },
      "evaluar-a-un-proveedor": { label: "Evaluar a un proveedor", icon: "question" },
      "responder-a-una-auditoria": { label: "Contestar a una auditoría", icon: "checklist" },
      "defender-el-presupuesto": { label: "Defender el presupuesto", icon: "chart" },
      "lecciones-aprendidas": { label: "Lecciones aprendidas", icon: "book" },
    },
    sections: [
      {
        line: "Frases cortas para ayudar por teléfono",
        ink: "M30 112h340M70 112V92h260v20M150 92V48q0-4 4-4h82q4 0 4 4v44M186 92v-6h18v6M160 54h70v24h-70zM272 92V78h24v14M296 82q8 0 8 5t-8 4M88 92l6-26h22l6 26M95 66q-2-16 10-16t10 16M324 92q-4-22-14-28M324 92q0-26 10-34M324 92q8-14 18-16",
        gold: "M94 62v-6q0-16 11-16t11 16v6M91 60h5v11h-5zM114 60h5v11h-5zM116 71q0 8-9 8M170 62l8 5-8 5M184 72h14",
      },
      {
        line: "Explicar, investigar y dejarlo por escrito",
        ink: "M20 116h360M50 116q0-18 24-18h252q24 0 24 18M60 14h84v52H60zM158 14h84v52h-84zM256 14h84v52h-84zM102 66v10M200 66v10M298 66v10M168 26h40M168 35h58M168 44h30M168 53h48M298 24a16 16 0 1 0 .1 0M298 24v32M282 40h32M176 98q0-14 24-14t24 14",
        gold: "M68 50l14-12 12 8 14-20 12 14 16-10M306 34l5-5",
      },
      {
        line: "Decidir y convencer cuando hay presión",
        ink: "M20 118h360M60 104q0-16 140-16t140 16-140 14T60 104zM130 12h140v54H130zM84 84V70q0-9 10-9t10 9v14M94 44a7 7 0 1 0 .1 0M296 84V70q0-9 10-9t10 9v14M306 44a7 7 0 1 0 .1 0M40 98V82q0-8 8-8M360 98V82q0-8-8-8M146 56V44M164 56V38M182 56V46",
        gold: "M200 54l18-12 14 5 24-24M246 22l10 1-1 10",
      },
    ],
  },
};

export const coursePath = (slug: string): PathCourse | undefined => PATHS[slug];
export const hasPath = (slug: string) => slug in PATHS;
