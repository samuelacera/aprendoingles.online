import { TEST_VERSION } from "./engine";

/** Where LevelTest.tsx keeps the last result in this browser. */
export const STORAGE_KEY = "aprendoingles:test-nivel";

/** CEFR of the last level test done in this browser ("A2+"…), if any. */
export function savedTestLevel(): string | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return saved?.version === TEST_VERSION ? (saved.result?.cefr ?? null) : null;
  } catch {
    return null;
  }
}
