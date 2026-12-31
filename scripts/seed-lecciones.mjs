/**
 * Sube a Sanity las lecciones de un curso escrito en un archivo de scripts/.
 *
 *   node scripts/seed-lecciones.mjs liderazgo-b1 --check                          # solo valida
 *   node --env-file=.env.local scripts/seed-lecciones.mjs liderazgo-b1            # sube SIN publicar
 *   node --env-file=.env.local scripts/seed-lecciones.mjs liderazgo-b1 --publicar # visible en la web
 *
 * Cursos: enfermeria-irlanda, liderazgo-b1, hosteleria-a2, reuniones-b1, entrevistas-b1
 * y ciberseguridad-a2, ciberseguridad-b1 y ciberseguridad-b2 (un solo curso en tres bloques).
 * Inglés policial: policial-a2 y policial-b1 (un curso en dos bloques), policial-b2-cooperation,
 * policial-b2-cyber y policial-b2-borders. La ficha de cada curso va antes: policial-cursos.mjs.
 *
 * `practice` puede traer ya los pasos y la chuleta: steps (textos), notes (por paso, lista de
 * [etiqueta, en, es?]) y stance (lista de [etiqueta, texto]). Sin ellos, se suben después con
 * practice-steps.mjs y practice-sheets.mjs.
 */
import { existsSync, readFileSync } from "node:fs";
import { sheetErrors, toNotes, toStance } from "./practice-sheet-format.mjs";

const name = process.argv[2];
if (!/^[a-z0-9-]+$/.test(name ?? "")) {
  console.error("Uso: seed-lecciones.mjs <curso> [--check | --publicar]");
  process.exit(1);
}
const { COURSE_REF, ID_PREFIX, SECTION, lessons } = await import(`./${name}.mjs`);

const errors = [];
const PRACTICE = ["key", "title", "brief", "mission", "characterName", "characterRole", "voiceId", "firstMessage", "persona", "scenario", "learnerGoal", "behaviour"];
const seen = new Set();
for (const l of lessons) {
  const bad = (m) => errors.push(`${l.slug}: ${m}`);
  for (const f of ["title", "h1", "description", "intro", "duration", "metaDescription"]) if (!l[f]?.trim()) bad(`falta ${f}`);
  if (l.metaDescription.length > 160) bad(`metaDescription de ${l.metaDescription.length} caracteres (máx. 160)`);
  if (!/^[a-z0-9-]+$/.test(l.slug)) bad("slug no válido");
  for (const id of [l.slug, l.practice.key, `orden ${l.order}`]) {
    if (seen.has(id)) bad(`${id} repetido`);
    seen.add(id);
  }
  if (!(l.section ?? SECTION)) bad("falta section");
  for (const m of l.practice.mustUse) if (!l.keyPhrases.some((p) => p.phrase.includes(m.replace(/[.?!]$/, "")))) console.warn(`⚠ ${l.slug}: expresión que no está tal cual en las frases clave: ${m}`);
  for (const v of l.vocabulary) if (!v.term || !v.definition || !v.example) bad("vocabulario incompleto");
  for (const p of l.keyPhrases) if (!p.phrase || !p.translation || !p.context) bad("frase incompleta");
  for (const q of l.exercise.questions) if (q.options.length < 2 || q.options.length > 4 || !(q.correct in q.options)) bad(`pregunta mal: ${q.question}`);
  for (const f of PRACTICE) if (!String(l.practice[f] ?? "").trim()) bad(`práctica: falta ${f}`);
  if (l.practice.mustUse.length < 2 || l.practice.mustUse.length > 5) bad("mustUse: de 2 a 5");
  if (l.practice.skillCriteria.length < 4 || l.practice.skillCriteria.length > 7) bad("skillCriteria: de 4 a 7");
  const { steps, notes, stance } = l.practice;
  if (steps && steps.length !== l.practice.skillCriteria.length) bad(`${steps.length} pasos para ${l.practice.skillCriteria.length} criterios`);
  if (steps?.some((s) => !s.trim())) bad("paso vacío");
  if (!notes !== !stance) bad("la chuleta lleva notes y stance");
  if (notes && !steps) bad("la chuleta necesita steps");
  if (notes && stance && steps) for (const e of sheetErrors({ notes, stance }, steps.length)) bad(e);
}
if (errors.length) {
  console.error("❌ Errores:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`✓ ${lessons.length} lecciones válidas`);
if (process.argv.includes("--check")) process.exit(0);

const published = process.argv.includes("--publicar");
const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_TOKEN: token } = process.env;
if (!projectId || !dataset || !token) {
  console.error("❌ Faltan las variables de Sanity en .env.local");
  process.exit(1);
}
const api = `https://${projectId}.api.sanity.io/v2024-01-01`;
const auth = { Authorization: `Bearer ${token}` };
const keyed = (list, prefix, type) => list.map((x, i) => ({ _key: `${prefix}-${i}`, _type: type, ...x }));

async function uploadImage(key, alt) {
  const file = new URL(`./practice-images/${key}.jpg`, import.meta.url);
  if (!existsSync(file)) return null;
  const r = await fetch(`${api}/assets/images/${dataset}?filename=${key}.jpg`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "image/jpeg" },
    body: readFileSync(file),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`imagen ${key}: ${r.status} ${JSON.stringify(j)}`);
  return { _type: "image", alt, asset: { _type: "reference", _ref: j.document._id } };
}

const mutations = [];
for (const { slug, imageAlt, imageScene, practice, vocabulary, keyPhrases, exercise, ...rest } of lessons) {
  void imageScene; // solo sirve para generar la ilustración
  const image = await uploadImage(practice.key, imageAlt);
  mutations.push({
    createOrReplace: {
      _id: `${ID_PREFIX}-${slug}`,
      _type: "lesson",
      ...rest,
      slug: { _type: "slug", current: slug },
      course: { _type: "reference", _ref: COURSE_REF },
      section: rest.section ?? SECTION,
      published,
      vocabulary: keyed(vocabulary, "vocab", "vocabItem"),
      keyPhrases: keyed(keyPhrases, "phrase", "phraseItem"),
      exercise: { instruction: exercise.instruction, questions: keyed(exercise.questions, "q", "questionItem") },
      practice: {
        enabled: true,
        ...practice,
        ...(practice.notes && { notes: toNotes(practice.notes), stance: toStance(practice.stance) }),
        ...(image && { image }),
      },
      aiTutor: { enabled: false },
    },
  });
}
const r = await fetch(`${api}/data/mutate/${dataset}`, {
  method: "POST",
  headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations }),
});
if (!r.ok) {
  console.error("❌", r.status, await r.text());
  process.exit(1);
}
console.log(`✓ Subidas ${mutations.length} lecciones ${published ? "y PUBLICADAS" : "sin publicar"}`);
