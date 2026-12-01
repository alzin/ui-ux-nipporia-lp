"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds `is-in` to every `.np-reveal` element once it scrolls into view.
 * Runs again on every route change, so a page reached by client navigation
 * (e.g. one service page to the next) never keeps cards hidden.
 */
export function useReveal() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("np-js");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".np-reveal:not(.is-in)"));
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
