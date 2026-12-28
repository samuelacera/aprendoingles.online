"use client";

import { useState } from "react";
import Link from "next/link";
import { hasPath } from "@/lib/course-path";
import type { SanityLesson } from "@/sanity/queries";
import SketchIcon from "@/components/SketchIcon";
import { DoneMark } from "./LessonDone";
import SpeakButton from "./SpeakButton";
import { refreshCourseProgress } from "./useCourseProgress";

/** "practice" is rendered by VoicePractice, not here (every part below hides). */
export type LessonTab = "content" | "vocabulary" | "exercise" | "practice";

interface LessonContentProps {
  lesson: SanityLesson;
  courseSlug: string;
  /**
   * Show only one part of the lesson. Every part stays mounted (just
   * hidden), so switching tabs never loses the exercise answers. Without a
   * tab, the whole lesson is shown in reading order.
   */
  tab?: LessonTab;
}

export default function LessonContent({
  lesson,
  courseSlug,
  tab,
}: LessonContentProps) {
  const hide = (part: LessonTab) => (tab && tab !== part ? "hidden" : "");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [notSaved, setNotSaved] = useState<"login" | "error" | null>(null);

  function handleSelect(questionIdx: number, optionIdx: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionIdx]: optionIdx }));
  }

  const correctCount = lesson.exercise.questions.filter(
    (q, i) => answers[i] === q.correct
  ).length;

  async function handleSubmit() {
    setSubmitted(true);

    // The endpoint requires auth: logged-out previewers get a 401 and are
    // told that nothing is being kept.
    const total = lesson.exercise.questions.length;
    const score = lesson.exercise.questions.filter(
      (q, i) => answers[i] === q.correct
    ).length;

    const report = (body: object) =>
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, lessonSlug: lesson.slug, ...body }),
      });
    try {
      await report({ action: "quiz", quizScore: score, quizTotal: total });
      const r = await report({ action: "complete" });
      if (r.ok) refreshCourseProgress();
      else setNotSaved(r.status === 401 ? "login" : "error");
    } catch {
      setNotSaved("error");
    }
    setSaved(true);
  }

  return (
    <div className="space-y-12 text-foreground">
      <div className={hide("content")}>
        <p className="text-foreground/70 leading-relaxed text-lg">{lesson.intro}</p>
      </div>

      <div className={hide("vocabulary")}>
        <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold">
          <SketchIcon name="words" className="h-9 w-9 text-gold" />
          Vocabulario clave
        </h2>
        <div className="grid gap-4">
          {lesson.vocabulary.map((v, i) => (
            <div key={i} className="bg-surface border border-line rounded-xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-lg break-words">{v.term}</p>
                  <p className="text-foreground/70">{v.definition}</p>
                </div>
                {v.term && <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={v.term} />}
              </div>
              {v.example && (
                <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <p className="text-sm text-gold italic">&ldquo;{v.example}&rdquo;</p>
                  <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={v.example} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={hide("content")}>
        <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold">
          <SketchIcon name="chat" className="h-9 w-9 text-gold" />
          Frases y expresiones clave
        </h2>
        <div className="space-y-4">
          {lesson.keyPhrases.map((p, i) => (
            <div key={i} className="border border-line rounded-xl p-4 sm:p-5">
              <div className="mb-1 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <p className="font-semibold text-foreground text-lg">&ldquo;{p.phrase}&rdquo;</p>
                {p.phrase && <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={p.phrase} />}
              </div>
              <p className="text-foreground/70 text-sm mb-2">{p.translation}</p>
              <p className="text-xs text-foreground/40">Contexto: {p.context}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={hide("exercise")}>
        <h2 className="mb-2 flex items-center gap-3 font-display text-2xl font-semibold">
          <SketchIcon name="exercise" className="h-9 w-9 text-gold" />
          Ejercicio
        </h2>
        <p className="text-foreground/50 mb-6">{lesson.exercise.instruction}</p>
        <div className="space-y-6">
          {lesson.exercise.questions.map((q, qi) => (
            <div key={qi} className="bg-surface border border-line rounded-xl p-5">
              <p className="font-medium text-foreground mb-3">
                {qi + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  let style = "border-line text-foreground/80 hover:border-gold/40";
                  if (answers[qi] === oi && !submitted) style = "border-gold bg-gold/10 text-foreground";
                  if (submitted && oi === q.correct) style = "border-emerald-500 bg-emerald-500/10 text-foreground";
                  if (submitted && answers[qi] === oi && oi !== q.correct) style = "border-rose-500 bg-rose-500/10 text-foreground";

                  return (
                    <button
                      key={oi}
                      onClick={() => handleSelect(qi, oi)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < lesson.exercise.questions.length}
            className="mt-6 bg-gold text-ink font-semibold px-6 py-3 rounded-lg hover:bg-gold-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Comprobar respuestas
          </button>
        ) : (
          <div className="mt-6 flex items-center gap-4 bg-surface-2 border border-line rounded-xl p-5">
            <SketchIcon
              name={correctCount === lesson.exercise.questions.length ? "star" : "steps"}
              className="h-12 w-12 text-gold"
            />
            <div>
            <p className="font-semibold text-foreground">
              Resultado: {correctCount}/{lesson.exercise.questions.length} correctas
            </p>
            <p className="text-sm text-foreground/50 mt-1">
              {correctCount === lesson.exercise.questions.length
                ? "¡Excelente! Has acertado todas."
                : "Revisa las respuestas marcadas en rojo y vuelve a intentarlo."}
            </p>
            {saved && !notSaved && (
              <p className="mt-3 flex items-center gap-2 font-semibold text-gold">
                <DoneMark /> Lección hecha
              </p>
            )}
            {notSaved === "login" && (
              <p className="mt-3 text-sm">
                <Link href={`/login?next=${encodeURIComponent(`/cursos/${courseSlug}/${lesson.slug}`)}`} className="text-gold underline">
                  Entra en tu cuenta
                </Link>{" "}
                para que se marque como hecha.
              </p>
            )}
            {notSaved === "error" && (
              <p role="alert" className="mt-3 text-sm">
                No se ha podido marcar como hecha. Recarga la página y comprueba el ejercicio otra vez.
              </p>
            )}
            {/* Only once the lesson is saved, so the path is up to date. */}
            {saved && hasPath(courseSlug) && (
              <Link
                href={`/cursos/${courseSlug}#camino`}
                className="mt-4 inline-block rounded-lg bg-gold px-5 py-3 font-semibold text-ink transition-colors hover:bg-gold-light"
              >
                Volver al camino
              </Link>
            )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
