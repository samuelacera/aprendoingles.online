import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PracticeGrading from "@/components/lms/PracticeGrading";
import PracticeReport from "@/components/lms/PracticeReport";
import { proOpen } from "@/lib/billing";
import { getPracticeSession } from "@/lib/practice-session";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Resumen de tu práctica",
  robots: { index: false, follow: false },
};

/** Where hanging up leads: waits for the grade, then shows the report. */
export default async function PracticePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect(`/login?next=/practica/${id}`);

  const session = await getPracticeSession(id, data.user);
  if (!session) notFound();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {session.report ? (
          <PracticeReport session={session} report={session.report} showCost={!proOpen()} />
        ) : (
          <PracticeGrading
            id={id}
            courseSlug={session.courseSlug}
            lessonSlug={session.lessonSlug}
            characterName={session.practice.characterName}
            inPerson={session.practice.inPerson}
            failed={session.failed}
          />
        )}
      </div>
    </div>
  );
}
