"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import type { FieldId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useMotionMode } from "@/lib/motion/motionMode";
import { Hero } from "../sections/Sections";
import { NODES, LINKS, HOT_NODE } from "@/lib/motion/shapeData";
import { StageIntro, StationText, StaticStations, ServiceLink } from "./common";

/*
 * Concept C · 変わる判子 / The Shifting Seal.
 * The seal is 16 rectangles. Each field is the same 16 rectangles moved,
 * resized and recoloured, so one shape can tween into the next.
 */

type C = "ink" | "nano" | "paper";
type R = [x: number, y: number, w: number, h: number, rx: number, c: C];
type ShapeId = "seal" | FieldId;

const COLORS: Record<C, string> = { ink: "#121212", nano: "#FFD21F", paper: "#F4F1EA" };
const N = 16;
const NONE: R = [100, 100, 0, 0, 0, "ink"];

const pad = (rs: R[]): R[] => [...rs, ...Array(Math.max(0, N - rs.length)).fill(NONE)].slice(0, N);

const SHAPES: Record<ShapeId, R[]> = {
  seal: pad([
    [20, 20, 160, 160, 12, "ink"],
    [58, 70, 22, 82, 0, "paper"],
    [58, 70, 84, 24, 12, "paper"],
    [120, 70, 22, 82, 0, "paper"],
    [140, 32, 22, 22, 0, "nano"],
  ]),
  game: pad([
    [68, 28, 64, 16, 0, "ink"],
    [52, 44, 96, 16, 0, "ink"],
    [36, 60, 128, 16, 0, "ink"],
    [36, 76, 32, 16, 0, "ink"],
    [84, 76, 32, 16, 0, "ink"],
    [132, 76, 32, 16, 0, "ink"],
    [36, 92, 128, 16, 0, "ink"],
    [20, 108, 160, 16, 0, "ink"],
    [20, 108, 16, 16, 0, "nano"],
    [164, 108, 16, 16, 0, "nano"],
    [36, 124, 128, 16, 0, "ink"],
    [52, 140, 16, 16, 0, "ink"],
    [132, 140, 16, 16, 0, "ink"],
    [36, 156, 32, 16, 0, "ink"],
    [132, 156, 32, 16, 0, "ink"],
  ]),
  ai: pad(NODES.map(([x, y], i) => [x * 1.6 + 20 - 11, y * 1.6 + 20 - 11, 22, 22, 0, i === HOT_NODE ? "nano" : "ink"] as R)),
  web: pad([
    [20, 30, 160, 140, 10, "ink"],
    [28, 56, 144, 106, 2, "paper"],
    [32, 38, 10, 10, 5, "nano"],
    [48, 38, 10, 10, 5, "paper"],
    [64, 38, 10, 10, 5, "paper"],
    [40, 68, 120, 30, 0, "ink"],
    [40, 108, 56, 44, 0, "ink"],
    [104, 108, 56, 44, 0, "nano"],
  ]),
  mobile: pad([
    [56, 12, 88, 176, 16, "ink"],
    [64, 28, 72, 144, 4, "paper"],
    [72, 38, 56, 30, 2, "ink"],
    [72, 76, 56, 30, 2, "nano"],
    [72, 114, 56, 30, 2, "ink"],
    [88, 176, 24, 4, 2, "paper"],
  ]),
  marketing: pad([
    [20, 20, 160, 160, 80, "ink"],
    [36, 36, 128, 128, 64, "paper"],
    [52, 52, 96, 96, 48, "ink"],
    [68, 68, 64, 64, 32, "paper"],
    [84, 84, 32, 32, 16, "ink"],
    [92, 92, 16, 16, 8, "nano"],
  ]),
  // a "+" quadcopter from above: two arms, four rotor blades, a body and its light
  drone: pad([
    [40, 96, 120, 8, 0, "ink"],
    [96, 40, 8, 120, 0, "ink"],
    [16, 95, 48, 10, 5, "ink"],
    [136, 95, 48, 10, 5, "ink"],
    [76, 35, 48, 10, 5, "ink"],
    [76, 155, 48, 10, 5, "ink"],
    [74, 74, 52, 52, 8, "ink"],
    [90, 90, 20, 20, 0, "nano"],
  ]),
  // a robot arm from the side, holding a yellow block
  robotics: pad([
    [44, 164, 112, 18, 4, "ink"],
    [86, 132, 28, 34, 0, "ink"],
    [80, 118, 40, 24, 12, "ink"],
    [92, 62, 16, 62, 0, "ink"],
    [82, 50, 36, 26, 13, "ink"],
    [104, 56, 52, 14, 0, "ink"],
    [152, 40, 10, 46, 0, "ink"],
    [162, 40, 22, 9, 0, "ink"],
    [162, 77, 22, 9, 0, "ink"],
    [166, 52, 18, 22, 0, "nano"],
  ]),
};

