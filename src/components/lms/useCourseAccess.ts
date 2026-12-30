"use client";

import { useEffect, useState } from "react";

export interface ClientCourseAccess {
  loggedIn: boolean;
  hasFullAccess: boolean;
  isEnrolled: boolean;
  hasSubscription: boolean;
  /** The calls with the characters are part of what they have. */
  canPractice: boolean;
  /** Plans are on sale: /precios exists. */
  plansOpen: boolean;
}

// One request per course per page view, shared by every lock on the page.
const cache = new Map<string, Promise<ClientCourseAccess | null>>();
let cachedSession = "";
const CHANGE_EVENT = "aprendoingles:course-access";

function load(courseSlug: string) {
  // Logging in or out doesn't reload the page: drop the previous answers.
  const session = document.cookie.split("; ").filter((c) => c.startsWith("sb-")).sort().join();
  if (session !== cachedSession) {
    cache.clear();
    cachedSession = session;
  }
  let p = cache.get(courseSlug);
  if (!p) {
    p = fetch(`/api/v1/access/${courseSlug}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    cache.set(courseSlug, p);
  }
  return p;
}

/** Ask again, everywhere on the page (e.g. right after enrolling). */
export function refreshCourseAccess(courseSlug: string) {
  cache.delete(courseSlug);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * The learner's access to a course, read in the browser so static pages can
 * show the right locks. `null` while loading (draw neither lock nor open).
 */
export function useCourseAccess(courseSlug: string): ClientCourseAccess | null {
  const [access, setAccess] = useState<ClientCourseAccess | null>(null);
  useEffect(() => {
    let alive = true;
    const update = () =>
      load(courseSlug).then((a) => {
        if (alive) setAccess(a ?? { loggedIn: false, hasFullAccess: false, isEnrolled: false, hasSubscription: false, canPractice: false, plansOpen: false });
      });
    update();
    window.addEventListener(CHANGE_EVENT, update);
    return () => {
      alive = false;
      window.removeEventListener(CHANGE_EVENT, update);
    };
  }, [courseSlug]);
  return access;
}
