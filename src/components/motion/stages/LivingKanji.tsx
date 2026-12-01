"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useMotionMode, currentMotionMode } from "@/lib/motion/motionMode";
import { useStageProgress, scrollToStep } from "@/lib/motion/useStageProgress";
import type { KanjiController } from "@/lib/motion/particles/controller";
import { DOT_X } from "@/lib/motion/particles/shapes";
import { Wordmark } from "../Brand";
import { FieldGlyph } from "../FieldGlyph";
import { Hero, HeroCopy } from "../sections/Sections";
import { StageIntro, StationNav, StationText, StaticStations, ServiceLink } from "./common";

/**
 * Concept A · 粒の漢字 / Living Kanji.
 * The first screen IS the stage: on load, the two yellow i-dots of a large
 * wordmark burst into particles that form the first kanji beside the
 * headline. Scrolling (native, nothing hijacked) then carries the particles
 * through every field: kanji first, then the shape of the work.
 *
 * full  – burst, curling morphs, shapes that keep moving, pointer play
 * calm  – (OS asks for less motion) particles fade in where they belong and
 *         morph in place, shapes hold still, no burst
 * still – (visitor pressed 「動きを止める」) a plain page with still pictures
 */

type Lay = { cx: number; cy: number; scale: number; w: number; h: number };

function computeLayout(w: number, h: number, rtl: boolean): Lay {
  const narrow = w < 768;
  const cx = narrow ? w / 2 : rtl ? w * 0.3 : w * 0.7;
  const cy = narrow ? h * 0.27 : h * 0.5;
  const scale = narrow ? Math.min(w * 0.34, h * 0.18) : Math.min(h * 0.33, w * 0.2);
  return { cx, cy, scale, w, h };
}

export default function LivingKanji() {
  const mode = useMotionMode();
  if (mode === "still") return <StillKanji />;
  return <MovingKanji calm={mode === "calm"} />;
}

function StillKanji() {
  const { c } = useMotionCopy();
  const first = c.stage.stations[0];
  return (
    <>
      <Hero
        art={
          <div className="relative">
            <span className="block font-zen text-[min(60vw,22rem)] font-black leading-none text-paper/90">{first.kanji}</span>
            <FieldGlyph field={first.id} className="absolute -bottom-2 end-0 h-[24%] w-[24%] text-paper" />
          </div>
        }
      />
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 bg-ink">
        <StageIntro concept="kanji" still />
        <StaticStations />
      </section>
    </>
  );
}

function MovingKanji({ calm }: { calm: boolean }) {
  const { c, rtl } = useMotionCopy();
  const stations = c.stage.stations;
  const N = stations.length;
  const STEPS = N + 1; // one screen of hero, then one per field
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctrl = useRef<KanjiController | null>(null);
  const { progress, live } = useStageProgress(section, STEPS);
  const [failed, setFailed] = useState(false);
  const [burst, setBurst] = useState(false);
  const [lay, setLay] = useState<Lay | null>(null);

  const fieldP = Math.max(0, progress - 1);
  const onHero = progress < 0.6;
  const active = Math.min(N - 1, Math.floor(fieldP));

  // keep the layout in sync with the stage size (the wordmark is placed with it)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setLay(computeLayout(e.contentRect.width, e.contentRect.height, rtl)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [rtl]);

  useEffect(() => {
    if (lay) ctrl.current?.setLayout({ cx: lay.cx, cy: lay.cy, scale: lay.scale });
  }, [lay]);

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
            const { createKanjiController } = await import("@/lib/motion/particles/controller");
            if (disposed) return;
            ctrl.current = await createKanjiController(
              cv,
              stations.map((s) => s.kanji),
              { mobile, calm: currentMotionMode() === "calm" },
            );
            if (disposed) {
              ctrl.current.destroy();
              return;
            }
            const r = cv.getBoundingClientRect();
            const l = computeLayout(r.width, r.height, rtl);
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
  const k = lay ? (2 * DOT_X * lay.scale) / 210 : 0; // CSS px per wordmark unit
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
        {lay && !failed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: lay.cx - markW / 2,
              top: lay.cy - 7.5 * k,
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
            <div className="relative">
              <span className="block font-zen text-[min(44vw,40vh)] font-black leading-none text-paper/90">{current.kanji}</span>
              <FieldGlyph field={current.id} className="absolute -bottom-2 end-0 h-[22%] w-[22%] text-paper" />
            </div>
          </div>
        )}

        {/* first screen: the headline */}
        <div
          className={`absolute inset-x-0 bottom-0 z-10 px-5 pb-[4.5rem] transition-opacity duration-500 md:inset-y-0 md:end-auto md:flex md:w-[46%] md:max-w-[40rem] md:items-center md:px-8 md:pb-0 ${
            onHero ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="w-full bg-gradient-to-t from-ink via-ink/95 to-ink/0 pt-8 md:bg-none md:pt-0">
            <HeroCopy size="column" />
            <p className="mt-6 hidden items-center gap-3 text-sm text-mute-dark md:flex">
              <span aria-hidden="true" className="inline-block h-6 w-px bg-nano" />
              {c.hero.scrollHint}
            </p>
          </div>
        </div>

        {/* stage header: appears once the fields begin */}
        <div
          className={`absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 transition-opacity duration-500 md:px-8 md:pt-7 ${
            onHero ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <h2 id="fields-title" className="sr-only font-unb text-[11px] uppercase tracking-[0.24em] text-nano md:not-sr-only">
            {c.stage.label} · {c.stage.title}
          </h2>
          <StationNav active={onHero ? -1 : active} onJump={(i) => scrollToStep(section.current, i + 1, STEPS)} />
        </div>

        {/* station panels: all in the DOM, only the active one visible */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[42%] md:max-w-[34rem] md:items-center md:px-8 md:pb-0">
          <div className="relative w-full">
            {stations.map((s, i) => (
              <article
                key={s.id}
                id={`field-${s.id}`}
                className={`np-panel w-full bg-gradient-to-t from-ink via-ink/95 to-ink/0 pt-10 text-paper md:bg-none md:pt-0 ${
                  !onHero && i === active ? "pointer-events-auto relative opacity-100" : "absolute inset-x-0 bottom-0 translate-y-4 opacity-0"
                }`}
              >
                <p aria-hidden="true" className="mb-2 flex items-baseline gap-3">
                  <span className="font-zen text-5xl font-black text-nano md:text-6xl">{s.kanji}</span>
                  <span className="text-sm text-mute-dark">{s.reading}</span>
                </p>
                <StationText s={s} index={i} compact />
                <ServiceLink field={s.id} />
              </article>
            ))}
          </div>
        </div>

        {/* progress rail */}
        <div aria-hidden="true" className="absolute bottom-0 start-0 z-10 h-1 bg-nano" style={{ width: `${(fieldP / N) * 100}%` }} />
      </div>
      <p className="sr-only">{c.stage.lead.kanji}</p>
    </section>
  );
}
