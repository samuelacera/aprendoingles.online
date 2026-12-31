import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import GameRoom from "@/components/experiences/GameRoom";
import { proOpen } from "@/lib/billing";
import { experienceBySlug } from "@/lib/experiences";
import { currentGame, gameOffer } from "@/lib/experiences/server";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: experienceBySlug((await params).slug)?.title, robots: { index: false, follow: false } };
}

/** The game itself: with an account, because the game is saved in it. */
export default async function PlayPage({ params }: Props) {
  const experience = experienceBySlug((await params).slug);
  if (!experience) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/registro?next=/experiencias/${experience.slug}/jugar`);

  const [game, offer] = await Promise.all([currentGame(user, experience), gameOffer(user, experience)]);
  return <GameRoom experience={experience} initialGame={game} initialOffer={offer} plansOpen={proOpen()} />;
}
