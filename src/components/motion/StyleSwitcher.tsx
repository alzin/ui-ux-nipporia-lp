"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import type { ConceptId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { STYLE_ORDER, STYLE_PATHS, setStylePref, useStylePref } from "@/lib/motion/stylePref";

/** Small pictures of each style: dots, a folded map, a seal. */
export function StyleIcon({ id, className = "h-4 w-4" }: { id: ConceptId; className?: string }) {
  if (id === "kanji")
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
        {[2, 7, 12].flatMap((x) => [2, 7, 12].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="2.4" height="2.4" fill="currentColor" opacity={(x + y) % 10 === 4 ? 1 : 0.55} />))}
      </svg>
    );
  if (id === "map")
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
        <path d="M1.5 3.5l4-1.5 5 1.5 4-1.5v10.5l-4 1.5-5-1.5-4 1.5z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M5.5 2v10.5M10.5 3.5V14" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="5.5" y="5.5" width="5" height="5" fill="currentColor" />
    </svg>
  );
}

/**
 * 「表示スタイル: 粒 / 地図 / 判子」
 * - variant "float": fixed at the bottom of the home pages (all screen sizes)
 * - variant "inline": a row in the footer, on every page
 * It is a list of links (each style has its own URL), so it works without
 * script, with Tab/Enter and with screen readers; the current one carries
 * aria-current. Picking one also remembers it for the next visit.
 */
export function StyleSwitcher({ current, variant }: { current?: ConceptId; variant: "float" | "inline" }) {
  const { c, localizePath } = useMotionCopy();
  const remembered = useStylePref();
  const active = current ?? remembered;
  const labelId = useId();
  const float = variant === "float";

  // The floating one shows on the first screen only, so it never sits on top of
  // the text while reading; further down the switcher is in the footer (and the
  // phone menu). While hidden it is inert, so Tab skips it.
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!float) return;
    const onScroll = () => setAway(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [float]);

  return (
    <nav
      aria-labelledby={labelId}
      inert={float && away ? true : undefined}
      className={
        float
          ? `np-style-float fixed bottom-3 start-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 border-2 border-ink bg-paper p-1 text-ink shadow-[4px_4px_0_#121212] transition-[opacity,transform] duration-300 rtl:translate-x-1/2 md:bottom-5 md:start-5 md:translate-x-0 md:rtl:translate-x-0 ${
              away ? "pointer-events-none translate-y-[160%] opacity-0" : ""
            }`
          : "flex flex-wrap items-center gap-x-4 gap-y-2"
      }
    >
      <span
        id={labelId}
        className={float ? "whitespace-nowrap px-2 text-[11px] font-bold text-mute sm:text-[12px]" : "font-unb text-[11px] uppercase tracking-[0.2em] text-nano"}
      >
        {c.concepts.label}
      </span>
      <ul className={`flex items-center ${float ? "gap-1" : "gap-1 border border-paper/25 p-1"}`}>
        {STYLE_ORDER.map((id) => {
          const on = id === active;
          return (
            <li key={id}>
              <Link
                href={localizePath(STYLE_PATHS[id])}
                onClick={() => setStylePref(id)}
                aria-current={on ? (current ? "page" : "true") : undefined}
                title={c.concepts.titles[id]}
                className={`flex h-11 items-center gap-1.5 whitespace-nowrap px-2.5 text-[13px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3 ${
                  float
                    ? on
                      ? "bg-ink text-paper focus-visible:outline-ink"
                      : "hover:bg-paper-2 focus-visible:outline-ink"
                    : on
                      ? "bg-nano text-ink focus-visible:outline-nano"
                      : "text-paper hover:bg-paper/10 focus-visible:outline-nano"
                }`}
              >
                <StyleIcon id={id} className={`h-4 w-4 ${float && on ? "text-nano" : ""}`} />
                {c.concepts.names[id]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
