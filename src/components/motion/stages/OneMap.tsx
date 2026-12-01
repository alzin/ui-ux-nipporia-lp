"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FieldId } from "@/i18n/motion/types";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useMotionMode } from "@/lib/motion/motionMode";
import { useStageProgress, scrollToStep } from "@/lib/motion/useStageProgress";
import { FieldGlyph } from "../FieldGlyph";
import { Hero, HeroCopy } from "../sections/Sections";
import { StageIntro, StationNav, StationText, StaticStations, ServiceLink } from "./common";

/*
 * Concept B · 一枚の地図 / One Map.
 * One illustrated town (3300 × 1700 world units, seven districts). The first
 * screen shows the whole town beside the headline and brings it to life on
 * load: districts pop in, roads draw, a yellow pixel walks the route. As you
 * scroll, a camera glides from district to district, lifting (zooming out)
 * while it travels; on arrival a sticker pops in. Native scroll only.
 *
 * calm: districts and roads fade in, and the camera never travels: it fades
 * out on one district and fades in on the next. No looping motion.
 */

const W = 3300;
const H = 1700;
const TILE = 600;

const SPOTS: { id: FieldId; x: number; y: number }[] = [
  { id: "game", x: 450, y: 430 },
  { id: "ai", x: 1250, y: 330 },
  { id: "web", x: 2050, y: 450 },
  { id: "mobile", x: 2830, y: 560 },
  { id: "marketing", x: 2450, y: 1290 },
  { id: "drone", x: 1650, y: 1330 },
  { id: "robotics", x: 850, y: 1250 },
];
const N = SPOTS.length;
const STEPS = N + 1; // one screen of hero, then one per district

export const DISTRICT_IMG: Record<FieldId, string> = {
  game: "/images/motion/district-game.webp",
  ai: "/images/motion/district-ai.webp",
  web: "/images/motion/district-web.webp",
  mobile: "/images/motion/district-mobile.webp",
  marketing: "/images/motion/district-marketing.webp",
  drone: "/images/motion/district-drone.webp",
  robotics: "/images/motion/district-robotics.webp",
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

type Pt = { x: number; y: number; z: number };
type Cam = Pt & { seg: number; t: number; at: number; fade: number };
const OVERVIEW: Pt = { x: W / 2, y: H / 2, z: 0 }; // z 0 = "fit the whole town"

function lerpCam(a: Pt, b: Pt, t: number, lift = false): Pt {
  const z = a.z + (b.z - a.z) * t;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: lift ? z - 0.42 * Math.sin(Math.PI * t) : z };
}

/**
 * Camera keyframes. P runs 0…STEPS. 0–0.5 is the hero (overview). Station i
 * holds between i+1.25 and i+1.7. After the last station the camera pulls
 * back to the overview. In calm mode the camera cuts at the midpoint of each
 * move, hidden by a fade (`fade` = opacity of the world).
 */
function camera(P: number, calm: boolean): Cam {
  const stops: Pt[] = SPOTS.map((s) => ({ x: s.x, y: s.y, z: 1 }));
  const hold = (i: number) => [i + 1.25, i + 1.7] as const;
  const move = (a: Pt, b: Pt, t: number, lift: boolean) => {
    if (!calm) return { ...lerpCam(a, b, ease(t), lift), fade: 1 };
    const to = t >= 0.5 ? b : a;
    return { ...to, fade: Math.abs(Math.cos(Math.PI * t)) };
  };

  if (P <= hold(0)[0]) {
    const t = clamp01((P - 0.5) / (hold(0)[0] - 0.5));
    return { ...move(OVERVIEW, stops[0], t, false), seg: -1, t: 0, at: t > 0.97 ? 0 : -1 };
  }
  for (let i = 0; i < N; i++) {
    const [h0, h1] = hold(i);
    if (P <= h1) return { ...stops[i], fade: 1, seg: i - 1, t: 1, at: P >= h0 ? i : -1 };
    if (i < N - 1 && P < hold(i + 1)[0]) {
      const t = clamp01((P - h1) / (hold(i + 1)[0] - h1));
      return { ...move(stops[i], stops[i + 1], t, true), seg: i, t: ease(t), at: -1 };
    }
  }
  const t = clamp01((P - hold(N - 1)[1]) / (STEPS - hold(N - 1)[1]));
  return { ...move(stops[N - 1], OVERVIEW, t, false), seg: N - 2, t: 1, at: t < 0.1 ? N - 1 : -1 };
}

