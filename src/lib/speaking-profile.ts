import type { User } from "@supabase/supabase-js";
import { grantsAccess } from "@/lib/access";
import { courseLevel, isTooHard, levelLabel, type Cefr } from "@/lib/course-levels";
import { EVALUATOR_MODEL } from "@/lib/practice-eval";
import { practiceHref } from "@/lib/practice-report";
import { analyseSpeaking } from "@/lib/speaking-analysis";
import {
  MIN_PRACTICES,
  MIN_PRACTICE_WORDS,
  REFRESH_EVERY,
  speakingLevel,
  wordsPerTurn,
  type Analysis,
  type EnglishKey,
  type Practice,
} from "@/lib/speaking-report";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPracticeLessons } from "@/sanity/queries";

/**
 * «Tu inglés» (/mi-cuenta/ingles): the numbers are worked out from
 * practice_sessions on each visit; the words are Claude's and are stored in
 * speaking_profiles, and written again every few practices (each analysis
 * reads a dozen conversations: it isn't free).
 *
 * Server-only.
 */

/** Practices Claude reads whole. The numbers use all of them. */
const READ = 12;
/** A pending analysis older than this died halfway. */
const LOCK_MS = 3 * 60 * 1000;

type Turn = { role: "user" | "agent"; text: string | null };
interface Row {
  id: string;
  course_slug: string;
  lesson_slug: string;
  started_at: string;
  guided: boolean | null;
  cefr_estimate: Cefr | null;
  scores: Record<EnglishKey, number> | null;
  corrections: { said: string; better: string }[] | null;
  transcript: Turn[] | null;
}

const said = (t: Turn) => !!t.text?.trim() && t.text.trim() !== "...";

async function loadPractices(userId: string) {
  const admin = createAdminClient();
  const [{ data, error }, lessons] = await Promise.all([
    admin
      .from("practice_sessions")
      .select(
        "id, course_slug, lesson_slug, started_at, guided, cefr_estimate, scores, corrections:feedback->corrections, transcript",
      )
      .eq("user_id", userId)
      .eq("status", "evaluated")
      .not("scores", "is", null)
      .not("cefr_estimate", "is", null)
      .order("started_at", { ascending: false })
      .limit(100),
    getPracticeLessons(),
  ]);
  if (error) throw error;

  const titles = new Map(lessons.map((l) => [`${l.courseSlug}/${l.slug}`, l.practiceTitle || l.title]));
  const rows = (data as unknown as Row[]).reverse();
  const practices: (Practice & { row: Row })[] = [];
  for (const row of rows) {
    const mine = (row.transcript ?? []).filter((t) => t.role === "user" && said(t));
    const words = mine.reduce((n, t) => n + t.text!.trim().split(/\s+/).length, 0);
    if (words < MIN_PRACTICE_WORDS) continue;
    practices.push({
      id: row.id,
      date: row.started_at,
      title: titles.get(`${row.course_slug}/${row.lesson_slug}`) ?? "Práctica",
      guided: row.guided === true,
      cefr: row.cefr_estimate!,
      scores: row.scores!,
      words,
      turns: mine.length,
      row,
    });
  }
  return { practices, lessons };
}

export interface SpeakingProfile {
  practices: Practice[];
  analysis: Analysis | null;
  /** When the analysis was written. */
  analysedAt: string | null;
  /** Practices since then. */
  newPractices: number;
  /** Time to write it (again). */
  stale: boolean;
}

/** The newest analysis against today's practices. */
async function loadAnalysis(userId: string, practices: Practice[]) {
  const { data, error } = await createAdminClient()
    .from("speaking_profiles")
    .select("last_session_id, level, analysis, created_at")
    .eq("user_id", userId)
    .eq("status", "ready")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  const newPractices = practices.length - 1 - practices.findIndex((p) => p.id === data?.last_session_id);
  return {
    analysis: (data?.analysis as Analysis | undefined) ?? null,
    analysedAt: (data?.created_at as string | undefined) ?? null,
    newPractices,
    stale:
      practices.length >= MIN_PRACTICES &&
      newPractices > 0 &&
      (!data || newPractices >= REFRESH_EVERY || data.level !== speakingLevel(practices)!.level),
  };
}

