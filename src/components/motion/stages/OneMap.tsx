"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FieldId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";
import { useStageProgress, scrollToStep } from "@/lib/motion/useStageProgress";
import { FieldGlyph } from "../FieldGlyph";
import { StageIntro, StationNav, StationText, StaticStations } from "./common";

/*
 * Concept B · 一枚の地図 / One Map.
 * One illustrated town (2400 × 1600 world units). A camera glides from
 * district to district as you scroll: it lifts (zooms out) while it travels
 * and lands on each district, where a sticker pops in. A yellow pixel walks
 * the road. Native scroll drives everything; nothing is hijacked.
 */

const STEPS = 5;
const W = 2400;
const H = 1600;
const TILE = 600;

const SPOTS: { id: FieldId; x: number; y: number }[] = [
  { id: "game", x: 430, y: 420 },
  { id: "ai", x: 1230, y: 300 },
  { id: "web", x: 1980, y: 620 },
  { id: "mobile", x: 1330, y: 1080 },
  { id: "marketing", x: 520, y: 1230 },
];

export const DISTRICT_IMG: Record<FieldId, string> = {
  game: "/images/motion/district-game.webp",
  ai: "/images/motion/district-ai.webp",
  web: "/images/motion/district-web.webp",
  mobile: "/images/motion/district-mobile.webp",
  marketing: "/images/motion/district-marketing.webp",
};

/** road between two spots: a gentle S-curve */
const segment = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return `M${a.x} ${a.y} Q${mx - dy * 0.35} ${my + dx * 0.35} ${mx} ${my} T${b.x} ${b.y}`;
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/**
 * Camera keyframes in progress units. Station i holds between i+0.25 and
 * i+0.7. Before the first hold the camera comes down from an overview;
 * after the last it pulls back to show the whole town.
 */
function camera(p: number) {
  const overview = { x: W / 2, y: H / 2, z: 0 }; // z 0 = "fit whole map"
  const stops = SPOTS.map((s) => ({ x: s.x, y: s.y, z: 1 }));
  const holds = stops.map((_, i) => [i + 0.25, i + 0.7] as const);

  if (p <= holds[0][0]) return { ...lerpCam(overview, stops[0], ease(clamp01(p / holds[0][0]))), seg: -1, t: 0, at: p > holds[0][0] - 0.05 ? 0 : -1 };
  for (let i = 0; i < stops.length; i++) {
    const [h0, h1] = holds[i];
    if (p <= h1) return { ...stops[i], seg: i - 1, t: 1, at: p >= h0 ? i : -1 };
    const next = holds[i + 1];
    if (next && p < next[0]) {
      const t = ease(clamp01((p - h1) / (next[0] - h1)));
      return { ...lerpCam(stops[i], stops[i + 1], t, true), seg: i, t, at: -1 };
    }
  }
  const t = ease(clamp01((p - holds[4][1]) / (STEPS - holds[4][1])));
  return { ...lerpCam(stops[4], overview, t), seg: 3, t: 1, at: t < 0.1 ? 4 : -1 };
}

function lerpCam(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }, t: number, lift = false) {
  const z = a.z + (b.z - a.z) * t;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: lift ? z - 0.42 * Math.sin(Math.PI * t) : z };
}

