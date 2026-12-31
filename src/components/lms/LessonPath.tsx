"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import SketchIcon, { type SketchIconName } from "@/components/SketchIcon";
import type { SanityLesson, SanityPracticeBrief } from "@/sanity/queries";
import { markOpened, markWatched, parseProgress, readRaw, subscribe as subscribeProgress } from "@/lib/chapterProgress";
import { courseCopy, talkWords } from "@/lib/course-copy";
import { nextLevel } from "@/lib/course-levels";
import { coursePath } from "@/lib/course-path";
import { buildLessonPath, CALL_STOP, QUIZ_STOP, type LessonStop as Stop } from "@/lib/lesson-path";
import { lessonScript } from "@/lib/lesson-scripts";
import { courseSections, labelOf, type PathLesson } from "./CoursePath";
import { DoneMark } from "./LessonDone";
import LessonLock from "./LessonLock";
import LessonSheet from "./LessonSheet";
import LessonStop from "./LessonStop";
import { PathDrawing } from "./PathTrack";
import ProgressTracker from "./ProgressTracker";
import { Action, Body, MAIN, Title } from "./StopLayout";
import VoicePractice from "./VoicePractice";
import { useCourseAccess } from "./useCourseAccess";
import { useCourseProgress } from "./useCourseProgress";

/**
 * The lesson page, one screen high: the path on the left, the stop they are at
 * on the right, and the button to go on always at the bottom. On phones the
 * path folds into the bar on top.
 *
 * The stops done live in the browser (chapterProgress); the lesson done, in
 * the account.
 */
interface LessonPathProps {
  courseSlug: string;
  courseName: string;
  lessonSlug: string;
  h1: string;
  description: string;
  duration: string;
  free: boolean;
  /** Who wrote it, under the crib sheet. */
  credits?: ReactNode;
  /** Every lesson of the course, in order (metadata only). */
  lessons: PathLesson[];
  /** Full lesson when the viewer can see it; null renders [paywall]. */
  lesson: SanityLesson | null;
  paywall?: ReactNode;
  /** Without access: the only thing open is a trial call. */
  trialPractice?: SanityPracticeBrief | null;
}

/** Screens that are not a stop: the situation, the end and the crib sheet. */
const START = "inicio";
const END = "fin";
const SHEET = "chuleta";

// The screen lives in the URL (?cap=cap-02) so it can be shared and survives a
// reload. Read through useSyncExternalStore so the static HTML (the situation)
// hydrates without a mismatch.
const URL_EVENT = "aprendoingles:url-change";

function subscribeUrl(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(URL_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(URL_EVENT, callback);
  };
}

function setScreen(key: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("cap", key);
  url.searchParams.delete("practica");
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(URL_EVENT));
}

