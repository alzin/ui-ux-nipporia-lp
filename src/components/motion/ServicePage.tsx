"use client";

import Image from "next/image";
import Link from "next/link";
import type { FieldId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReveal } from "@/lib/motion/useReveal";
import { FieldGlyph } from "./FieldGlyph";
import { Eyebrow, Process, Contact } from "./sections/Sections";

const WORK_IMG: Record<string, string> = {
  "kanji-dash": "/images/motion/work-kanji-dash.webp",
  "ai-academy": "/images/motion/work-ai-academy.webp",
  "mac-hadis": "/images/motion/work-mac-hadis.webp",
};

/** One page per field: what we build, a sourced figure, related work, then contact. */
export default function ServicePage({ field }: { field: FieldId }) {
  useReveal();
  const { c, localizePath, rtl } = useMotionCopy();
  const stations = c.stage.stations;
  const index = stations.findIndex((s) => s.id === field);
  const s = stations[index];
  const page = c.services.pages[field];
  const fact = c.now.items.find((f) => f.field === field);
  const works = c.works.items.filter((w) => w.fields.includes(field));

  return (
    <>
      {/* header band */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-16 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:px-8 md:pb-24 md:pt-14">
          <div>
            <Link href={localizePath("/#fields")} className="np-link inline-flex items-center gap-2 py-2 text-sm text-mute-dark hover:text-paper">
              <span aria-hidden="true">{rtl ? "→" : "←"}</span>
              {c.services.back}
            </Link>
            <div className="mt-8">
              <Eyebrow dark>
                {c.services.label} · 0{index + 1} / 0{stations.length}
              </Eyebrow>
            </div>
            <p aria-hidden="true" className="mt-6 flex items-baseline gap-4">
              <span className="np-rise font-zen text-[clamp(4.5rem,12vw,9rem)] font-black leading-none text-nano">
                <span>{s.kanji}</span>
              </span>
              <span className="text-mute-dark">{s.reading}</span>
            </p>
            <h1 className="mt-6 font-zen text-[clamp(2rem,5vw,3.8rem)] font-black leading-tight">{s.name}</h1>
            <p className="mt-3 font-zen text-[clamp(1.2rem,2.4vw,1.7rem)] font-bold text-paper/90">{s.title}</p>
            <p className="mt-6 max-w-2xl text-[16px] leading-[1.9] text-paper/85">{page.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex h-12 items-center bg-nano px-6 font-bold text-ink transition-transform hover:-translate-y-0.5">
                {c.services.ctaTitle}
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="hidden border-2 border-paper/20 p-6 md:block">
            <FieldGlyph field={field} className="h-56 w-56 text-paper lg:h-72 lg:w-72" />
          </div>
        </div>
      </section>

      {/* what we can build */}
      <section aria-labelledby="offers-title" className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28">
          <Eyebrow>{c.stage.buildsLabel}</Eyebrow>
          <h2 id="offers-title" className="mt-4 font-zen text-[clamp(1.8rem,4vw,3rem)] font-black leading-tight">
            {c.services.offersLabel}
          </h2>
          <ol className="mt-12 grid gap-px border-2 border-ink bg-ink md:grid-cols-2">
            {page.offers.map((o, i) => (
              <li key={o.title} className="np-reveal bg-paper p-6 md:p-8">
                <span className="font-unb text-sm text-mute">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{o.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.85]">{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* a sourced figure from this field */}
      {fact && (
        <section aria-labelledby="fact-title" className="border-y-2 border-ink bg-paper-2">
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:px-8 md:py-20">
            <div>
              <Eyebrow>{c.now.label}</Eyebrow>
              <h2 id="fact-title" className="mt-4 text-lg font-bold">
                {c.services.nowLabel}
              </h2>
              <p className="mt-4 font-zen text-[clamp(2.4rem,6vw,4rem)] font-black leading-none">{fact.figure}</p>
              <p className="mt-3 text-[14px] font-bold leading-relaxed">{fact.note}</p>
            </div>
            <div className="self-end">
              <p className="text-[16px] leading-[1.9]">{fact.text}</p>
              <p className="mt-5 text-[13px] text-mute">
                {c.now.sourceLabel}:{" "}
                <a href={fact.url} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-4 hover:text-ink">
                  {fact.source}
                </a>{" "}
                ({fact.date})
              </p>
              <p className="mt-2 text-[13px] text-mute">{c.now.note}</p>
            </div>
          </div>
        </section>
      )}

      {/* related work */}
      {works.length > 0 && (
        <section aria-labelledby="related-title" className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-24">
            <Eyebrow>{c.works.label}</Eyebrow>
            <h2 id="related-title" className="mt-4 font-zen text-[clamp(1.8rem,4vw,3rem)] font-black leading-tight">
              {c.services.worksLabel}
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {works.map((w) => (
                <li key={w.slug} className="np-reveal border-2 border-ink bg-paper">
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="group block">
                    <Image
                      src={WORK_IMG[w.slug]}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="aspect-[16/10] w-full border-b-2 border-ink object-cover"
                    />
                    <div className="p-5">
                      <p className="text-[13px] text-mute">{w.kind}</p>
                      <h3 className="mt-1 text-xl font-bold group-hover:underline">{w.name}</h3>
                      <p className="mt-2 text-[15px] leading-[1.8]">{w.summary}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Process />

      {/* the other fields */}
      <nav aria-labelledby="other-title" className="border-t-2 border-ink bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8">
          <h2 id="other-title" className="text-lg font-bold">
            {c.services.otherLabel}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {stations
              .filter((o) => o.id !== field)
              .map((o) => (
                <li key={o.id}>
                  <Link
                    href={localizePath(`/services/${o.id}`)}
                    className="inline-flex h-12 items-center gap-3 border-2 border-ink px-4 font-bold transition-colors hover:bg-nano"
                  >
                    <span className="font-zen text-xl font-black" aria-hidden="true">
                      {o.kanji}
                    </span>
                    {o.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>

      <Contact />
    </>
  );
}
