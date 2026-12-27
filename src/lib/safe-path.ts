/**
 * Where to go after signing in or confirming an email: only paths of this
 * site, never an open redirect. The URL parser reads the value as a browser
 * would ("/\evil.com" and "//evil.com" are other sites).
 */
export function safePath(value: unknown, fallback: string) {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, "http://site.invalid");
    const path = url.pathname + url.search + url.hash;
    return url.origin === "http://site.invalid" && !path.startsWith("//") ? path : fallback;
  } catch {
    return fallback;
  }
}