export default function OneMap() {
  const { c, rtl } = useMotionCopy();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const { progress } = useStageProgress(section, STEPS);
  const [size, setSize] = useState({ w: 1280, h: 720 });
  const [token, setToken] = useState({ x: SPOTS[0].x, y: SPOTS[0].y });
  const active = Math.min(STEPS - 1, Math.floor(progress));

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [reduced]);

  const cam = useMemo(() => camera(progress), [progress]);

  // the walking pixel follows the road segment the camera is travelling on
  useEffect(() => {
    if (cam.seg < 0) {
      setToken({ x: SPOTS[0].x, y: SPOTS[0].y });
      return;
    }
    const path = paths.current[cam.seg];
    if (!path) return;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * cam.t);
    setToken({ x: pt.x, y: pt.y });
  }, [cam.seg, cam.t]);

  if (reduced) {
    return (
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
        <StageIntro concept="map" dark={false} still />
        <StaticStations
          dark={false}
          art={(s) => (
            <Image src={DISTRICT_IMG[s.id]} alt="" width={160} height={160} className="h-32 w-32 object-contain" />
          )}
        />
      </section>
    );
  }

  const narrow = size.w < 768;
  // on desktop the overview fits the free area beside the text panel
  const freeW = narrow ? size.w : size.w * 0.58;
  const fit = Math.min(freeW / W, (narrow ? size.h * 0.6 : size.h - 120) / H) * 0.98;
  const landed = narrow ? Math.min(size.w / (TILE * 1.05), (size.h * 0.42) / TILE) : (size.h * 0.86) / TILE;
  const z = cam.z <= 0 ? fit : fit + (landed - fit) * cam.z;
  const ax = narrow ? size.w / 2 : rtl ? size.w * 0.3 : size.w * 0.66;
  const ay = narrow ? size.h * 0.3 : size.h * 0.52;
  // blend the anchor toward the centre when zoomed out to the overview
  const k = cam.z <= 0 ? 0 : cam.z;
  const ox = narrow ? size.w / 2 : rtl ? size.w * 0.31 : size.w * 0.69;
  const oy = narrow ? size.h * 0.3 : size.h * 0.53;
  const anchorX = ox + (ax - ox) * k;
  const anchorY = oy + (ay - oy) * k;
  const tx = anchorX - cam.x * z;
  const ty = anchorY - cam.y * z;

  return (
    <section
      id="fields"
      ref={section}
      aria-labelledby="fields-title"
      className="relative scroll-mt-16 border-b-2 border-ink bg-paper"
      style={{ height: `calc(${STEPS + 1} * (100svh - 4rem) + 1px)` }}
    >
      <div ref={view} className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        {/* the world */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 origin-top-left will-change-transform"
          style={{ width: W, height: H, transform: `translate3d(${tx}px, ${ty}px, 0) scale(${z})` }}
        >
          {/* paper grid, like a city plan */}
          <svg width={W} height={H} className="absolute inset-0">
            <defs>
              <pattern id="np-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M80 0H0V80" fill="none" stroke="#D9D3C5" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#np-grid)" />
            {SPOTS.slice(0, -1).map((s, i) => (
              <g key={s.id}>
                <path d={segment(s, SPOTS[i + 1])} fill="none" stroke="#121212" strokeWidth="34" strokeLinecap="round" />
                <path
                  ref={(el) => {
                    paths.current[i] = el;
                  }}
                  d={segment(s, SPOTS[i + 1])}
                  fill="none"
                  stroke="#F4F1EA"
                  strokeWidth="6"
                  strokeDasharray="22 18"
                  strokeLinecap="square"
                />
              </g>
            ))}
          </svg>

          {SPOTS.map((s, i) => {
            const here = cam.at === i;
            const station = c.stage.stations[i];
            return (
              <div
                key={s.id}
                className="absolute"
                style={{ left: s.x - TILE / 2, top: s.y - TILE / 2, width: TILE, height: TILE }}
              >
                <Image
                  src={DISTRICT_IMG[s.id]}
                  alt=""
                  width={TILE}
                  height={TILE}
                  sizes="(max-width: 767px) 90vw, 50vw"
                  priority={i === 0}
                  className={`h-full w-full object-contain transition-transform duration-700 ${here ? "scale-105" : "scale-95"}`}
                />
                {here && (
                  <>
                    <div
                      className="absolute left-[6%] top-[4%] flex items-center gap-3 border-[3px] border-ink bg-nano px-4 py-2 shadow-[6px_6px_0_#121212]"
                      style={{ animation: "np-pop 0.55s cubic-bezier(.3,1.5,.5,1) both" }}
                    >
                      <span className="font-zen text-5xl font-black leading-none text-ink">{station.kanji}</span>
                      <span className="text-xl font-bold text-ink">{station.district}</span>
                    </div>
                    <div
                      className="absolute bottom-[10%] right-[6%] h-24 w-24 border-[3px] border-ink bg-paper p-2 shadow-[6px_6px_0_#121212]"
                      style={{ animation: "np-pop 0.55s 0.15s cubic-bezier(.3,1.5,.5,1) both" }}
                    >
                      <div style={{ animation: s.id === "game" ? "np-bob 0.7s ease-in-out infinite" : s.id === "ai" ? "np-blink 1.4s ease-in-out infinite" : undefined }}>
                        <FieldGlyph field={s.id} className="h-full w-full text-ink" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {/* the walking pixel */}
          <div
            className="absolute h-7 w-7 border-[3px] border-ink bg-nano"
            style={{ left: token.x - 14, top: token.y - 14, animation: cam.at >= 0 ? "np-bob 0.6s ease-in-out infinite" : undefined }}
          />
        </div>

        {/* stage header */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7">
          <h2 id="fields-title" className="sr-only font-unb text-[11px] uppercase tracking-[0.24em] text-mute md:not-sr-only">
            {c.stage.label} · {c.stage.title}
          </h2>
          <div className="border-2 border-ink bg-paper">
            <StationNav
              active={active}
              dark={false}
              labelOf={(s) => s.district}
              onJump={(i) => scrollToStep(section.current, i, STEPS)}
            />
          </div>
        </div>

        {/* station panels */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[40%] md:max-w-[32rem] md:items-center md:px-8 md:pb-0">
          <div className="relative w-full">
            {c.stage.stations.map((s, i) => (
              <article
                key={s.id}
                id={`field-${s.id}`}
                className={`np-panel w-full border-2 border-ink bg-paper p-4 shadow-[6px_6px_0_#121212] md:p-7 md:shadow-[8px_8px_0_#121212] ${
                  i === active ? "relative opacity-100" : "pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 opacity-0"
                }`}
              >
                <p aria-hidden="true" className="mb-2 hidden items-baseline gap-3 md:flex">
                  <span className="font-zen text-4xl font-black md:text-5xl">{s.kanji}</span>
                  <span className="text-sm text-mute">{s.district}</span>
                </p>
                <StationText s={s} index={i} dark={false} compact />
              </article>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 start-0 z-10 h-1 bg-ink" style={{ width: `${(progress / STEPS) * 100}%` }} />
      </div>
      <p className="sr-only">{c.stage.lead.map}</p>
    </section>
  );
}
