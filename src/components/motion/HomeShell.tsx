"use client";

import Link from "next/link";
import type { ConceptId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReveal } from "@/lib/motion/useReveal";
import { Hero, Works, Now, Process, Contact } from "./sections/Sections";
import LivingKanji from "./stages/LivingKanji";
import OneMap from "./stages/OneMap";
import ShiftingSeal from "./stages/ShiftingSeal";

const PATHS: Record<ConceptId, string> = { kanji: "/", map: "/concept/map", seal: "/concept/seal" };

function ConceptSwitcher({ current }: { current: ConceptId }) {
  const { c, localizePath } = useMotionCopy();
  return (
    <nav
      aria-label={c.concepts.label}
      className="fixed bottom-3 start-1/2 z-40 flex -translate-x-1/2 items-center gap-1 border-2 border-ink bg-paper p-1 shadow-[4px_4px_0_#121212] rtl:translate-x-1/2 md:bottom-5 md:start-5 md:translate-x-0 md:rtl:translate-x-0"
    >
      <span className="hidden px-2 text-[12px] text-mute md:inline">{c.concepts.label}</span>
      {(Object.keys(PATHS) as ConceptId[]).map((id) => (
        <Link
          key={id}
          href={localizePath(PATHS[id])}
          aria-current={id === current ? "page" : undefined}
          className={`flex h-10 items-center whitespace-nowrap px-3 text-[13px] font-bold ${
            id === current ? "bg-ink text-paper" : "hover:bg-paper-2"
          }`}
        >
          {c.concepts.names[id]}
        </Link>
      ))}
    </nav>
  );
}

export default function HomeShell({ concept }: { concept: ConceptId }) {
  useReveal();
  return (
    <>
      <Hero />
      {concept === "kanji" && <LivingKanji />}
      {concept === "map" && <OneMap />}
      {concept === "seal" && <ShiftingSeal />}
      <Works />
      <Now />
      <Process />
      <Contact />
      <ConceptSwitcher current={concept} />
    </>
  );
}
