import type { User } from "@supabase/supabase-js";
import { proOpen } from "@/lib/billing";
import { createAdminClient } from "@/lib/supabase/admin";
import { cefrOrDefault, findConversation, getConversation, getSignedUrl } from "@/lib/practice";
import { countLearnerWords, stripAudioTags } from "@/lib/practice-eval";
import { extraSecondsFor, getPracticeUsage, getSettledUsage, settleAbandonedCalls } from "@/lib/practice-usage";
import { gradeEnglish, hearClues, type GameLine } from "./ai";
import { experienceBySlug } from "./index";
import type { Accusation, Clue, Experience, GameReport, GameView, InterviewState, Offer, Outcome } from "./types";

/**
 * The rules of a game, on the server: who may play, what each suspect has
 * said, and who did it. The secret script is read from the database here and
 * leaves only in pieces: a clue once it has come out in the conversation, and
 * the solution once they have accused.
 *
 * Server-only: never import from a client component.
 */

/** Free games of the whole site in 24 hours. Each agent has its own daily cap in ElevenLabs. */
const GIFTS_PER_DAY = 10;
/** Interrogations a person can open in a day, counting the ones that dropped. */
const CALLS_PER_DAY = 16;
/** Shorter than this it dropped, or they left by mistake: they can go back in… */
const MIN_SECONDS = 45;
const MIN_WORDS = 12;
/** …but only this many times with each suspect. */
const MAX_TRIES = 3;
/** A report that takes longer than this has failed: another try may start. */
const REPORT_LOCK_MS = 3 * 60 * 1000;

interface SecretClue extends Clue {
  /** What the suspect has to say for it to count. */
  when: string;
  role?: "motive" | "proof" | "means";
}

interface Script {
  suspects: Record<string, { agentId: string }>;
  clues: SecretClue[];
  solution: {
    murderer: string;
    proofHint: string;
    meansHint: string;
    motiveHint: string;
    explanation: { title: string; clue: string; es: string }[];
    innocents: { suspect: string; es: string }[];
  };
  endings: Record<"solved" | "unsolved", { audio: string; lines: { who: string; text: string }[] }>;
}

interface GameRow {
  id: string;
  user_id: string;
  experience_slug: string;
  status: "playing" | "closed";
  gifted: boolean;
  clues: string[];
  accusation: Accusation | null;
  report: GameReport | null;
  report_started_at: string | null;
}

interface CallRow {
  id: string;
  user_id: string;
  game_id: string;
  lesson_slug: string;
  status: "started" | "connected" | "ended" | "evaluated" | "failed";
  guided: boolean | null;
  gifted: boolean;
  agent_id: string;
  hints_used: number | null;
  english_level: string | null;
  elevenlabs_conversation_id: string | null;
  duration_seconds: number | null;
  transcript: { role: "user" | "agent"; text: string | null }[] | null;
  started_at: string;
}

/** A rule that stops them, with what to tell them. */
export class GameError extends Error {
  constructor(
    readonly code: "forbidden" | "not_found" | "bad_request" | "payment_required" | "conflict",
    message: string,
  ) {
    super(message);
  }
}

async function getScript(slug: string): Promise<Script> {
  const { data, error } = await createAdminClient().from("experiences").select("script").eq("slug", slug).single();
  if (error) throw error;
  return data.script as Script;
}

const publicClue = ({ id, suspect, kind, title, text, es, checked }: SecretClue): Clue => ({
  id, suspect, kind, title, text, es, ...(checked && { checked }),
});

const toLines = (transcript: CallRow["transcript"]): GameLine[] =>
  (transcript ?? []).flatMap((m) => (m.text ? [{ who: m.role === "user" ? "me" : "them", text: m.text } as GameLine] : []));

async function callsOf(gameId: string): Promise<CallRow[]> {
  const { data, error } = await createAdminClient()
    .from("practice_sessions")
    .select("*")
    .eq("game_id", gameId)
    .order("started_at", { ascending: true });
  if (error) throw error;
  return data as CallRow[];
}

