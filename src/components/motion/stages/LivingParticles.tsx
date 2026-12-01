"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useMotionMode, currentMotionMode } from "@/lib/motion/motionMode";
import { useStageProgress, scrollToStep } from "@/lib/motion/useStageProgress";
import type { ParticleController } from "@/lib/motion/particles/controller";
import { DOT_X } from "@/lib/motion/particles/shapes";
import { Wordmark } from "../Brand";
import { FieldGlyph } from "../FieldGlyph";
import { Hero, HeroCopy } from "../sections/Sections";
import { StageIntro, StationNav, StationText, StaticStations, ServiceLink } from "./common";

/**
 * Concept A · 粒のかたち / Living Particles.
 * The first screen IS the stage: on load, the two yellow i-dots of a large
 * wordmark burst into particles that form the first field's shape (a game
 * character) beside the headline. Scrolling (native, nothing hijacked) then
 * carries the particles through every field, rebuilding them into the
 * shape of that work: network, browser, phone, chart, drone, robot arm.
 *
 * full  – burst, curling morphs, shapes that keep moving, pointer play
 * calm  – (OS asks for less motion) particles fade in where they belong and
 *         morph in place, shapes hold still, no burst
 * still – (visitor pressed 「動きを止める」) a plain page with still pictures
 */

type Lay = { cx: number; cy: number; scale: number; w: number; h: number };
/** Free vertical band (stage px) where the shape may sit on a phone. */
type Band = { top: number; bottom: number };
/** Phone bands: above the headline on the first screen, between the tabs and the text after. */
type Bands = { hero: Band; field: Band };

function computeLayout(w: number, h: number, rtl: boolean, band?: Band): Lay {
  const narrow = w < 768;
  if (narrow && band && band.bottom - band.top > 48) {
    // shapes span −1…1, so the scale is half the height they may take
    const scale = Math.min(w * 0.36, ((band.bottom - band.top) / 2) * 0.9);
    return { cx: w / 2, cy: (band.top + band.bottom) / 2, scale, w, h };
  }
  const cx = narrow ? w / 2 : rtl ? w * 0.3 : w * 0.7;
  const cy = narrow ? h * 0.27 : h * 0.5;
  const scale = narrow ? Math.min(w * 0.34, h * 0.18) : Math.min(h * 0.33, w * 0.2);
  return { cx, cy, scale, w, h };
}

export default function LivingParticles() {
  const mode = useMotionMode();
  if (mode === "still") return <StillParticles />;
  return <MovingParticles calm={mode === "calm"} />;
}

/** All seven shapes of the work, drawn still. */
function FieldGrid() {
  const { c } = useMotionCopy();
  return (
    <ul aria-hidden="true" className="grid w-[min(80vw,26rem)] grid-cols-4 gap-3">
      {c.stage.stations.map((s) => (
        <li key={s.id} className="aspect-square border border-paper/20 p-2">
          <FieldGlyph field={s.id} className="h-full w-full text-paper" />
        </li>
      ))}
    </ul>
  );
}

function StillParticles() {
  return (
    <>
      <Hero art={<FieldGrid />} />
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 bg-ink">
        <StageIntro concept="kanji" still />
        <StaticStations />
      </section>
    </>
  );
}

