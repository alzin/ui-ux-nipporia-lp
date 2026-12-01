"use client";

import Image from "next/image";
import Link from "next/link";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useFormHandler } from "@/hooks/form/useFormHandler";
import { useLanguage } from "@/i18n/LanguageContext";
import type { FieldId } from "@/i18n/motion/types";
import { FieldGlyph } from "../FieldGlyph";

/* ── Small shared pieces ─────────────────────────────── */

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-unb text-[11px] uppercase tracking-[0.24em] ${dark ? "text-nano" : "text-mute"}`}>
      <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-nano ring-1 ring-ink" />
      {children}
    </p>
  );
}

/** Splits a line for the kinetic headline: per character in Japanese, per word elsewhere. */
function Kinetic({ text, start, perChar }: { text: string; start: number; perChar: boolean }) {
  const parts = perChar ? Array.from(text) : text.split(/(\s+)/);
  let i = start;
  return (
    <span aria-hidden="true" className={perChar ? "block whitespace-nowrap" : "block"}>
      {parts.map((p, k) =>
        /^\s+$/.test(p) ? (
          <span key={k}> </span>
        ) : (
          <span key={k} className="np-rise">
            <span style={{ ["--i" as string]: i++ }}>{p}</span>
          </span>
        ),
      )}
    </span>
  );
}

/* ── Hero ─────────────────────────────────────────────── */

/** Headline, lead and calls to action. Used inside each concept's first screen. */
export function HeroCopy({ tone = "dark", size = "wide" }: { tone?: "dark" | "light"; size?: "wide" | "column" }) {
  const { c, lang } = useMotionCopy();
  const perChar = lang === "ja";
  const full = c.hero.title.join("");
  const dark = tone === "dark";
  let offset = 0;
  return (
    <>
      <Eyebrow dark={dark}>{c.hero.eyebrow}</Eyebrow>
      <h1
        id="hero-title"
        aria-label={full}
        className={`mt-5 font-zen font-black leading-[1.12] tracking-[-0.01em] ${
          size === "wide" ? "text-[clamp(1.8rem,6.4vw,5.8rem)]" : "text-[clamp(1.7rem,3.5vw,3.4rem)]"
        }`}
      >
        {c.hero.title.map((line) => {
          const el = <Kinetic key={line} text={line} start={offset} perChar={perChar} />;
          offset += perChar ? Array.from(line).length : line.split(/\s+/).length;
          return el;
        })}
      </h1>
      <p className={`mt-5 text-[15px] leading-[1.85] md:mt-6 md:text-[16px] ${dark ? "text-paper/85" : "text-ink/85"}`}>{c.hero.lead}</p>
      <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
        <a href="#contact" className="inline-flex h-12 items-center bg-nano px-6 font-bold text-ink ring-ink transition-transform hover:-translate-y-0.5">
          {c.hero.ctaPrimary}
        </a>
        <a
          href="#works"
          className={`inline-flex h-12 items-center border px-6 font-bold transition-colors ${
            dark ? "border-paper/40 hover:border-nano hover:text-nano" : "border-ink hover:bg-ink hover:text-paper"
          }`}
        >
          {c.hero.ctaSecondary}
        </a>
      </div>
    </>
  );
}

/** A plain first screen: used when motion is stopped, with a still picture of the concept. */
export function Hero({ art, tone = "dark" }: { art?: React.ReactNode; tone?: "dark" | "light" }) {
  const { c } = useMotionCopy();
  const dark = tone === "dark";
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-ink text-paper" : "border-b-2 border-ink bg-paper text-ink"}`}>
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1280px] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-8">
        <div>
          <HeroCopy tone={tone} size="column" />
          <p className={`mt-10 text-sm ${dark ? "text-mute-dark" : "text-mute"}`}>{c.hero.scrollHint}</p>
        </div>
        <div aria-hidden="true" className="flex items-center justify-center">
          {art}
        </div>
      </div>
    </section>
  );
}

/* ── Works ────────────────────────────────────────────── */

const WORK_IMG: Record<string, string> = {
  "kanji-dash": "/images/motion/work-kanji-dash.webp",
  "ai-academy": "/images/motion/work-ai-academy.webp",
  "mac-hadis": "/images/motion/work-mac-hadis.webp",
};

