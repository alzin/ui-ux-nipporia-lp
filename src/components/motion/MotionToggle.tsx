"use client";

import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { setMotionPref, useMotionMode } from "@/lib/motion/motionMode";

/**
 * 「動きを止める / 動かす」. Moving (full or calm) → still, and still → full motion.
 * The choice is remembered (see motionMode.ts).
 */
export function MotionToggle({ className = "" }: { className?: string }) {
  const { c } = useMotionCopy();
  const mode = useMotionMode();
  const moving = mode !== "still";
  return (
    <button
      type="button"
      onClick={() => setMotionPref(moving ? "still" : "full")}
      aria-pressed={!moving}
      className={`inline-flex h-11 min-w-11 items-center justify-center gap-2 border border-paper/30 px-3 text-[13px] text-paper transition-colors hover:border-nano hover:text-nano ${className}`}
    >
      <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
        {moving ? (
          <>
            <span className="absolute start-0 top-0 h-3.5 w-[5px] bg-current" />
            <span className="absolute end-0 top-0 h-3.5 w-[5px] bg-current" />
          </>
        ) : (
          <span className="h-0 w-0 border-y-[7px] border-s-[11px] border-y-transparent border-s-current" />
        )}
      </span>
      <span className="sr-only whitespace-nowrap sm:not-sr-only">{moving ? c.nav.motionOff : c.nav.motionOn}</span>
    </button>
  );
}
