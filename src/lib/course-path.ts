import type { SketchIconName } from "@/components/SketchIcon";

/**
 * How each course's syllabus is drawn as a path of stops (see CoursePath).
 * Every course with lessons is a path: one without an entry here still works,
 * with the lesson's full title, a book icon and no drawings. How to add one:
 * docs/caminos.md.
 */
interface PathCourse {
  /** Short name and icon of each stop, by lesson slug. */
  stops: Record<string, { label: string; icon: SketchIconName }>;
  /** Drawing (see ART) and one line for each section, in order. */
  sections: { line: string; art: ArtName }[];
}

/** Pencil drawings, 400x130: `ink` takes the text colour, `gold` the accent. */
const ART = {
  support: {
    ink: "M30 112h340M70 112V92h260v20M150 92V48q0-4 4-4h82q4 0 4 4v44M186 92v-6h18v6M160 54h70v24h-70zM272 92V78h24v14M296 82q8 0 8 5t-8 4M88 92l6-26h22l6 26M95 66q-2-16 10-16t10 16M324 92q-4-22-14-28M324 92q0-26 10-34M324 92q8-14 18-16",
    gold: "M94 62v-6q0-16 11-16t11 16v6M91 60h5v11h-5zM114 60h5v11h-5zM116 71q0 8-9 8M170 62l8 5-8 5M184 72h14",
  },
  alerts: {
    ink: "M20 116h360M50 116q0-18 24-18h252q24 0 24 18M60 14h84v52H60zM158 14h84v52h-84zM256 14h84v52h-84zM102 66v10M200 66v10M298 66v10M168 26h40M168 35h58M168 44h30M168 53h48M298 24a16 16 0 1 0 .1 0M298 24v32M282 40h32M176 98q0-14 24-14t24 14",
    gold: "M68 50l14-12 12 8 14-20 12 14 16-10M306 34l5-5",
  },
  meeting: {
    ink: "M20 118h360M60 104q0-16 140-16t140 16-140 14T60 104zM130 12h140v54H130zM84 84V70q0-9 10-9t10 9v14M94 44a7 7 0 1 0 .1 0M296 84V70q0-9 10-9t10 9v14M306 44a7 7 0 1 0 .1 0M40 98V82q0-8 8-8M360 98V82q0-8-8-8M146 56V44M164 56V38M182 56V46",
    gold: "M200 54l18-12 14 5 24-24M246 22l10 1-1 10",
  },
  mail: {
    ink: "M30 118h340M140 106V48q0-6 6-6h108q6 0 6 6v58M122 106h156l-6 12H128zM304 24h46v30h-46zM304 24l23 17 23-17M50 50h42v28H50zM50 50l21 16 21-16M272 62q14-4 22-14M128 74q-14 4-26 0",
    gold: "M174 60h52v32h-52zM174 60l26 19 26-19",
  },
  talk: {
    ink: "M30 118h340M84 118V90q0-18 20-18t20 18v28M104 42a12 12 0 1 0 .1 0M276 118V90q0-18 20-18t20 18v28M296 42a12 12 0 1 0 .1 0M150 94h100M166 94v24M234 94v24M140 14h52q5 0 5 5v24q0 5-5 5h-36l-14 11V48h-2q-5 0-5-5V19q0-5 5-5zM214 28h44q5 0 5 5v20q0 5-5 5h-2v10l-12-10h-30q-5 0-5-5V33q0-5 5-5zM220 38h30M220 47h20",
    gold: "M159 26q0-6 7-6t7 6-7 9M166 41v1",
  },
  screen: {
    ink: "M30 118h340M140 12h180v80H140zM230 92v26M194 118h72M72 118V84q0-16 18-16t18 16v34M90 38a12 12 0 1 0 .1 0M108 84l28-18",
    gold: "M164 74q22-34 44-14t38-10 44-20M164 70a5 5 0 1 0 .1 0M290 25a5 5 0 1 0 .1 0",
  },
  scale: {
    ink: "M200 12v102M156 118h88M116 32l168-8M116 32l-26 50h52zM90 82q26 20 52 0M284 24l-26 50h52zM258 74q26 20 52 0",
    gold: "M116 58a10 10 0 1 0 .1 0M284 50a10 10 0 1 0 .1 0M284 55v6l4 2M200 8a5 5 0 1 0 .1 0",
  },
  sign: {
    ink: "M60 118h280M138 8h92l24 24v86H138zM230 8v24h24M156 44h56M156 58h80M156 72h80M306 40l12 10-54 58-17 7 5-18z",
    gold: "M156 100q8-20 14-4t12-2 12 0 14-4 14 4 14-4",
  },
  tree: {
    ink: "M30 118h340M160 12h80v26h-80zM60 78h64v26H60zM168 78h64v26h-64zM276 78h64v26h-64zM200 38v40M200 58H92v20M200 58h108v20",
    gold: "M172 25h56M186 91l8 8 14-16",
  },
  magnifier: {
    ink: "M30 118h340M96 14h110l24 24v80H96zM206 14v24h24M116 36h64M116 54h90M116 72h50M116 90h70",
    gold: "M264 38a28 28 0 1 0 .1 0M284 86l28 26M252 66l9 9 16-18",
  },
  growth: {
    ink: "M30 118h340M80 118V92h40v26M150 118V74h40v44M220 118V58h40v60M290 118V40h40v78",
    gold: "M84 74l62-22 62-16 84-24M276 6l18 6-10 16",
  },
  road: {
    ink: "M30 118h340M60 112q60-4 70-30t70-24 70-26 60-6",
    gold: "M130 80V50l22 8-22 8M200 56V26l22 8-22 8M330 26V6h22l-6 6 6 6h-22",
  },
  bed: {
    ink: "M30 118h340M70 118V50M70 90h220V76q0-10-10-10H150v24M290 118V80M100 62a11 11 0 1 0 .1 0M114 84q4-10 22-10M340 118V16h-26M314 16v8",
    gold: "M304 24h20v28q-10 10-20 0zM314 58v22M176 42h14l8-16 12 28 8-12h20",
  },
  table: {
    ink: "M30 118h340M70 84h260M100 84v34M300 84v34M160 84q0-26 40-26t40 26M200 58v-5M120 84V60M112 42v11q0 7 8 7t8-7V42M120 42v18M278 84V62M268 40h20v10q0 12-10 12t-10-12z",
    gold: "M184 46q-6-8 0-18M200 44q-6-8 0-20M216 46q-6-8 0-18",
  },
  door: {
    ink: "M30 118h340M120 118V14h90v104M134 118V28h62v90M184 74v6M264 118V84h84v34M256 84h100",
    gold: "M290 84q0-15 15-15t15 15zM305 69v-6M148 44h34M148 55h34",
  },
  bill: {
    ink: "M30 118h340M130 12h90v94l-11-8-11 8-12-8-11 8-12-8-11 8-11-8-11 8zM146 32h58M146 48h58M146 64h34M250 98h90M262 98q0 13 33 13t33-13",
    gold: "M184 80h20M295 62a15 15 0 1 0 .1 0M301 72q-11-6-13 5t13 5",
  },
  team: {
    ink: "M30 118h340M112 118V92q0-16 18-16t18 16v26M130 48a11 11 0 1 0 .1 0M252 118V92q0-16 18-16t18 16v26M270 48a11 11 0 1 0 .1 0",
    gold: "M180 118V84q0-18 20-18t20 18v34M200 34a13 13 0 1 0 .1 0",
  },
  links: {
    ink: "M30 118h340M60 26h90v64H60zM250 26h90v64h-90zM60 42h90M250 42h90M74 58h40M74 72h56M264 58h56M264 72h34",
    gold: "M192 48h-14q-12 0-12 12t12 12h14M208 48h14q12 0 12 12t-12 12h-14M186 60h28",
  },
  map: {
    ink: "M40 112l80-26 80 26 80-26 80 26M40 112V44l80-26 80 26 80-26 80 26v68M120 18v68M200 92v20M280 18v68",
    gold: "M200 88q-28-28-28-46 0-26 28-26t28 26q0 18-28 46zM200 32a10 10 0 1 0 .1 0",
  },
  robot: {
    ink: "M30 118h340M150 40h100q8 0 8 8v46q0 8-8 8H150q-8 0-8-8V48q0-8 8-8zM200 40V24M180 102v16M220 102v16M142 62h-12v18h12M258 62h12v18h-12M176 86h48",
    gold: "M178 60a6 6 0 1 0 .1 0M222 60a6 6 0 1 0 .1 0M200 12a6 6 0 1 0 .1 0M304 26l4 11 11 4-11 4-4 11-4-11-11-4 11-4z",
  },
  bank: {
    ink: "M30 118h340M112 44l88-34 88 34zM128 104h144M120 112h160M136 44v60M160 44v60M240 44v60M264 44v60",
    gold: "M200 54a19 19 0 1 0 .1 0M208 66q-14-7-17 7t17 8",
  },
  jar: {
    ink: "M30 118h340M160 40h80M166 40V28h68v12M160 40q-14 10-14 24v40q0 14 14 14h80q14 0 14-14V64q0-14-14-24M286 118V96h56v22M286 107h56",
    gold: "M184 90a11 11 0 1 0 .1 0M214 90a11 11 0 1 0 .1 0M199 67a11 11 0 1 0 .1 0M200 6a7 7 0 1 0 .1 0",
  },
  pie: {
    ink: "M30 118h340M160 14a46 46 0 1 0 .1 0M256 36h80M256 60h80M256 84h56M240 36h2M240 60h2M240 84h2",
    gold: "M160 60V14M160 60l40 22M160 60l-36 28",
  },
} satisfies Record<string, { ink: string; gold: string }>;

