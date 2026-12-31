import type { ReactNode } from "react";

/**
 * What every screen of a lesson shares: the content on top and, always in the
 * same place at the bottom, what they are told and the button to go on.
 */
export const MAIN =
  "block w-full shrink-0 rounded-lg bg-gold px-8 py-3 text-center font-semibold text-ink transition-colors hover:bg-gold-light disabled:cursor-default disabled:opacity-40 disabled:hover:bg-gold sm:w-auto sm:min-w-52";

export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-4 py-6 sm:px-8 ${className}`}>{children}</div>;
}

export function Action({ message, children }: { message?: ReactNode; children: ReactNode }) {
  return (
    <div data-lesson-action className="sticky bottom-0 z-10 shrink-0 border-t border-line bg-background">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:min-h-[4.75rem] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <div role="status" className="min-w-0 text-[15px] font-medium empty:hidden sm:empty:block">
          {message}
        </div>
        {children}
      </div>
    </div>
  );
}

export const Title = ({ children, lang }: { children: ReactNode; lang?: string }) => (
  <h2 lang={lang} className="text-balance font-display text-2xl font-semibold leading-tight sm:text-[28px]">
    {children}
  </h2>
);
