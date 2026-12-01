"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { ConceptId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReveal } from "@/lib/motion/useReveal";
import { STYLE_PATHS, useStylePref } from "@/lib/motion/stylePref";
import { Works, Process, Contact } from "./sections/Sections";
import { About, Faq } from "./sections/AboutFaq";
import { StyleSwitcher } from "./StyleSwitcher";
import LivingParticles from "./stages/LivingParticles";
import OneMap from "./stages/OneMap";
import ShiftingSeal from "./stages/ShiftingSeal";

/**
 * Sends a visitor who chose B or C to their style when they reach the bare
 * home page by an in-app navigation (STYLE_BOOT covers full page loads).
 */
function useRememberedStyle(concept: ConceptId) {
  const pref = useStylePref();
  const router = useRouter();
  const { localizePath } = useMotionCopy();
  useEffect(() => {
    if (concept === "kanji" && pref !== "kanji") {
      router.replace(localizePath(STYLE_PATHS[pref]) + window.location.hash);
    }
  }, [concept, pref, router, localizePath]);
}

export default function HomeShell({ concept }: { concept: ConceptId }) {
  useReveal();
  useRememberedStyle(concept);
  return (
    <>
      {concept === "kanji" && <LivingParticles />}
      {concept === "map" && <OneMap />}
      {concept === "seal" && <ShiftingSeal />}
      <Works />
      <About concept={concept} />
      <Process />
      <Faq concept={concept} />
      <Contact />
      <StyleSwitcher current={concept} variant="float" />
    </>
  );
}