function MovingParticles({ calm }: { calm: boolean }) {
  const { c, rtl } = useMotionCopy();
  const stations = c.stage.stations;
  const N = stations.length;
  const STEPS = N + 1; // one screen of hero, then one per field
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctrl = useRef<ParticleController | null>(null);
  const { progress, live } = useStageProgress(section, STEPS);
  const [failed, setFailed] = useState(false);
  const [burst, setBurst] = useState(false);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [bands, setBands] = useState<Bands | null>(null);
  const heroText = useRef<HTMLDivElement>(null);
  const stageHead = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);

  const fieldP = Math.max(0, progress - 1);
  const onHero = progress < 0.6;
  const active = Math.min(N - 1, Math.floor(fieldP));

  // keep the layout in sync with the stage size and, on phones, with the room the text leaves
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
      const eyebrow = heroText.current?.querySelector("p");
      const head = stageHead.current;
      const wrap = panels.current;
      if (!eyebrow || !head || !wrap) return;
      // offsetTop ignores the fade/slide transforms, so hidden layers measure the same as shown ones
      const firstText = Math.min(...Array.from(wrap.querySelectorAll("article")).map((a) => a.offsetTop + (parseFloat(getComputedStyle(a).paddingTop) || 0)));
      setBands({
        // the eyebrow is measured from the absolutely placed headline layer, which sits in the stage
        hero: { top: 16, bottom: ((eyebrow.offsetParent as HTMLElement | null)?.offsetTop ?? 0) + eyebrow.offsetTop - 12 },
        field: { top: head.offsetTop + head.offsetHeight + 16, bottom: wrap.offsetTop + firstText - 16 },
      });
    };
    const ro = new ResizeObserver(measure);
    [el, heroText.current, panels.current].forEach((n) => n && ro.observe(n));
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [rtl]);

  const heroLay = size ? computeLayout(size.w, size.h, rtl, bands?.hero) : null;
  const fieldLay = size ? computeLayout(size.w, size.h, rtl, bands?.field) : null;
  // slide from the first-screen spot to the field spot while the headline leaves
  const kt = Math.min(1, Math.max(0, (progress - 0.3) / 0.7));
  const k2 = kt * kt * (3 - 2 * kt);
  const lay =
    heroLay && fieldLay
      ? {
          cx: heroLay.cx + (fieldLay.cx - heroLay.cx) * k2,
          cy: heroLay.cy + (fieldLay.cy - heroLay.cy) * k2,
          scale: heroLay.scale + (fieldLay.scale - heroLay.scale) * k2,
        }
      : null;
  const layNow = useRef(lay);
  layNow.current = lay;

  useEffect(() => {
    if (lay) ctrl.current?.setLayout(lay);
  }, [lay?.cx, lay?.cy, lay?.scale]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    ctrl.current?.setCalm(calm);
  }, [calm]);

  // boot the engine as soon as the stage (the first screen) is visible
  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let disposed = false;
    let visible = false;
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const io = new IntersectionObserver(
      async ([e]) => {
        visible = e.isIntersecting;
        if (visible && !ctrl.current) {
          try {
            const { createParticleController } = await import("@/lib/motion/particles/controller");
            if (disposed) return;
            ctrl.current = createParticleController(
              cv,
              stations.map((s) => s.id),
              { mobile, calm: currentMotionMode() === "calm" },
            );
            if (disposed) {
              ctrl.current.destroy();
              return;
            }
            const r = cv.getBoundingClientRect();
            const l = layNow.current ?? computeLayout(r.width, r.height, rtl);
            ctrl.current.setLayout({ cx: l.cx, cy: l.cy, scale: l.scale });
            ctrl.current.setProgress(Math.max(0, live.current - 1));
          } catch {
            setFailed(true); // no WebGL: the poster stays
            return;
          }
        }
        if (!ctrl.current) return;
        if (visible && !document.hidden) {
          ctrl.current.play();
          setBurst(true);
        } else ctrl.current.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);

    const onVis = () => {
      if (!ctrl.current) return;
      if (document.hidden || !visible) ctrl.current.pause();
      else ctrl.current.play();
    };
    const onResize = () => ctrl.current?.resize();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
      ctrl.current?.destroy();
      ctrl.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rtl]);

  useEffect(() => {
    ctrl.current?.setProgress(fieldP);
  }, [fieldP]);

  const pointer = (e: React.PointerEvent, on: boolean) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    ctrl.current?.setPointer(e.clientX - r.left, e.clientY - r.top, on);
  };

  // the hero wordmark sits so that its two i-dots are exactly where the particles start
  const k = heroLay ? (2 * DOT_X * heroLay.scale) / 210 : 0; // CSS px per wordmark unit
  const markW = 321 * k;
  const current = stations[active];

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="relative bg-ink text-paper"
      style={{ height: `calc(${STEPS + 1} * (100svh - 4rem) + 1px)` }}
    >
      {/* jump target for "Fields": the first field, one screen below the hero */}
      <span id="fields" aria-hidden="true" className="absolute start-0 block h-px w-px scroll-mt-16" style={{ top: "calc(1.25 * (100svh - 4rem))" }} />
      <div
        ref={stage}
        className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden"
        onPointerMove={(e) => pointer(e, true)}
        onPointerLeave={(e) => pointer(e, false)}
        onPointerDown={(e) => {
          const r = stage.current?.getBoundingClientRect();
          if (r) ctrl.current?.tap(e.clientX - r.left, e.clientY - r.top);
        }}
      >
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ touchAction: "pan-y" }} />

        {/* the wordmark whose two dots become the particles */}
        {heroLay && !failed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: heroLay.cx - markW / 2,
              top: heroLay.cy - 7.5 * k,
              width: markW,
              opacity: burst ? 0 : 1,
              transition: `opacity ${calm ? 1.2 : 0.5}s ease ${calm ? 0.1 : 0.15}s`,
            }}
          >
            <Wordmark tone="onDark" className="block h-auto w-full" title="" />
          </div>
        )}

        {/* poster: only if WebGL is missing */}
        {failed && (
          <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-[6%] flex justify-center md:inset-y-0 md:top-0 md:w-[60%] md:items-center ${rtl ? "md:start-0" : "md:start-[40%]"}`}>
            <FieldGlyph field={onHero ? stations[0].id : current.id} className="h-[min(56vw,46vh)] w-[min(56vw,46vh)] text-paper" />
          </div>
        )}

        {/* first screen: the headline */}
        <div
          data-on={onHero}
          className="np-swap absolute inset-x-0 bottom-0 z-10 px-5 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[46%] md:max-w-[40rem] md:items-center md:px-8 md:pb-0"
        >
          <div ref={heroText} className="w-full bg-gradient-to-t from-ink via-ink/95 to-ink/0 pt-8 md:bg-none md:pt-0">
            <HeroCopy size="column" />
            <p className="mt-6 hidden items-center gap-3 text-sm text-mute-dark md:flex">
              <span aria-hidden="true" className="inline-block h-6 w-px bg-nano" />
              {c.hero.scrollHint}
            </p>
          </div>
        </div>

        {/* stage header: appears once the fields begin */}
        <div
          ref={stageHead}
          data-on={!onHero}
          className="np-swap absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7"
        >
          <h2 id="fields-title" className="sr-only font-unb text-[11px] uppercase tracking-[0.24em] text-nano md:not-sr-only">
            {c.stage.label} · {c.stage.title}
          </h2>
          <StationNav active={onHero ? -1 : active} onJump={(i) => scrollToStep(section.current, i + 1, STEPS)} />
        </div>

        {/* station panels: all in the DOM, only the active one visible */}
        <div ref={panels} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[42%] md:max-w-[34rem] md:items-center md:px-8 md:pb-0">
          {/* every panel sits in the same grid cell, so swapping never moves the layout */}
          <div className="grid w-full">
            {stations.map((s, i) => (
              <article
                key={s.id}
                id={`field-${s.id}`}
                data-on={!onHero && i === active}
                className="np-panel w-full self-end bg-gradient-to-t from-ink via-ink/95 to-ink/0 pt-10 text-paper [grid-area:1/1] md:self-center md:bg-none md:pt-0"
              >
                <StationText s={s} index={i} compact />
                <ServiceLink field={s.id} />
              </article>
            ))}
          </div>
        </div>

        {/* progress rail */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-1 bg-paper/10" />
        <div aria-hidden="true" className="absolute bottom-0 start-0 z-10 h-1 bg-nano" style={{ width: `${(fieldP / N) * 100}%` }} />
      </div>
      <p className="sr-only">{c.stage.lead.kanji}</p>
    </section>
  );
}
