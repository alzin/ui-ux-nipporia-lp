"use client";

/*
 * 「Nipporiaについて」 and 「よくある質問」, drawn in the language of each concept:
 *   A (kanji id) Living Particles – ink, the picture assembles from dots
 *   B (map)      One Map          – paper with a map grid, stickers and a dashed route
 *   C (seal)     Shifting Seal    – paper, a registry of facts, stamps that land when opened
 * The FAQ is a native <details>/<summary> accordion: keyboard and screen readers work
 * without any script, and the open/close state is exposed by the browser.
 */
import Image from "next/image";
import Link from "next/link";
import type { ConceptId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { Eyebrow } from "./Sections";

const STUDIO_IMG = "/images/motion/studio.webp";

type Copy = ReturnType<typeof useMotionCopy>["c"];

/* ── shared bits ─────────────────────────────────────── */

function Facts({ c, tone }: { c: Copy; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <dl className="mt-10 grid gap-px sm:grid-cols-2">
      {c.studio.facts.map((f) => (
        <div key={f.label} className={`border-t py-4 ${dark ? "border-paper/20" : "border-ink"}`}>
          <dt className={`flex items-center gap-2 text-[13px] ${dark ? "text-mute-dark" : "text-mute"}`}>
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-nano" />
            {f.label}
          </dt>
          <dd className="mt-1 text-[16px] font-bold leading-snug">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Answer({ item, dark = false }: { item: Copy["faq"]["items"][number]; dark?: boolean }) {
  const { localizePath } = useMotionCopy();
  return (
    <div className="np-faq-body pb-6 pe-2 text-[15px] leading-[1.9] md:text-[16px]">
      <p className={dark ? "text-paper/85" : "text-ink/85"}>{item.a}</p>
      {item.link && (
        <Link
          href={localizePath(item.link.href)}
          className={`np-link mt-3 inline-flex items-center gap-2 py-1 font-bold ${dark ? "text-nano" : ""}`}
        >
          {item.link.label}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

const summaryBase =
  "flex cursor-pointer list-none items-start gap-4 py-5 text-start text-[16px] font-bold leading-relaxed outline-none md:text-[18px] [&::-webkit-details-marker]:hidden";

/* ── About ───────────────────────────────────────────── */

export function About({ concept }: { concept: ConceptId }) {
  if (concept === "map") return <AboutMap />;
  if (concept === "seal") return <AboutSeal />;
  return <AboutParticles />;
}

function AboutParticles() {
  const { c, localizePath } = useMotionCopy();
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-16 overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="np-dotfield pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-24 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:px-8 md:py-32">
        <div>
          <Eyebrow dark>{c.studio.label}</Eyebrow>
          <h2 id="about-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
            {c.studio.title}
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-[1.95] text-paper/85">
            {c.studio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Facts c={c} tone="dark" />
          <Link href={localizePath("/business-overview")} className="np-link mt-8 inline-flex items-center gap-2 py-2 font-bold text-nano">
            {c.studio.more} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <figure className="np-reveal">
          <div className="relative border border-paper/20 p-3">
            {/* corner pixels, like the wordmark's dots */}
            {["start-0 top-0", "end-0 top-0", "start-0 bottom-0", "end-0 bottom-0"].map((p) => (
              <span key={p} aria-hidden="true" className={`absolute ${p} h-2.5 w-2.5 bg-nano`} />
            ))}
            <Image
              src={STUDIO_IMG}
              alt={c.studio.imageAlt}
              width={1400}
              height={933}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="np-dots-in block h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-[12px] text-mute-dark">{c.studio.imageNote}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function AboutMap() {
  const { c, localizePath } = useMotionCopy();
  return (
    <section id="about" aria-labelledby="about-title" className="np-mapgrid relative scroll-mt-16 overflow-hidden border-t-2 border-ink bg-paper">
      <div className="relative mx-auto grid max-w-[1280px] items-start gap-14 px-5 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:px-8 md:py-32">
        <div>
          <Eyebrow>{c.studio.label}</Eyebrow>
          <h2 id="about-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
            {c.studio.title}
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-[1.95]">
            {c.studio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {/* the facts as a map legend */}
          <dl className="mt-10 border-2 border-ink bg-paper shadow-[6px_6px_0_#121212] rtl:shadow-[-6px_6px_0_#121212]">
            {c.studio.facts.map((f, i) => (
              <div key={f.label} className={`flex items-start gap-4 px-5 py-4 ${i ? "border-t border-dashed border-ink/40" : ""}`}>
                <span aria-hidden="true" className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-nano font-unb text-[10px]">
                  {i + 1}
                </span>
                <div>
                  <dt className="text-[13px] text-mute">{f.label}</dt>
                  <dd className="mt-0.5 text-[16px] font-bold leading-snug">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <Link href={localizePath("/business-overview")} className="np-link mt-8 inline-flex items-center gap-2 py-2 font-bold">
            {c.studio.more} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <figure className="np-reveal relative md:mt-16">
          {/* dashed route from the text to the picture */}
          <svg aria-hidden="true" viewBox="0 0 120 80" className="np-route absolute -top-14 start-[-4rem] hidden h-20 w-32 rtl:-scale-x-100 md:block">
            <path d="M4 76 C 30 70, 40 20, 116 6" fill="none" stroke="#121212" strokeWidth="2" strokeDasharray="6 6" />
          </svg>
          <div className="np-sticker relative border-2 border-ink bg-paper p-2 shadow-[10px_10px_0_#121212] rtl:shadow-[-10px_10px_0_#121212]">
            <span aria-hidden="true" className="absolute -top-3 start-1/2 z-10 h-6 w-6 -translate-x-1/2 rounded-full border-2 border-ink bg-nano rtl:translate-x-1/2" />
            <Image
              src={STUDIO_IMG}
              alt={c.studio.imageAlt}
              width={1400}
              height={933}
              sizes="(min-width: 768px) 46vw, 100vw"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-5 inline-block border-2 border-ink bg-paper px-3 py-1 text-[12px]">{c.studio.imageNote}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function AboutSeal() {
  const { c, localizePath } = useMotionCopy();
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 overflow-hidden border-t-2 border-ink bg-paper">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-5">
          <Eyebrow>{c.studio.label}</Eyebrow>
          <h2 id="about-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
            {c.studio.title}
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-[1.95]">
            {c.studio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href={localizePath("/business-overview")} className="np-link mt-8 inline-flex items-center gap-2 py-2 font-bold">
            {c.studio.more} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="md:col-span-7">
          <figure className="np-reveal relative">
            <div className="border-2 border-ink p-2">
              <Image
                src={STUDIO_IMG}
                alt={c.studio.imageAlt}
                width={1400}
                height={933}
                sizes="(min-width: 768px) 56vw, 100vw"
                className="block h-auto w-full"
              />
            </div>
            {/* the seal, stamped onto the corner of the picture */}
            <span
              aria-hidden="true"
              className="np-stamp absolute -bottom-5 end-4 grid h-20 w-20 place-items-center border-[3px] border-ink bg-nano font-unb text-[11px] leading-tight text-ink md:-bottom-7 md:end-8 md:h-24 md:w-24"
            >
              <span className="text-center">
                EST.
                <br />
                2024
              </span>
            </span>
            <figcaption className="mt-3 pe-28 text-[12px] text-mute">{c.studio.imageNote}</figcaption>
          </figure>
          {/* the facts as a registry */}
          <dl className="mt-12 border-t-2 border-ink">
            {c.studio.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-[13px] text-mute">{f.label}</dt>
                <dd className="text-[16px] font-bold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────── */

export function Faq({ concept }: { concept: ConceptId }) {
  const { c } = useMotionCopy();
  const items = c.faq.items;

  if (concept === "map") {
    return (
      <section id="faq" aria-labelledby="faq-title" className="np-mapgrid scroll-mt-16 border-t-2 border-ink bg-paper-2">
        <div className="mx-auto max-w-[960px] px-5 py-24 md:px-8 md:py-28">
          <Eyebrow>{c.faq.label}</Eyebrow>
          <h2 id="faq-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight">
            {c.faq.title}
          </h2>
          <p className="mt-3 text-[15px] text-mute">{c.faq.lead}</p>
          {/* the questions are stops along one dashed route */}
          <ol className="relative mt-12 space-y-4 border-s-2 border-dashed border-ink ps-8 md:ps-10">
            {items.map((it, i) => (
              <li key={it.q} className="relative">
                <details className="np-faq group border-2 border-ink bg-paper px-5 transition-shadow open:shadow-[6px_6px_0_#121212] rtl:open:shadow-[-6px_6px_0_#121212] md:px-6">
                  <summary className={`${summaryBase} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink`}>
                    <span
                      aria-hidden="true"
                      className="absolute -start-[calc(2rem+13px)] top-5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-paper font-unb text-[10px] transition-colors group-open:bg-nano md:-start-[calc(2.5rem+13px)]"
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1">{it.q}</span>
                    <Chevron />
                  </summary>
                  <Answer item={it} />
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (concept === "seal") {
    return (
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t-2 border-ink bg-paper">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
          <div className="md:col-span-4">
            <Eyebrow>{c.faq.label}</Eyebrow>
            <h2 id="faq-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight">
              {c.faq.title}
            </h2>
            <p className="mt-3 text-[15px] text-mute">{c.faq.lead}</p>
          </div>
          <div className="border-t-2 border-ink md:col-span-8">
            {items.map((it) => (
              <details key={it.q} className="np-faq group border-b-2 border-ink">
                <summary className={`${summaryBase} focus-visible:bg-paper-2`}>
                  {/* an empty seal that is stamped when the answer opens */}
                  <span aria-hidden="true" className="relative mt-1 inline-block h-6 w-6 shrink-0 -rotate-6 border-[3px] border-ink/25 transition-colors group-open:border-ink">
                    <span className="np-faq-stamp absolute inset-0 bg-nano opacity-0 group-open:opacity-100" />
                    <span className="absolute inset-[6px] bg-ink/25 group-open:bg-ink" />
                  </span>
                  <span className="flex-1">{it.q}</span>
                  <PlusMinus />
                </summary>
                <div className="ps-10">
                  <Answer item={it} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // A: particles, on ink
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-16 border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
        <div className="md:col-span-4">
          <Eyebrow dark>{c.faq.label}</Eyebrow>
          <h2 id="faq-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight">
            {c.faq.title}
          </h2>
          <p className="mt-3 text-[15px] text-mute-dark">{c.faq.lead}</p>
        </div>
        <div className="border-t border-paper/20 md:col-span-8">
          {items.map((it, i) => (
            <details key={it.q} className="np-faq group border-b border-paper/20">
              <summary className={`${summaryBase} focus-visible:text-nano`}>
                <span aria-hidden="true" className="mt-1 w-7 shrink-0 font-unb text-[12px] font-normal text-nano">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{it.q}</span>
                <DotMarker />
              </summary>
              <div className="ps-11">
                <Answer item={it} dark />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── accordion markers (decorative; <details> exposes the state) ── */

function Chevron() {
  return (
    <span aria-hidden="true" className="mt-1.5 inline-block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180">
      <svg viewBox="0 0 16 16" className="h-4 w-4">
        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    </span>
  );
}

function PlusMinus() {
  return (
    <span aria-hidden="true" className="relative mt-1.5 inline-block h-4 w-4 shrink-0">
      <span className="absolute inset-x-0 top-[7px] h-[2px] bg-ink" />
      <span className="absolute inset-y-0 start-[7px] w-[2px] bg-ink transition-transform duration-300 group-open:scale-y-0" />
    </span>
  );
}

/** Nine dots: a plus when closed, a line when open. */
function DotMarker() {
  const on = [1, 3, 4, 5, 7];
  return (
    <span aria-hidden="true" className="mt-1.5 grid h-4 w-4 shrink-0 grid-cols-3 gap-[2px]">
      {Array.from({ length: 9 }, (_, k) => (
        <span
          key={k}
          className={`block bg-nano transition-opacity duration-300 ${
            on.includes(k) ? (k === 1 || k === 7 ? "opacity-100 group-open:opacity-0" : "opacity-100") : "opacity-0"
          }`}
        />
      ))}
    </span>
  );
}
