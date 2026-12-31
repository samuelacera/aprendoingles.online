import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { grantsAccess, type CourseAccess } from "@/lib/access";
import { getSubscription } from "@/lib/billing";
import { MAX_CALL_SECONDS, findConversation, getConversation } from "@/lib/practice";
import { FREE_CALLS, PRO_MINUTES } from "@/lib/plans";

/**
 * How much voice practice a learner has left. Every call costs us money, so
 * this is checked on the server before each one. The first game of an
 * experience is a gift: its calls (`gifted`) never count here.
 *
 *   team  no monthly limit (accounts of the team), only the daily one
 *   pro   PRO_MINUTES a month, then the extra minutes they own
 *   pack  no plan, but minutes that came with a course (interview pack)
 *   free  FREE_CALLS trial calls, once in the life of the account
 */
export interface PracticeUsage {
  plan: "free" | "pack" | "pro" | "team";
  /** Seconds left; null = no limit. */
  remaining: number | null;
  /** Pro only. */
  monthly?: { included: number; used: number; resetsAt: string };
  extra?: number;
  /** Free only: trial calls left. */
  trialLeft?: number;
  /** What the learner has to do before calling; null = ready. */
  needs: "pro" | "topup" | null;
}

/** Pro can start a call with this left, and always gets to finish it. */
const MIN_SECONDS_TO_CALL = 60;
/** A trial call cut short before this isn't spent (it dropped, wrong lesson)… */
const MIN_SECONDS_TO_SPEND_TRIAL = 30;
/** …but only this many times: short calls cost money too. */
const FORGIVEN_TRIALS = 2;
/**
 * Trial calls stop for the day when the whole site reaches this many calls in
 * 24 hours. The agent has a cap of 100: the rest is for those who pay, and it
 * limits what a flood of free accounts can cost.
 */
const TRIALS_STOP_AT = 50;
/** After this a call can't still be open: it was abandoned. */
const ABANDONED_AFTER_MS = (MAX_CALL_SECONDS + 60) * 1000;

