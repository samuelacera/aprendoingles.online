/**
 * Sube a Sanity las chuletas de scripts/practice-sheets.data.mjs
 * (practice.notes y practice.stance).
 *
 *   node --env-file=.env.local scripts/practice-sheets.mjs [lessonId] [--publicar]
 *
 * Sin --publicar solo comprueba. Si se vuelve a sembrar un curso o un
 * escenario (se sobrescribe practice), hay que ejecutar este después, igual
 * que practice-steps.mjs.
 */
import { createClient } from "@sanity/client";
import { sheets } from "./practice-sheets.data.mjs";

const publish = process.argv.includes("--publicar");
const only = process.argv.slice(2).find((a) => !a.startsWith("--"));
const ids = only ? [only] : Object.keys(sheets);

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_TOKEN,
  useCdn: false,
});

const docs = await client.fetch(`*[_id in $ids]{ _id, "n": count(practice.steps) }`, { ids });
const errors = [];
for (const id of ids) {
  const s = sheets[id];
  const n = docs.find((d) => d._id === id)?.n;
  if (!s || !n) {
    errors.push(`${id}: no está en el archivo o no tiene pasos en Sanity`);
    continue;
  }
  if (s.notes.length !== n) errors.push(`${id}: ${s.notes.length} fichas para ${n} pasos`);
  if (s.stance.length < 2 || s.stance.length > 3) errors.push(`${id}: stance debe tener 2 o 3`);
  if (s.stance.some(([l, t]) => !l || !t)) errors.push(`${id}: stance incompleta`);
  s.notes.forEach((facts, i) => {
    if (facts.length > 4) errors.push(`${id}, paso ${i + 1}: más de 4 datos no se leen hablando`);
    for (const [label, en] of facts) {
      if (!label || !en) errors.push(`${id}, paso ${i + 1}: dato incompleto`);
      else if (en.split(/\s+/).length > 12) errors.push(`${id}, paso ${i + 1}: «${en}» pasa de 12 palabras`);
    }
  });
}
if (errors.length) {
  console.error("❌ Errores:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`✓ ${ids.length} chuletas válidas`);

if (publish) {
  const tx = client.transaction();
  for (const id of ids) {
    const { stance, notes } = sheets[id];
    tx.patch(id, (p) =>
      p.set({
        "practice.stance": stance.map(([label, text], i) => ({ _key: `s${i}`, _type: "stanceItem", label, text })),
        "practice.notes": notes.map((facts, i) => ({
          _key: `n${i}`,
          _type: "stepNote",
          facts: facts.map(([label, en, es], j) => ({ _key: `f${j}`, _type: "fact", label, en, ...(es && { es }) })),
        })),
      }),
    );
  }
  await tx.commit();
  console.log("Chuletas guardadas en Sanity.");
}
