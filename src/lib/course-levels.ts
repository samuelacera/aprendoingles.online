export type Cefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
const ORDER: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Language of everything the learner reads inside a course. */
export type CourseLang = "es" | "en";

/**
 * CEFR level of each course with lessons: `from` is what you need to follow
 * it, `to` the hardest level it really works on. Editorial judgement after
 * reading all 64 public lessons (25-12-2026), not an official measurement.
 * Add a line here when a course is published.
 *
 * `lang: "en"` is for courses written entirely in English: their pages, the
 * live ideas and the report of the call come out in English too (see
 * docs/cursos-en-ingles.md). Without it, Spanish.
 */
const COURSE_LEVELS: Record<string, { from: Cefr; to: Cefr; lang?: CourseLang }> = {
  "ingles-para-ciberseguridad": { from: "A2", to: "A2" },
  "ingles-para-ciberseguridad-b1": { from: "B1", to: "B1" },
  "ingles-para-ciberseguridad-b2": { from: "B2", to: "B2" },
  "ingles-para-consultoria": { from: "B1", to: "B2" },
  "ingles-para-enfermeria": { from: "B1", to: "B2" },
  "ingles-para-entrevistas-de-trabajo": { from: "B1", to: "B1" },
  "ingles-para-finanzas": { from: "B1", to: "B2" },
  "ingles-para-fuerzas-seguridad": { from: "A2", to: "A2" },
  "ingles-para-fuerzas-seguridad-b1": { from: "B1", to: "B1" },
  "ingles-para-hosteleria": { from: "A2", to: "A2" },
  "ingles-para-liderazgo": { from: "B1", to: "B1" },
  "ingles-para-reuniones": { from: "B1", to: "B1" },
  "ingles-para-seo": { from: "B1", to: "B1" },
  "ingles-para-ventas": { from: "B1", to: "B2" },
  "police-english-borders-documents-smuggling": { from: "B2", to: "B2", lang: "en" },
  "police-english-cybercrime-fraud-crypto": { from: "B2", to: "B2", lang: "en" },
  "police-english-international-cooperation": { from: "B2", to: "B2", lang: "en" },
};

/**
 * The same subject at several levels: one course each, never two levels
 * inside a course. Easiest first.
 */
const FAMILIES: string[][] = [
  ["ingles-para-ciberseguridad", "ingles-para-ciberseguridad-b1", "ingles-para-ciberseguridad-b2"],
  ["ingles-para-fuerzas-seguridad", "ingles-para-fuerzas-seguridad-b1"],
];

/** Every level of a course, itself included; empty when there is only one. */
export const courseLevels = (slug: string) =>
  (FAMILIES.find((f) => f.includes(slug)) ?? []).map((s) => ({ slug: s, level: COURSE_LEVELS[s].from }));

/** The course to take after this one: the same subject, one level up. */
export function nextLevel(slug: string) {
  const all = courseLevels(slug);
  return all[all.findIndex((c) => c.slug === slug) + 1];
}

/** The level of the same subject that suits a learner at `cefr`: theirs or, if there isn't one, the nearest below. */
export function levelFor(slug: string, cefr: string) {
  const mine = ORDER.indexOf(cefr.slice(0, 2) as Cefr);
  const all = courseLevels(slug);
  return (all.findLast((c) => ORDER.indexOf(c.level) <= mine) ?? all[0])?.slug ?? slug;
}

export const courseLevel = (slug: string) => COURSE_LEVELS[slug];

export const courseLang = (slug: string): CourseLang => COURSE_LEVELS[slug]?.lang ?? "es";

/** "B1" or "B1-B2"; undefined when the course has no level yet. */
export function levelLabel(slug: string) {
  const l = COURSE_LEVELS[slug];
  return l && (l.from === l.to ? l.from : `${l.from}-${l.to}`);
}

/** True when a learner at `cefr` ("A2", "A2+"…) will struggle with the course. */
export function isTooHard(slug: string, cefr: string) {
  const l = COURSE_LEVELS[slug];
  const mine = ORDER.indexOf(cefr.slice(0, 2) as Cefr);
  return !!l && mine >= 0 && mine < ORDER.indexOf(l.from);
}

/** Levels a learner can pick to find courses. A1 and C2 fall into the nearest. */
export const PICKER_LEVELS = ["A2", "B1", "B2", "C1"] as const;
export type PickerLevel = (typeof PICKER_LEVELS)[number];

export function toPickerLevel(cefr: string | null | undefined): PickerLevel | null {
  const l = cefr?.slice(0, 2).toUpperCase();
  if (l === "A1") return "A2";
  if (l === "C2") return "C1";
  return PICKER_LEVELS.find((p) => p === l) ?? null;
}

/** -1: the course is too hard for that learner; 0: it fits; 1: too easy. */
export function compareLevel(mine: Cefr, course: { from: Cefr; to: Cefr }) {
  const i = ORDER.indexOf(mine);
  return i < ORDER.indexOf(course.from) ? -1 : i > ORDER.indexOf(course.to) ? 1 : 0;
}
