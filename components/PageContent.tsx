"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function PageContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // Keep the original first-load animation and leave anchor jumps alone.
    if (previous.current === pathname) return;
    previous.current = pathname;
    const element = main.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element?.animate || reduced.matches) return;

    const motion = element.animate(
      [
        { opacity: 0.48, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)", id: "page-enter" },
    );
    const cancel = () => motion.cancel();
    reduced.addEventListener("change", cancel);
    return () => {
      reduced.removeEventListener("change", cancel);
      cancel();
    };
  }, [pathname]);

  return (
    <main id="main" ref={main} tabIndex={-1}>
      {children}
    </main>
  );
}
