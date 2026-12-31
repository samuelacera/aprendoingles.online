import Link from "next/link";
import EnrollButton from "./EnrollButton";
import { courseCopy } from "@/lib/course-copy";
import { courseLang } from "@/lib/course-levels";
import { INTERVIEW_PACK, PRICES, PRO_MINUTES, price as formatPrice } from "@/lib/plans";

interface LessonPaywallProps {
  courseSlug: string;
  courseName: string;
  /** null = anonymous visitor; otherwise authenticated user id */
  loggedIn: boolean;
  /** Course price in euros (0 = free course). */
  price: number;
  /** Pro is on sale: the lesson opens with a plan. */
  pro?: boolean;
  /** Path to return to after auth, e.g. the current lesson URL. */
  next: string;
}

/**
 * Server-rendered lock state for a lesson the viewer can't access yet.
 * The CTA adapts to the situation:
 *   - Pro on sale          → plans page
 *   - anonymous            → create account / log in
 *   - free course, no enrol → enroll for free (inline)
 *   - paid course, no access → purchase / subscribe
 */
export default function LessonPaywall({
  courseSlug,
  courseName,
  loggedIn,
  price,
  pro,
  next,
}: LessonPaywallProps) {
  const isFreeCourse = price <= 0;
  const t = courseCopy(courseSlug).paywall;

  return (
    <div className="border border-line rounded-2xl p-8 sm:p-10 text-center bg-surface">
      <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>

      {pro ? (
        <>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">{t.proTitle}</h3>
          <p className="text-foreground/60 max-w-md mx-auto mb-6">
            {t.proText(PRO_MINUTES, formatPrice(PRICES.monthly.eur, courseLang(courseSlug)))}
          </p>
          <div className="max-w-xs mx-auto space-y-3">
            <Link
              href="/precios"
              className="block w-full text-center bg-gold text-ink font-semibold py-3 rounded-lg hover:bg-gold-light transition-colors"
            >
              {t.seePro}
            </Link>
            {/* That course is in Spanish. */}
            {courseSlug === INTERVIEW_PACK.courseSlug && (
              <Link
                href="/precios#entrevista"
                className="block w-full rounded-lg border border-line py-3 text-center font-semibold transition-colors hover:border-gold/50"
              >
                Solo este curso, {formatPrice(PRICES.interview.eur)}
              </Link>
            )}
            {!loggedIn && (
              <p className="text-sm text-foreground/50">
                {t.haveIt}{" "}
                <Link href={`/login?next=${encodeURIComponent(next)}`} className="text-gold hover:text-gold-light font-medium">
                  {t.login}
                </Link>
              </p>
            )}
          </div>
        </>
      ) : !loggedIn ? (
        <>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            {t.accountTitle}
          </h3>
          <p className="text-foreground/60 max-w-md mx-auto mb-6">
            {t.accountText}
          </p>
          <div className="max-w-xs mx-auto space-y-3">
            <Link
              href={`/registro?next=${encodeURIComponent(next)}`}
              className="block w-full text-center bg-gold text-ink font-semibold py-3 rounded-lg hover:bg-gold-light transition-colors"
            >
              {t.createAccount}
            </Link>
            <p className="text-sm text-foreground/50">
              {t.haveAccount}{" "}
              <Link
                href={`/login?next=${encodeURIComponent(next)}`}
                className="text-gold hover:text-gold-light font-medium"
              >
                {t.login}
              </Link>
            </p>
          </div>
        </>
      ) : isFreeCourse ? (
        <>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            {t.enrollTitle}
          </h3>
          <p className="text-foreground/60 max-w-md mx-auto mb-6">
            {t.enrollText}
          </p>
          <div className="max-w-xs mx-auto">
            <EnrollButton courseSlug={courseSlug} courseName={courseName} free />
          </div>
        </>
      ) : (
        <>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            {t.premiumTitle}
          </h3>
          <p className="text-foreground/60 max-w-md mx-auto mb-6">
            {t.premiumText(price)}
          </p>
          <div className="max-w-xs mx-auto space-y-3">
            <Link
              href={`/cursos/${courseSlug}`}
              className="block w-full text-center bg-gold text-ink font-semibold py-3 rounded-lg hover:bg-gold-light transition-colors"
            >
              {t.seeOptions}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
