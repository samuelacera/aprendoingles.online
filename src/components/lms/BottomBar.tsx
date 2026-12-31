"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * The bar at the bottom of the course page, on phones. With `after`, it waits
 * until that element has left the screen: one button at a time.
 */
export default function BottomBar({ after, children }: { after?: string; children: ReactNode }) {
  const [waiting, setWaiting] = useState(!!after);
  useEffect(() => {
    const el = after && document.getElementById(after);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setWaiting(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [after]);
  return (
    <div
      data-bottom-bar
      inert={waiting}
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-background/95 backdrop-blur px-4 py-3 transition-transform motion-reduce:transition-none ${
        waiting ? "translate-y-full" : ""
      }`}
    >
      {children}
    </div>
  );
}
