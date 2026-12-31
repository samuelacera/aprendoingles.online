/**
 * Whether Supabase accepts Google. It is switched on in its dashboard
 * (Authentication → Sign In / Providers): the button appears by itself within
 * five minutes, and a login that can't work is never offered.
 */
export async function googleLoginOpen(): Promise<boolean> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! },
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 300 },
    });
    return res.ok && (await res.json()).external?.google === true;
  } catch {
    return false;
  }
}
