"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SanityLesson } from "@/sanity/queries";
import { courseCopy, type CourseCopy } from "@/lib/course-copy";
import { shuffled, type LessonStop, type MailRound, type MatchRound, type OrderRound } from "@/lib/lesson-path";
import type { LessonScript } from "@/lib/lesson-scripts";
import { DoneMark } from "./LessonDone";
import SpeakButton from "./SpeakButton";
import VideoPlayer from "./VideoPlayer";
import { refreshCourseProgress } from "./useCourseProgress";

/**
 * One stop of the lesson, full screen: a video or a short practice in steps.
 * Mistakes never end a practice: the learner tries again until it's right.
 */
interface Props {
  stop: LessonStop;
  lesson: SanityLesson;
  courseSlug: string;
  /** Steps of the bar on top for videos: which one of how many. */
  video?: { n: number; of: number };
  ending?: LessonScript["ending"];
  /** What comes after the exercise. */
  after: { label: string; go: () => void } | { label: string; href: string } | null;
  onClose: () => void;
  /** Done: back to the path. */
  onFinish: () => void;
  /** The exercise is done, but its result is still on screen. */
  onQuizDone: () => void;
}

const MAIN =
  "block w-full rounded-lg bg-gold px-6 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-gold-light disabled:cursor-default disabled:opacity-40 disabled:hover:bg-gold";
const OPTION = "min-h-14 w-full rounded-xl border-[1.5px] px-4 py-3 text-left font-medium leading-snug transition-colors";
const IDLE = "border-line hover:border-gold";
const PICKED = "border-gold bg-gold/10";
const RIGHT = "border-gold bg-gold text-ink";
const WRONG = "border-line opacity-40";

