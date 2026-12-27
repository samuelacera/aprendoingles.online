import Link from "next/link";

/** Goes under every "create account" button. */
export default function SignupTerms() {
  return (
    <p className="text-center text-xs text-foreground/60">
      Al crear tu cuenta aceptas los{" "}
      <Link href="/terminos" target="_blank" className="text-gold underline">términos de uso</Link>. Así tratamos tus datos:{" "}
      <Link href="/privacidad" target="_blank" className="text-gold underline">política de privacidad</Link>.
    </p>
  );
}
