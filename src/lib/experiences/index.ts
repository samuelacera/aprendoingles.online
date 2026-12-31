import { THE_LAST_TOAST } from "./the-last-toast";
import type { Experience } from "./types";

/** Every game on the site, in the order they are listed. */
export const EXPERIENCES: Experience[] = [THE_LAST_TOAST];

export const experienceBySlug = (slug: string) => EXPERIENCES.find((e) => e.slug === slug) ?? null;

/** Longest an interrogation can be. Same limit in the agents. */
export const INTERVIEW_SECONDS = 240;
