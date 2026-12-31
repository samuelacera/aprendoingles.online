/**
 * Fichas de los cinco cursos de inglés policial en Sanity. Las lecciones se
 * suben después, con seed-lecciones.mjs.
 *
 *   node scripts/policial-cursos.mjs --check                           # solo valida
 *   node --env-file=.env.local scripts/policial-cursos.mjs             # sube los textos SIN publicar
 *   node --env-file=.env.local scripts/policial-cursos.mjs --publicar  # y publica los tres nuevos
 *
 * - Los tres cursos en inglés se crean con `published: false`. Si ya existen, solo se
 *   actualizan sus textos: repetirlo sin --publicar no despublica nada.
 * - «Inglés para fuerzas y cuerpos de seguridad» (A2 y B1) ya existen y su estado no se toca nunca.
 * - No se escribe precio: está por decidir. Sin precio, la web lo trata como a los demás.
 *
 * Que un curso sea en inglés se declara en src/lib/course-levels.ts (docs/cursos-en-ingles.md).
 * Nada de certificados, homologación ni avales de instituciones: --check lo mira.
 */
const CATEGORY = "category-administracion"; // la misma que ya tiene el de fuerzas de seguridad
const AUTHOR = "author-jackson-stritch";

export const courses = [
  {
    slug: "ingles-para-fuerzas-seguridad",
    exists: true,
    lang: "es",
    title: "Curso de inglés para fuerzas de seguridad, nivel A2 | aprendoingles.online",
    h1: "Curso de inglés para fuerzas y cuerpos de seguridad, nivel A2",
    metaDescription:
      "Curso de inglés para policías y guardias civiles, nivel A2: ayudar a un turista, dar indicaciones, pedir documentación. Con práctica por voz.",
    description:
      "Atiende en la calle con frases cortas: saludar, dar indicaciones, pedir la documentación y tomar los primeros datos.",
    tags: ["Policía Nacional", "Guardia Civil", "Policía Local"],
  },
  {
    slug: "ingles-para-fuerzas-seguridad-b1",
    exists: true,
    lang: "es",
    title: "Curso de inglés para fuerzas de seguridad, nivel B1 | aprendoingles.online",
    h1: "Curso de inglés para fuerzas y cuerpos de seguridad, nivel B1",
    metaDescription:
      "Curso de inglés para policías y guardias civiles, nivel B1: controles, denuncias, testigos y patrulla conjunta. Con práctica por voz.",
    description:
      "Pregunta bien y explica con calma: controles, denuncias, testigos, víctimas y patrulla conjunta.",
    tags: ["Policía Nacional", "Guardia Civil", "Policía Local"],
  },
  {
    slug: "police-english-international-cooperation",
    lang: "en",
    title: "Police English: International Cooperation | aprendoingles.online",
    h1: "Police English: International Cooperation",
    metaDescription:
      "Police English at B2 level: call a liaison officer, follow up requests, brief foreign colleagues and coordinate a joint case. With voice practice.",
    description:
      "Share information and work a joint case with colleagues from other countries, from the first call to the debrief. Level B2, entirely in English.",
    tags: ["Police officers", "Liaison officers", "Investigators"],
  },
  {
    slug: "police-english-cybercrime-fraud-crypto",
    lang: "en",
    title: "Police English: Cybercrime, Online Fraud and Crypto | aprendoingles.online",
    h1: "Police English: Cybercrime, Online Fraud and Crypto",
    metaDescription:
      "Police English at B2 level: interview fraud victims, call banks and crypto exchanges, and explain digital evidence clearly. With voice practice.",
    description:
      "Talk to victims, banks, companies and prosecutors about online fraud, digital evidence and crypto. Level B2, entirely in English.",
    tags: ["Cybercrime units", "Fraud investigators", "Financial investigators"],
  },
  {
    slug: "police-english-borders-documents-smuggling",
    lang: "en",
    title: "Police English: Borders, Documents and Migrant Smuggling | aprendoingles.online",
    h1: "Police English: Borders, Documents and Migrant Smuggling",
    metaDescription:
      "Police English at B2 level: second-line interviews, document checks, vulnerable people and joint operations at the border. With voice practice.",
    description:
      "Interview travellers, check documents, notice who needs help and work with other agencies at the border. Level B2, entirely in English.",
    tags: ["Border officers", "Document experts", "Investigators"],
  },
];

const PROMISE = /certific|homolog|oficial|official|acredit|accredit|\baval|endors|guarant|garantiz|europol|frontex|cepol|interpol/i;
const SPANISH = /[áéíóúñ¿¡«»]|\b(el|los|las|una|del|que|para|por|con|curso|inglés)\b/i;

const errors = [];
for (const c of courses) {
  const bad = (m) => errors.push(`${c.slug}: ${m}`);
  for (const f of ["title", "h1", "metaDescription", "description"]) if (!c[f]?.trim()) bad(`falta ${f}`);
  if (!/^[a-z0-9-]{1,96}$/.test(c.slug)) bad("slug no válido");
  if (c.metaDescription.length > 160) bad(`metaDescription de ${c.metaDescription.length} caracteres (máx. 160)`);
  if (!c.tags?.length) bad("faltan tags");
  for (const text of [c.title, c.h1, c.metaDescription, c.description, ...c.tags]) {
    if (PROMISE.test(text)) bad(`promesa o aval: «${text}»`);
    if (text.includes("—")) bad(`raya larga: «${text}»`);
    if (c.lang === "en" && SPANISH.test(text)) bad(`español en un curso en inglés: «${text}»`);
  }
}
if (new Set(courses.map((c) => c.slug)).size !== courses.length) errors.push("slug repetido");
if (errors.length) {
  console.error("❌ Errores:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`✓ ${courses.length} fichas válidas`);
if (process.argv.includes("--check")) process.exit(0);

const publish = process.argv.includes("--publicar");
const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_TOKEN: token } = process.env;
if (!projectId || !dataset || !token) {
  console.error("❌ Faltan las variables de Sanity en .env.local");
  process.exit(1);
}

const ref = (_ref) => ({ _type: "reference", _ref });
const mutations = courses.flatMap(({ slug, exists, title, h1, metaDescription, description, tags }) => {
  const id = `course-${slug}`;
  const texts = { title, h1, metaDescription, description, tags };
  // Si el que ya existe no estuviera, el patch falla y no se sube nada.
  if (exists) return [{ patch: { id, set: texts } }];
  return [
    {
      createIfNotExists: {
        _id: id,
        _type: "course",
        slug: { _type: "slug", current: slug },
        category: ref(CATEGORY),
        author: ref(AUTHOR),
        published: false,
        ...texts,
      },
    },
    { patch: { id, set: { ...texts, ...(publish && { published: true }) } } },
  ];
});
const r = await fetch(`https://${projectId}.api.sanity.io/v2024-01-01/data/mutate/${dataset}`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations }),
});
if (!r.ok) {
  console.error("❌", r.status, await r.text());
  process.exit(1);
}
console.log(`✓ Subidas ${courses.length} fichas${publish ? " y PUBLICADAS las nuevas" : ""}`);
