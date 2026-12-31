/**
 * Valida los cursos de inglés policial: formato, nivel e idioma.
 *   node scripts/check-policial.mjs            # todos los que existan
 *   node scripts/check-policial.mjs policial-a2
 * Las reglas están en aprendoingles/ingles-policial.md (fuera de este repo).
 */
import { existsSync } from "node:fs";
const FILES = {
  "policial-a2": { lv: "A2", ref: "ingles-para-fuerzas-seguridad", prefix: "lesson-policial", from: 1 },
  "policial-b1": { lv: "B1", ref: "ingles-para-fuerzas-seguridad-b1", prefix: "lesson-policial", from: 1 },
  "policial-b2-cooperation": { lv: "B2", ref: "police-english-international-cooperation", prefix: "lesson-police-cooperation", from: 1 },
  "policial-b2-cyber": { lv: "B2", ref: "police-english-cybercrime-fraud-crypto", prefix: "lesson-police-cyber", from: 1 },
  "policial-b2-borders": { lv: "B2", ref: "police-english-borders-documents-smuggling", prefix: "lesson-police-borders", from: 1 },
};
const RULES = {
  A2: { vocab: 5, phrases: 3, phrase: 10, example: 10, must: 3 },
  B1: { vocab: 6, phrases: 5, phrase: 15, example: 16, must: 4 },
  B2: { vocab: 7, phrases: 6, phrase: 20, example: 22, must: 4 },
};
export const VOICES = new Set("63T2Z5X6a8FKjTpmpqjH CwhRBWXzGAHq8TQ4Fs17 EXAVITQu4vr4xnSDxMaL IKne3meq5aSn9XLyUdCD JBFqnCBsd6RMkjVDRZzb MiL1BpyB6cgn4Az2CPc8 QiXK9tnNgbiiVrsXurVo TBAcbgwNIigqazR5GisB Xb7hH8MSUJpSbSDYk0k2 XrExE9yKIg1WjnnlVkGX ZyYWFWAQ8NqzJGWzpBvJ bIHbv24MWmeRgasZH58o cgSgspJ2msm6clMCkdW9 eco1uQaywu8bl5XXX7Cl hpp4J3VqNfWAUOO0d1Us iP95p4xoKVk53GoZ742B kU1Fu9pyfEvPnMpoV67R onwK4e9ZLuTAKqWW03F9 pFZP5JQG7iQjIQuC4Bku pqHfZKP75CvOlQylNhV4".split(" "));
const words = (s) => s.trim().split(/\s+/).length;
// Tildes de nombres propios aparte: solo se marcan ñ, ¿, ¡, «» y palabras españolas corrientes.
const SPANISH = /[¿¡«»]|\b(el|la|los|las|una|unos|unas|del|que|qué|para|por|con|sin|está|están|eres|tienes|puedes|cuando|cuándo|dónde|cómo|pero|porque|también|más|lección|práctica|inglés|policía|denuncia|pregunta|dile|explica|elige)\b/i;
const seen = new Map();
let fail = 0;
const only = process.argv[2];
for (const [name, c] of Object.entries(FILES)) {
  if (only && only !== name) continue;
  const url = new URL(`./${name}.mjs`, import.meta.url);
  if (!existsSync(url)) { console.log(`– ${name}: aún no existe`); if (only) fail++; continue; }
  const m = await import(url);
  const R = RULES[c.lv], errs = [], warns = [];
  if (m.COURSE_REF !== `course-${c.ref}`) errs.push(`COURSE_REF debe ser course-${c.ref}`);
  if (m.ID_PREFIX !== c.prefix) errs.push(`ID_PREFIX debe ser ${c.prefix}`);
  if (m.lessons.length !== 8) errs.push(`${m.lessons.length} lecciones, deben ser 8`);
  const pos = [0, 0, 0, 0];
  m.lessons.forEach((l, i) => {
    const bad = (t) => errs.push(`${l.slug}: ${t}`), warn = (t) => warns.push(`${l.slug}: ${t}`);
    const p = l.practice;
    for (const f of ["title", "h1", "description", "intro", "duration", "metaDescription", "imageAlt", "imageScene"]) if (!l[f]?.trim()) bad(`falta ${f}`);
    if (!/^[a-z0-9-]+$/.test(l.slug)) bad("slug no válido");
    if (!(l.section ?? m.SECTION)) bad("falta section");
    if (l.order !== c.from + i) bad(`order ${l.order}, debe ser ${c.from + i}`);
    if (!!l.free !== (i === 0)) bad("solo la primera lección es free");
    if (l.metaDescription?.length > 160) bad(`metaDescription de ${l.metaDescription.length}`);
    for (const id of [`${c.prefix}-${l.slug}`, p.key]) { if (seen.has(id)) bad(`${id} repetido en ${seen.get(id)}`); seen.set(id, name); }
    if (l.vocabulary.length !== R.vocab) bad(`${l.vocabulary.length} palabras, deben ser ${R.vocab}`);
    if (l.keyPhrases.length !== R.phrases) bad(`${l.keyPhrases.length} frases, deben ser ${R.phrases}`);
    for (const v of l.vocabulary) { if (!v.term || !v.definition || !v.example) bad("vocabulario incompleto"); else if (words(v.example) > R.example) bad(`ejemplo de ${words(v.example)} palabras: ${v.example}`); }
    if (c.lv === "A2") for (const v of l.vocabulary) if (!/Ejemplo: «/.test(v.definition)) bad(`falta el ejemplo traducido en «${v.term}»`);
    for (const k of l.keyPhrases) { if (!k.phrase || !k.translation || !k.context) bad("frase incompleta"); else { if (words(k.phrase) > R.phrase) bad(`frase de ${words(k.phrase)} palabras: ${k.phrase}`); if (c.lv === "B2" && k.phrase === k.translation) bad(`translation repite la frase: ${k.phrase}`); } }
    if (l.exercise.questions.length !== 5) bad("el ejercicio lleva 5 preguntas");
    for (const q of l.exercise.questions) { if (q.options.length < 3 || q.options.length > 4 || !(q.correct in q.options)) bad(`pregunta mal: ${q.question}`); else pos[q.correct]++; if (new Set(q.options).size !== q.options.length) bad(`opciones repetidas: ${q.question}`); }
    for (const f of ["key", "title", "brief", "mission", "characterName", "characterRole", "voiceId", "firstMessage", "persona", "scenario", "learnerGoal", "behaviour"]) if (!String(p[f] ?? "").trim()) bad(`práctica: falta ${f}`);
    if (!/^police-/.test(p.key)) bad("practice.key empieza por police-");
    if (!VOICES.has(p.voiceId)) bad(`voz fuera de la lista: ${p.voiceId}`);
    if (p.mustUse.length !== R.must) bad(`mustUse: ${p.mustUse.length}, deben ser ${R.must}`);
    for (const u of p.mustUse) if (!l.keyPhrases.some((k) => k.phrase.includes(u.replace(/[.?!]$/, "")))) bad(`mustUse que no está en las frases clave: ${u}`);
    if (p.skillCriteria.length < 4 || p.skillCriteria.length > 7) bad("skillCriteria: de 4 a 7");
    if (p.steps?.length !== p.skillCriteria.length) bad(`${p.steps?.length ?? 0} pasos para ${p.skillCriteria.length} criterios`);
    for (const s of p.steps ?? []) if (words(s) > 12) bad(`paso largo: ${s}`);
    if (p.notes?.length !== p.steps?.length) bad(`${p.notes?.length ?? 0} fichas para ${p.steps?.length ?? 0} pasos`);
    (p.notes ?? []).forEach((facts, j) => { if (!facts.length || facts.length > 4) bad(`paso ${j + 1}: de 1 a 4 datos`); for (const [lab, en, es] of facts) { if (!lab || !en) bad(`paso ${j + 1}: dato incompleto`); else if (words(en) > 12) bad(`paso ${j + 1}: «${en}» pasa de 12 palabras`); if (c.lv === "B2" && es) bad(`paso ${j + 1}: en B2 no hay significado en español`); } });
    if (!(p.stance?.length >= 2 && p.stance.length <= 3) || p.stance.some(([a, b]) => !a || !b)) bad("stance: de 2 a 3");
    const texts = [];
    (function walk(o, path) { if (typeof o === "string") texts.push([path, o]); else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) walk(v, path ? `${path}.${k}` : k); })(l, "");
    for (const [path, t] of texts) {
      if (t.includes("—")) bad(`raya larga en ${path}`);
      if (/illegal (im)?migrant|inmigrantes? ilegal/i.test(t)) bad(`«illegal» para personas en ${path}`);
      if (c.lv === "B2" && !/slug|key|voiceId/.test(path)) { const hit = t.match(SPANISH); if (hit) (/^(la|las|el|los|del)$/i.test(hit[0]) ? warn : bad)(`español en ${path}: «${hit[0]}» · ${t.slice(0, 70)}`); }
    }
  });
  if (Math.max(...pos) > 20) errs.push(`la respuesta correcta cae casi siempre en el mismo sitio: ${pos.join("/")}`);
  if (errs.length) fail++;
  console.log(`${errs.length ? "❌" : "✓"} ${name} (${c.lv}): ${m.lessons.length} lecciones, ${errs.length} errores, ${warns.length} avisos`);
  for (const e of errs) console.log("  - " + e);
  for (const w of warns) console.log("  ⚠ " + w);
}
process.exit(fail ? 1 : 0);
