"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { apiMessage, courseCopy, talkWords } from "@/lib/course-copy";
import { callKey, practiceHref } from "@/lib/practice-report";
import { refreshCourseProgress } from "./useCourseProgress";

interface Props {
  id: string;
  courseSlug: string;
  lessonSlug: string;
  characterName: string;
  inPerson?: boolean;
  /** The call can't be graded: nothing to wait for. */
  failed: boolean;
}

/** The call as VoicePractice left it; the URL covers a browser without storage. */
function endedCall(id: string): { conversationId: string | null; theyLeft: boolean } {
  try {
    const saved = JSON.parse(sessionStorage.getItem(callKey(id)) ?? "null");
    if (saved?.conversationId) return saved;
  } catch {}
  return { conversationId: new URLSearchParams(window.location.search).get("c"), theyLeft: false };
}

/** Right after hanging up: asks for the grade until it is ready. */
export default function PracticeGrading({ id, courseSlug, lessonSlug, characterName, inPerson, failed }: Props) {
  const t = courseCopy(courseSlug);
  const w = talkWords(t, inPerson);
  const router = useRouter();
  const [theyLeft, setTheyLeft] = useState(false);
  const [error, setError] = useState<string | null>(failed ? t.report.cutOff(w.noun) : null);
  const [attempt, setAttempt] = useState(0);

  const grade = useCallback(
    async (isAlive: () => boolean) => {
      const copy = courseCopy(courseSlug);
      const call = endedCall(id);
      setTheyLeft(call.theyLeft);
      // ElevenLabs closes the transcript a few seconds after hanging up; the
      // evaluation itself takes ~10-20 s. Poll for up to ~2 minutes.
      for (let i = 0; i < 40 && isAlive(); i++) {
        try {
          const r = await fetch(`/api/v1/practice/sessions/${id}/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId: call.conversationId }),
          });
          const j = await r.json();
          if (!r.ok) throw new Error(apiMessage(copy, j));
          if (j.ready) {
            if (!isAlive()) return;
            refreshCourseProgress(); // a real call marks the lesson as done
            router.refresh(); // the page now renders the report
            return;
          }
        } catch (e) {
          if (isAlive()) setError((e instanceof Error && e.message) || copy.report.notGraded(talkWords(copy, inPerson).noun));
          return;
        }
        await new Promise((res) => setTimeout(res, 3000));
      }
      if (isAlive()) setError(copy.report.slow);
    },
    [id, router, courseSlug, inPerson],
  );

  useEffect(() => {
    if (failed) return;
    let alive = true;
    // Deferred, so Strict Mode's extra mount doesn't ask twice.
    const t = setTimeout(() => grade(() => alive), 0);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [grade, failed, attempt]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      {error ? (
        <>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{t.report.missing}</h1>
          <p role="alert" className="max-w-md text-foreground/70">{error}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {!failed && (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setAttempt((n) => n + 1);
                }}
                className="rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-light"
              >
                {t.report.retry}
              </button>
            )}
            <Link
              href={practiceHref(courseSlug, lessonSlug)}
              className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-gold"
            >
              {t.report.backToPractice}
            </Link>
          </div>
        </>
      ) : (
        <div role="status" className="flex flex-col items-center gap-4">
          <span className="h-14 w-14 animate-spin rounded-full border-4 border-gold/30 border-t-gold" aria-hidden />
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{t.report.preparing}</h1>
          <p className="max-w-md text-foreground/70">
            {theyLeft ? `${characterName} ${w.theyLeft}` : w.finished}{" "}
            {t.report.preparingText(w.noun)}
          </p>
        </div>
      )}
    </div>
  );
}
