/**
 * What we sell. Plain numbers, safe to import from the browser. The amounts
 * charged are the ones in Stripe (found by lookup key): if a price changes
 * there, change it here too.
 */
export const PRO_MINUTES = 40;
export const TOPUP_MINUTES = 30;
export const FREE_CALL_MINUTES = 5;

export const PRICES = {
  monthly: { lookupKey: "pro_mensual", eur: 14.99 },
  annual: { lookupKey: "pro_anual", eur: 119 },
  topup: { lookupKey: "recarga_30", eur: 9.99 },
} as const;

export type Purchase = keyof typeof PRICES;

/** "14,99 €" · "119 €" */
export const price = (eur: number) =>
  `${eur.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(eur) ? 0 : 2 })} €`;