function interviewOf(calls: CallRow[], suspect: string): { state: InterviewState; callId: string | null } {
  const mine = calls.filter((c) => c.lesson_slug === suspect);
  const over = mine.find((c) => c.status === "ended");
  if (over) return { state: "done", callId: over.id };
  const open = mine.findLast((c) => c.status === "started" || c.status === "connected");
  return open ? { state: "open", callId: open.id } : { state: "todo", callId: null };
}

/** Their game, or a 404 that doesn't say whether it exists. */
async function loadGame(user: User, id: string): Promise<{ row: GameRow; experience: Experience }> {
  const { data, error } = await createAdminClient().from("experience_games").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  const experience = data && experienceBySlug(data.experience_slug);
  if (!data || !experience || data.user_id !== user.id) throw new GameError("not_found", "No encontramos esta partida.");
  return { row: data as GameRow, experience };
}

async function loadCall(user: User, id: string) {
  const { data, error } = await createAdminClient().from("practice_sessions").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data?.game_id || data.user_id !== user.id) throw new GameError("not_found", "No encontramos esta conversación.");
  const call = data as CallRow;
  return { call, ...(await loadGame(user, call.game_id)) };
}

async function viewOf(row: GameRow, experience: Experience): Promise<GameView> {
  const [script, calls] = await Promise.all([getScript(row.experience_slug), callsOf(row.id)]);
  return {
    id: row.id,
    gifted: row.gifted,
    interviews: Object.fromEntries(experience.suspects.map((s) => [s.id, interviewOf(calls, s.id)])),
    clues: script.clues.filter((c) => row.clues.includes(c.id)).map(publicClue),
    totals: Object.fromEntries(experience.suspects.map((s) => [s.id, script.clues.filter((c) => c.suspect === s.id).length])),
    outcome: row.status === "closed" && row.accusation ? await outcomeOf(script, row, row.accusation) : null,
    report: row.report,
  };
}

function judge(script: Script, accusation: Accusation) {
  const role = (id: string | null) => script.clues.find((c) => c.id === id)?.role;
  const solved = accusation.culprit === script.solution.murderer;
  const motiveRight = role(accusation.motive) === "motive";
  const proofRight = role(accusation.proof) === "proof";
  const notes = solved
    ? [
        !motiveRight && script.solution.motiveHint,
        !proofRight && (role(accusation.proof) === "means" ? script.solution.meansHint : script.solution.proofHint),
      ].filter((n): n is string => !!n)
    : [];
  return { solved, motiveRight, proofRight, notes, stars: solved ? 1 + Number(motiveRight) + Number(proofRight) : 0 };
}

async function outcomeOf(script: Script, row: GameRow, accusation: Accusation): Promise<Outcome> {
  const verdict = judge(script, accusation);
  const ending = script.endings[verdict.solved ? "solved" : "unsolved"];
  const { data: signed } = await createAdminClient().storage.from("experiences").createSignedUrl(ending.audio, 6 * 60 * 60);
  return {
    ...verdict,
    accusation,
    murderer: script.solution.murderer,
    explanation: script.solution.explanation.map(({ title, es, clue }) => ({
      title,
      es,
      clue: publicClue(script.clues.find((c) => c.id === clue)!),
      found: row.clues.includes(clue),
    })),
    innocents: script.solution.innocents,
    // Without the audio the script can still be read.
    ending: { audio: signed?.signedUrl ?? null, lines: ending.lines },
    missed: script.clues.filter((c) => !row.clues.includes(c.id)).map(publicClue),
  };
}

/** The game they have open or, if none, the last one they finished. */
export async function currentGame(user: User, experience: Experience): Promise<GameView | null> {
  const { data, error } = await createAdminClient()
    .from("experience_games")
    .select("*")
    .eq("user_id", user.id)
    .eq("experience_slug", experience.slug)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data ? viewOf(data as GameRow, experience) : null;
}

