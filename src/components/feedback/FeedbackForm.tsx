"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import SketchIcon from "@/components/SketchIcon";
import { MAX_LENGTH, STEPS, isAsked, missing, type Answers, type Question } from "@/lib/user-test";

const DRAFT = "aprendoingles:opinion";
const FIELD =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-foreground outline-none focus:border-transparent focus:ring-2 focus:ring-gold/60";
const OPTION =
  "flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface-2 px-4 py-3 transition-colors hover:border-gold/50 has-checked:border-gold has-checked:bg-gold/10 has-focus-visible:ring-2 has-focus-visible:ring-gold/60";

type Screen = number | "intro" | "done";

/** Questionnaire of the user tests: five short screens (questions in lib/user-test.ts). */
export default function FeedbackForm() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [answers, setAnswers] = useState<Answers>({});
  const [id, setId] = useState("");
  const [pending, setPending] = useState<string[]>([]);
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);

  // Half-filled answers survive a reload or a look back at the site. Read
  // after mount: the page is static and the server doesn't have them.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const d = JSON.parse(localStorage.getItem(DRAFT) ?? "null");
        if (d?.id && d.answers && STEPS[d.screen]) {
          setId(d.id);
          setAnswers(d.answers);
          setScreen(d.screen);
        }
      } catch {}
    });
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (typeof screen !== "number" || !id) return;
    try {
      localStorage.setItem(DRAFT, JSON.stringify({ id, screen, answers }));
    } catch {}
  }, [id, screen, answers]);

  // Each screen starts at the top, and is announced to screen readers.
  useEffect(() => {
    if (screen === "intro") return;
    window.scrollTo({ top: 0 });
    title.current?.focus({ preventScroll: true });
  }, [screen]);

  const answer = (q: Question, value: Answers[string]) => {
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setPending((p) => p.filter((x) => x !== q.id));
  };

  function start() {
    setId(crypto.randomUUID());
    setScreen(0);
  }

  async function next(e: FormEvent) {
    e.preventDefault();
    if (typeof screen !== "number" || sending) return;
    setError(null);
    const left = missing(STEPS[screen].questions, answers);
    setPending(left);
    if (left.length) {
      const el = document.getElementById(`q-${left[0]}`);
      el?.scrollIntoView({ block: "center" });
      el?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
      return;
    }
    if (screen < STEPS.length - 1) {
      setScreen(screen + 1);
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/v1/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, answers, website }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error?.message ?? "No se ha podido enviar. Inténtalo de nuevo.");
      try {
        localStorage.removeItem(DRAFT);
      } catch {}
      setScreen("done");
    } catch (err) {
      setError(
        err instanceof Error && !(err instanceof TypeError)
          ? err.message
          : "Parece que no hay conexión. Tus respuestas siguen aquí: inténtalo de nuevo.",
      );
    } finally {
      setSending(false);
    }
  }

  if (screen === "intro") {
    return (
      <Shell>
        <div className="pt-6 text-center sm:pt-12">
          <SketchIcon name="chat" className="mx-auto h-16 w-16 text-gold" />
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] sm:text-6xl">
            Cuéntanos <span className="italic text-gold">la verdad</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground/70">
            Has probado aprendoingles.online y queremos saber cómo te ha ido. No te examinamos a ti: examinamos la web.
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-8 w-full rounded-full bg-gold px-10 py-4 text-lg font-semibold text-ink transition-colors hover:bg-gold-light sm:w-auto"
          >
            Empezar
          </button>
          <p className="mt-4 text-sm text-foreground/60">Unos 5 minutos · Sin registro · Puedes no decir tu nombre</p>
          <p className="mt-10 text-sm text-foreground/60">
            ¿Aún no la has probado?{" "}
            <Link href="/cursos" className="text-gold underline">
              Date una vuelta
            </Link>{" "}
            y vuelve después.
          </p>
        </div>
      </Shell>
    );
  }

  if (screen === "done") {
    return (
      <Shell>
        <div className="pt-6 text-center sm:pt-12">
          <SketchIcon name="star" className="mx-auto h-16 w-16 text-gold" />
          <h1 ref={title} tabIndex={-1} className="mt-6 font-display text-4xl font-bold outline-none sm:text-5xl">
            Recibido. ¡Gracias!
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-foreground/70">
            Vamos a leer todo lo que nos has contado, también lo que escuece.
          </p>
          <Link
            href="/cursos"
            className="mt-8 inline-block rounded-full border border-line px-8 py-3.5 font-semibold transition-colors hover:bg-overlay"
          >
            Volver a los cursos
          </Link>
        </div>
      </Shell>
    );
  }

  const step = STEPS[screen];
  const last = screen === STEPS.length - 1;

  return (
    <>
      <div className="sticky top-16 z-10 border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-2xl items-center gap-4 px-4">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-overlay">
            <div
              className="h-full rounded-full bg-gold transition-all duration-500"
              style={{ width: `${((screen + 1) / STEPS.length) * 100}%` }}
            />
          </div>
          <span className="text-sm text-foreground/60">
            Paso {screen + 1} de {STEPS.length}
          </span>
        </div>
      </div>
      <Shell>
        <form key={screen} onSubmit={next} noValidate className="animate-[fadeIn_.25s_ease-out]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{step.eyebrow}</p>
          <h1 ref={title} tabIndex={-1} className="font-display text-3xl font-bold leading-tight outline-none sm:text-4xl">
            {step.title}
          </h1>
          {step.sub && <p className="mt-2 text-foreground/70">{step.sub}</p>}

          <div className="mt-8 space-y-9">
            {step.questions
              .filter((q) => isAsked(q, answers))
              .map((q) => (
                <Field key={q.id} q={q} value={answers[q.id]} missing={pending.includes(q.id)} onChange={(v) => answer(q, v)} />
              ))}
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
          />

          {last && (
            <p className="mt-8 text-sm text-foreground/60">
              Usamos tus respuestas solo para mejorar la web.{" "}
              <a href="/privacidad" target="_blank" className="text-gold underline">
                Privacidad
              </a>
            </p>
          )}
          {error && (
            <p role="alert" className="mt-6 rounded-xl border border-red-500/40 px-4 py-3">
              {error}
            </p>
          )}

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setPending([]);
                setScreen(screen === 0 ? "intro" : screen - 1);
              }}
              className="rounded-xl border border-line px-6 py-4 font-medium text-foreground/80 transition-colors hover:bg-overlay"
            >
              Atrás
            </button>
            <button
              type="submit"
              disabled={sending}
              className="flex-1 rounded-xl bg-gold px-6 py-4 font-semibold text-ink transition-colors hover:bg-gold-light disabled:opacity-60"
            >
              {sending ? "Enviando…" : last ? "Enviar" : "Siguiente"}
            </button>
          </div>
        </form>
      </Shell>
    </>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-[calc(100svh-64px)] bg-background pb-16 text-foreground">
      <div className="mx-auto max-w-2xl px-4 pt-8 sm:pt-12">{children}</div>
    </section>
  );
}

