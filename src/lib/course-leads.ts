import { REQUEST_PRICE_EUR, requestsOpen } from "@/lib/course-requests";
import { testPayments } from "@/lib/stripe";

/**
 * Ordering a course without paying: the request reaches the team by email and
 * they answer the learner. Used until payments are live. The address lives in
 * COURSE_REQUESTS_EMAIL because this repository is public.
 */
export const leadsOpen = () => !!process.env.RESEND_API_KEY && !!process.env.COURSE_REQUESTS_EMAIL;

/**
 * "pay": card hold in Stripe. "email": request without payment. While Stripe
 * runs on test keys in production, the public gets the email form.
 */
export function requestMode(): "pay" | "email" | null {
  if (requestsOpen() && !testPayments()) return "pay";
  return leadsOpen() ? "email" : null;
}

/** Throws if the email isn't accepted: it is the only copy of the request. */
export async function sendLead(lead: {
  email: string;
  courseName: string;
  courseSlug: string;
  level: string;
  role: string;
  needs: string;
}) {
  await sendTeamEmail({
    replyTo: lead.email,
    subject: `Solicitud de curso: ${lead.courseName} (${lead.level})`,
    text: [
      `Curso: ${lead.courseName}`,
      `Nivel: ${lead.level}`,
      `Email: ${lead.email}`,
      `A qué se dedica: ${lead.role}`,
      "",
      "Para qué necesita el inglés:",
      lead.needs,
      "",
      `Precio que ha visto: ${REQUEST_PRICE_EUR} €. No ha pagado nada.`,
      `Página: https://aprendoingles.online/cursos/${lead.courseSlug}`,
      "",
      "Responde a este correo y le llegará directamente.",
    ].join("\n"),
  });
}

/** Email to the team's inbox. Throws if it isn't accepted. */
export async function sendTeamEmail(mail: { subject: string; text: string; replyTo?: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      // Resend's own sender works without DNS, but only towards the account owner.
      from: process.env.RESEND_FROM || "aprendoinglés <onboarding@resend.dev>",
      to: [process.env.COURSE_REQUESTS_EMAIL],
      ...(mail.replyTo && { reply_to: mail.replyTo }),
      subject: mail.subject,
      text: mail.text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const HOUR = 3_600_000;
const MAX_PER_HOUR = 5;
const recent = new Map<string, number[]>();

/** Best effort, per server instance: stops one visitor from flooding the inbox. */
export function tooMany(ip: string, max = MAX_PER_HOUR) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (times.length >= max) return true;
  recent.set(ip, [...times, now]);
  return false;
}