/** What the next game would cost them: nothing the first time, their plan minutes after that. */
export async function gameOffer(user: User, experience: Experience): Promise<Offer> {
  const admin = createAdminClient();
  const [mine, today, usage] = await Promise.all([
    admin
      .from("experience_games")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("experience_slug", experience.slug)
      .eq("gifted", true),
    admin
      .from("experience_games")
      .select("id", { count: "exact", head: true })
      .eq("gifted", true)
      .gte("started_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
    getSettledUsage(user),
  ]);
  const error = mine.error ?? today.error;
  if (error) throw error;

  if (usage.plan === "team") return "minutes";
  const canPay = usage.plan !== "free" && !usage.needs;
  if (!mine.count) {
    if ((today.count ?? 0) < GIFTS_PER_DAY) return "gift";
    return canPay ? "minutes" : "full";
  }
  if (canPay) return "minutes";
  return usage.plan === "free" ? "pro" : "topup";
}

const noGame = (offer: Exclude<Offer, "gift" | "minutes">) =>
  ({
    full: "Hoy ya se han repartido todas las partidas gratis. Vuelve mañana: la tuya te espera.",
    pro: `Ya has jugado tu partida gratis.${proOpen() ? " Con el plan Pro puedes repetirla con tus minutos." : ""}`,
    topup: "Te has quedado sin minutos para otra partida.",
  })[offer];

/** The open game or a new one. */
export async function startGame(user: User, experience: Experience): Promise<GameView> {
  const admin = createAdminClient();
  const open = () =>
    admin
      .from("experience_games")
      .select("*")
      .eq("user_id", user.id)
      .eq("experience_slug", experience.slug)
      .eq("status", "playing")
      .maybeSingle();

  const { data: playing, error } = await open();
  if (error) throw error;
  if (playing) return viewOf(playing as GameRow, experience);

  const offer = await gameOffer(user, experience);
  if (offer !== "gift" && offer !== "minutes") {
    throw new GameError(offer === "full" ? "forbidden" : "payment_required", noGame(offer));
  }
  const { data: created, error: insertError } = await admin
    .from("experience_games")
    .insert({ user_id: user.id, experience_slug: experience.slug, gifted: offer === "gift" })
    .select("*")
    .single();
  if (insertError?.code === "23505") {
    // Another tab was faster.
    const { data: other } = await open();
    if (other) return viewOf(other as GameRow, experience);
  }
  if (insertError) throw insertError;
  return viewOf(created as GameRow, experience);
}

/** Opens an interrogation. The character and its secrets stay in the agent: nothing of them goes to the browser. */
export async function startInterview(user: User, gameId: string, suspectId: string, guided: boolean) {
  const admin = createAdminClient();
  const { row, experience } = await loadGame(user, gameId);
  const suspect = experience.suspects.find((s) => s.id === suspectId);
  if (!suspect) throw new GameError("bad_request", "Petición incompleta.");
  if (row.status !== "playing") throw new GameError("conflict", "Esta partida ya ha terminado.");

  const calls = await callsOf(gameId);
  const { state, callId } = interviewOf(calls, suspectId);
  if (state === "done") throw new GameError("conflict", `Ya has hablado con ${suspect.name}. Solo hay una conversación con cada sospechoso.`);
  if (state === "open") {
    // It may have never connected (no network, microphone taken): then it doesn't count.
    const call = calls.find((c) => c.id === callId)!;
    if (call.elevenlabs_conversation_id || (await findConversation(call.id, new Date(call.started_at), call.agent_id))) {
      throw new GameError("conflict", `Tu conversación con ${suspect.name} sigue abierta en otra pestaña o se está cerrando. Espera unos segundos.`);
    }
    await admin.from("practice_sessions").update({ status: "failed" }).eq("id", call.id);
  }

  const { count, error: countError } = await admin
    .from("practice_sessions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .not("game_id", "is", null)
    .gte("started_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
  if (countError) throw countError;
  if ((count ?? 0) >= CALLS_PER_DAY) throw new GameError("forbidden", "Por hoy ya has interrogado bastante. Tu partida te espera mañana donde la dejas.");

  if (!row.gifted) {
    await settleAbandonedCalls(user);
    const { plan, needs } = await getPracticeUsage(user);
    if (plan === "free" || needs) throw new GameError("payment_required", noGame(plan === "free" ? "pro" : "topup"));
  }

  const [script, profile, membership] = await Promise.all([
    getScript(experience.slug),
    admin.from("learning_profiles").select("english_level").eq("user_id", user.id).maybeSingle(),
    admin.from("organization_members").select("organization_id").eq("user_id", user.id).limit(1).maybeSingle(),
  ]);
  const agentId = script.suspects[suspectId].agentId;
  const { data: session, error } = await admin
    .from("practice_sessions")
    .insert({
      user_id: user.id,
      organization_id: membership.data?.organization_id ?? null,
      course_slug: experience.slug,
      lesson_slug: suspectId,
      scenario_key: `${experience.slug}/${suspectId}`,
      english_level: cefrOrDefault(profile.data?.english_level),
      platform: "web",
      guided,
      game_id: gameId,
      gifted: row.gifted,
      agent_id: agentId,
    })
    .select("id")
    .single();
  if (error) throw error;

  try {
    return { callId: session.id as string, signedUrl: await getSignedUrl(agentId), dynamicVariables: { session_id: session.id as string } };
  } catch (e) {
    await admin.from("practice_sessions").update({ status: "failed" }).eq("id", session.id);
    throw e;
  }
}

async function addClues(gameId: string, found: string[]): Promise<string[] | null> {
  if (!found.length) return null;
  const { data, error } = await createAdminClient().rpc("add_game_clues", { game: gameId, found });
  if (error) throw error;
  return data as string[];
}

/** While they talk: the clues of this suspect that have come out so far. */
export async function noteClues(user: User, callId: string, lines: GameLine[]) {
  const { call, row, experience } = await loadCall(user, callId);
  if (call.status !== "started" && call.status !== "connected") throw new GameError("conflict", "Esta conversación ya ha terminado.");
  const script = await getScript(experience.slug);
  const suspect = experience.suspects.find((s) => s.id === call.lesson_slug)!;
  const notebook = script.clues.filter((c) => row.clues.includes(c.id));
  return {
    call,
    experience,
    suspect,
    notebook: notebook.map((c) => `${c.title}: ${c.text}`),
    /** Resolves to the clues heard now that weren't in the notebook. */
    listen: async (): Promise<Clue[]> => {
      const left = script.clues.filter((c) => c.suspect === suspect.id && !row.clues.includes(c.id));
      const heard = await hearClues({ clues: left, name: suspect.name, lines });
      await addClues(row.id, heard);
      return left.filter((c) => heard.includes(c.id)).map(publicClue);
    },
  };
}

/**
 * Closes an interrogation once ElevenLabs has its transcript; until then,
 * null. Safe to repeat. Also closes the ones they left by closing the tab.
 */
export async function closeInterview(user: User, callId: string, conversationId: string | null): Promise<GameView | null> {
  const admin = createAdminClient();
  const { call, row, experience } = await loadCall(user, callId);
  if (call.status !== "started" && call.status !== "connected") return viewOf(row, experience);

  const id =
    call.elevenlabs_conversation_id ??
    conversationId ??
    (await findConversation(call.id, new Date(call.started_at), call.agent_id));
  if (!id) {
    // Still time for it to connect (the link lasts a while), or it never did.
    if (Date.now() - new Date(call.started_at).getTime() < 60 * 1000) return null;
    await admin.from("practice_sessions").update({ status: "failed" }).eq("id", call.id);
    return viewOf(row, experience);
  }

  const conversation = await getConversation(id);
  if (
    conversation.agent_id !== call.agent_id ||
    conversation.conversation_initiation_client_data?.dynamic_variables?.session_id !== call.id
  ) {
    throw new GameError("forbidden", "Esa conversación no es de esta partida.");
  }
  if (conversation.status !== "done" && conversation.status !== "failed") return null;

  const seconds = Math.round(conversation.metadata?.call_duration_secs ?? 0);
  const transcript = (conversation.transcript ?? []).map((m) => ({
    role: m.role,
    text: m.message ? stripAudioTags(m.message) : null,
    t: m.time_in_call_secs,
  }));
  const tries = (await callsOf(row.id)).filter((c) => c.lesson_slug === call.lesson_slug && c.duration_seconds !== null && c.id !== call.id).length;
  const real = seconds >= MIN_SECONDS && countLearnerWords(conversation.transcript ?? []) >= MIN_WORDS;
  const over = real || tries + 1 >= MAX_TRIES;

  // The final word on the clues: the real transcript, not what the browser sent.
  const script = await getScript(experience.slug);
  const suspect = experience.suspects.find((s) => s.id === call.lesson_slug)!;
  const heard = await hearClues({
    clues: script.clues.filter((c) => c.suspect === suspect.id && !row.clues.includes(c.id)),
    name: suspect.name,
    lines: toLines(transcript),
    timeout: 20000,
  }).catch((e) => {
    // The ones noted during the conversation are already in the notebook.
    console.error("[experiences] pistas sin repasar", call.id, e);
    return [];
  });
  row.clues = (await addClues(row.id, heard)) ?? row.clues;

  const extra = row.gifted ? 0 : await extraSecondsFor(user, call.id, seconds);
  const { error } = await admin
    .from("practice_sessions")
    .update({
      status: over ? "ended" : "failed",
      elevenlabs_conversation_id: id,
      duration_seconds: seconds,
      transcript,
      ended_at: new Date().toISOString(),
      ...(over && extra > 0 && { topup_seconds: extra }),
    })
    .eq("id", call.id)
    .in("status", ["started", "connected"]);
  if (error) throw error;
  return viewOf(row, experience);
}

/** One accusation per game: it closes it. */
export async function accuse(user: User, gameId: string, accusation: Accusation): Promise<GameView> {
  const { row, experience } = await loadGame(user, gameId);
  if (row.status === "closed") return viewOf(row, experience);

  const [script, calls] = await Promise.all([getScript(experience.slug), callsOf(gameId)]);
  if (experience.suspects.some((s) => interviewOf(calls, s.id).state !== "done")) {
    throw new GameError("conflict", "Antes de acusar a nadie, habla con los cuatro.");
  }
  const inNotebook = (id: string | null) => id === null || row.clues.includes(id);
  if (!experience.suspects.some((s) => s.id === accusation.culprit) || !inNotebook(accusation.motive) || !inNotebook(accusation.proof)) {
    throw new GameError("bad_request", "Petición incompleta.");
  }

  const { data, error } = await createAdminClient()
    .from("experience_games")
    .update({ status: "closed", accusation, stars: judge(script, accusation).stars, finished_at: new Date().toISOString() })
    .eq("id", gameId)
    .eq("status", "playing")
    .select("*")
    .maybeSingle();
  if (error) throw error;
  // Null: another tab accused first, and that one counts.
  return data ? viewOf(data as GameRow, experience) : viewOf((await loadGame(user, gameId)).row, experience);
}

/** The report on their English, once, after the accusation. Null while another request writes it. */
export async function reportOf(user: User, gameId: string): Promise<GameReport | null> {
  const admin = createAdminClient();
  const { row, experience } = await loadGame(user, gameId);
  if (row.report) return row.report;
  if (row.status !== "closed") throw new GameError("conflict", "El informe llega cuando cierras el caso.");

  const { data: locked, error } = await admin
    .from("experience_games")
    .update({ report_started_at: new Date().toISOString() })
    .eq("id", gameId)
    .is("report", null)
    .or(`report_started_at.is.null,report_started_at.lt.${new Date(Date.now() - REPORT_LOCK_MS).toISOString()}`)
    .select("id");
  if (error) throw error;
  if (!locked.length) return null;

  try {
    const calls = (await callsOf(gameId)).filter((c) => c.status === "ended");
    const report = await gradeEnglish({
      englishLevel: calls[0]?.english_level ?? "B1",
      interviews: calls.map((c) => ({
        name: experience.suspects.find((s) => s.id === c.lesson_slug)!.name,
        guided: c.guided === true,
        lines: toLines(c.transcript),
      })),
    });
    const { error: saveError } = await admin.from("experience_games").update({ report }).eq("id", gameId);
    if (saveError) throw saveError;
    return report;
  } catch (e) {
    // Let the next request try again.
    await admin.from("experience_games").update({ report_started_at: null }).eq("id", gameId);
    throw e;
  }
}
