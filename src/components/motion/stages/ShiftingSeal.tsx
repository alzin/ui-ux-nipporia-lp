"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import type { FieldId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";
import { NODES, LINKS, HOT_NODE } from "@/lib/motion/shapeData";
import { StageIntro, StationText, StaticStations } from "./common";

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
};

export function SealShape({ shape, animate = true, className = "" }: { shape: ShapeId; animate?: boolean; className?: string }) {
  const rects = SHAPES[shape];
  const hop = useAnimationControls();
  const pressed = useRef(false);

  useEffect(() => {
    if (!animate) return;
    if (shape === "game") {
      hop.start({ y: [0, -18, 0], transition: { duration: 0.6, repeat: Infinity, repeatDelay: 0.5, ease: "easeOut" } });
    } else {
      hop.start({ y: 0, transition: { duration: 0.3 } });
    }
  }, [shape, animate, hop]);

  const spring = { type: "spring" as const, stiffness: 140, damping: 18, mass: 0.9 };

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
              style={{ transformOrigin: "100px 100px", animation: `np-ring 2.4s ${i * 0.8}s ease-out infinite` }}
            />
          ))}
        </g>
      )}
      <motion.g
        animate={hop}
        onTap={() => {
          if (!animate || pressed.current) return;
          pressed.current = true;
          hop.start({ scale: [1, 0.9, 1.04, 1], rotate: [0, -4, 2, 0], transition: { duration: 0.45 } }).then(() => {
            pressed.current = false;
          });
        }}
        style={{ transformOrigin: "100px 100px", cursor: animate ? "pointer" : undefined }}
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
                initial={animate ? { pathLength: 0, opacity: 0 } : false}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.05, duration: 0.4 }}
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
              transition={{
                default: { ...spring, delay: i * 0.012 },
                // sizes must never overshoot below zero, so they ease instead of spring
                width: { duration: 0.55, ease: [0.2, 0.9, 0.1, 1], delay: i * 0.012 },
                height: { duration: 0.55, ease: [0.2, 0.9, 0.1, 1], delay: i * 0.012 },
                rx: { duration: 0.55, ease: [0.2, 0.9, 0.1, 1], delay: i * 0.012 },
              }}
            />
          ) : (
            <rect key={i} x={x} y={y} width={w} height={h} rx={rx} fill={COLORS[c]} />
          ),
        )}
        {shape === "ai" && animate && (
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

export default function ShiftingSeal() {
  const { c } = useMotionCopy();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(-1);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;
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
  }, [reduced]);

  if (reduced) {
    return (
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
        <StageIntro concept="seal" dark={false} still />
        <StaticStations dark={false} art={(s) => <SealShape shape={s.id} animate={false} className="h-24 w-24" />} />
      </section>
    );
  }

  const shape: ShapeId = active < 0 ? "seal" : c.stage.stations[active].id;

  return (
    <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
      <StageIntro concept="seal" dark={false} />
      <div className="mx-auto grid max-w-[1280px] px-5 md:grid-cols-2 md:gap-12 md:px-8">
        {/* the seal: sticky beside the text on desktop, a sticky strip on phones */}
        <div className="sticky top-16 z-10 -mx-5 flex items-center gap-4 border-b-2 border-ink bg-paper/95 px-5 py-3 backdrop-blur md:static md:mx-0 md:block md:border-0 md:bg-transparent md:p-0">
          <div className="md:sticky md:top-[calc(50svh-11rem)]">
            <SealShape shape={shape} className="h-20 w-20 md:h-[22rem] md:w-[22rem]" />
            <p aria-hidden="true" className="hidden font-unb text-[11px] uppercase tracking-[0.24em] text-mute md:mt-6 md:block">
              {active < 0 ? "Nipporia" : `0${active + 1} / 05`}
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
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
