"use client";

import Link from "next/link";
import type { ConceptId, FieldId, Station } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { Eyebrow } from "../sections/Sections";
import { FieldGlyph } from "../FieldGlyph";

export function StageIntro({ concept, dark = true, still = false }: { concept: ConceptId; dark?: boolean; still?: boolean }) {
  const { c } = useMotionCopy();
  return (
    <div className={`mx-auto max-w-[1280px] px-5 pb-10 pt-24 md:px-8 md:pt-32 ${dark ? "text-paper" : "text-ink"}`}>
      <Eyebrow dark={dark}>{c.stage.label}</Eyebrow>
      <h2 id="fields-title" className="mt-4 font-zen text-[clamp(2.2rem,6vw,4.6rem)] font-black leading-tight">
        {c.stage.title}
      </h2>
      <p className={`mt-4 max-w-2xl text-[16px] leading-[1.9] ${dark ? "text-paper/80" : "text-mute"}`}>
        {still ? c.stage.still : `${c.stage.lead[concept]} ${c.stage.hint[concept]}`}
      </p>
    </div>
  );
}

/** Row of jump buttons, one per station. */
export function StationNav({
  active,
  onJump,
  dark = true,
  labelOf,
}: {
  active: number;
  onJump: (i: number) => void;
  dark?: boolean;
  labelOf?: (s: Station) => string;
}) {
  const { c } = useMotionCopy();
  return (
    <ol className="flex flex-wrap gap-1" aria-label={c.stage.title}>
      {c.stage.stations.map((s, i) => (
        <li key={s.id}>
          <button
            type="button"
            onClick={() => onJump(i)}
            aria-current={i === active ? "step" : undefined}
            aria-label={`${c.stage.jump}: ${labelOf ? labelOf(s) : s.name}`}
            className={`flex h-11 min-w-11 items-center justify-center gap-2 px-2 md:px-2.5 text-[14px] transition-colors ${
              i === active
                ? "bg-nano text-ink"
                : dark
                  ? "text-paper/70 hover:text-paper"
                  : "text-mute hover:text-ink"
            }`}
          >
            <span className="font-zen text-lg font-black leading-none">{s.kanji}</span>
            <span className="hidden 2xl:inline">{labelOf ? labelOf(s) : s.name}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

/** Text for one station. Every station's text is always in the DOM. */
export function StationText({ s, index, dark = true, compact = false }: { s: Station; index: number; dark?: boolean; compact?: boolean }) {
  const { c } = useMotionCopy();
  return (
    <>
      <p className={`flex items-center gap-3 font-unb text-[11px] uppercase tracking-[0.22em] ${dark ? "text-nano" : "text-mute"}`}>
        0{index + 1} / 0{c.stage.stations.length} · {s.name}
      </p>
      <h3 className={`${compact ? "mt-2 text-[1.3rem] md:mt-3 md:text-[clamp(1.5rem,2.6vw,2.2rem)]" : "mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)]"} font-zen font-black leading-[1.3]`}>{s.title}</h3>
      <p className={`${compact ? "mt-2 text-[14px] leading-[1.75] md:mt-4 md:leading-[1.9]" : "mt-4 text-[15px] leading-[1.9]"} md:text-[16px] ${dark ? "text-paper/85" : ""}`}>{s.text}</p>
      <p className={`${compact ? "hidden md:block " : ""}mt-5 font-unb text-[10px] uppercase tracking-[0.22em] ${dark ? "text-mute-dark" : "text-mute"}`}>{c.stage.buildsLabel}</p>
      <ul className={`${compact ? "hidden md:flex " : "flex "}mt-2 flex-wrap gap-1.5`}>
        {s.builds.map((b) => (
          <li key={b} className={`border px-2.5 py-1 text-[13px] ${dark ? "border-paper/30" : "border-ink"}`}>
            {b}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Reduced-motion version shared by all concepts: a calm grid of the five fields. */
export function StaticStations({ dark = true, art }: { dark?: boolean; art?: (s: Station, i: number) => React.ReactNode }) {
  const { c } = useMotionCopy();
  return (
    <ol className="mx-auto grid max-w-[1280px] gap-px px-5 pb-24 md:grid-cols-2 md:px-8 lg:grid-cols-3">
      {c.stage.stations.map((s, i) => (
        <li key={s.id} id={`field-${s.id}`} className={`scroll-mt-20 p-6 md:p-8 ${dark ? "bg-ink-2 text-paper" : "bg-paper text-ink border-2 border-ink"}`}>
          <div className="mb-6 flex items-end justify-between">
            {art ? art(s, i) : <FieldGlyph field={s.id} className={`h-24 w-24 ${dark ? "text-paper" : "text-ink"}`} />}
            <span className="font-zen text-6xl font-black leading-none" aria-hidden="true">
              {s.kanji}
            </span>
          </div>
          <StationText s={s} index={i} dark={dark} />
          <ServiceLink field={s.id} dark={dark} />
        </li>
      ))}
    </ol>
  );
}

/** Link from a field to its service page. */
export function ServiceLink({ field, dark = true }: { field: FieldId; dark?: boolean }) {
  const { c, localizePath, rtl } = useMotionCopy();
  return (
    <Link
      href={localizePath(`/services/${field}`)}
      className={`np-link mt-5 inline-flex items-center gap-2 py-1 text-[14px] font-bold ${dark ? "text-paper" : "text-ink"}`}
    >
      {c.services.more}
      <span aria-hidden="true">{rtl ? "←" : "→"}</span>
    </Link>
  );
}
