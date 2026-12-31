import type { Metadata } from "next";
import FeedbackForm from "@/components/feedback/FeedbackForm";

// Shared by link with the people of the user tests: not in the menu nor in Google.
export const metadata: Metadata = {
  title: "Cuéntanos tu experiencia",
  description: "Has probado aprendoingles.online. Cuéntanos qué te ha gustado, qué no y qué cambiarías. Son unos cinco minutos.",
  alternates: { canonical: "/tu-opinion" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Cuéntanos tu experiencia | aprendoingles.online",
    description: "Qué te ha gustado, qué no y qué cambiarías. Son unos cinco minutos.",
  },
};

export default function Page() {
  return <FeedbackForm />;
}