export default function LessonStopDialog(props: Props) {
  const { stop, onClose } = props;
  const t = courseCopy(props.courseSlug);
  const ref = useRef<HTMLDialogElement>(null);
  // Steps done and in total of this stop, reported by each practice.
  const [bar, setBar] = useState<[number, number]>([0, 1]);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) {
      d.showModal();
      // The dialog itself, not its first button (the cross).
      d.focus();
    }
    return () => d?.close();
  }, []);

  const [now, of] = props.video ? [props.video.n, props.video.of] : bar;
  return (
    <dialog
      ref={ref}
      aria-label={stop.label}
      tabIndex={-1}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background text-foreground outline-none"
    >
      <div className={`mx-auto flex min-h-full flex-col px-4 pb-8 pt-3 sm:px-6 ${stop.kind === "video" ? "max-w-4xl" : "max-w-xl"}`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.backToPath}
            className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-foreground/70 hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {Array.from({ length: of }, (_, i) => (
              <span key={i} className={`h-2 flex-1 rounded-full transition-colors ${i < now ? "bg-gold" : "bg-foreground/15"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-4 pt-5">
          <StopBody {...props} t={t} setBar={setBar} />
        </div>
      </div>
    </dialog>
  );
}

function StopBody(props: Props & { t: CourseCopy; setBar: (b: [number, number]) => void }) {
  const { stop, courseSlug, lesson, onFinish, setBar, t } = props;
  switch (stop.kind) {
    case "video":
      return (
        <>
          <VideoPlayer
            t={t}
            chapter={stop.chapter}
            autoplay
            onEnded={() => {
              if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
              onFinish();
            }}
          />
          <Title>{stop.label}</Title>
          {stop.chapter.summary && <p className="text-foreground/70">{stop.chapter.summary}</p>}
          <button type="button" onClick={onFinish} className={MAIN}>
            {t.stop.watched}
          </button>
        </>
      );
    case "words":
      return (
        <Steps
          setBar={setBar}
          onFinish={onFinish}
          steps={[
            (next) => (
              <Listen
                title={t.stop.listenWords}
                action={t.stop.practise}
                items={stop.cards.map((c) => ({ en: c.term, es: c.definition, more: c.example, speakMore: true }))}
                courseSlug={courseSlug}
                lessonSlug={lesson.slug}
                onNext={next}
              />
            ),
            ...stop.rounds.map((round) => {
              const step = (next: () => void) => <Match t={t} round={round} onNext={next} />;
              return step;
            }),
          ]}
        />
      );
    case "phrases": {
      const { match } = stop;
      return (
        <Steps
          setBar={setBar}
          onFinish={onFinish}
          steps={[
            (next) => (
              <Listen
                title={t.stop.listenPhrases}
                action={t.stop.practise}
                items={stop.cards.map((c) => ({ en: c.phrase, es: c.translation, more: c.context }))}
                courseSlug={courseSlug}
                lessonSlug={lesson.slug}
                onNext={next}
              />
            ),
            ...(match ? [(next: () => void) => <Match t={t} round={match} onNext={next} />] : []),
            ...stop.order.map((round) => {
              const step = (next: () => void) => <Order t={t} round={round} onNext={next} />;
              return step;
            }),
          ]}
        />
      );
    }
    case "mail":
      return <Mail t={t} mail={stop.mail} setBar={setBar} onFinish={onFinish} />;
    case "quiz":
      return <Quiz {...props} />;
    default:
      return null;
  }
}

const Title = ({ children, lang }: { children: ReactNode; lang?: string }) => (
  <h2 lang={lang} className="text-balance font-display text-2xl font-semibold leading-tight sm:text-[28px]">
    {children}
  </h2>
);

/** What the learner is told, and the button that waits for them. */
function Footer({ message, ready, onNext, label }: { message: string; ready: boolean; onNext: () => void; label: string }) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (ready) button.current?.focus();
  }, [ready]);
  return (
    <>
      <p role="status" className="min-h-12 font-medium">
        {message}
      </p>
      <button ref={button} type="button" disabled={!ready} onClick={onNext} className={MAIN}>
        {label}
      </button>
    </>
  );
}

/** Runs the steps of a stop one after another. */
function Steps({
  steps,
  setBar,
  onFinish,
}: {
  steps: ((next: () => void) => ReactNode)[];
  setBar: (b: [number, number]) => void;
  onFinish: () => void;
}) {
  const [i, setI] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setBar([i + 1, steps.length]);
    top.current?.closest("dialog")?.scrollTo(0, 0);
  }, [i, steps.length, setBar]);
  return (
    <div key={i} ref={top} className="flex flex-1 flex-col gap-4">
      {steps[i](() => (i + 1 < steps.length ? setI(i + 1) : onFinish()))}
    </div>
  );
}

function Listen({
  title,
  action,
  items,
  courseSlug,
  lessonSlug,
  onNext,
}: {
  title: string;
  /** The button to go on. */
  action: string;
  items: { en: string; es: string; more?: string; speakMore?: boolean }[];
  courseSlug: string;
  lessonSlug: string;
  onNext: () => void;
}) {
  return (
    <>
      <Title>{title}</Title>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((it) => (
          <li key={it.en} className="py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="break-words text-lg font-semibold leading-snug" lang="en">{it.en}</p>
                <p className="mt-0.5 text-foreground/80">{it.es}</p>
              </div>
              <SpeakButton courseSlug={courseSlug} lessonSlug={lessonSlug} text={it.en} />
            </div>
            {it.more && (
              <div className="mt-2 flex items-start justify-between gap-3">
                <p className="text-[15px] text-foreground/60" lang={it.speakMore ? "en" : undefined}>{it.more}</p>
                {it.speakMore && <SpeakButton courseSlug={courseSlug} lessonSlug={lessonSlug} text={it.more} />}
              </div>
            )}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onNext} className={MAIN}>
        {action}
      </button>
    </>
  );
}

function Match({ t, round, onNext }: { t: CourseCopy; round: MatchRound; onNext: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set());
  const [message, setMessage] = useState("");
  const right = shuffled(round.pairs.map((_, i) => i));
  const ready = solved.size === round.pairs.length;

  function answer(i: number) {
    if (picked === null) return setMessage(t.stop.startLeft);
    if (i !== picked) return setMessage(t.stop.wrongPair);
    const all = new Set(solved).add(i);
    setSolved(all);
    setPicked(null);
    setMessage(all.size === round.pairs.length ? round.done : "");
  }

  return (
    <>
      <Title>{round.title}</Title>
      <p className="text-foreground/60">{round.hint}</p>
      <div className="grid grid-cols-[2fr_3fr] gap-2.5">
        {round.pairs.map(([en], row) => {
          const other = right[row];
          return [
            <button
              key={`a${row}`}
              type="button"
              lang="en"
              data-pair={row}
              disabled={solved.has(row)}
              aria-pressed={picked === row}
              onClick={() => {
                setPicked(row);
                setMessage("");
              }}
              className={`${OPTION} break-words ${solved.has(row) ? `${RIGHT} opacity-50` : picked === row ? PICKED : IDLE}`}
            >
              {en}
            </button>,
            <button
              key={`b${row}`}
              type="button"
              lang={round.rightEn ? "en" : undefined}
              data-answer={other}
              disabled={solved.has(other)}
              onClick={() => answer(other)}
              className={`${OPTION} break-words ${solved.has(other) ? `${RIGHT} opacity-50` : IDLE}`}
            >
              {round.pairs[other][1]}
            </button>,
          ];
        })}
      </div>
      <Footer label={t.next} message={message} ready={ready} onNext={onNext} />
    </>
  );
}

function Order({ t, round, onNext }: { t: CourseCopy; round: OrderRound; onNext: () => void }) {
  const words = shuffled(round.en.split(/\s+/));
  const [picked, setPicked] = useState<number[]>([]);
  const full = picked.length === words.length;
  const ok = full && picked.map((i) => words[i]).join(" ") === round.en.split(/\s+/).join(" ");
  const chip = "min-h-12 rounded-xl border-[1.5px] px-4 py-2 font-medium transition-colors";
  return (
    <>
      <Title>{t.stop.order}</Title>
      <p className="text-foreground/70">{round.es}</p>
      <div className="flex min-h-20 flex-wrap items-center gap-2 border-b-2 border-line py-3" lang="en">
        {picked.map((i) => (
          <button
            key={i}
            type="button"
            disabled={ok}
            onClick={() => setPicked(picked.filter((p) => p !== i))}
            className={`${chip} ${ok ? RIGHT : IDLE}`}
          >
            {words[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" lang="en">
        {words.map((w, i) => (
          <button
            key={i}
            type="button"
            data-word={w}
            disabled={picked.includes(i)}
            onClick={() => setPicked([...picked, i])}
            className={`${chip} ${IDLE} disabled:border-line disabled:opacity-20`}
          >
            {w}
          </button>
        ))}
      </div>
      <Footer
        label={t.next}
        message={ok ? t.stop.right : full ? t.stop.almost : ""}
        ready={ok}
        onNext={onNext}
      />
    </>
  );
}

function Mail({ t, mail, setBar, onFinish }: { t: CourseCopy; mail: MailRound; setBar: (b: [number, number]) => void; onFinish: () => void }) {
  const { gaps } = mail;
  const [k, setK] = useState(0);
  const [missed, setMissed] = useState<number | null>(null);
  useEffect(() => setBar([k, gaps.length]), [k, gaps.length, setBar]);
  const line = (i: number) => gaps[i].options[gaps[i].correct];
  const ready = k === gaps.length;
  const width = ["w-[92%]", "w-[78%]", "w-[64%]"];
  return (
    <>
      <Title>{ready ? t.stop.mailReady : gaps[k].ask}</Title>
      <div lang="en" className="overflow-hidden rounded-xl border border-line bg-surface">
        <p className="border-b border-line px-4 py-2.5">
          <span className="text-foreground/50">To:</span> {mail.to}
        </p>
        <p className="border-b border-line px-4 py-2.5">
          <span className="text-foreground/50">Subject:</span> {k > 0 ? line(0) : "…"}
        </p>
        <div className="grid min-h-36 content-start gap-2.5 px-4 py-3.5">
          <p>{mail.greeting}</p>
          {gaps.slice(1).map((_, j) =>
            k > j + 1 ? (
              <p key={j}>{line(j + 1)}</p>
            ) : (
              <span key={j} aria-hidden="true" className={`h-3 rounded-md ${width[j % 3]} ${k === j + 1 ? "bg-gold/50" : "bg-foreground/15"}`} />
            ),
          )}
        </div>
      </div>
      {ready ? (
        <Footer message={mail.ready} ready onNext={onFinish} label={t.stop.send} />
      ) : (
        <>
          <div className="grid gap-2.5" lang="en">
            {gaps[k].options.map((o, i) => (
              <button
                key={o}
                type="button"
                data-option={i}
                disabled={missed === i}
                onClick={() => {
                  if (i !== gaps[k].correct) return setMissed(i);
                  setMissed(null);
                  setK(k + 1);
                }}
                className={`${OPTION} ${missed === i ? WRONG : IDLE}`}
              >
                {o}
              </button>
            ))}
          </div>
          <p role="status" className="min-h-12 font-medium">
            {missed !== null && gaps[k].why}
          </p>
        </>
      )}
    </>
  );
}

function Quiz({ t, lesson, courseSlug, ending, after, onQuizDone, setBar, onClose }: Props & { t: CourseCopy; setBar: (b: [number, number]) => void }) {
  const { questions, instruction } = lesson.exercise;
  const [k, setK] = useState(0);
  const [missed, setMissed] = useState<ReadonlySet<number>>(new Set());
  const [right, setRight] = useState(false);
  /** Right at the first try: that is the score. */
  const [score, setScore] = useState(0);
  const [saved, setSaved] = useState<"saving" | "yes" | "login" | "error">("saving");
  const over = k === questions.length;
  useEffect(() => setBar([over ? k : k + (right ? 1 : 0), questions.length]), [k, over, right, questions.length, setBar]);

  async function save(total: number) {
    const report = (body: object) =>
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, lessonSlug: lesson.slug, ...body }),
      });
    try {
      await report({ action: "quiz", quizScore: score, quizTotal: total });
      const r = await report({ action: "complete" });
      // Logged out, the endpoint answers 401: nothing is being kept, and they are told.
      setSaved(r.ok ? "yes" : r.status === 401 ? "login" : "error");
      if (r.ok) refreshCourseProgress();
    } catch {
      setSaved("error");
    }
  }

  if (over) {
    return (
      <>
        {ending && (
          // eslint-disable-next-line @next/next/no-img-element -- one static picture, already at its size
          <img src={ending.image} alt={ending.alt} width={1000} height={563} className="aspect-video w-full rounded-2xl object-cover" />
        )}
        <Title>{ending?.title ?? (score === questions.length ? t.stop.allFirstTry : t.stop.finished)}</Title>
        {ending && (
          <>
            <p lang="en" className="text-lg font-medium">{t.quote[0]}{ending.quote}{t.quote[1]}</p>
            <p className="text-foreground/70">{ending.translation}</p>
          </>
        )}
        <p>
          {t.stop.score(score, questions.length)}
          {ending && ` ${ending.text}`}
          {!ending && score < questions.length && t.stop.review}
        </p>
        <div role="status" className="min-h-7">
          {saved === "yes" && (
            <p className="flex items-center gap-2 font-semibold text-gold">
              <DoneMark label={t.done} /> {t.lessonDone}
            </p>
          )}
          {saved === "login" && (
            <p>
              <Link href={`/login?next=${encodeURIComponent(`/cursos/${courseSlug}/${lesson.slug}`)}`} className="text-gold underline">
                {t.stop.login}
              </Link>{" "}
              {t.stop.loginRest}
            </p>
          )}
          {saved === "error" && <p>{t.stop.notSaved}</p>}
        </div>
        {after &&
          ("href" in after ? (
            <Link href={after.href} className={MAIN}>
              {after.label}
            </Link>
          ) : (
            <button type="button" onClick={after.go} className={MAIN}>
              {after.label}
            </button>
          ))}
        <button type="button" onClick={onClose} className="min-h-11 text-foreground/60 hover:text-gold">
          {t.backToPath}
        </button>
      </>
    );
  }

  const q = questions[k];
  const text = right ? q.question.replace(/_{2,}/, q.options[q.correct]) : q.question.replace(/_{2,}/, "_____");
  return (
    <>
      <p className="text-foreground/60">
        {instruction} <span className="whitespace-nowrap">({t.of(k + 1, questions.length)})</span>
      </p>
      <Title>{text}</Title>
      <div className="grid gap-2.5">
        {q.options.map((o, i) => (
          <button
            key={i}
            type="button"
            data-option={i}
            disabled={right || missed.has(i)}
            onClick={() => {
              if (i !== q.correct) return setMissed(new Set(missed).add(i));
              setRight(true);
              if (!missed.size) setScore(score + 1);
            }}
            className={`${OPTION} ${right && i === q.correct ? RIGHT : missed.has(i) ? WRONG : IDLE}`}
          >
            {o}
          </button>
        ))}
      </div>
      <Footer
        key={k}
        label={t.next}
        message={right ? t.stop.correct : missed.size ? t.stop.wrong : ""}
        ready={right}
        onNext={() => {
          setMissed(new Set());
          setRight(false);
          setK(k + 1);
          if (k + 1 === questions.length) {
            onQuizDone();
            void save(questions.length);
          }
        }}
      />
    </>
  );
}
