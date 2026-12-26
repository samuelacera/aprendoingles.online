import { PAYMENTS_SOON, canPay } from "@/lib/stripe";
import { getApiUser } from "@/lib/api/auth";
import { apiError, apiOk, apiOptions, guard } from "@/lib/api/response";
import {
  MAX_OPEN_REQUESTS,
  REQUEST_LEVELS,
  REQUEST_PRICE_EUR,
  createCheckout,
  requestsOpen,
} from "@/lib/course-requests";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCourseBySlug, getCourseLessons } from "@/sanity/queries";

export const dynamic = "force-dynamic";
export const OPTIONS = apiOptions;

const IN_PROGRESS = ["authorized", "in_production"];
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * POST /api/v1/course-requests  { courseSlug, level, role, needs, accepted }
 *
 * Saves the order and returns the Stripe Checkout URL. The order only counts
 * once the webhook confirms the hold on the card.
 */
export async function POST(request: Request) {
  return guard(async () => {
    const user = await getApiUser(request);
    if (!user) return apiError("unauthorized", "Inicia sesión para pedir tu curso.");

    const body = await request.json().catch(() => null);
    const courseSlug = text(body?.courseSlug, 100);
    const role = text(body?.role, 120);
    const needs = text(body?.needs, 800);
    const level = REQUEST_LEVELS.find((l) => l === body?.level);

    if (!requestsOpen()) return apiError("not_found", "Ahora mismo no se pueden pedir cursos.");
    if (!canPay(user.email)) return apiError("forbidden", PAYMENTS_SOON);
    if (!level || role.length < 2 || needs.length < 10) {
      return apiError("bad_request", "Cuéntanos tu puesto, tu nivel y para qué necesitas el inglés.");
    }
    if (body?.accepted !== true) return apiError("bad_request", "Falta aceptar cómo funciona el pedido.");

    const [course, lessons] = await Promise.all([getCourseBySlug(courseSlug), getCourseLessons(courseSlug)]);
    if (!course) return apiError("not_found", "Curso no encontrado.");
    if (lessons.length > 0) return apiError("conflict", "Este curso ya está disponible. Recarga la página.");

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
