/**
 * Respuestas de las pruebas de usuario (/tu-opinion).
 *
 *   node --env-file=.env.local scripts/opiniones.mjs              una persona detrás de otra
 *   node --env-file=.env.local scripts/opiniones.mjs --preguntas  agrupadas por pregunta
 */
import { createClient } from "@supabase/supabase-js";

const env = process.env;
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const { data, error } = await db.from("user_feedback").select("*").order("created_at");
if (error) {
  console.error("✗ " + error.message);
  process.exit(1);
}
const who = (r, i) => r.answers.find((a) => a.id === "name")?.answer ?? `Persona ${i + 1}`;
console.log(`${data.length} respuestas`);

if (process.argv.includes("--preguntas")) {
  const byQuestion = new Map();
  data.forEach((r, i) =>
    r.answers.forEach((a) => byQuestion.set(a.question, [...(byQuestion.get(a.question) ?? []), `  ${who(r, i)}: ${a.answer}`])),
  );
  for (const [q, lines] of byQuestion) console.log(`\n${q}\n${lines.join("\n")}`);
} else {
  data.forEach((r, i) => {
    console.log(`\n── ${who(r, i)} · ${new Date(r.created_at).toLocaleString("es-ES", { timeZone: "Europe/Madrid" })}`);
    for (const a of r.answers) console.log(`${a.question}\n  ${a.answer}`);
  });
}