export function Works() {
  const { c } = useMotionCopy();
  const fieldName = (f: FieldId) => c.stage.stations.find((s) => s.id === f)?.name ?? f;
  return (
    <section id="works" aria-labelledby="works-title" className="scroll-mt-16 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
        <Eyebrow>{c.works.label}</Eyebrow>
        <h2 id="works-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
          {c.works.title}
        </h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.9] text-mute">{c.works.lead}</p>

        <ol className="mt-16 space-y-20 md:space-y-28">
          {c.works.items.map((w, i) => (
            <li key={w.slug} className="np-reveal grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block overflow-hidden border-2 border-ink bg-ink md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}
                aria-label={`${w.name}: ${c.works.visit}`}
              >
                <Image
                  src={WORK_IMG[w.slug]}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span aria-hidden="true" className="absolute start-0 top-0 bg-nano px-3 py-1 font-unb text-[11px] text-ink">
                  0{i + 1}
                </span>
              </a>
              <div className="md:col-span-5">
                <p className="text-sm text-mute">{w.kind}</p>
                <h3 className="mt-2 font-zen text-3xl font-black md:text-4xl">{w.name}</h3>
                <p className="mt-4 text-[16px] leading-[1.9]">{w.summary}</p>
                <p className="mt-6 font-unb text-[11px] uppercase tracking-[0.2em] text-mute">{c.works.seenLabel}</p>
                <ul className="mt-3 space-y-1.5 text-[15px]">
                  {w.seen.map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 bg-ink" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {w.fields.map((f) => (
                    <span key={f} className="inline-flex items-center gap-1.5 border border-ink px-2.5 py-1 text-[13px]">
                      <FieldGlyph field={f} className="h-4 w-4" />
                      {fieldName(f)}
                    </span>
                  ))}
                </div>
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="np-link mt-6 inline-flex items-center gap-2 py-2 font-bold">
                  {c.works.visit} <span className="font-unb text-sm font-normal text-mute">{w.urlLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Now (sourced facts) ─────────────────────────────── */

export function Now() {
  const { c } = useMotionCopy();
  return (
    <section id="now" aria-labelledby="now-title" className="scroll-mt-16 border-t-2 border-ink bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
        <Eyebrow>{c.now.label}</Eyebrow>
        <h2 id="now-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
          {c.now.title}
        </h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.9] text-mute">{c.now.lead}</p>
        <ul className="mt-14 grid gap-px border-2 border-ink bg-ink md:grid-cols-2 lg:grid-cols-3">
          {c.now.items.map((f) => (
            <li key={f.field} className="np-reveal flex flex-col bg-paper p-6 md:p-8">
              <div className="flex items-center gap-2 text-sm text-mute">
                <FieldGlyph field={f.field} className="h-5 w-5 text-ink" />
                {c.stage.stations.find((s) => s.id === f.field)?.name}
              </div>
              <p className="mt-5 font-zen text-[clamp(2rem,4vw,2.8rem)] font-black leading-none">{f.figure}</p>
              <p className="mt-3 text-[14px] font-bold leading-relaxed">{f.note}</p>
              <p className="mt-4 flex-1 text-[15px] leading-[1.85]">{f.text}</p>
              <p className="mt-6 text-[13px] text-mute">
                {c.now.sourceLabel}:{" "}
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-4 hover:text-ink">
                  {f.source}
                </a>{" "}
                ({f.date})
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-mute">{c.now.note}</p>
      </div>
    </section>
  );
}

/* ── Process ──────────────────────────────────────────── */

export function Process() {
  const { c } = useMotionCopy();
  return (
    <section aria-labelledby="process-title" className="bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-28">
        <Eyebrow>{c.process.label}</Eyebrow>
        <h2 id="process-title" className="mt-4 font-zen text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight">
          {c.process.title}
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          {c.process.steps.map((s, i) => (
            <li key={s.title} className="np-reveal border-t-2 border-ink pt-5">
              <span className="font-unb text-sm">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.85] text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Contact (existing /api/send-email handler; never auto-submitted) ── */

const field =
  "mt-2 w-full border-2 border-ink bg-paper px-4 py-3 text-[16px] text-ink outline-none transition-shadow focus:shadow-[6px_6px_0_#FFD21F] disabled:opacity-50";

export function Contact() {
  const { c, localizePath } = useMotionCopy();
  const { t } = useLanguage();
  const { formData, isSubmitting, handleInputChange, handleSubmit } = useFormHandler();
  const f = t.contact;
  const req = <span className="ms-2 bg-ink px-1.5 py-0.5 text-[11px] text-paper">{c.contact.required}</span>;

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-nano">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-24 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-32">
        <div>
          <p className="flex items-center gap-3 font-unb text-[11px] uppercase tracking-[0.24em]">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-ink" />
            {c.contact.label}
          </p>
          <h2 id="contact-title" className="mt-4 font-zen text-[clamp(2.2rem,5.4vw,4rem)] font-black leading-[1.15]">
            {c.contact.title}
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-[1.9]">{c.contact.lead}</p>
          <p className="mt-10 text-sm">{c.contact.emailLabel}</p>
          <a href={`mailto:${c.contact.email}`} className="mt-1 inline-block py-2 font-unb text-lg underline decoration-2 underline-offset-4">
            {c.contact.email}
          </a>
        </div>
        <form onSubmit={handleSubmit} className="border-2 border-ink bg-paper p-6 shadow-[10px_10px_0_#121212] md:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-[15px] font-bold">
              {f.companyLabel}
              {req}
              <input name="company" required value={formData.company} onChange={handleInputChange} disabled={isSubmitting} className={field} autoComplete="organization" />
            </label>
            <label className="block text-[15px] font-bold">
              {f.nameLabel}
              {req}
              <input name="name" required value={formData.name} onChange={handleInputChange} disabled={isSubmitting} className={field} autoComplete="name" />
            </label>
          </div>
          <label className="mt-5 block text-[15px] font-bold">
            {f.emailLabel}
            {req}
            <input type="email" name="email" required value={formData.email} onChange={handleInputChange} disabled={isSubmitting} className={field} autoComplete="email" />
          </label>
          <label className="mt-5 block text-[15px] font-bold">
            {f.websiteLabel}
            <input type="url" name="website" value={formData.website} onChange={handleInputChange} disabled={isSubmitting} className={field} autoComplete="url" />
          </label>
          <label className="mt-5 block text-[15px] font-bold">
            {f.messageLabel}
            {req}
            <textarea name="message" required value={formData.message} onChange={handleInputChange} disabled={isSubmitting} className={`${field} min-h-[140px] resize-y`} />
          </label>
          <p className="mt-5 text-[13px] text-mute">
            <Link href={localizePath("/privacy-policy")} className="underline underline-offset-4">
              {c.footer.privacy}
            </Link>{" "}
            · {c.contact.privacy}
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 flex h-14 w-full items-center justify-center gap-3 bg-ink text-lg font-bold text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            {isSubmitting ? f.submitting : f.submitButton}
            <span aria-hidden="true" className="inline-block h-3 w-3 bg-nano" />
          </button>
        </form>
      </div>
    </section>
  );
}
