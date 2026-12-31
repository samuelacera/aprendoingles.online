import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import { sendTeamEmail, tooMany } from "@/lib/course-leads";
import { STEPS, answerText, isAsked, missing, type Answers } from "@/lib/user-test";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

const QUESTIONS = STEPS.flatMap((s) => s.questions);

/**
 * POST /api/v1/feedback  { answers, website }
 *
 * Questionnaire of the user tests (/tu-opinion), no account needed. Emailed to
 * the team and stored nowhere else: if the email fails, the form says so and
 * keeps the answers to try again.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const body = await request.json().catch(() => null);
    // Hidden field: only bots fill it in. Answer as if it had worked.
    if (body?.website) return apiOk({ sent: true }, { status: 201 });

    const input = body?.answers;
    if (!input || typeof input !== "object") {
      return apiError("bad_request", "No hemos podido leer tus respuestas. Recarga la página e inténtalo de nuevo.");
    }
    const answers = input as Answers;
    if (missing(QUESTIONS, answers).length) return apiError("bad_request", "Falta alguna respuesta obligatoria.");

    // Generous: a group may answer from the same wifi.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
    if (tooMany(`feedback:${ip}`, 30)) return apiError("conflict", "Hemos recibido muchas respuestas seguidas. Prueba en un rato.");

    const given = QUESTIONS.filter((q) => isAsked(q, answers))
      .map((q) => ({ id: q.id, question: q.label, answer: answerText(q, answers[q.id]) }))
      .filter((a) => a.answer);

    const name = given.find((a) => a.id === "name")?.answer.replace(/\s+/g, " ");
    await sendTeamEmail({
      subject: `Prueba de usuario: ${name ?? "sin nombre"}`,
      text: given.map((a) => `${a.question}\n${a.answer}`).join("\n\n"),
    });
    return apiOk({ sent: true }, { status: 201 });
  });
}
