import { client } from "@/sanity/client";
import { fetchPrivateCourse } from "@/sanity/private";

/**
 * Voice practice: a ≤5-minute role-play call with ONE ElevenLabs agent
 * ("aprendoingles · Roleplay de lección") that plays the character of each
 * lesson. The scenario lives in Sanity (lesson.practice); the server reads
 * it here, so the agent and the evaluator always use the CMS version, never
 * what a client sends.
 *
 * Server-only: never import from a client component.
 *
 * Flow (all under /api/v1/practice):
 *   POST /sessions                → access + limits → signed URL + variables
 *   POST /sessions/:id/complete   → link the ElevenLabs conversation,
 *                                   wait for its transcript → Claude evaluation
 *   GET  /sessions?course&lesson  → the learner's history for a lesson
 */

export const AGENT_ID =
  process.env.ELEVENLABS_PRACTICE_AGENT_ID || "agent_0901m6hbtmtaf24ata7h2g23jmh9";

export const MAX_CALL_SECONDS = 300;

/** Calls a learner can start per day (cost guard: ~0,08 € per minute). */
export const DAILY_CALLS_PER_USER = 10;

const ELEVEN = "https://api.elevenlabs.io/v1/convai";

export interface PracticeScenario {
  key: string;
  title: string;
  brief: string;
  mission: string;
  mustUse: string[];
  characterName: string;
  characterRole: string;
  voiceId: string | null;
  firstMessage: string | null;
  persona: string;
  scenario: string;
  learnerGoal: string;
  behaviour: string;
  skillCriteria: string[];
  /** The criteria as the learner sees them (in the language of the course), same order; may be empty. */
  steps: string[];
  /** What the learner has on screen in each step (same order) and their position. */
  notes: { facts: { label: string; en: string }[] }[];
  stance: { label: string; text: string }[];
  /** Face-to-face scene, not a phone call. */
  inPerson: boolean;
  lessonTitle: string;
  lessonFree: boolean;
  courseTitle: string;
  keyPhrases: { phrase: string; translation: string }[];
}

const SCENARIO_PROJECTION = `{
  "key": practice.key,
  "title": practice.title,
  "brief": practice.brief,
  "mission": practice.mission,
  "mustUse": coalesce(practice.mustUse, []),
  "characterName": practice.characterName,
  "characterRole": practice.characterRole,
  "voiceId": practice.voiceId,
  "firstMessage": practice.firstMessage,
  "persona": practice.persona,
  "scenario": practice.scenario,
  "learnerGoal": practice.learnerGoal,
  "behaviour": practice.behaviour,
  "skillCriteria": coalesce(practice.skillCriteria, []),
  "steps": coalesce(practice.steps, []),
  "notes": coalesce(practice.notes[] { "facts": coalesce(facts[] { label, en }, []) }, []),
  "stance": coalesce(practice.stance[] { label, text }, []),
  "inPerson": coalesce(practice.inPerson, false),
  "lessonTitle": h1,
  "lessonFree": coalesce(free, false),
  "courseTitle": course->h1,
  "keyPhrases": coalesce(keyPhrases[] { phrase, translation }, [])
}`;

/**
 * viewerEmail: the caller's email, only used when the course is private
 * (sanity/private.ts).
 */
export async function getPracticeScenario(
  courseSlug: string,
  lessonSlug: string,
  viewerEmail: string | null = null,
): Promise<PracticeScenario | null> {
  // Live API, not the CDN: a scenario edited in /studio reaches the next call.
  const scenario = await client.withConfig({ useCdn: false }).fetch<PracticeScenario | null>(
    `*[_type == "lesson" && slug.current == $lessonSlug && course->slug.current == $courseSlug
       && published == true && practice.enabled == true][0] ${SCENARIO_PROJECTION}`,
    { courseSlug, lessonSlug },
    { cache: "no-store" },
  );
  if (scenario) return scenario;
  return fetchPrivateCourse<PracticeScenario>(
    courseSlug,
    viewerEmail,
    `*[_type == "lesson" && _id in path("private.**") && course._ref == $privateCourseId
       && slug.current == $lessonSlug && published == true && practice.enabled == true][0] ${SCENARIO_PROJECTION}`,
    { lessonSlug },
  );
}

/** The learner's crib sheet as plain text for Claude; [] if there is none. */
export function learnerSheet(scenario: PracticeScenario): string[] {
  const facts = scenario.notes.flatMap((n, i) => n.facts.map((f) => `- Step ${i + 1} · ${f.label}: ${f.en}`));
  const stance = scenario.stance.map((s) => `- ${s.label}: ${s.text}`);
  return [...facts, ...stance];
}

function elevenKey(): string {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("Falta ELEVENLABS_API_KEY");
  return key;
}

/** One-use signed WebSocket URL for the agent (valid ~15 minutes). */
export async function getSignedUrl(agentId = AGENT_ID): Promise<string> {
  const r = await fetch(
    `${ELEVEN}/conversation/get-signed-url?agent_id=${agentId}`,
    { headers: { "xi-api-key": elevenKey() }, cache: "no-store" },
  );
  if (!r.ok) {
    const detail = await r.text().catch(() => "");
    throw new Error(`ElevenLabs get-signed-url ${r.status}: ${detail.slice(0, 200)}`);
  }
  const { signed_url } = (await r.json()) as { signed_url: string };
  return signed_url;
}

export interface ElevenConversation {
  agent_id: string;
  status: "initiated" | "in-progress" | "processing" | "done" | "failed";
  transcript: { role: "user" | "agent"; message: string | null; time_in_call_secs: number }[];
  metadata?: { call_duration_secs?: number };
  conversation_initiation_client_data?: {
    dynamic_variables?: Record<string, unknown>;
  };
}

export async function getConversation(id: string): Promise<ElevenConversation> {
  const r = await fetch(`${ELEVEN}/conversations/${encodeURIComponent(id)}`, {
    headers: { "xi-api-key": elevenKey() },
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`ElevenLabs conversation ${r.status}`);
  return r.json();
}

/**
 * The conversation of one of our sessions, when the browser never told us its
 * id. `null` = that call never connected.
 */
export async function findConversation(sessionId: string, startedAt: Date, agentId = AGENT_ID): Promise<string | null> {
  const t = Math.floor(startedAt.getTime() / 1000);
  const query = new URLSearchParams({
    agent_id: agentId,
    call_start_after_unix: String(t - 10),
    // The signed URL can be used for 15 minutes.
    call_start_before_unix: String(t + 16 * 60),
    page_size: "100",
  });
  const r = await fetch(`${ELEVEN}/conversations?${query}`, {
    headers: { "xi-api-key": elevenKey() },
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`ElevenLabs conversations ${r.status}`);
  const { conversations } = (await r.json()) as { conversations: { conversation_id: string }[] };
  for (const { conversation_id } of conversations) {
    const c = await getConversation(conversation_id);
    if (c.conversation_initiation_client_data?.dynamic_variables?.session_id === sessionId) {
      return conversation_id;
    }
  }
  return null;
}

/** Learner's English level from the onboarding (falls back to B1). */
export function cefrOrDefault(level: string | null | undefined): string {
  return level ? level.toUpperCase() : "B1";
}
