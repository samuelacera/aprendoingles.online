"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Purchase } from "@/lib/plans";

/** Goes to Stripe: to pay (a plan or a top-up) or to the customer portal. */
export default function BillingButton({
  action,
  children,
  secondary,
  busyLabel = "Un momento…",
  errorLabel,
}: {
  action: Purchase | "portal";
  children: ReactNode;
  secondary?: boolean;
  /** Inside a course in English: the API answers in Spanish, so its message isn't shown. */
  busyLabel?: string;
  errorLabel?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function go() {
    setBusy(true);
    setError(null);
    try {
      const portal = action === "portal";
      const res = await fetch(`/api/v1/billing/${portal ? "portal" : "checkout"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(portal ? {} : { purchase: action }),
      });
      if (res.status === 401) {
        router.push("/registro?next=/precios");
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message);
      window.location.assign(json.url);
    } catch (e) {
      setError(errorLabel || (e instanceof Error && e.message) || "No se ha podido abrir. Inténtalo de nuevo.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={go}
        disabled={busy}
        className={`w-full rounded-lg px-5 py-3 font-semibold transition disabled:opacity-60 ${
          secondary
            ? "border border-line text-foreground hover:border-gold/50"
            : "bg-gold text-ink hover:bg-gold-light"
        }`}
      >
        {busy ? busyLabel : children}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm text-foreground/80">
          {error}
        </p>
      )}
    </div>
  );
}