function Field({
  q,
  value,
  missing,
  onChange,
}: {
  q: Question;
  value: Answers[string] | undefined;
  missing: boolean;
  onChange: (v: Answers[string]) => void;
}) {
  const written = q.type === "text" || q.type === "long";
  const note = [q.hint && `h-${q.id}`, missing && `e-${q.id}`].filter(Boolean).join(" ") || undefined;
  const label = (
    <>
      {q.label}
      {!q.required && <span className="ml-2 text-sm font-normal text-foreground/60">Opcional</span>}
    </>
  );
  const notes = (
    <>
      {q.hint && (
        <p id={`h-${q.id}`} className="mt-1 text-sm text-foreground/60">
          {q.hint}
        </p>
      )}
      {missing && (
        <p id={`e-${q.id}`} className="mt-1 text-sm font-medium text-gold">
          {written ? "Escribe algo, aunque sea breve." : "Elige una respuesta para seguir."}
        </p>
      )}
    </>
  );

  if (written) {
    const props = {
      id: `f-${q.id}`,
      value: typeof value === "string" ? value : "",
      maxLength: MAX_LENGTH[q.type as "text" | "long"],
      "aria-describedby": note,
      "aria-invalid": missing || undefined,
      "aria-required": q.required,
      className: `mt-3 ${FIELD}`,
    };
    return (
      <div id={`q-${q.id}`}>
        <label htmlFor={`f-${q.id}`} className="font-medium">
          {label}
        </label>
        {notes}
        {q.type === "long" ? (
          <textarea {...props} rows={3} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input {...props} type="text" autoComplete={q.autoComplete ?? "off"} onChange={(e) => onChange(e.target.value)} />
        )}
      </div>
    );
  }

  const many = Array.isArray(value) ? value : [];
  return (
    <fieldset id={`q-${q.id}`} aria-describedby={note} className="min-w-0">
      <legend className="font-medium">{label}</legend>
      {notes}
      {q.type === "scale" ? (
        <div className="mt-3">
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className={`${OPTION} justify-center text-lg font-semibold`}>
                <input
                  type="radio"
                  name={q.id}
                  checked={value === n}
                  onChange={() => onChange(n)}
                  aria-label={n === 1 ? `1, ${q.ends![0]}` : n === 5 ? `5, ${q.ends![1]}` : String(n)}
                  className="sr-only"
                />
                {n}
              </label>
            ))}
          </div>
          <div aria-hidden="true" className="mt-2 flex justify-between text-sm text-foreground/60">
            <span>{q.ends![0]}</span>
            <span>{q.ends![1]}</span>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {q.options!.map((o) => (
            <label key={o} className={OPTION}>
              <input
                type={q.type === "many" ? "checkbox" : "radio"}
                name={q.id}
                checked={q.type === "many" ? many.includes(o) : value === o}
                onChange={(e) =>
                  onChange(q.type === "one" ? o : e.target.checked ? [...many, o] : many.filter((x) => x !== o))
                }
                className="h-4 w-4 shrink-0 accent-gold"
              />
              {o}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}