export default function LessonPath({
  courseSlug,
  courseName,
  lessonSlug,
  h1,
  description,
  duration,
  free,
  credits,
  lessons,
  lesson,
  paywall,
  trialPractice,
}: LessonPathProps) {
  const search = useSyncExternalStore(subscribeUrl, () => window.location.search, () => "");
  const raw = useSyncExternalStore(subscribeProgress, () => readRaw(courseSlug, lessonSlug), () => "");
  const progress = useMemo(() => parseProgress(raw), [raw]);
  const access = useCourseAccess(courseSlug);
  const course = useCourseProgress(courseSlug);
  const canCall = !!access?.canPractice;

  const t = courseCopy(courseSlug);
  const script = lessonScript(courseSlug, lessonSlug);
  const practice = lesson ? lesson.practice : trialPractice;
  const stops = useMemo(() => (lesson ? buildLessonPath(courseSlug, lesson) : []), [courseSlug, lesson]);
  const lessonDone = !!course?.done.has(lessonSlug);
  const done = useMemo(() => {
    const here = stops.map((s) => s.key).filter((k) => progress.watched.includes(k));
    // Done on another device: this browser knows nothing about its stops.
    return new Set(lessonDone && !here.length ? stops.filter((s) => s.kind !== "call" || canCall).map((s) => s.key) : here);
  }, [stops, progress, lessonDone, canCall]);
  // Without a plan or trial calls left it can't be made: it is in sight, but it doesn't
  // count, so the lesson can still be finished.
  const locked = (s: Stop) => s.kind === "call" && access !== null && !canCall && !done.has(s.key);
  const pending = (s: Stop) => !done.has(s.key) && !locked(s);
  const total = stops.length;
  /** The first one pending after `from`; else, any left behind; else, the end. */
  const nextAfter = (from: number) =>
    (stops.find((s, i) => i > from && pending(s)) ?? stops.find((s, i) => i !== from && pending(s)))?.key ?? END;

  const index = lessons.findIndex((l) => l.slug === lessonSlug);
  const nextLesson = index >= 0 ? lessons[index + 1] : undefined;
  const nextHref = nextLesson && `/cursos/${courseSlug}/${nextLesson.slug}`;
  const nextLocked = !!nextLesson && !nextLesson.free && access !== null && !access.hasFullAccess;
  const upNext = nextLesson ? undefined : nextLevel(courseSlug);
  const sections = courseSections(lessons);
  const look = coursePath(courseSlug)?.sections[sections.findIndex((s) => s.items.some(({ i }) => i === index))];

  // Which screen: the one in the URL or, coming in, right where they left it.
  const params = new URLSearchParams(search);
  const asked = params.has("practica") && practice ? CALL_STOP : params.get("cap");
  const exists = (key: string | null): key is string =>
    lesson
      ? key === START || key === END || key === SHEET || stops.some((s) => s.key === key)
      : key === CALL_STOP && !!practice;
  const view = exists(asked)
    ? asked
    : done.size
      ? nextAfter(stops.findIndex((s) => s.key === progress.last && done.has(s.key)))
      : START;
  const at = stops.findIndex((s) => s.key === view);
  const stop = at >= 0 ? stops[at] : null;
  const videos = stops.filter((s) => s.kind === "video");

  /** Steps done and in total of the stop on screen. */
  const [bar, setBar] = useState<[number, number]>([0, 1]);
  const [menu, setMenu] = useState(false);
  /** They have chosen a stop here: from then on, a video may start by itself. */
  const [moved, setMoved] = useState(false);

  const panel = useRef<HTMLDivElement>(null);
  const path = useRef<HTMLElement>(null);
  const go = useCallback(
    (key: string) => {
      if (![START, END, SHEET].includes(key)) markOpened(courseSlug, lessonSlug, key);
      setBar([0, 1]);
      setMoved(true);
      setMenu(false);
      setScreen(key);
    },
    [courseSlug, lessonSlug],
  );
  const finish = (key: string) => {
    const next = nextAfter(stops.findIndex((s) => s.key === key));
    markWatched(courseSlug, lessonSlug, key);
    go(next);
  };

  // A new screen starts at its top, and a screen reader starts reading there.
  useEffect(() => {
    if (!moved) return;
    panel.current?.scrollTo(0, 0);
    panel.current?.focus({ preventScroll: true });
  }, [view, moved]);
  // The stop on screen, always in sight in a long path.
  useEffect(() => {
    const list = path.current;
    const now = list?.querySelector<HTMLElement>("[aria-current=step]");
    if (!list || !now) return;
    const box = list.getBoundingClientRect();
    const r = now.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) list.scrollTop += r.top - box.top - box.height / 2;
  }, [view, menu]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const talk = talkWords(t, practice?.inPerson).noun;
  const count = lessons.filter((l) => course?.done.has(l.slug)).length;

  const heading = !lesson
    ? view === CALL_STOP ? practice!.title : t.lesson.position(index + 1, lessons.length)
    : view === SHEET ? t.lesson.sheetTitle
    : view === END ? t.lesson.end
    : stop ? t.lesson.stopOf(at + 1, stops.length) : t.lesson.situation;

  return (
    <div data-lesson-room className="flex h-[calc(100dvh-4rem-1px)] min-h-[26rem]">
      {/* ── The path ── */}
      <aside
        ref={path}
        data-lesson-side
        id="camino"
        aria-label={t.yourPath}
        className={`w-full shrink-0 flex-col overflow-y-auto overscroll-contain bg-background px-5 pb-5 pt-5 lg:flex lg:w-[19rem] lg:border-r lg:border-line xl:w-[21rem] ${
          menu ? "flex max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:top-16 max-lg:z-40" : "hidden"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <Link href={`/cursos/${courseSlug}`} className="text-sm leading-snug text-foreground/60 transition-colors hover:text-gold">
            ‹ {courseName}
          </Link>
          <button type="button" onClick={() => setMenu(false)} aria-label={t.lesson.closePath} className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center text-foreground/70 lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p className="mt-3 text-sm font-semibold text-gold">
          {t.lesson.position(index + 1, lessons.length)}
        </p>
        <p className="mt-0.5 text-balance font-display text-xl font-semibold leading-tight">{h1}</p>

        {lesson && (
          <>
            <div
              role="progressbar"
              aria-label={t.stopsDone}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={done.size}
              className="mt-4 h-1.5 shrink-0 overflow-hidden rounded-full bg-foreground/15"
            >
              <div className="h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${(done.size / Math.max(1, total)) * 100}%` }} />
            </div>
            {lessonDone ? (
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-gold">
                <DoneMark label={t.done} className="h-4 w-4" /> {t.lessonDone}
              </p>
            ) : (
              <p className="mt-1.5 text-[13px] text-foreground/60">{t.lesson.stops(done.size, total)}</p>
            )}
          </>
        )}

        <ol className="mt-4">
          {lesson ? (
            <>
              <PathStop icon="pin" label={t.lesson.situation} now={view === START} done={done.size > 0 || at >= 0} doneLabel={t.done} onSelect={() => go(START)} />
              {stops.map((s, i) => (
                <PathStop
                  key={s.key}
                  icon={s.icon}
                  photo={s.kind === "video" ? s.photo : undefined}
                  label={s.label}
                  meta={locked(s) ? (access?.loggedIn ? t.lesson.needsPaidPlan : t.lesson.needsAccount) : s.meta}
                  now={view === s.key}
                  done={done.has(s.key)}
                  doneLabel={t.done}
                  last={i === stops.length - 1}
                  onSelect={() => go(s.key)}
                />
              ))}
            </>
          ) : (
            <>
              <PathStop icon="lock" label={t.lesson.wholeLesson} meta={t.lesson.withPlan} now={view !== CALL_STOP} doneLabel={t.done} last={!practice} onSelect={() => go(START)} />
              {practice && (
                <PathStop icon="mic" label={practice.title} meta={t.stop.talkMeta(!!practice.inPerson)} now={view === CALL_STOP} doneLabel={t.done} last onSelect={() => go(CALL_STOP)} />
              )}
            </>
          )}
        </ol>

        <div className="mt-4 border-t border-line pt-2">
          {lesson && (
            <button
              type="button"
              onClick={() => go(SHEET)}
              aria-current={view === SHEET ? "page" : undefined}
              className={`flex min-h-11 w-full items-center gap-3 text-left text-[15px] transition-colors hover:text-gold ${view === SHEET ? "font-semibold text-gold" : "text-foreground/80"}`}
            >
              <SketchIcon name="doc" className="h-6 w-6" />
              {t.lesson.sheetTitle}
            </button>
          )}
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-[15px] text-foreground/80 transition-colors hover:text-gold [&::-webkit-details-marker]:hidden">
              <SketchIcon name="book" className="h-6 w-6" />
              <span className="flex-1">{t.lesson.otherLessons}</span>
              <span className="text-[13px] text-foreground/60">{t.of(count, lessons.length)}</span>
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 8l5 5 5-5" />
              </svg>
            </summary>
            <div className="pb-2 pt-1">
              {sections.map((s, k) => (
                <div key={`${s.name}-${k}`}>
                  {sections.length > 1 && <p className="mt-2 text-[13px] text-foreground/60">{s.name}</p>}
                  <ol>
                    {s.items.map(({ lesson: l, i }) => (
                      <li key={l.slug}>
                        <Link
                          href={`/cursos/${courseSlug}/${l.slug}`}
                          aria-current={i === index ? "page" : undefined}
                          className={`flex min-h-10 items-center gap-2 py-1 text-[15px] leading-tight transition-colors hover:text-gold ${i === index ? "font-semibold text-gold" : "text-foreground/80"}`}
                        >
                          <span className="w-5 shrink-0 text-[13px] tabular-nums text-foreground/50">{i + 1}</span>
                          <span className="min-w-0 flex-1">{labelOf(courseSlug, l)}</span>
                          {course?.done.has(l.slug) ? <DoneMark label={t.done} /> : <LessonLock courseSlug={courseSlug} free={l.free} />}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </details>
        </div>
        {/* The site's footer is not on this page: what the law asks to keep at hand. */}
        <p lang="es" className="mt-auto flex gap-4 pt-4 text-xs text-foreground/50">
          <Link href="/aviso-legal" className="hover:text-gold">Aviso legal</Link>
          <Link href="/privacidad" className="hover:text-gold">Privacidad</Link>
          <Link href="/cookies" className="hover:text-gold">Cookies</Link>
        </p>
      </aside>

      {/* ── The stop ── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {lesson && <ProgressTracker courseSlug={courseSlug} lessonSlug={lessonSlug} />}
        <div data-lesson-top className="flex h-12 shrink-0 items-center gap-4 border-b border-line px-4 sm:px-8">
          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-expanded={menu}
            aria-controls="camino"
            className="-ml-1 flex h-11 shrink-0 items-center gap-2 text-sm font-semibold text-gold lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 5v14M6 5h.01M6 12h.01M6 19h.01M11 5h8M11 12h8M11 19h8" />
            </svg>
            {t.yourPath}
          </button>
          <p className="shrink-0 text-sm text-foreground/60">{heading}</p>
          {stop && stop.kind !== "call" && stop.kind !== "video" && bar[1] > 1 && (
            <div className="ml-auto flex w-full max-w-60 gap-1 sm:gap-1.5" aria-hidden="true">
              {Array.from({ length: bar[1] }, (_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i < bar[0] ? "bg-gold" : "bg-foreground/15"}`} />
              ))}
            </div>
          )}
        </div>

        <div ref={panel} data-stop-scroll tabIndex={-1} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain outline-none">
          {/* The situation. In the static HTML, with the title of the page. */}
          <div className={view === START ? "flex flex-1 flex-col" : "hidden"}>
            <Body>
              {lesson && look && <div className="w-full max-w-sm max-sm:max-w-60"><PathDrawing art={look.art} /></div>}
              <h1 className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">{h1}</h1>
              <p className="max-w-2xl text-lg leading-relaxed text-foreground/80">{lesson?.intro || description}</p>
              {!lesson && <div className="max-w-2xl">{paywall}</div>}
            </Body>
            {lesson && (
              <Action
                message={
                  <span className="text-foreground/60">
                    {t.lesson.sizeOf(stops.length, duration)}
                    {free && <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[13px] font-medium text-gold">{t.free}</span>}
                  </span>
                }
              >
                <button type="button" onClick={() => go(done.size ? nextAfter(-1) : stops[0]?.key ?? END)} className={MAIN}>
                  {done.size ? t.next : t.start}
                </button>
              </Action>
            )}
            {!lesson && practice && (
              <Action message={t.lesson.tryTalk(talk)}>
                <button type="button" onClick={() => go(CALL_STOP)} className={MAIN}>
                  {t.lesson.goToTalk(talk)}
                </button>
              </Action>
            )}
          </div>

          {lesson && stop && stop.kind !== "call" && (
            <LessonStop
              key={stop.key}
              stop={stop}
              lesson={lesson}
              courseSlug={courseSlug}
              autoplay={moved}
              setBar={setBar}
              ending={script?.ending}
              after={
                practice
                  ? { label: t.lesson.nowTalk(talk), go: () => go(CALL_STOP) }
                  : nextLesson && nextHref
                    ? { label: t.lesson.nextUp(labelOf(courseSlug, nextLesson)), href: nextHref }
                    : { label: t.next, go: () => go(END) }
              }
              onFinish={() => finish(stop.key)}
              onQuizDone={() => {
                // Stay here: its result is still on screen.
                setScreen(QUIZ_STOP);
                markWatched(courseSlug, lessonSlug, QUIZ_STOP);
              }}
              videoOf={stop.kind === "video" ? [videos.indexOf(stop) + 1, videos.length] : undefined}
            />
          )}

          {practice && (
            // Always mounted: going to another stop must never cut a call.
            <div id="practica" className={view === CALL_STOP ? "flex flex-1 flex-col" : "hidden"}>
              <VoicePractice courseSlug={courseSlug} lessonSlug={lessonSlug} practice={practice} onSkip={lesson ? () => go(END) : undefined} />
            </div>
          )}

          {view === END && (
            <div className="flex flex-1 flex-col">
              <Body>
                <SketchIcon name="flag" className="h-14 w-14 text-gold" />
                <Title>{lessonDone ? t.lessonDone : t.lesson.end}</Title>
                {stops.filter(locked).map((s) => (
                  <p key={s.key} className="max-w-xl text-foreground/70">
                    {t.lesson.talkLeft(talk)}{" "}
                    <button type="button" onClick={() => go(s.key)} className="font-semibold text-gold underline">
                      {s.label}
                    </button>
                  </p>
                ))}
                {!lessonDone && course?.loggedIn && (
                  <p className="max-w-xl text-foreground/70">{t.lesson.howItCounts(practice && canCall ? talk : null)}</p>
                )}
                {nextLesson ? (
                  <div>
                    <p className="text-sm text-foreground/60">{t.nextLesson}</p>
                    <p className="text-lg font-semibold">
                      {labelOf(courseSlug, nextLesson)}
                      {nextLocked && <span className="font-normal text-foreground/60">{t.lesson.endNextLocked}</span>}
                    </p>
                  </div>
                ) : (
                  <p className="text-lg">{upNext ? t.lesson.levelUp(upNext.level) : t.endOfCourse}</p>
                )}
              </Body>
              <Action>
                <Link href={nextHref ?? `/cursos/${upNext?.slug ?? courseSlug}`} className={MAIN}>
                  {nextLesson ? t.lesson.toNextLesson : upNext ? t.lesson.toLevel(upNext.level) : t.seeCourse}
                </Link>
              </Action>
            </div>
          )}

          {/* Always in the HTML: it is the lesson's text for search engines. */}
          {lesson && (
            <div className={view === SHEET ? "" : "hidden"}>
              <Body>
                <LessonSheet lesson={lesson} courseSlug={courseSlug} />
                {credits && <p className="border-t border-line pb-6 pt-4 text-sm text-foreground/60">{credits}</p>}
              </Body>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** One stop of the path, joined to the next by a line that is gold once done. */
function PathStop({
  icon,
  photo,
  label,
  meta,
  now,
  done = false,
  doneLabel,
  last,
  onSelect,
}: {
  icon: SketchIconName;
  photo?: string;
  label: string;
  meta?: string;
  now: boolean;
  done?: boolean;
  doneLabel: string;
  last?: boolean;
  onSelect: () => void;
}) {
  return (
    <li className="relative">
      {!last && <span aria-hidden="true" className={`absolute left-5 top-6 h-full w-0.5 -translate-x-1/2 ${done ? "bg-gold" : "bg-foreground/20"}`} />}
      <button type="button" onClick={onSelect} aria-current={now ? "step" : undefined} className="group relative flex min-h-[3.25rem] w-full items-center gap-3 py-1 text-left">
        <span
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            now
              ? "border-gold bg-background text-foreground ring-4 ring-gold/25"
              : done
                ? "border-gold bg-gold text-ink"
                : "border-foreground/30 bg-background text-foreground/70 group-hover:border-gold group-hover:text-gold"
          }`}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- 208px files, already at their size
            <img src={photo} alt="" width={208} height={208} loading="lazy" className="h-full w-full rounded-full object-cover" />
          ) : (
            <SketchIcon name={icon} className="h-5 w-5" />
          )}
          {done && <DoneMark label={doneLabel} className="absolute -bottom-1 -right-1 h-[18px] w-[18px] border-2 border-background" />}
        </span>
        <span className="min-w-0 leading-tight">
          <span className={`block text-[15px] transition-colors group-hover:text-gold ${now ? "font-semibold text-gold" : "font-medium"}`}>{label}</span>
          {meta && <span className="mt-0.5 block text-[13px] text-foreground/60">{meta}</span>}
        </span>
      </button>
    </li>
  );
}
