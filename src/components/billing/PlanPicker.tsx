"use client";

import { useState } from "react";
import Link from "next/link";
import { PRICES, PURCHASE_TERMS, price } from "@/lib/plans";
import BillingButton from "./BillingButton";

const perMonth = price(Math.round((PRICES.annual.eur / 12) * 100) / 100);
const saved = Math.floor(PRICES.monthly.eur * 12 - PRICES.annual.eur);

const OPTIONS = [
  { value: "annual", title: "Anual", amount: price(PRICES.annual.eur), unit: "/año", note: `${perMonth} al mes · ahorras ${saved} €` },
  { value: "monthly", title: "Mensual", amount: price(PRICES.monthly.eur), unit: "/mes", note: "Sin permanencia" },
] as const;

/** Annual first: it is the plan we recommend. */
export default function PlanPicker() {
  const [plan, setPlan] = useState<"annual" | "monthly">("annual");
  return (
    <div>
      <div role="radiogroup" aria-label="Forma de pago" className="space-y-2">
        {OPTIONS.map((o) => (
          <label
            key={o.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 sm:p-4 transition ${
              plan === o.value ? "border-gold bg-gold/10" : "border-line hover:border-gold/40"
            }`}
          >
            <input
              type="radio"
              name="plan"
              checked={plan === o.value}
              onChange={() => setPlan(o.value)}
              className="h-4 w-4 shrink-0 accent-gold"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{o.title}</span>
              <span className="block text-sm text-foreground/60">{o.note}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-display text-xl font-bold">
              {o.amount}
              <span className="font-sans text-sm font-normal text-foreground/60">{o.unit}</span>
            </span>
          </label>
        ))}
      </div>
      <div className="mt-4">
        <BillingButton action={plan}>Hacerme Pro</BillingButton>
      </div>
      <p className="mt-3 text-xs text-foreground/60">
        IVA incluido. Se renueva solo cada {plan === "annual" ? "año" : "mes"} y lo cancelas cuando quieras desde «Mi cuenta».{" "}
        <Link href={PURCHASE_TERMS} target="_blank" className="text-gold underline">Condiciones de compra</Link>.
      </p>
    </div>
  );
}
