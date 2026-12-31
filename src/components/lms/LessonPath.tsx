"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import SketchIcon from "@/components/SketchIcon";
import type { SanityLesson } from "@/sanity/queries";
import { markOpened, markWatched, parseProgress, readRaw, subscribe as subscribeProgress } from "@/lib/chapterProgress";
import { courseCopy, talkWords } from "@/lib/course-copy";
import { coursePath } from "@/lib/course-path";
import { buildLessonPath, QUIZ_STOP, type LessonStop } from "@/lib/lesson-path";
import { lessonScript } from "@/lib/lesson-scripts";
import { courseSections, CourseStretches, labelOf, type PathLesson } from "./CoursePath";
import { DoneMark } from "./LessonDone";
import LessonSheet from "./LessonSheet";
import LessonStopDialog from "./LessonStopDialog";
import PathTrack, { PathDrawing } from "./PathTrack";
import ProgressTracker from "./ProgressTracker";
import VoicePractice from "./VoicePractice";
import { useCourseAccess } from "./useCourseAccess";
import { useCourseProgress } from "./useCourseProgress";

/**
 * The lesson page: the lesson as a path of stops, the whole course as another
 * one on the second tab, and the crib sheet below. The stops done live in the
 * browser (chapterProgress); the lesson done, in the account.
 */
interface LessonPathProps {
  courseSlug: string;
  lessonSlug: string;
  duration: string;
  /** Title and details of the lesson, rendered on the server. */
  header: ReactNode;
  /** Every lesson of the course, in order (metadata only). */
  lessons: PathLesson[];
  /** Full lesson when the viewer can see it; null renders [paywall]. */
  lesson: SanityLesson | null;
  paywall?: ReactNode;
}

// The open stop lives in the URL (?cap=cap-02) so it can be shared and
// survives a reload. Read through useSyncExternalStore so the static HTML
// (every stop closed) hydrates without a mismatch.
const URL_EVENT = "aprendoingles:url-change";

function subscribeUrl(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(URL_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(URL_EVENT, callback);
  };
}

function setOpenStop(key: string | null) {
  const url = new URL(window.location.href);
  if (key) url.searchParams.set("cap", key);
  else url.searchParams.delete("cap");
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(URL_EVENT));
}