export type ArtName = keyof typeof ART;
export const pathArt = (name: ArtName) => ART[name];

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
    },
    sections: [{ line: "Frases cortas para ayudar por teléfono", art: "support" }],
  },
  "ingles-para-ciberseguridad-b1": {
    stops: {
      "explicar-una-alerta": { label: "Explicar una alerta", icon: "alert" },
      "investigar-un-phishing": { label: "Investigar un phishing", icon: "hook" },
      "relevo-de-turno": { label: "El relevo de turno", icon: "clock" },
      "vulnerabilidades-y-parches": { label: "Pedir un parche", icon: "shield" },
      "pedir-y-negar-accesos": { label: "Decir que no a un acceso", icon: "key" },
      "formar-a-los-empleados": { label: "Una charla que se recuerde", icon: "chat" },
      "escribir-el-informe": { label: "El informe del incidente", icon: "exercise" },
      "entrevista-de-analista": { label: "La entrevista de analista", icon: "briefcase" },
    },
    sections: [{ line: "Explicar, investigar y dejarlo por escrito", art: "alerts" }],
  },
  "ingles-para-ciberseguridad-b2": {
    stops: {
      "primera-hora-de-un-ransomware": { label: "La primera hora de un ransomware", icon: "lock" },
      "informar-a-direccion": { label: "Informar a dirección", icon: "speaker" },
      "brecha-de-datos": { label: "Una brecha de datos", icon: "database" },
      "presentar-un-pentest": { label: "Presentar un pentest", icon: "target" },
      "evaluar-a-un-proveedor": { label: "Evaluar a un proveedor", icon: "question" },
      "responder-a-una-auditoria": { label: "Contestar a una auditoría", icon: "checklist" },
      "defender-el-presupuesto": { label: "Defender el presupuesto", icon: "chart" },
      "lecciones-aprendidas": { label: "Lecciones aprendidas", icon: "book" },
    },
    sections: [{ line: "Decidir y convencer cuando hay presión", art: "meeting" }],
  },
  "ingles-para-ventas": {
    stops: {
      "vocabulario-cold-email": { label: "El cold email", icon: "mail" },
      "estructurar-cold-call": { label: "La primera llamada", icon: "call" },
      "superar-gatekeepers": { label: "Pasar el filtro", icon: "shield" },
      "follow-up-emails": { label: "Insistir sin cansar", icon: "refresh" },
      "preguntas-discovery-spin-bant": { label: "Preguntas de discovery", icon: "question" },
      "escucha-activa-en-ventas": { label: "Escuchar de verdad", icon: "headphones" },
      "cualificar-oportunidades": { label: "¿Quién decide?", icon: "key" },
      "estructurar-demo-producto": { label: "La demo", icon: "screen" },
      "features-vs-beneficios": { label: "De la función al beneficio", icon: "target" },
      "manejar-preguntas-dificiles": { label: "Preguntas difíciles", icon: "alert" },
      "objeciones-de-precio": { label: "«Es caro»", icon: "coin" },
      "objeciones-comunes": { label: "Las objeciones de siempre", icon: "chat" },
      "negociar-condiciones": { label: "Negociar condiciones", icon: "scale" },
      "detectar-senales-compra": { label: "Señales de compra", icon: "eye" },
      "tecnicas-de-closing": { label: "Pedir la firma", icon: "exercise" },
      "follow-up-post-venta": { label: "Después de la venta", icon: "star" },
    },
    sections: [
      { line: "Que alguien que no te conoce te conteste", art: "mail" },
      { line: "Preguntar, escuchar y saber quién decide", art: "talk" },
      { line: "Enseñar menos y que se entienda más", art: "screen" },
      { line: "Defender el precio sin discutir", art: "scale" },
      { line: "Pedir la firma y cuidar lo que viene después", art: "sign" },
    ],
  },
  "ingles-para-consultoria": {
    stops: {
      "frameworks-de-consultoria": { label: "MECE e issue trees", icon: "tree" },
      "hypothesis-driven-approach": { label: "Empezar por la hipótesis", icon: "target" },
      "kickoff-y-scoping": { label: "Arrancar el proyecto", icon: "flag" },
      "stakeholder-management": { label: "Las partes interesadas", icon: "people" },
      "entrevistas-y-recogida-de-datos": { label: "Entrevistas y datos", icon: "question" },
      "del-dato-al-so-what": { label: "Del dato al «so what»", icon: "search" },
      "storylining-piramide-minto": { label: "El Pyramid Principle", icon: "steps" },
      "slides-y-decks-ejecutivos": { label: "Slides y decks", icon: "screen" },
      "executive-summary": { label: "El executive summary", icon: "doc" },
      "presentar-a-un-steering-committee": { label: "Ante el steering committee", icon: "speaker" },
      "manejar-preguntas-dificiles-cliente": { label: "El «challenge» del cliente", icon: "alert" },
      "recomendaciones-priorizadas": { label: "Quick wins y roadmap", icon: "checklist" },
      "propuestas-y-sow": { label: "La propuesta y el SOW", icon: "exercise" },
      "status-updates-y-emails": { label: "Emails de proyecto", icon: "mail" },
      "workshops-y-facilitacion": { label: "Dirigir un workshop", icon: "chat" },
      "jerga-y-acronimos-consultoria": { label: "Jerga y hedging", icon: "words" },
    },
    sections: [
      { line: "Partir un problema grande en trozos que se dejan resolver", art: "tree" },
      { line: "Arrancar bien y tener a todos de tu lado", art: "talk" },
      { line: "Preguntar, reunir datos y sacar la conclusión", art: "magnifier" },
      { line: "Contarlo en el orden en que se entiende", art: "screen" },
      { line: "Defenderlo delante de quien decide", art: "meeting" },
      { line: "Qué hacer primero, y por cuánto", art: "road" },
      { line: "Los emails y las reuniones de cada semana", art: "mail" },
      { line: "Sonar a consultor sin sonar a robot", art: "talk" },
    ],
  },
  "ingles-para-enfermeria": {
    stops: {
      "ingreso-del-paciente": { label: "Recibir al paciente", icon: "door" },
      "valorar-dolor-y-sintomas": { label: "Valorar el dolor", icon: "pulse" },
      "explicar-medicacion-teach-back": { label: "Explicar la medicación", icon: "pill" },
      "relevo-isbar3": { label: "El relevo con ISBAR3", icon: "clock" },
    },
    sections: [
      { line: "Del ingreso al relevo, con frases que se entienden", art: "bed" },
    ],
  },
  "ingles-para-entrevistas-de-trabajo": {
    stops: {
      "hablame-de-ti": { label: "Háblame de ti", icon: "speaker" },
      "hablar-de-tu-experiencia": { label: "Tu experiencia", icon: "briefcase" },
      "por-que-esta-empresa": { label: "¿Por qué esta empresa?", icon: "question" },
      "puntos-fuertes-y-debiles": { label: "Tu punto fuerte y el débil", icon: "scale" },
      "contar-un-logro-metodo-star": { label: "Un logro con el método STAR", icon: "star" },
      "preguntas-dificiles": { label: "El hueco en el currículum", icon: "alert" },
      "hablar-del-salario": { label: "Hablar de dinero", icon: "coin" },
      "tus-preguntas-y-cierre": { label: "Tus preguntas y el cierre", icon: "chat" },
    },
    sections: [
      { line: "Quién eres y por qué estás ahí", art: "talk" },
      { line: "Contar lo que has hecho, con pruebas", art: "road" },
      { line: "Las preguntas que dan apuro", art: "scale" },
    ],
  },
  "ingles-para-finanzas": {
    stops: {
      "introduccion-ingles-financiero": { label: "El inglés financiero", icon: "book" },
      "terminos-clave-mercados-financieros": { label: "Los mercados financieros", icon: "chart" },
      "interes-compuesto-compound-interest": { label: "El interés compuesto", icon: "plant" },
      "leer-estados-financieros": { label: "Los estados financieros", icon: "doc" },
      "analisis-fundamental-fundamentals": { label: "El análisis fundamental", icon: "search" },
      "cash-flow-flujo-de-caja": { label: "El cash flow", icon: "coin" },
      "intrinsic-value-valor-intrinseco": { label: "El valor intrínseco", icon: "target" },
      "value-investing-buffett": { label: "El value investing", icon: "briefcase" },
      "margin-of-safety-margen-seguridad": { label: "El margen de seguridad", icon: "shield" },
      "mr-market-psicologia-mercado": { label: "Mr. Market", icon: "people" },
      "asset-allocation-asignacion-activos": { label: "La asignación de activos", icon: "pie" },
      "diversificacion-riesgo-rendimiento": { label: "Riesgo y rendimiento", icon: "scale" },
      "finanzas-personales-suze-orman": { label: "Finanzas personales", icon: "key" },
      "compliance-kyc-aml": { label: "Compliance, KYC y AML", icon: "lock" },
      "salud-institucion-financiera": { label: "La salud de un banco", icon: "bank" },
      "maquina-economica-ray-dalio": { label: "La máquina económica", icon: "refresh" },
    },
    sections: [
      { line: "Las palabras que salen en cualquier noticia económica", art: "growth" },
      { line: "Leer una empresa por dentro", art: "magnifier" },
      { line: "Comprar con calma, vender con cabeza", art: "scale" },
      { line: "Repartir el dinero y dormir tranquilo", art: "pie" },
      { line: "El dinero de casa, en inglés", art: "jar" },
      { line: "Cómo se vigila a un banco", art: "bank" },
      { line: "La economía explicada como una máquina", art: "alerts" },
    ],
  },
  "ingles-para-hosteleria": {
    stops: {
      "recibir-a-los-clientes": { label: "Recibir a los clientes", icon: "door" },
      "reserva-por-telefono": { label: "Una reserva por teléfono", icon: "call" },
      "pedir-las-bebidas": { label: "Las bebidas", icon: "glass" },
      "tomar-la-comanda": { label: "La comanda", icon: "exercise" },
      "explicar-un-plato": { label: "Explicar un plato", icon: "plate" },
      "alergias-en-el-restaurante": { label: "Un cliente con alergia", icon: "alert" },
      "resolver-un-problema": { label: "La sopa está fría", icon: "chat" },
      "cobrar-la-cuenta": { label: "Cobrar la cuenta", icon: "coin" },
    },
    sections: [
      { line: "Los primeros minutos deciden la noche", art: "door" },
      { line: "De la bebida al plato, sin equivocarte", art: "table" },
      { line: "Cuando algo falla, y cuando toca cobrar", art: "bill" },
    ],
  },
  "ingles-para-liderazgo": {
    stops: {
      "presentarte-a-tu-equipo": { label: "Presentarte a tu equipo", icon: "speaker" },
      "escucha-activa-y-motivacion": { label: "Escuchar a quien flaquea", icon: "headphones" },
      "delegar-una-tarea": { label: "Delegar una tarea", icon: "checklist" },
      "dar-feedback": { label: "Dar feedback", icon: "chat" },
      "preguntas-de-coaching": { label: "Preguntar, no resolver", icon: "question" },
      "decir-que-no-y-priorizar": { label: "Decir que no", icon: "shield" },
      "mediar-en-un-conflicto": { label: "Mediar en un conflicto", icon: "scale" },
      "comunicar-un-cambio": { label: "Comunicar un cambio", icon: "refresh" },
    },
    sections: [
      { line: "Que te conozcan y que te cuenten", art: "team" },
      { line: "Repartir, corregir y preguntar", art: "screen" },
      { line: "Lo que nadie quiere tener que decir", art: "talk" },
    ],
  },
  "ingles-para-reuniones": {
    stops: {
      "abrir-una-reunion": { label: "Abrir la reunión", icon: "flag" },
      "pedir-que-repitan": { label: "Pedir que repitan", icon: "headphones" },
      "dar-tu-opinion": { label: "Dar tu opinión", icon: "speaker" },
      "interrumpir-con-educacion": { label: "Tomar la palabra", icon: "chat" },
      "contar-como-va-tu-trabajo": { label: "¿Cómo lo llevas?", icon: "clock" },
      "moderar-una-reunion": { label: "Moderar", icon: "people" },
      "tomar-una-decision": { label: "Tomar una decisión", icon: "scale" },
      "cerrar-con-tareas": { label: "Quién hace qué", icon: "checklist" },
    },
    sections: [
      { line: "Arrancar y no perderse", art: "meeting" },
      { line: "Que se oiga lo que piensas", art: "talk" },
      { line: "Llevar la reunión hasta el final", art: "road" },
    ],
  },
  "ingles-para-seo": {
    stops: {
      "como-funciona-un-buscador": { label: "Cómo funciona un buscador", icon: "search" },
      "crawled-indexed-ranked": { label: "Crawled, indexed, ranked", icon: "steps" },
      "keyword-research-fundamentos": { label: "Keyword research", icon: "key" },
      "search-intent-y-canibalizacion": { label: "Search intent", icon: "target" },
      "optimizacion-on-page": { label: "On-page optimization", icon: "page" },
      "pillar-cluster-y-topical-authority": { label: "Pillar y cluster", icon: "tree" },
      "seo-tecnico-fundamentos": { label: "SEO técnico", icon: "devices" },
      "core-web-vitals": { label: "Core Web Vitals", icon: "bolt" },
      "backlinks-y-link-equity": { label: "Backlinks y link equity", icon: "link" },
      "estrategias-de-link-building": { label: "Link building", icon: "mail" },
      "local-seo": { label: "Local SEO", icon: "pin" },
      "metricas-kpis-search-console-ga4": { label: "Métricas y KPIs", icon: "chart" },
      "eeat-y-ymyl": { label: "E-E-A-T y YMYL", icon: "shield" },
      "ai-overviews-geo-aeo": { label: "AI Overviews, GEO y AEO", icon: "robot" },
      "acronimos-y-pronunciacion": { label: "Los acrónimos, en voz alta", icon: "speaker" },
      "presentar-una-auditoria": { label: "Presentar una auditoría", icon: "screen" },
    },
    sections: [
      { line: "Qué hace Google antes de enseñarte", art: "magnifier" },
      { line: "Qué busca la gente y con qué palabras", art: "tree" },
      { line: "Escribir para quien lee y para quien rastrea", art: "mail" },
      { line: "Lo que pasa por debajo de la página", art: "alerts" },
      { line: "Que otros hablen de ti", art: "links" },
      { line: "Salir en el mapa", art: "map" },
      { line: "Medir lo que importa", art: "growth" },
      { line: "Cuando la respuesta la da una máquina", art: "robot" },
      { line: "Contarlo en voz alta y que te crean", art: "screen" },
    ],
  },
  "ingles-para-fuerzas-seguridad": {
    stops: {
      "saludar-y-ofrecer-ayuda": { label: "Saludar y ofrecer ayuda", icon: "chat" },
      "dar-indicaciones-a-pie": { label: "Dar indicaciones a pie", icon: "pin" },
      "pedir-la-documentacion": { label: "Pedir la documentación", icon: "doc" },
      "un-objeto-perdido": { label: "Un objeto perdido", icon: "search" },
      "una-calle-cortada": { label: "Una calle cortada", icon: "alert" },
      "pedir-que-bajen-la-musica": { label: "Que bajen la música", icon: "speaker" },
      "primeros-datos-de-un-robo": { label: "Primeros datos de un robo", icon: "question" },
      "donde-denunciar-y-pedir-interprete": { label: "Dónde denunciar", icon: "people" },
    },
    sections: [{ line: "Frases cortas para ayudar en la calle", art: "map" }],
  },
  "ingles-para-fuerzas-seguridad-b1": {
    stops: {
      "control-de-trafico": { label: "Un control de tráfico", icon: "flag" },
      "recoger-una-denuncia-por-robo": { label: "Recoger una denuncia", icon: "exercise" },
      "descripcion-de-un-testigo": { label: "Preguntar a un testigo", icon: "eye" },
      "calmar-una-discusion": { label: "Calmar una discusión", icon: "scale" },
      "accidente-de-trafico-leve": { label: "Un golpe de chapa", icon: "checklist" },
      "primer-contacto-con-una-victima": { label: "El primer contacto", icon: "headphones" },
      "derechos-de-una-persona-detenida": { label: "Los derechos del detenido", icon: "book" },
      "patrulla-conjunta": { label: "Una patrulla conjunta", icon: "shield" },
    },
    sections: [{ line: "Preguntar bien y explicar con calma", art: "sign" }],
  },
  "police-english-international-cooperation": {
    stops: {
      "first-call-liaison-officer": { label: "First call to a liaison", icon: "call" },
      "following-up-information-request": { label: "Chasing a request", icon: "refresh" },
      "sharing-information-handling-codes": { label: "What you can't share", icon: "lock" },
      "briefing-foreign-colleagues": { label: "Briefing a case", icon: "screen" },
      "setting-up-joint-investigation-team": { label: "Setting up a joint team", icon: "people" },
      "clarifying-european-investigation-order": { label: "Clarifying an EIO", icon: "doc" },
      "coordinating-joint-action-day": { label: "The joint action day", icon: "clock" },
      "debrief-results-problems-credit": { label: "The debrief", icon: "checklist" },
    },
    sections: [
      { line: "Ask, follow up and share with care", art: "links" },
      { line: "One case, several countries", art: "team" },
    ],
  },
  "police-english-cybercrime-fraud-crypto": {
    stops: {
      "interviewing-an-investment-fraud-victim": { label: "An investment fraud victim", icon: "headphones" },
      "urgent-call-to-a-foreign-bank": { label: "An urgent call to a bank", icon: "bank" },
      "deepfake-ceo-scam-talking-to-the-company": { label: "The deepfake CEO", icon: "video" },
      "speaking-to-a-suspected-money-mule": { label: "A suspected money mule", icon: "question" },
      "asking-a-provider-to-preserve-electronic-evidence": { label: "Preserving evidence", icon: "database" },
      "request-to-a-crypto-exchange": { label: "Asking a crypto exchange", icon: "coin" },
      "explaining-a-crypto-trail-to-a-prosecutor": { label: "Explaining a crypto trail", icon: "link" },
      "what-an-ai-tool-can-and-cant-prove": { label: "What an AI tool can prove", icon: "robot" },
    },
    sections: [
      { line: "Listen first, then move fast", art: "bank" },
      { line: "Say what the data shows, and no more", art: "magnifier" },
    ],
  },
  "police-english-borders-documents-smuggling": {
    stops: {
      "second-line-interview": { label: "The second-line interview", icon: "chat" },
      "document-doubts-calling-an-expert": { label: "Doubts about a document", icon: "doc" },
      "airline-reports-possible-impostor": { label: "A possible impostor", icon: "eye" },
      "spotting-a-vulnerable-person": { label: "Spotting who needs help", icon: "alert" },
      "smuggling-or-trafficking": { label: "Smuggling or trafficking?", icon: "scale" },
      "interviewing-a-smuggled-person-as-a-witness": { label: "Talking to a witness", icon: "headphones" },
      "joint-operation-shift-briefing": { label: "The shift briefing", icon: "clock" },
      "coordinating-with-a-port-authority": { label: "Working with a port", icon: "flag" },
    },
    sections: [
      { line: "Ask, check and keep an open mind", art: "door" },
      { line: "People first, then the operation", art: "team" },
    ],
  },
};

export const coursePath = (slug: string): PathCourse | undefined => PATHS[slug];