type Mode = "full" | "calm" | "still";

/** Loops that belong to a shape (full motion only). */
const LOOPS: Partial<Record<ShapeId, { y?: number[]; rotate?: number[]; duration: number; repeatDelay: number }>> = {
  game: { y: [0, -18, 0], duration: 0.6, repeatDelay: 0.5 },
  drone: { y: [0, -7, 0], duration: 1.4, repeatDelay: 0 },
  robotics: { rotate: [0, -5, 0], duration: 1.8, repeatDelay: 0.3 },
};

export function SealShape({ shape, mode = "full", className = "" }: { shape: ShapeId; mode?: Mode; className?: string }) {
  const rects = SHAPES[shape];
  const hop = useAnimationControls();
  const pressed = useRef(false);
  const animate = mode !== "still";
  const full = mode === "full";

  useEffect(() => {
    if (!animate) return;
    const loop = LOOPS[shape];
    if (full && loop) {
      hop.start({
        y: loop.y ?? 0,
        rotate: loop.rotate ?? 0,
        transition: { duration: loop.duration, repeat: Infinity, repeatDelay: loop.repeatDelay, ease: "easeInOut" },
      });
    } else {
      hop.start({ y: 0, rotate: 0, transition: { duration: 0.3 } });
    }
  }, [shape, animate, full, hop]);

  // full: springy and staggered. calm: one smooth ease, all together, no overshoot.
  const spring = { type: "spring" as const, stiffness: 140, damping: 18, mass: 0.9 };
  const ease = { duration: full ? 0.55 : 0.8, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] };

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {shape === "marketing" && animate && (
        <g>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#121212"
              strokeWidth="3"
              style={{ transformOrigin: "100px 100px", animation: `np-ring 2.4s ${i * 0.8}s ease-out ${full ? "infinite" : 1}` }}
            />
          ))}
        </g>
      )}
      <motion.g
        animate={hop}
        onTap={() => {
          if (!full || pressed.current) return;
          pressed.current = true;
          hop.start({ scale: [1, 0.9, 1.04, 1], rotate: [0, -4, 2, 0], transition: { duration: 0.45 } }).then(() => {
            pressed.current = false;
          });
        }}
        style={{ transformOrigin: "100px 170px", cursor: full ? "pointer" : undefined }}
      >
        {shape === "ai" && (
          <g>
            {LINKS.map(([a, b], i) => (
              <motion.line
                key={`${a}-${b}`}
                x1={NODES[a][0] * 1.6 + 20}
                y1={NODES[a][1] * 1.6 + 20}
                x2={NODES[b][0] * 1.6 + 20}
                y2={NODES[b][1] * 1.6 + 20}
                stroke="#121212"
                strokeWidth="4"
                initial={animate ? (full ? { pathLength: 0, opacity: 0 } : { opacity: 0 }) : false}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: full ? 0.25 + i * 0.05 : 0.3, duration: full ? 0.4 : 0.6 }}
              />
            ))}
          </g>
        )}
        {rects.map(([x, y, w, h, rx, c], i) =>
          animate ? (
            <motion.rect
              key={i}
              initial={false}
              animate={{ x, y, width: w, height: h, rx, fill: COLORS[c] }}
              transition={
                full
                  ? {
                      default: { ...spring, delay: i * 0.012 },
                      // sizes must never overshoot below zero, so they ease instead of spring
                      width: { ...ease, delay: i * 0.012 },
                      height: { ...ease, delay: i * 0.012 },
                      rx: { ...ease, delay: i * 0.012 },
                    }
                  : ease
              }
            />
          ) : (
            <rect key={i} x={x} y={y} width={w} height={h} rx={rx} fill={COLORS[c]} />
          ),
        )}
        {shape === "ai" && full && (
          <motion.rect
            x={NODES[HOT_NODE][0] * 1.6 + 20 - 17}
            y={NODES[HOT_NODE][1] * 1.6 + 20 - 17}
            width={34}
            height={34}
            fill="none"
            stroke="#121212"
            strokeWidth="3"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        )}
      </motion.g>
    </svg>
  );
}

