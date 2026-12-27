import { PAYMENTS_SOON, canPay } from "@/lib/stripe";
import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import {
  MAX_OPEN_REQUESTS,
  REQUEST_LEVELS,
  REQUEST_PRICE_EUR,
  createCheckout,
} from "@/lib/course-requests";
import { requestMode, sendLead, tooMany } from "@/lib/course-leads";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCourseBySlug, getCourseLessons } from "@/sanity/queries";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

const IN_PROGRESS = ["authorized", "in_production"];
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * POST /api/v1/course-requests  { courseSlug, level, role, needs, accepted | email }
 *
 * Without payments (lib/course-leads.ts): emails the request to the team, no
 * account needed. With payments: saves the order and returns the Stripe Checkout URL. The order only counts
 * once the webhook confirms the hold on the card.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const mode = requestMode();
    if (!mode) return apiError("not_found", "Ahora mismo no se pueden pedir cursos.");

    const body = await request.json().catch(() => null);
    const courseSlug = text(body?.courseSlug, 100);
    const role = text(body?.role, 120);
    const needs = text(body?.needs, 800);
    const level = REQUEST_LEVELS.find((l) => l === body?.level);

    if (!level || role.length < 2 || needs.length < 10) {
      return apiError("bad_request", "Cuéntanos tu puesto, tu nivel y para qué necesitas el inglés.");
    }

    const email = text(body?.email, 200);
    if (mode === "email") {
      if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
        return apiError("bad_request", "Revisa tu email: lo necesitamos para responderte.");
      }
      // Hidden field: only bots fill it in. Answer as if it had worked.
      if (text(body?.website, 200)) return apiOk({ sent: true }, { status: 201 });
    }

    const user = mode === "pay" ? await getApiUser(request) : null;
    if (mode === "pay") {
      if (!user) return apiError("unauthorized", "Inicia sesión para pedir tu curso.");
      if (!canPay(user.email)) return apiError("forbidden", PAYMENTS_SOON);
      if (body?.accepted !== true) return apiError("bad_request", "Falta aceptar cómo funciona el pedido.");
    }

    const [course, lessons] = await Promise.all([getCourseBySlug(courseSlug), getCourseLessons(courseSlug)]);
    if (!course) return apiError("not_found", "Curso no encontrado.");
    if (lessons.length > 0) return apiError("conflict", "Este curso ya está disponible. Recarga la página.");

    if (!user) {
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
      if (tooMany(ip)) return apiError("conflict", "Has enviado varias solicitudes seguidas. Prueba en un rato.");
      await sendLead({ email, courseSlug, courseName: course.h1, level, role, needs });
      return apiOk({ sent: true }, { status: 201 });
    }

    const admin = createAdminClient();
    const [mine, open] = await Promise.all([
      admin
        .from("course_requests")
        .select("id")
        .eq("user_id", user.id)
        .eq("course_slug", courseSlug)
        .in("status", IN_PROGRESS)
        .limit(1),
      admin.from("course_requests").select("id").in("status", IN_PROGRESS).limit(MAX_OPEN_REQUESTS),
    ]);
    if (mine.error || open.error) throw mine.error ?? open.error;
    if (mine.data.length) return apiError("conflict", "Ya tienes este curso pedido. Lo estamos preparando.");
    if (open.data.length >= MAX_OPEN_REQUESTS) {
      return apiError("conflict", "Ahora mismo tenemos el cupo de pedidos completo. Prueba en un par de días.");
    }

    const { data: row, error } = await admin
      .from("course_requests")
      .insert({
        user_id: user.id,
        course_slug: courseSlug,
        level,
        role,
        needs,
        price_cents: REQUEST_PRICE_EUR * 100,
      })
      .select("id")
      .single();
    if (error) throw error;

    const checkout = await createCheckout({
      requestId: row.id,
      courseSlug,
      courseName: `${course.h1} a medida (${level})`,
      email: user.email,
      origin: new URL(request.url).origin,
    });
    const { error: linkError } = await admin
      .from("course_requests")
      .update({ stripe_session_id: checkout.id })
      .eq("id", row.id);
    if (linkError) throw linkError;

    return apiOk({ url: checkout.url }, { status: 201 });
  });
}
