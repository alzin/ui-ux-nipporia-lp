"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { currentMotionMode } from "./motionMode";

/**
 * Scroll progress through a tall section that holds a sticky viewport.
 * Returns a value from 0 to `steps` (one unit per 100svh of extra height).
 * Native scroll only: nothing is hijacked or prevented.
 */
export function useStageProgress(ref: RefObject<HTMLElement | null>, steps: number) {
  const [progress, setProgress] = useState(0);
  const live = useRef(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const t = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 0;
      const p = t * steps;
      live.current = p;
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, steps]);

  return { progress, live };
}

/** Scroll the window so the stage shows step `i` (0-based). */
export function scrollToStep(el: HTMLElement | null, i: number, steps: number) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const travel = el.offsetHeight - window.innerHeight;
  const smooth = currentMotionMode() === "full";
  window.scrollTo({ top: top + (travel * (i + 0.5)) / steps, behavior: smooth ? "smooth" : "auto" });
}
