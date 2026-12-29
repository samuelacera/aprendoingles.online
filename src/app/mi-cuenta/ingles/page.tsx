import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SpeakingProfile from "@/components/speaking/SpeakingProfile";
import { getSpeakingProfile } from "@/lib/speaking-profile";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Tu inglés",
  description: "Cómo hablas inglés, según todas tus prácticas por voz",
  robots: { index: false, follow: false },
};

export default async function SpeakingPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login?next=/mi-cuenta/ingles");
  const profile = await getSpeakingProfile(data.user.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Link href="/mi-cuenta" className="text-sm text-foreground/60 transition hover:text-gold">
          ‹ Mi cuenta
        </Link>
        <div className="mt-6">
          <SpeakingProfile profile={profile} />
        </div>
      </div>
    </div>
  );
}