/**
 * First screen: the seal plays through every field once (about 4–5 s) and
 * comes back to the seal. Press it to play again. Calm mode plays the same
 * tour with gentle eases and no bounce; nothing repeats on its own.
 */
function SealHero({ mode }: { mode: Mode }) {
  const { c } = useMotionCopy();
  const tour: ShapeId[] = ["seal", ...c.stage.stations.map((s) => s.id), "seal"];
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const per = mode === "full" ? 520 : 550;

  useEffect(() => {
    if (mode === "still") return;
    setStep(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= tour.length - 1) window.clearInterval(id);
    }, per);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, mode]);

  const shape = mode === "still" ? "seal" : tour[step];
  const station = c.stage.stations.find((s) => s.id === shape);

  return (
    <Hero
      tone="light"
      art={
        <div className="flex flex-col items-center">
          <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => setRun((r) => r + 1)} className="block">
            <SealShape
              shape={shape}
              mode={mode === "still" ? "still" : "calm"}
              className="h-[min(64vw,24rem)] w-[min(64vw,24rem)]"
            />
          </button>
          <p aria-hidden="true" className="mt-4 flex h-12 items-baseline gap-3">
            <span className="font-zen text-4xl font-black">{station?.kanji ?? ""}</span>
            <span className="text-sm text-mute">{station?.name ?? "Nipporia"}</span>
          </p>
        </div>
      }
    />
  );
}

export default function ShiftingSeal() {
  const { c } = useMotionCopy();
  const mode = useMotionMode();
  const [active, setActive] = useState(-1);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const still = mode === "still";

  useEffect(() => {
    if (still) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [still]);

  if (still) {
    return (
      <>
        <SealHero mode="still" />
        <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
          <StageIntro concept="seal" dark={false} still />
          <StaticStations dark={false} art={(s) => <SealShape shape={s.id} mode="still" className="h-24 w-24" />} />
        </section>
      </>
    );
  }

  const shape: ShapeId = active < 0 ? "seal" : c.stage.stations[active].id;

  return (
    <>
      <SealHero mode={mode} />
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
        <StageIntro concept="seal" dark={false} />
        <div className="mx-auto grid max-w-[1280px] px-5 md:grid-cols-2 md:gap-12 md:px-8">
          {/* the seal: sticky beside the text on desktop, a sticky strip on phones */}
          <div className="sticky top-16 z-10 -mx-5 flex items-center gap-4 border-b-2 border-ink bg-paper/95 px-5 py-3 backdrop-blur md:static md:mx-0 md:block md:border-0 md:bg-transparent md:p-0">
            <div className="md:sticky md:top-[calc(50svh-11rem)]">
              <SealShape shape={shape} mode={mode} className="h-20 w-20 md:h-[22rem] md:w-[22rem]" />
              <p aria-hidden="true" className="hidden font-unb text-[11px] uppercase tracking-[0.24em] text-mute md:mt-6 md:block">
                {active < 0 ? "Nipporia" : `0${active + 1} / 0${c.stage.stations.length}`}
              </p>
            </div>
            <p aria-hidden="true" className="font-zen text-4xl font-black md:hidden">
              {active < 0 ? "" : c.stage.stations[active].kanji}
            </p>
          </div>
          <ol className="md:py-[20svh]">
            {c.stage.stations.map((s, i) => (
              <li
                key={s.id}
                id={`field-${s.id}`}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="flex min-h-[78svh] scroll-mt-40 flex-col justify-center py-16"
              >
                <p aria-hidden="true" className="mb-3 flex items-baseline gap-3">
                  <span className="font-zen text-6xl font-black">{s.kanji}</span>
                  <span className="text-sm text-mute">{s.reading}</span>
                </p>
                <StationText s={s} index={i} dark={false} />
                <ServiceLink field={s.id} dark={false} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
