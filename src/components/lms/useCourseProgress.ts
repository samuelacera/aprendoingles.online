"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface CourseProgress {
  loggedIn: boolean;
  /** Slugs of the lessons already done. */
  done: ReadonlySet<string>;
  /** Slug of the one done last, or null. */
  last: string | null;
}

const NOBODY: CourseProgress = { loggedIn: false, done: new Set(), last: null };
const CHANGE_EVENT = "aprendoingles:lesson-done";

// Every mark on a page shares one request. Short-lived on purpose: going back
// to the course must show what was just done, here or in the app.
const FRESH_MS = 3000;
const cache = new Map<string, { at: number; answer: Promise<CourseProgress> }>();

async function read(courseSlug: string): Promise<CourseProgress> {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NOBODY;
  // RLS already limits this to their own rows.
  const { data: rows } = await supabase
    .from("lesson_progress")
    .select("lesson_slug, completed_at")
    .eq("user_id", data.user.id)
    .eq("course_slug", courseSlug);
  const finished = (rows ?? [])
    .filter((r) => r.completed_at)
    .sort((a, b) => a.completed_at.localeCompare(b.completed_at));
  return {
    loggedIn: true,
    done: new Set(finished.map((r) => r.lesson_slug)),
    last: finished.at(-1)?.lesson_slug ?? null,
  };
}

function load(courseSlug: string) {
  const hit = cache.get(courseSlug);
  if (hit && Date.now() - hit.at < FRESH_MS) return hit.answer;
  const answer = read(courseSlug).catch(() => NOBODY);
  cache.set(courseSlug, { at: Date.now(), answer });
  return answer;
}

/** Call it when a lesson may have just been done: every mark is redrawn. */
export function refreshCourseProgress() {
  cache.clear();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** The learner's lessons done in a course. `null` while loading. */
export function useCourseProgress(courseSlug: string): CourseProgress | null {
  const [progress, setProgress] = useState<CourseProgress | null>(null);
  useEffect(() => {
    let alive = true;
    const update = () => load(courseSlug).then((p) => alive && setProgress(p));
    update();
    window.addEventListener(CHANGE_EVENT, update);
    return () => {
      alive = false;
      window.removeEventListener(CHANGE_EVENT, update);
    };
  }, [courseSlug]);
  return progress;
}
