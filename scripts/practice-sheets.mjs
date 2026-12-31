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
import { sheetErrors, toNotes, toStance } from "./practice-sheet-format.mjs";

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
  for (const e of sheetErrors(s, n)) errors.push(`${id}: ${e}`);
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
        "practice.stance": toStance(stance),
        "practice.notes": toNotes(notes),
      }),
    );
  }
  await tx.commit();
  console.log("Chuletas guardadas en Sanity.");
}
