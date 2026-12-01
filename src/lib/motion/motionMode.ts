"use client";

import { useSyncExternalStore } from "react";

/**
 * How much the page moves.
 * - full:  the whole signature motion (default)
 * - calm:  the same idea, played gently: fades and in-place morphs, no camera
 *          moves, no flashing, nothing that keeps looping for more than ~5 s.
 *          Used when the OS asks for reduced motion (e.g. Windows "Animation
 *          effects" off), unless the visitor chose otherwise.
 * - still: no animation at all (the visitor pressed 「動きを止める」).
 *
 * The visitor's choice is kept in localStorage. `data-motion` on <html>
 * mirrors the mode so CSS can follow it. The same logic runs as an inline
 * script in <head> (MOTION_BOOT) so the first paint already matches.
 */
export type MotionMode = "full" | "calm" | "still";
export type MotionPref = "auto" | "full" | "still";

const KEY = "np-motion";
const QUERY = "(prefers-reduced-motion: reduce)";

export const MOTION_BOOT = `(function(){var p=null;try{p=localStorage.getItem("${KEY}")}catch(e){}var r=false;try{r=window.matchMedia("${QUERY}").matches}catch(e){}document.documentElement.setAttribute("data-motion",p==="still"?"still":p==="full"?"full":r?"calm":"full")})();`;

function readPref(): MotionPref {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "full" || v === "still") return v;
  } catch {
    /* storage blocked: fall back to the OS setting */
  }
  return "auto";
}

function resolve(): MotionMode {
  const p = readPref();
  if (p !== "auto") return p;
  return window.matchMedia(QUERY).matches ? "calm" : "full";
}

let current: MotionMode | null = null;
const listeners = new Set<() => void>();

function refresh() {
  current = resolve();
  document.documentElement.setAttribute("data-motion", current);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia(QUERY);
  const onChange = () => refresh();
  mq.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function snapshot(): MotionMode {
  if (current === null) {
    current = resolve();
    document.documentElement.setAttribute("data-motion", current);
  }
  return current;
}

/** The current motion mode. "full" on the server and during hydration. */
export function useMotionMode(): MotionMode {
  return useSyncExternalStore(subscribe, snapshot, () => "full");
}

export function setMotionPref(p: MotionPref) {
  try {
    if (p === "auto") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, p);
  } catch {
    /* not stored, but still applied for this visit */
  }
  refresh();
}

/** For plain functions (no hook): is any animation allowed right now? */
export function currentMotionMode(): MotionMode {
  if (typeof window === "undefined") return "full";
  return snapshot();
}
