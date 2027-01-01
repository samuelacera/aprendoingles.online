import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safePath } from "@/lib/safe-path";
import { saveProfileFromMetadata } from "@/lib/learning-profile";
import { landingPath } from "@/lib/onboarding";

/**
 * Our emails (supabase/emails) send `next` as the whole redirect URL, the only
 * form their templates have: the page to open is the `next` inside it.
 */
function innerNext(next: string | null) {
  if (!next || !/^https?:\/\//.test(next)) return next;
  try {
    return new URL(next).searchParams.get("next");
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const next = innerNext(searchParams.get("next"));

  const finish = async (user: User, path: string) => {
    // Signup from the level test: its answers wait in the user metadata.
    await saveProfileFromMetadata(user);
    return NextResponse.redirect(`${origin}${await landingPath(user, path)}`);
  };

  // Links in our emails. Unlike `code`, they need no cookie from the browser
  // where the account was created: sign up on the laptop, confirm on the phone.
  const tokenHash = searchParams.get("token_hash");
  if (tokenHash) {
    const recovery = searchParams.get("type") === "recovery";
    const path = recovery ? "/nueva-password" : safePath(next, "/mi-cuenta");
    const supabase = await createClient();
    const { data, error } = await supabase.auth.verifyOtp({
      type: recovery ? "recovery" : "email",
      token_hash: tokenHash,
    });
    if (!error && data.user) return finish(data.user, path);
    // /nueva-password explains by itself that the link is no longer valid.
    return NextResponse.redirect(
      `${origin}${recovery ? path : `/login?error=link&next=${encodeURIComponent(path)}`}`,
    );
  }

  const code = searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return finish(data.user, safePath(next, "/mi-cuenta"));
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
