"use client";

import { useEffect } from "react";

/** Adds `is-in` to every `.np-reveal` element once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("np-js");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".np-reveal"));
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
  }, []);
}
