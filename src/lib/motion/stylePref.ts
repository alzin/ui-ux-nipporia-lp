"use client";

import { useSyncExternalStore } from "react";
import type { ConceptId } from "@/i18n/motion/types";

/**
 * The visitor's display style for the home page (A 粒 / B 地図 / C 判子).
 *
 * - Each style has its own URL: /{lang}, /{lang}/concept/map, /{lang}/concept/seal.
 *   B and C point their canonical URL at /{lang}, so search engines treat them
 *   as one page shown in another style, not as duplicates.
 * - The choice is kept in localStorage ("np-style"). Picking A clears it.
 * - STYLE_BOOT runs in <head>: a visitor who chose B or C and opens the bare
 *   home URL is sent to their style before anything is drawn. Links inside the
 *   site already point at the remembered style (useHomePath), so this only
 *   happens on a fresh visit or a typed/bookmarked URL.
 */

const KEY = "np-style";

export const STYLE_PATHS: Record<ConceptId, string> = {
  kanji: "/",
  map: "/concept/map",
  seal: "/concept/seal",
};

export const STYLE_ORDER: ConceptId[] = ["kanji", "map", "seal"];

export const STYLE_BOOT = `(function(){try{var s=localStorage.getItem("${KEY}");if(s!=="map"&&s!=="seal")return;var m=location.pathname.match(/^\\/(ja|en|ar)\\/?$/);if(!m)return;location.replace("/"+m[1]+"/concept/"+s+location.search+location.hash)}catch(e){}})();`;

function read(): ConceptId {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "map" || v === "seal") return v;
  } catch {
    /* storage blocked: default style */
  }
  return "kanji";
}

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** The remembered style. "kanji" (A) on the server and during hydration. */
export function useStylePref(): ConceptId {
  return useSyncExternalStore(subscribe, read, () => "kanji");
}

/** The home path (without language) in the remembered style. */
export function useHomePath(): string {
  return STYLE_PATHS[useStylePref()];
}

export function setStylePref(s: ConceptId) {
  try {
    if (s === "kanji") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, s);
  } catch {
    /* not stored: the choice still applies to the page they go to */
  }
  listeners.forEach((l) => l());
}