export default function LessonPath({ courseSlug, lessonSlug, duration, header, lessons, lesson, paywall }: LessonPathProps) {
  const search = useSyncExternalStore(subscribeUrl, () => window.location.search, () => "");
  const raw = useSyncExternalStore(subscribeProgress, () => readRaw(courseSlug, lessonSlug), () => "");
  const progress = useMemo(() => parseProgress(raw), [raw]);
  const access = useCourseAccess(courseSlug);
  const course = useCourseProgress(courseSlug);
  const canCall = !!access?.canPractice;

  const t = courseCopy(courseSlug);
  const script = lessonScript(courseSlug, lessonSlug);
  const stops = useMemo(() => (lesson ? buildLessonPath(courseSlug, lesson) : []), [courseSlug, lesson]);
  const lessonDone = !!course?.done.has(lessonSlug);
  const done = useMemo(() => {
    const here = stops.map((s) => s.key).filter((k) => progress.watched.includes(k));
    // Done on another device: this browser knows nothing about its stops.
    return new Set(lessonDone && !here.length ? stops.filter((s) => s.kind !== "call" || canCall).map((s) => s.key) : here);
  }, [stops, progress, lessonDone, canCall]);
  // Without a plan or trial calls left it can't be made: it is in sight, but it doesn't
  // count, so the lesson can still be finished.
  const locked = (s: LessonStop) => s.kind === "call" && !canCall && !done.has(s.key);
  const pending = (s: LessonStop) => !done.has(s.key) && !locked(s);
  const total = stops.filter((s) => !locked(s)).length;

  // Next: the first one pending after the last they opened; else, any left behind.
  const from = stops.findIndex((s) => s.key === progress.last && done.has(s.key));
  const ahead = stops.findIndex((s, i) => i > from && pending(s));
  const nextIndex = ahead >= 0 ? ahead : stops.findIndex(pending);
  const next = nextIndex >= 0 ? stops[nextIndex] : null;

  const index = lessons.findIndex((l) => l.slug === lessonSlug);
  const nextLesson = index >= 0 ? lessons[index + 1] : undefined;
  const nextLocked = !!nextLesson && !nextLesson.free && access !== null && !access.hasFullAccess;
  const section = courseSections(lessons).findIndex((s) => s.items.some(({ i }) => i === index));
  const look = coursePath(courseSlug)?.sections[section];

  const [tab, setTab] = useState<"lesson" | "course">("lesson");
  const [fresh, setFresh] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);

  const params = new URLSearchParams(search);
  const requested = params.get("cap");
  const open = stops.find((s) => s.key === requested && s.kind !== "call") ?? null;
  const videos = stops.filter((s) => s.kind === "video");

  const toCall = useCallback(() => document.getElementById("practica")?.scrollIntoView({ block: "start" }), []);
  // ?practica=1 (from a practice report) goes to the call straight away.
  const toPractice = !!lesson?.practice && params.has("practica");
  useEffect(() => {
    if (toPractice) toCall();
  }, [toPractice, toCall]);

  // Back on the path: straight to the stop they are at now.
  useEffect(() => {
    if (!fresh) return;
    const target = track.current?.querySelector("[data-now]") ?? track.current?.querySelector("[data-end]");
    target?.scrollIntoView({ block: "center" });
  }, [fresh]);

  const start = useCallback(
    (key: string, kind: string) => {
      setTab("lesson");
      markOpened(courseSlug, lessonSlug, key);
      if (kind === "call") toCall();
      else setOpenStop(key);
    },
    [courseSlug, lessonSlug, toCall],
  );

  const finish = (key: string) => {
    markWatched(courseSlug, lessonSlug, key);
    markOpened(courseSlug, lessonSlug, key);
    setOpenStop(null);
    setFresh(key);
  };

  const talk = talkWords(t, lesson?.practice?.inPerson).noun;
  const nextHref = nextLesson && `/cursos/${courseSlug}/${nextLesson.slug}`;

  const tabClass = (on: boolean) =>
    `flex-1 rounded-lg border px-2 py-2 text-center leading-tight transition-colors hover:border-gold ${on ? "border-gold bg-gold/10" : "border-line"}`;

  return (
    <>
      <div data-lesson-grid className="lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
        <div data-course-index>
          <div className="lg:sticky lg:top-24">
            {header}
            {lesson && (
              <>
                <div
                  role="progressbar"
                  aria-label={t.stopsDone}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={done.size}
                  className="mt-6 h-2 overflow-hidden rounded-full bg-foreground/15"
                >
                  <div className="h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${(done.size / Math.max(1, total)) * 100}%` }} />
                </div>
                <p className="mt-2 text-sm text-foreground/60">
                  {t.lesson.stopsAndTime(done.size, total, duration)}
                </p>
                {lessonDone && (
                  <p role="status" className="mt-3 flex items-center gap-2 font-semibold text-gold">
                    <DoneMark label={t.done} className="h-6 w-6" />
                    {t.lessonDone}
                  </p>
                )}
                {/* Fixed on phones, a card under the title on desktop. */}
                <div
                  data-lesson-bar
                  data-bottom-bar
                  className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:static lg:mt-6 lg:block lg:rounded-2xl lg:border lg:border-gold/50 lg:bg-surface-2 lg:p-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground/60">
                      {next ? (done.size ? t.nextStop : t.firstStop) : nextLesson ? t.nextLesson : t.theEnd}
                    </p>
                    <p className="line-clamp-2 font-semibold leading-tight lg:text-lg">
                      {next ? next.label : nextLesson ? labelOf(courseSlug, nextLesson) : t.lesson.courseDone}
                    </p>
                  </div>
                  {next ? (
                    <button
                      type="button"
                      onClick={() => start(next.key, next.kind)}
                      className="shrink-0 rounded-lg bg-gold px-6 py-3 font-semibold text-ink transition-colors hover:bg-gold-light lg:mt-4 lg:w-full"
                    >
                      {done.size ? t.next : t.start}
                    </button>
                  ) : (
                    <Link
                      href={nextHref ?? `/cursos/${courseSlug}#camino`}
                      className="shrink-0 rounded-lg bg-gold px-6 py-3 text-center font-semibold text-ink transition-colors hover:bg-gold-light lg:mt-4 lg:block"
                    >
                      {nextLesson ? t.next : t.seeCourse}
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="min-w-0 max-lg:mt-8">
          {lesson && <ProgressTracker courseSlug={courseSlug} lessonSlug={lessonSlug} />}
          <div data-lesson-tabs className="sticky top-16 z-20 flex gap-2 border-b border-line bg-background py-3">
            <button type="button" aria-pressed={tab === "lesson"} onClick={() => setTab("lesson")} className={tabClass(tab === "lesson")}>
              <span className="block font-semibold">{t.lesson.thisLesson}</span>
              <span className="text-[13px] text-foreground/60">{lesson ? t.lesson.stops(done.size, total) : t.lesson.withPlan}</span>
            </button>
            <button type="button" aria-pressed={tab === "course"} onClick={() => setTab("course")} className={tabClass(tab === "course")}>
              <span className="block font-semibold">{t.lesson.wholeCourse}</span>
              <span className="text-[13px] text-foreground/60">
                {course?.done.size ? t.lesson.lessonsOf(lessons.filter((l) => course.done.has(l.slug)).length, lessons.length) : t.lesson.lessons(lessons.length)}
              </span>
            </button>
          </div>

          <div className={tab === "lesson" ? "" : "hidden"}>
            {lesson ? (
              <>
                <div ref={track} className="mx-auto max-w-[440px] pt-8">
                  <div className="text-center">
                    {look && <PathDrawing art={look.art} />}
                    <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">{script?.title ?? t.yourPath}</h2>
                  </div>
                  {lesson.intro && <p className="mt-3 leading-relaxed text-foreground/70">{lesson.intro}</p>}
                  <PathTrack
                    fresh={fresh}
                    doneLabel={t.done}
                    stops={stops.map((s, i) => ({
                      key: s.key,
                      label: s.label,
                      icon: s.icon,
                      video: s.kind === "video",
                      photo: s.kind === "video" ? s.photo : undefined,
                      done: done.has(s.key),
                      now: i === nextIndex,
                      meta: done.has(s.key) ? t.done : locked(s) ? (access?.loggedIn ? t.lesson.needsPaidPlan : access ? t.lesson.needsAccount : s.meta) : s.meta,
                      onSelect: () => start(s.key, s.kind),
                    }))}
                  />
                  <div data-end className="pt-1 text-center text-sm text-foreground/60">
                    <SketchIcon name="flag" className="mx-auto mb-1 h-9 w-9 text-gold" />
                    {nextLesson && nextHref ? (
                      <>
                        {t.lesson.endNext}{" "}
                        <Link href={nextHref} className="font-semibold text-gold underline">
                          {labelOf(courseSlug, nextLesson)}
                        </Link>
                        {nextLocked && t.lesson.endNextLocked}
                      </>
                    ) : (
                      t.endOfCourse
                    )}
                  </div>
                  {course?.loggedIn && !lessonDone && (
                    <p className="mt-4 text-center text-sm text-foreground/60">
                      {t.lesson.howItCounts(lesson.practice && canCall ? talk : null)}
                    </p>
                  )}
                </div>
                {lesson.practice && (
                  // Always mounted, tab or no tab: hiding it must never cut a call.
                  <div id="practica" className="mt-14 scroll-mt-40">
                    <VoicePractice courseSlug={courseSlug} lessonSlug={lessonSlug} practice={lesson.practice} />
                  </div>
                )}
                <LessonSheet lesson={lesson} courseSlug={courseSlug} />
              </>
            ) : (
              <div className="pt-8">{paywall}</div>
            )}
          </div>

          <div className={tab === "course" ? "pt-8" : "hidden"}>
            <CourseStretches courseSlug={courseSlug} lessons={lessons} current={lessonSlug} />
          </div>
        </div>
      </div>

      {open && lesson && (
        <LessonStopDialog
          key={open.key}
          stop={open}
          lesson={lesson}
          courseSlug={courseSlug}
          video={open.kind === "video" ? { n: videos.indexOf(open) + 1, of: videos.length } : undefined}
          ending={script?.ending}
          after={
            lesson.practice && canCall
              ? {
                  label: t.lesson.nowTalk(talk),
                  go: () => {
                    setOpenStop(null);
                    requestAnimationFrame(toCall);
                  },
                }
              : nextLesson && nextHref
                ? { label: t.lesson.nextUp(labelOf(courseSlug, nextLesson)), href: nextHref }
                : { label: t.seeCourse, href: `/cursos/${courseSlug}#camino` }
          }
          onClose={() => setOpenStop(null)}
          onFinish={() => finish(open.key)}
          onQuizDone={() => {
            markWatched(courseSlug, lessonSlug, QUIZ_STOP);
            setFresh(QUIZ_STOP);
          }}
        />
      )}
    </>
  );
}
