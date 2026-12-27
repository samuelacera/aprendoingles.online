"use client";

import { useFormStatus } from "react-dom";

/** Submit for the account forms: shows it's working and blocks double taps. */
export default function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gold text-ink font-semibold py-3 rounded-lg hover:bg-gold-light transition-colors text-sm disabled:opacity-60"
    >
      {pending ? "Un segundo…" : children}
    </button>
  );
}