export default function OneMap() {
  const mode = useMotionMode();
  if (mode === "still") return <StillMap />;
  return <MovingMap calm={mode === "calm"} />;
}

function StillMap() {
  return (
    <>
      <Hero
        tone="light"
        art={<Image src={DISTRICT_IMG.game} alt="" width={480} height={480} priority className="h-auto w-[min(70vw,30rem)]" />}
      />
      <section id="fields" aria-labelledby="fields-title" className="scroll-mt-16 border-b-2 border-ink bg-paper">
        <StageIntro concept="map" dark={false} still />
        <StaticStations
          dark={false}
          art={(s) => <Image src={DISTRICT_IMG[s.id]} alt="" width={160} height={160} className="h-32 w-32 object-contain" />}
        />
      </section>
    </>
  );
}

function MovingMap({ calm }: { calm: boolean }) {
  const { c, rtl } = useMotionCopy();
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const { progress } = useStageProgress(section, STEPS);
  const [size, setSize] = useState({ w: 1280, h: 720 });
  // phones: the free band above the headline card, and between the tabs and the field card
  const [bands, setBands] = useState<{ hero: [number, number]; field: [number, number] } | null>(null);
  const heroCard = useRef<HTMLDivElement>(null);
  const stageHead = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const [token, setToken] = useState({ x: SPOTS[0].x, y: SPOTS[0].y });
  const [awake, setAwake] = useState(false); // the town has come alive
  const fieldP = Math.max(0, progress - 1);
  const onHero = progress < 0.6;
  const active = Math.min(N - 1, Math.floor(fieldP));

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const measure = () => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
      const card = heroCard.current;
      const head = stageHead.current;
      const wrap = panels.current;
      if (!card || !head || !wrap) return;
      // offsetTop ignores the fade/slide transforms, so hidden layers measure the same as shown ones
      const cardTop = ((card.offsetParent as HTMLElement | null)?.offsetTop ?? 0) + card.offsetTop;
      const firstCard = Math.min(...Array.from(wrap.querySelectorAll("article")).map((a) => a.offsetTop));
      setBands({
        hero: [12, cardTop - 12],
        field: [head.offsetTop + head.offsetHeight + 8, wrap.offsetTop + firstCard - 8],
      });
    };
    const ro = new ResizeObserver(measure);
    [el, heroCard.current, panels.current].forEach((n) => n && ro.observe(n));
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  // on load: wake the town; in full motion the pixel then walks the whole route once
  useEffect(() => {
    const start = window.setTimeout(() => setAwake(true), 150);
    if (calm) return () => window.clearTimeout(start);
    let raf = 0;
    const t0 = performance.now() + 1700; // after the districts and roads appear
    const walk = (now: number) => {
      const t = clamp01((now - t0) / 4200);
      if (t > 0 && window.scrollY < 40) {
        const total = (N - 1) * t;
        const i = Math.min(N - 2, Math.floor(total));
        const p = paths.current[i];
        if (p) {
          const pt = p.getPointAtLength(p.getTotalLength() * ease(Math.min(1, total - i)));
          setToken({ x: pt.x, y: pt.y });
        }
      }
      if (t < 1) raf = requestAnimationFrame(walk);
    };
    raf = requestAnimationFrame(walk);
    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [calm]);

  const cam = useMemo(() => camera(progress, calm), [progress, calm]);

  // once scrolling starts, the pixel follows the road the camera travels on
  useEffect(() => {
    if (onHero) return;
    if (cam.seg < 0) {
      setToken({ x: SPOTS[0].x, y: SPOTS[0].y });
      return;
    }
    const path = paths.current[cam.seg];
    if (!path) return;
    const pt = path.getPointAtLength(path.getTotalLength() * cam.t);
    setToken({ x: pt.x, y: pt.y });
  }, [cam.seg, cam.t, onHero]);

  const narrow = size.w < 768;
  // phones: use the measured free bands (fallback: fixed shares of the screen)
  const heroBand = narrow && bands && bands.hero[1] - bands.hero[0] > 40 ? bands.hero : [0, size.h * 0.44];
  const fieldBand = narrow && bands && bands.field[1] - bands.field[0] > 80 ? bands.field : [size.h * 0.09, size.h * 0.51];
  // overview: fits the free area beside the text (desktop) or above it (phone)
  const fit = narrow ? Math.min((size.w * 0.96) / W, (heroBand[1] - heroBand[0]) / H) : Math.min((size.w * 0.56) / W, (size.h - 120) / H);
  // a tile's picture fills about 90% of its square, so a phone shows one district edge to edge
  const landed = narrow ? Math.min(size.w / (TILE * 1.02), (fieldBand[1] - fieldBand[0]) / (TILE * 0.92)) : (size.h * 0.86) / TILE;
  const z = cam.z <= 0 ? fit : fit + (landed - fit) * cam.z;
  const ax = narrow ? size.w / 2 : rtl ? size.w * 0.3 : size.w * 0.66;
  const ay = narrow ? (fieldBand[0] + fieldBand[1]) / 2 : size.h * 0.52;
  const ox = narrow ? size.w / 2 : rtl ? size.w * 0.3 : size.w * 0.7;
  const oy = narrow ? (heroBand[0] + heroBand[1]) / 2 : size.h * 0.53;
  const kz = Math.max(0, cam.z);
  const anchorX = ox + (ax - ox) * kz;
  const anchorY = oy + (ay - oy) * kz;
  const tx = anchorX - cam.x * z;
  const ty = anchorY - cam.y * z;
  const appear = (i: number): React.CSSProperties =>
    awake
      ? calm
        ? { opacity: 1, transition: `opacity 0.9s ease ${i * 0.08}s` }
        : { animation: `np-pop 0.6s cubic-bezier(.3,1.5,.5,1) ${0.1 + i * 0.16}s both` }
      : { opacity: 0 };

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="relative border-b-2 border-ink bg-paper"
      style={{ height: `calc(${STEPS + 1} * (100svh - 4rem) + 1px)` }}
    >
      <span id="fields" aria-hidden="true" className="absolute start-0 block h-px w-px scroll-mt-16" style={{ top: "calc(1.4 * (100svh - 4rem))" }} />
      <div ref={view} className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        {/* the world */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 origin-top-left will-change-transform"
          style={{ width: W, height: H, transform: `translate3d(${tx}px, ${ty}px, 0) scale(${z})`, opacity: cam.fade }}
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
              <g key={s.id} style={awake ? (calm ? { opacity: 1, transition: "opacity 1s ease 0.3s" } : undefined) : { opacity: 0 }}>
                <path
                  d={segment(s, SPOTS[i + 1])}
                  fill="none"
                  stroke="#121212"
                  strokeWidth="34"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={calm ? undefined : 1}
                  style={calm || !awake ? undefined : { animation: `np-draw 0.7s ease-out ${0.5 + i * 0.12}s both` }}
                />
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
                  style={calm || !awake ? undefined : { animation: `np-fade 0.4s ease ${1 + i * 0.12}s both` }}
                />
              </g>
            ))}
          </svg>

          {SPOTS.map((s, i) => {
            const here = cam.at === i && !onHero;
            const station = c.stage.stations[i];
            return (
              <div key={s.id} className="absolute" style={{ left: s.x - TILE / 2, top: s.y - TILE / 2, width: TILE, height: TILE, ...appear(i) }}>
                <Image
                  src={DISTRICT_IMG[s.id]}
                  alt=""
                  width={TILE}
                  height={TILE}
                  sizes="(max-width: 767px) 90vw, 50vw"
                  priority={i === 0}
                  className={`h-full w-full object-contain ${calm ? "transition-opacity duration-500" : "transition-[transform,opacity] duration-700"} ${here ? "scale-105" : "scale-95"} ${
                    narrow && !onHero && i !== active ? "opacity-20" : ""
                  }`}
                />
                {here && (
                  <>
                    <div
                      className="absolute left-[6%] top-[4%] flex items-center gap-3 border-[3px] border-ink bg-nano px-4 py-2 shadow-[6px_6px_0_#121212]"
                      style={{ animation: calm ? "np-fade 0.6s ease both" : "np-pop 0.55s cubic-bezier(.3,1.5,.5,1) both" }}
                    >
                      <span className="text-2xl font-black leading-tight text-ink">{station.district}</span>
                    </div>
                    <div
                      className="absolute bottom-[10%] right-[6%] hidden h-24 w-24 border-[3px] md:block border-ink bg-paper p-2 shadow-[6px_6px_0_#121212]"
                      style={{ animation: calm ? "np-fade 0.6s 0.15s ease both" : "np-pop 0.55s 0.15s cubic-bezier(.3,1.5,.5,1) both" }}
                    >
                      <div
                        style={{
                          animation: calm
                            ? undefined
                            : s.id === "game"
                              ? "np-bob 0.7s ease-in-out infinite"
                              : s.id === "ai"
                                ? "np-blink 1.4s ease-in-out infinite"
                                : undefined,
                        }}
                      >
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
            className="absolute h-8 w-8 border-[3px] border-ink bg-nano"
            style={{
              left: token.x - 16,
              top: token.y - 16,
              opacity: awake ? 1 : 0,
              transition: "opacity 0.6s ease 1.4s",
              animation: !calm && cam.at >= 0 && !onHero ? "np-bob 0.6s ease-in-out infinite" : undefined,
            }}
          />
        </div>

        {/* first screen: the headline */}
        <div
          data-on={onHero}
          className="np-swap absolute inset-x-0 bottom-0 z-10 px-3 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[44%] md:max-w-[38rem] md:items-center md:px-8 md:pb-0"
        >
          <div ref={heroCard} className="w-full border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_#121212] md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <HeroCopy tone="light" size="column" />
          </div>
        </div>

        {/* stage header */}
        <div
          ref={stageHead}
          data-on={!onHero}
          className="np-swap absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7"
        >
          <h2 id="fields-title" className="sr-only font-unb text-[11px] uppercase tracking-[0.24em] text-mute 2xl:not-sr-only">
            {c.stage.label} · {c.stage.title}
          </h2>
          <div className="w-full border-2 border-ink bg-paper md:w-auto">
            <StationNav
              active={onHero ? -1 : active}
              dark={false}
              labelOf={(s) => s.district}
              onJump={(i) => scrollToStep(section.current, i + 1, STEPS)}
            />
          </div>
        </div>

        {/* station panels */}
        <div ref={panels} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-3 pb-[4.5rem] md:inset-y-0 md:end-auto md:flex md:w-[40%] md:max-w-[32rem] md:items-center md:px-8 md:pb-0">
          <div className="grid w-full">
            {c.stage.stations.map((s, i) => (
              <article
                key={s.id}
                id={`field-${s.id}`}
                data-on={!onHero && i === active}
                className="np-panel w-full self-end border-2 border-ink bg-paper p-4 shadow-[6px_6px_0_#121212] [grid-area:1/1] md:self-center md:p-7 md:shadow-[8px_8px_0_#121212]"
              >
                <p aria-hidden="true" className="mb-2 hidden text-sm font-bold text-mute md:block">
                  {s.district}
                </p>
                <StationText s={s} index={i} dark={false} compact />
                <ServiceLink field={s.id} dark={false} />
              </article>
            ))}
          </div>
        </div>
        {/* progress rail, on a faint track so a short bar reads as progress */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-1 bg-ink/10" />
        <div aria-hidden="true" className="absolute bottom-0 start-0 z-10 h-1 bg-ink" style={{ width: `${(fieldP / N) * 100}%` }} />
      </div>
      <p className="sr-only">{c.stage.lead.map}</p>
    </section>
  );
}
