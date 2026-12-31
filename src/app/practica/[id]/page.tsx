import { cache } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PracticeGrading from "@/components/lms/PracticeGrading";
import PracticeReport from "@/components/lms/PracticeReport";
import { COPY, courseCopy } from "@/lib/course-copy";
import { courseLang } from "@/lib/course-levels";
import { getPracticeSession } from "@/lib/practice-session";
import { createClient } from "@/lib/supabase/server";

/** Shared by the title and the page: one read per visit. */
const load = cache(async (id: string) => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return { user: data.user, session: data.user && (await getPracticeSession(id, data.user)) };
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { session } = await load((await params).id);
  const t = session ? courseCopy(session.courseSlug) : COPY.es;
  return { title: t.report.pageTitle, robots: { index: false, follow: false } };
}

/** Where hanging up leads: waits for the grade, then shows the report. */
export default async function PracticePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, session } = await load(id);
  if (!user) redirect(`/login?next=/practica/${id}`);
  if (!session) notFound();

  return (
    <div lang={courseLang(session.courseSlug)} className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {session.report ? (
          <PracticeReport session={session} report={session.report} />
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
