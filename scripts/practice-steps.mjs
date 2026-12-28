/**
 * Pasos de la llamada (practice.steps): la lista corta en español que el alumno
 * ve mientras habla. Un paso por criterio de skillCriteria y en el mismo orden.
 *
 *   node --env-file=.env.local scripts/practice-steps.mjs [archivo] [--publicar]
 *
 * Sin --publicar solo comprueba. Si se vuelve a sembrar un curso con su script
 * (createOrReplace), hay que ejecutar este después.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@sanity/client";

const publish = process.argv.includes("--publicar");
const file = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? new URL("./practice-steps.data.txt", import.meta.url);

const all = {};
let id;
for (const raw of readFileSync(file, "utf8").split("\n")) {
  const line = raw.trim();
  if (line.startsWith("# ")) all[(id = line.slice(2))] = [];
  else if (line) all[id].push(line);
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_TOKEN,
  useCdn: false,
});

const docs = await client.fetch(`*[_id in $ids]{ _id, "n": count(practice.skillCriteria) }`, { ids: Object.keys(all) });
const bad = Object.keys(all).filter((k) => docs.find((d) => d._id === k)?.n !== all[k].length);
if (bad.length) throw new Error(`No casan con skillCriteria: ${bad.join(", ")}`);
console.log(`${docs.length} lecciones casan con sus criterios.`);

if (publish) {
  const tx = client.transaction();
  for (const [k, steps] of Object.entries(all)) tx.patch(k, (p) => p.set({ "practice.steps": steps }));
  await tx.commit();
  console.log("Pasos guardados en Sanity.");
}
