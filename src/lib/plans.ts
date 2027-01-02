import type { CourseLang } from "@/lib/course-levels";

/**
 * What we sell. Plain numbers, safe to import from the browser. The amounts
 * charged are the ones in Stripe (found by lookup key): if a price changes
 * there, change it here too.
 */
export const PRO_MINUTES = 40;
export const TOPUP_MINUTES = 30;
/** Longest a call can be. */
export const CALL_MINUTES = 5;
/** Trial calls of a free account: these and no more, not per month. */
export const FREE_CALLS = 3;

/** One course plus call minutes, paid once, for whoever has an interview soon. */
export const INTERVIEW_PACK = {
  name: "Entrevista en 7 días",
  courseSlug: "ingles-para-entrevistas-de-trabajo",
  minutes: 45,
} as const;

export const PRICES = {
  monthly: { lookupKey: "pro_mensual", eur: 14.99 },
  annual: { lookupKey: "pro_anual", eur: 119 },
  topup: { lookupKey: "recarga_30", eur: 9.99 },
  interview: { lookupKey: "pack_entrevista", eur: 19 },
} as const;

/** Purchase terms. Like /precios, 404 until Pro opens. */
export const PURCHASE_TERMS = "/condiciones-de-compra";

export type Purchase = keyof typeof PRICES;

/** "14,99 €" · "119 €"; inside a course in English, "€14.99" · "€119". */
export const price = (eur: number, lang: CourseLang = "es") => {
  const digits = { minimumFractionDigits: Number.isInteger(eur) ? 0 : 2 };
  return lang === "en" ? `€${eur.toLocaleString("en-GB", digits)}` : `${eur.toLocaleString("es-ES", digits)} €`;
};