export async function getSpeakingProfile(userId: string): Promise<SpeakingProfile> {
  const { practices } = await loadPractices(userId);
  return {
    // The transcripts stay on the server.
    practices: practices.map((p) => ({
      id: p.id,
      date: p.date,
      title: p.title,
      guided: p.guided,
      cefr: p.cefr,
      scores: p.scores,
      words: p.words,
      turns: p.turns,
    })),
    ...(await loadAnalysis(userId, practices)),
  };
}

/** Just the numbers, for the card in /mi-cuenta. */
export async function getSpeakingSummary(userId: string) {
  const { practices } = await loadPractices(userId);
  return { count: practices.length, level: practices.length >= MIN_PRACTICES ? speakingLevel(practices)!.level : null };
}

/** What Claude needs to know about this learner; null = not enough practice. */
export async function buildAnalysisInput(user: User) {
  const { practices, lessons } = await loadPractices(user.id);
  if (practices.length < MIN_PRACTICES) return null;
  const { level, next } = speakingLevel(practices)!;

  const admin = createAdminClient();
  const [sub, enrolled] = await Promise.all([
    admin.from("subscriptions").select("status, current_period_end").eq("user_id", user.id).maybeSingle(),
    admin.from("enrollments").select("course_slug, expires_at").eq("user_id", user.id).eq("active", true),
  ]);
  if (sub.error ?? enrolled.error) throw sub.error ?? enrolled.error;
  const all = grantsAccess(sub.data);
  const mine = new Set(
    enrolled.data!
      .filter((e) => !e.expires_at || new Date(e.expires_at).getTime() > Date.now())
      .map((e) => e.course_slug),
  );

  const recent = practices.slice(-READ);
  return {
    practices,
    last: practices.at(-1)!.id,
    count: practices.length,
    input: {
      level,
      nextLevel: next,
      wordsPerTurn: wordsPerTurn(recent),
      practices: recent.map(({ row, ...p }) => ({
        id: p.id,
        date: p.date,
        title: p.title,
        guided: p.guided,
        cefr: p.cefr,
        scores: {
          fluency: p.scores.fluency,
          grammar: p.scores.grammar,
          vocabulary: p.scores.vocabulary,
          clarity: p.scores.clarity,
        },
        corrections: row.corrections ?? [],
        transcript: row.transcript!.filter(said).map((t) => ({ role: t.role, text: t.text!.trim() })),
      })),
      lessons: lessons
        .filter((l) => (all || l.free || mine.has(l.courseSlug)) && courseLevel(l.courseSlug) && !isTooHard(l.courseSlug, level))
        .map((l) => ({
          href: practiceHref(l.courseSlug, l.slug),
          title: l.title,
          course: l.course,
          level: levelLabel(l.courseSlug)!,
          times: practices.filter((p) => p.row.course_slug === l.courseSlug && p.row.lesson_slug === l.slug).length,
        })),
    },
  };
}

/**
 * Brings the analysis up to date. "wait" = somebody else is writing it.
 * Safe to call as often as you like: it is only paid for when it's due.
 */
export async function refreshSpeakingProfile(user: User): Promise<"ready" | "wait" | "not_enough"> {
  const built = await buildAnalysisInput(user);
  if (!built) return "not_enough";
  if (!(await loadAnalysis(user.id, built.practices)).stale) return "ready";

  const table = () => createAdminClient().from("speaking_profiles");
  const key = { user_id: user.id, last_session_id: built.last };
  const { data: row, error } = await table().select("status, created_at").match(key).maybeSingle();
  if (error) throw error;
  if (row?.status === "ready") return "ready";
  if (row) {
    if (Date.now() - new Date(row.created_at).getTime() < LOCK_MS) return "wait";
    // Only one of the callers that see it dead deletes that very row.
    const { data: gone } = await table().delete().match({ ...key, status: "pending", created_at: row.created_at }).select("id");
    if (!gone?.length) return "wait";
  }

  const { data: lock, error: lockError } = await table()
    .insert({ ...key, sessions_count: built.count, level: built.input.level })
    .select("id")
    .single();
  if (lockError?.code === "23505") return "wait";
  if (lockError) throw lockError;

  try {
    const analysis = await analyseSpeaking(built.input);
    const { error: saveError } = await table()
      .update({ status: "ready", analysis, model: EVALUATOR_MODEL, created_at: new Date().toISOString() })
      .eq("id", lock.id);
    if (saveError) throw saveError;
    return "ready";
  } catch (e) {
    await table().delete().eq("id", lock.id); // so the next visit can try again
    throw e;
  }
}
