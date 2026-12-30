"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const EVERY_MS = 2000;
const TRIES = 15;

/** Back from Stripe: asks again until the webhook has arrived (seconds). */
export default function WaitForPayment() {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (tries >= TRIES) return;
    const t = setTimeout(() => {
      router.refresh();
      setTries((n) => n + 1);
    }, EVERY_MS);
    return () => clearTimeout(t);
  }, [tries, router]);

  return (
    <p role="status" className="text-sm text-foreground/70">
      {tries < TRIES
        ? "Pago recibido. Estamos activando tu compra…"
        : "Tu pago está hecho, pero la activación está tardando. Recarga la página en unos minutos."}
    </p>
  );
}
