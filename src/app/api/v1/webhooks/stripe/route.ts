import { NextResponse } from "next/server";
import { addInterviewPack, addTopup, syncSubscription } from "@/lib/billing";
import { dueDate, notifyTeam, validStripeSignature } from "@/lib/course-requests";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * POST /api/v1/webhooks/stripe
 *
 * Four kinds of purchase arrive here:
 *   Pro           customer.subscription.created / updated / deleted
 *   top-up        checkout.session.completed with metadata.kind = "topup"
 *   pack          the same, with metadata.kind = "pack"
 *   on demand     metadata.request_id: checkout.session.completed / expired
 *                 and payment_intent.canceled
 *
 * Every write is safe to repeat: Stripe can send an event more than once and
 * out of order. An error of ours answers 500 and Stripe retries.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "not configured" }, { status: 503 });

  const raw = await request.text();
  if (!validStripeSignature(raw, request.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(raw);
  const obj = event.data?.object ?? {};

  try {
    if (event.type.startsWith("customer.subscription.")) {
      await syncSubscription(obj.id);
    } else if (
      event.type === "checkout.session.completed" &&
      obj.metadata?.kind === "topup" &&
      obj.payment_status === "paid"
    ) {
      await addTopup(obj.metadata.user_id, obj.id);
    } else if (
      event.type === "checkout.session.completed" &&
      obj.metadata?.kind === "pack" &&
      obj.payment_status === "paid"
    ) {
      await addInterviewPack(obj.metadata.user_id, obj.id);
    }
  } catch (e) {
    console.error("[stripe]", event.type, e);
    return NextResponse.json({ error: "billing" }, { status: 500 });
  }

  const requestId = obj.metadata?.request_id;
  if (!requestId) return NextResponse.json({ received: true });

  const requests = () => createAdminClient().from("course_requests");
  let error = null;

  if (event.type === "checkout.session.completed") {
    const now = new Date();
    const result = await requests()
      .update({
        status: "authorized",
        stripe_payment_intent: obj.payment_intent,
        authorized_at: now.toISOString(),
        due_at: dueDate(now).toISOString(),
      })
      .eq("id", requestId)
      .eq("status", "pending_payment")
      .select("id, course_slug, level, due_at");
    error = result.error;
    if (result.data?.[0]) await notifyTeam(result.data[0]);
  } else if (event.type === "checkout.session.expired") {
    ({ error } = await requests().update({ status: "expired" }).eq("id", requestId).eq("status", "pending_payment"));
  } else if (event.type === "payment_intent.canceled") {
    ({ error } = await requests()
      .update({ status: "canceled" })
      .eq("id", requestId)
      .in("status", ["authorized", "in_production"]));
  }

  if (error) {
    console.error("[stripe]", event.type, error);
    return NextResponse.json({ error: "database" }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