/** Start and end of the plan month that contains `now`, counted from `anchor`. */
export function planMonth(anchor: Date, now: Date) {
  const at = (n: number) => {
    const d = new Date(anchor);
    d.setUTCDate(1);
    d.setUTCMonth(anchor.getUTCMonth() + n);
    const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(Math.min(anchor.getUTCDate(), last));
    return d;
  };
  let n =
    (now.getUTCFullYear() - anchor.getUTCFullYear()) * 12 + now.getUTCMonth() - anchor.getUTCMonth();
  if (at(n) > now) n--;
  return { start: at(n), end: at(n + 1) };
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** `exceptSession`: leave a call out of the count (the one being closed). */
export async function getPracticeUsage(user: User, exceptSession?: string): Promise<PracticeUsage> {
  const admin = createAdminClient();
  const sub = await getSubscription(user.id);

  if (sub && grantsAccess(sub)) {
    if (sub.entitlement === "team") return { plan: "team", remaining: null, needs: null };

    const month = planMonth(new Date(sub.current_period_start ?? user.created_at), new Date());
    const [calls, credits, paidWithExtra] = await Promise.all([
      admin
        .from("practice_sessions")
        .select("id, duration_seconds, topup_seconds")
        .eq("user_id", user.id)
        .eq("gifted", false)
        .neq("status", "failed")
        .gte("started_at", month.start.toISOString()),
      admin.from("practice_credits").select("seconds").eq("user_id", user.id),
      admin.from("practice_sessions").select("id, topup_seconds").eq("user_id", user.id).gt("topup_seconds", 0),
    ]);
    const error = calls.error ?? credits.error ?? paidWithExtra.error;
    if (error) throw error;

    const included = PRO_MINUTES * 60;
    // A call without duration is still open: count it whole meanwhile.
    const used = sum(
      calls.data!
        .filter((c) => c.id !== exceptSession)
        .map((c) => (c.duration_seconds ?? MAX_CALL_SECONDS) - c.topup_seconds),
    );
    const extra = Math.max(
      0,
      sum(credits.data!.map((c) => c.seconds)) -
        sum(paidWithExtra.data!.filter((c) => c.id !== exceptSession).map((c) => c.topup_seconds)),
    );
    const remaining = Math.max(0, included - used) + extra;
    return {
      plan: "pro",
      remaining,
      monthly: { included, used: Math.min(used, included), resetsAt: month.end.toISOString() },
      extra,
      needs: remaining >= MIN_SECONDS_TO_CALL ? null : "topup",
    };
  }

  const pack = await packSeconds(user.id, exceptSession);
  if (pack >= MIN_SECONDS_TO_CALL) return { plan: "pack", remaining: pack, extra: pack, needs: null };

  const { data: calls, error } = await admin
    .from("practice_sessions")
    .select("id, duration_seconds")
    .eq("user_id", user.id)
    .eq("gifted", false)
    .neq("status", "failed");
  if (error) throw error;
  const others = calls.filter((c) => c.id !== exceptSession);
  // A call without duration is still open: it counts.
  const real = others.filter((c) => (c.duration_seconds ?? MAX_CALL_SECONDS) >= MIN_SECONDS_TO_SPEND_TRIAL).length;
  const trialLeft = Math.max(0, FREE_CALLS - Math.max(real, others.length - FORGIVEN_TRIALS));
  return { plan: "free", remaining: trialLeft * MAX_CALL_SECONDS, trialLeft, needs: trialLeft ? null : "pro" };
}

/**
 * Same, for the screens: a call that never connected would hide the button,
 * and without the button nothing would ever settle it.
 */
export async function getSettledUsage(user: User) {
  const usage = await getPracticeUsage(user);
  if (!usage.needs) return usage;
  await settleAbandonedCalls(user);
  return getPracticeUsage(user);
}

/** The site has had too many calls in the last 24 hours to give more away. */
export async function trialsFullToday() {
  const { count, error } = await createAdminClient()
    .from("practice_sessions")
    .select("id", { count: "exact", head: true })
    // Games have their own agents, with their own caps (lib/experiences).
    .is("game_id", null)
    .neq("status", "failed")
    .gte("started_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
  if (error) throw error;
  return (count ?? 0) >= TRIALS_STOP_AT;
}

/**
 * Whether this learner has calls: a plan (whatever the minutes left) or a
 * trial call still to use. A private course is by invitation and brings its own calls.
 */
export async function canPractice(user: User, access: CourseAccess) {
  if (isInvited(access)) return true;
  const { plan, needs } = await getSettledUsage(user);
  return plan !== "free" || !needs;
}

/** In a private course by its list of emails: its calls don't use up any plan. */
export const isInvited = (a: CourseAccess) => a.hasFullAccess && !a.hasSubscription && !a.isEnrolled;

/**
 * Minutes that came with a course and work without a plan. Top-ups don't:
 * they need Pro, so what was already used is taken from them first.
 */
async function packSeconds(userId: string, exceptSession?: string) {
  const admin = createAdminClient();
  const { data: credits, error } = await admin.from("practice_credits").select("seconds, source").eq("user_id", userId);
  if (error) throw error;
  const fromCourses = sum(credits.filter((c) => c.source === "course").map((c) => c.seconds));
  if (!fromCourses) return 0;

  const { data: calls, error: callsError } = await admin
    .from("practice_sessions")
    .select("id, duration_seconds, topup_seconds")
    .eq("user_id", userId)
    .eq("gifted", false)
    .neq("status", "failed")
    .or("topup_seconds.gt.0,duration_seconds.is.null");
  if (callsError) throw callsError;
  // A call without duration is still open: count it whole meanwhile.
  const used = sum(
    calls
      .filter((c) => c.id !== exceptSession)
      .map((c) => (c.duration_seconds === null ? MAX_CALL_SECONDS : c.topup_seconds)),
  );
  return Math.max(0, Math.min(fromCourses, sum(credits.map((c) => c.seconds)) - used));
}

/** Seconds of this call that come out of the learner's extra minutes. */
export async function extraSecondsFor(user: User, sessionId: string, duration: number) {
  const usage = await getPracticeUsage(user, sessionId);
  if (usage.plan === "pack") return Math.min(usage.extra!, duration);
  if (usage.plan !== "pro") return 0;
  const monthlyLeft = usage.monthly!.included - usage.monthly!.used;
  return Math.min(usage.extra!, Math.max(0, duration - monthlyLeft));
}

/**
 * Closes the calls the learner never closed (closed the tab, lost the
 * connection), with the real duration that ElevenLabs has. Without this,
 * leaving before the report would make calls free.
 */
export async function settleAbandonedCalls(user: User) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("practice_sessions")
    .select("id, started_at, elevenlabs_conversation_id, agent_id, gifted")
    .eq("user_id", user.id)
    .in("status", ["started", "connected", "ended"])
    .is("duration_seconds", null)
    .lt("started_at", new Date(Date.now() - ABANDONED_AFTER_MS).toISOString())
    .limit(10);
  if (error) throw error;

  // One by one: each call needs to know what the previous one used.
  for (const s of data) {
    try {
      const id = s.elevenlabs_conversation_id ?? (await findConversation(s.id, new Date(s.started_at), s.agent_id ?? undefined));
      if (!id) {
        // It never connected: nothing was spent.
        await admin.from("practice_sessions").update({ status: "failed" }).eq("id", s.id);
        continue;
      }
      const conversation = await getConversation(id);
      if (conversation.status !== "done" && conversation.status !== "failed") continue;
      const duration = Math.round(conversation.metadata?.call_duration_secs ?? 0);
      const extra = s.gifted ? 0 : await extraSecondsFor(user, s.id, duration);
      const { error: saveError } = await admin
        .from("practice_sessions")
        .update({
          elevenlabs_conversation_id: id,
          duration_seconds: duration,
          topup_seconds: extra,
          status: conversation.status === "failed" ? "failed" : "connected",
        })
        .eq("id", s.id);
      if (saveError) throw saveError;
    } catch (e) {
      // It keeps counting as a whole call until it can be settled.
      console.error("[practice] no se pudo cerrar la llamada", s.id, e);
    }
  }
}
