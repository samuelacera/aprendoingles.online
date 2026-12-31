import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import { leadsOpen, sendTeamEmail, tooMany } from "@/lib/course-leads";
import { createAdminClient } from "@/lib/supabase/admin";
import { STEPS, answerText, isAsked, missing, type Answers, type SavedAnswer } from "@/lib/user-test";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

const QUESTIONS = STEPS.flatMap((s) => s.questions);
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * POST /api/v1/feedback  { id, answers, website }
 *
 * Questionnaire of the user tests (/tu-opinion), no account needed. Stored in
 * user_feedback and emailed to the team: it only fails if both do, so an
 * answer is never lost. `id` comes from the form: retrying doesn't duplicate.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const body = await request.json().catch(() => null);
    // Hidden field: only bots fill it in. Answer as if it had worked.
    if (body?.website) return apiOk({ sent: true }, { status: 201 });

    const id = body?.id;
    const input = body?.answers;
    if (typeof id !== "string" || !UUID.test(id) || !input || typeof input !== "object") {
      return apiError("bad_request", "No hemos podido leer tus respuestas. Recarga la página e inténtalo de nuevo.");
    }
    const answers = input as Answers;
    if (missing(QUESTIONS, answers).length) return apiError("bad_request", "Falta alguna respuesta obligatoria.");

    // Generous: a group may answer from the same wifi.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
    if (tooMany(`feedback:${ip}`, 30)) return apiError("conflict", "Hemos recibido muchas respuestas seguidas. Prueba en un rato.");

    const saved: SavedAnswer[] = QUESTIONS.filter((q) => isAsked(q, answers))
      .map((q) => ({ id: q.id, question: q.label, answer: answerText(q, answers[q.id]) }))
      .filter((a) => a.answer);

    const { error } = await createAdminClient().from("user_feedback").insert({ id, answers: saved });
    if (error?.code === "23505") return apiOk({ sent: true }, { status: 201 });
    if (error) console.error("[feedback] base de datos", error);

    const name = saved.find((a) => a.id === "name")?.answer.replace(/\s+/g, " ");
    const emailed =
      leadsOpen() &&
      (await sendTeamEmail({
        subject: `Prueba de usuario: ${name ?? "sin nombre"}`,
        text: saved.map((a) => `${a.question}\n${a.answer}`).join("\n\n"),
      }).then(
        () => true,
        (e) => {
          console.error("[feedback] email", e);
          return false;
        },
      ));

    if (error && !emailed) return apiError("server_error", "No se ha podido enviar. Inténtalo de nuevo en un momento.");
    return apiOk({ sent: true }, { status: 201 });
  });
}
