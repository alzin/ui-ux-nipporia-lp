"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";
import { useStageProgress, scrollToStep } from "@/lib/motion/useStageProgress";
import type { KanjiController } from "@/lib/motion/particles/controller";
import { FieldGlyph } from "../FieldGlyph";
import { StageIntro, StationNav, StationText, StaticStations } from "./common";

const STEPS = 5;

/**
 * Concept A · 粒の漢字 / Living Kanji.
 * A tall section with a sticky viewport. Native scroll moves particles from
 * kanji to work shape and on to the next field. Nothing is hijacked.
 */
export default function LivingKanji() {
  const { c, rtl } = useMotionCopy();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctrl = useRef<KanjiController | null>(null);
  const { progress, live } = useStageProgress(section, STEPS);
  const [ready, setReady] = useState(false);
  const active = Math.min(STEPS - 1, Math.floor(progress));

  // boot the engine lazily, once the stage is near the viewport
  useEffect(() => {
    if (reduced) return;
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let disposed = false;
    let visible = false;
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const layout = () => {
      const r = cv.getBoundingClientRect();
      const narrow = r.width < 768;
      const cx = narrow ? r.width / 2 : rtl ? r.width * 0.32 : r.width * 0.68;
      const cy = narrow ? r.height * 0.3 : r.height * 0.5;
      const scale = narrow ? Math.min(r.width * 0.36, r.height * 0.2) : Math.min(r.height * 0.33, r.width * 0.22);
      ctrl.current?.setLayout({ cx, cy, scale });
    };

    const io = new IntersectionObserver(
      async ([e]) => {
        visible = e.isIntersecting;
        if (visible && !ctrl.current) {
          try {
            const { createKanjiController } = await import("@/lib/motion/particles/controller");
            if (disposed) return;
            ctrl.current = await createKanjiController(
              cv,
              c.stage.stations.map((s) => s.kanji),
              { mobile },
            );
            if (disposed) {
              ctrl.current.destroy();
              return;
            }
            layout();
            ctrl.current.setProgress(live.current);
            setReady(true);
          } catch {
            return; // no WebGL: the static poster stays
          }
        }
        if (!ctrl.current) return;
        if (visible && !document.hidden) ctrl.current.play();
        else ctrl.current.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);

    const onVis = () => {
      if (!ctrl.current) return;
      if (document.hidden || !visible) ctrl.current.pause();
      else ctrl.current.play();
    };
    const onResize = () => {
      ctrl.current?.resize();
      layout();
    };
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
  }, [reduced, rtl]);

  useEffect(() => {
    ctrl.current?.setProgress(progress);
  }, [progress]);

  const pointer = (e: React.PointerEvent, active: boolean) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    ctrl.current?.setPointer(e.clientX - r.left, e.clientY - r.top, active);
  };

  if (reduced) {
    return (
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 bg-ink">
        <StageIntro concept="kanji" still />
        <StaticStations />
      </section>
    );
  }

  const current = c.stage.stations[active];

  return (
    <section
      id="fields"
      ref={section}
      aria-labelledby="fields-title"
      className="relative scroll-mt-16 bg-ink"
      style={{ height: `calc(${STEPS + 1} * (100svh - 4rem) + 1px)` }}
    >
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

        {/* poster: shown until the particles are ready, and kept if WebGL is missing */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-[8%] flex items-center justify-center transition-opacity duration-700 md:inset-y-0 md:top-0 md:w-[64%] ${rtl ? "md:start-0" : "md:start-[36%]"} ${ready ? "opacity-0" : "opacity-100"}`}
        >
          <div className="relative">
            <span className="block font-zen text-[min(46vw,40vh)] font-black leading-none text-paper/90">{current.kanji}</span>
            <FieldGlyph field={current.id} className="absolute -bottom-2 end-0 h-[22%] w-[22%] text-paper" />
          </div>
        </div>

        {/* header strip of the stage */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7">
          <h2 id="fields-title" className="sr-only font-unb md:not-sr-only text-[11px] uppercase tracking-[0.24em] text-nano">
            {c.stage.label} · {c.stage.title}
          </h2>
          <StationNav active={active} onJump={(i) => scrollToStep(section.current, i, STEPS)} />
        </div>

        {/* station panels: all in the DOM, only the active one visible */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[42%] md:max-w-[34rem] md:items-center md:px-8 md:pb-0">
          <div className="relative w-full">
            {c.stage.stations.map((s, i) => (
              <article
                key={s.id}
                id={`field-${s.id}`}
                className={`np-panel w-full bg-gradient-to-t from-ink via-ink/95 to-ink/0 pt-10 text-paper md:bg-none md:pt-0 ${
                  i === active ? "relative opacity-100" : "pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 opacity-0"
                }`}
              >
                <p aria-hidden="true" className="mb-2 flex items-baseline gap-3">
                  <span className="font-zen text-5xl font-black text-nano md:text-6xl">{s.kanji}</span>
                  <span className="text-sm text-mute-dark">{s.reading}</span>
                </p>
                <StationText s={s} index={i} compact />
              </article>
            ))}
          </div>
        </div>

        {/* progress rail */}
        <div aria-hidden="true" className="absolute bottom-0 start-0 z-10 h-1 bg-nano" style={{ width: `${(progress / STEPS) * 100}%` }} />
      </div>
      <p className="sr-only">{c.stage.lead.kanji}</p>
    </section>
  );
}
