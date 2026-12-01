/*
 * Particle target shapes for concept A. Each shape is a Float32Array of
 * N × 4 values: x, y (shape space, −1…1, y up), z (depth or ring radius),
 * accent (0 or 1). `kind` tells the shader how the shape moves.
 */
import { SPRITE, NODES, LINKS, HOT_NODE, PHONE, PHONE_CARDS, BROWSER, CHART, QUAD, ARM } from "../shapeData";

export const KIND = { still: 0, hop: 1, think: 2, float: 4, rotor: 6, arm: 7, browser: 8, chart: 9 } as const;

export interface Shape {
  data: Float32Array;
  kind: number;
}

/** small deterministic PRNG so shapes look the same on every visit */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fill = (n: number, seed: number, fn: (i: number, r: () => number, out: number[]) => void): Float32Array => {
  const a = new Float32Array(n * 4);
  const r = rng(seed);
  const tmp = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    tmp[0] = tmp[1] = tmp[2] = tmp[3] = 0;
    fn(i, r, tmp);
    a.set(tmp, i * 4);
  }
  return a;
};

/** half the distance between the wordmark's two i-dots, and their size, in shape units */
export const DOT_X = 0.55;
export const DOT_SIZE = (DOT_X * 2 * 9) / 210;

/** the two square i-dots of the wordmark */
export function dots(n: number): Shape {
  return {
    kind: KIND.still,
    data: fill(n, 11, (i, r, o) => {
      // matches the hero wordmark: its two i-dots sit at x = ±DOT_X on y = 0
      const right = i % 2 === 1;
      o[0] = (right ? DOT_X : -DOT_X) + (r() - 0.5) * DOT_SIZE;
      o[1] = (r() - 0.5) * DOT_SIZE;
      o[3] = 1;
    }),
  };
}

export function sprite(n: number): Shape {
  const cells: [number, number][] = [];
  SPRITE.forEach((row, y) => row.split("").forEach((ch, x) => ch === "X" && cells.push([x, y])));
  const cell = 0.16;
  return {
    kind: KIND.hop,
    data: fill(n, 21, (_i, r, o) => {
      const [cx, cy] = cells[Math.floor(r() * cells.length)];
      // fill each cell, leaving a thin gap so it still reads as pixels
      o[0] = -0.8 + (cx + 0.08 + r() * 0.84) * cell;
      o[1] = 0.62 - (cy + 0.08 + r() * 0.84) * cell;
      o[3] = cy === 5 && (cx === 0 || cx === 9) ? 1 : 0;
    }),
  };
}

const sx = (v: number) => (v - 50) / 50 * 0.92;
const sy = (v: number) => (50 - v) / 50 * 0.92;

export function network(n: number): Shape {
  return {
    kind: KIND.think,
    data: fill(n, 31, (_i, r, o) => {
      if (r() < 0.38) {
        const k = Math.floor(r() * NODES.length);
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * 0.07;
        o[0] = sx(NODES[k][0]) + Math.cos(a) * d;
        o[1] = sy(NODES[k][1]) + Math.sin(a) * d;
        o[3] = k === HOT_NODE ? 1 : 0;
      } else {
        const [a, b] = LINKS[Math.floor(r() * LINKS.length)];
        const t = r();
        o[0] = sx(NODES[a][0] + (NODES[b][0] - NODES[a][0]) * t) + (r() - 0.5) * 0.012;
        o[1] = sy(NODES[a][1] + (NODES[b][1] - NODES[a][1]) * t) + (r() - 0.5) * 0.012;
        o[2] = t; // position along the link, used for the travelling pulse
      }
    }),
  };
}

export function phone(n: number): Shape {
  const { x: px, y: py, w: pw, h: ph } = PHONE;
  const per = 2 * (pw + ph);
  return {
    kind: KIND.float,
    data: fill(n, 51, (_i, r, o) => {
      const pick = r();
      let X: number, Y: number;
      if (pick < 0.42) {
        let d = r() * per;
        const t = (Math.floor(r() * 3) - 1) * 0.6; // three-pixel-thick outline
        if (d < pw) { X = px + d; Y = py + t; }
        else if ((d -= pw) < ph) { X = px + pw + t; Y = py + d; }
        else if ((d -= ph) < pw) { X = px + pw - d; Y = py + ph + t; }
        else { d -= pw; X = px + t; Y = py + ph - d; }
      } else if (pick < 0.95) {
        const k = Math.floor(r() * PHONE_CARDS.length);
        const [cx, cy, cw, chh] = PHONE_CARDS[k];
        X = cx + r() * cw;
        Y = cy + r() * chh;
        o[3] = k === 1 ? 1 : 0;
      } else {
        X = 44 + r() * 12;
        Y = 82 + r() * 3;
      }
      o[0] = sx(X);
      o[1] = sy(Y);
    }),
  };
}

/** a point on segment a→b (box units) with a little thickness */
const onLine = (r: () => number, ax: number, ay: number, bx: number, by: number, w: number): [number, number] => {
  const t = r();
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const k = (r() - 0.5) * w;
  return [ax + dx * t - (dy / len) * k, ay + dy * t + (dx / len) * k];
};

/** robot arm, side view. z: 0 base, 1 lower arm (turns at the shoulder), 2 upper arm + gripper (turns at the elbow too). */
export function arm(n: number): Shape {
  const { base, shoulder: S, elbow: E, wrist: W, fingers, block } = ARM;
  const disk = (r: () => number, c: [number, number], rad: number): [number, number] => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * rad;
    return [c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d];
  };
  return {
    kind: KIND.arm,
    data: fill(n, 81, (_i, r, o) => {
      const pick = r();
      let p: [number, number];
      let z = 0;
      if (pick < 0.2) p = [base[0] + r() * base[2], base[1] + r() * base[3]];
      else if (pick < 0.27) p = disk(r, S, 6);
      else if (pick < 0.47) { p = onLine(r, S[0], S[1], E[0], E[1], 7); z = 1; }
      else if (pick < 0.54) { p = disk(r, E, 6); z = 1; }
      else if (pick < 0.74) { p = onLine(r, E[0], E[1], W[0], W[1], 6); z = 2; }
      else if (pick < 0.86) {
        const [a, b, c2, d] = fingers[Math.floor(r() * fingers.length)];
        p = r() < 0.2 ? onLine(r, W[0], W[1], a, b, 5) : onLine(r, a, b, c2, d, 3.5);
        z = 2;
      } else {
        p = [block[0] + r() * block[2], block[1] + r() * block[3]];
        z = 2;
        o[3] = 1;
      }
      o[0] = sx(p[0]);
      o[1] = sy(p[1]);
      o[2] = z;
    }),
  };
}

/** a point on the outline of a box (box units), three particles thick */
const onBox = (r: () => number, x: number, y: number, w: number, h: number, t = 0.6): [number, number] => {
  let d = r() * 2 * (w + h);
  const k = (Math.floor(r() * 3) - 1) * t;
  if (d < w) return [x + d, y + k];
  if ((d -= w) < h) return [x + w + k, y + d];
  if ((d -= h) < w) return [x + w - d, y + h + k];
  d -= w;
  return [x + k, y + h - d];
};

/**
 * web: a browser window with a small globe spinning inside.
 * z > 4 marks window particles; globe particles keep their sphere coords
 * (x, y, z relative to the globe centre) so the shader can turn them.
 */
export function browser(n: number): Shape {
  const { win, bar, url, dots: bdots, globe: G } = BROWSER;
  const R = G.r * 0.0184;
  return {
    kind: KIND.browser,
    data: fill(n, 41, (i, r, o) => {
      const pick = r();
      if (pick < 0.5) {
        let p: [number, number];
        if (pick < 0.32) p = onBox(r, win[0], win[1], win[2], win[3]);
        else if (pick < 0.38) p = [win[0] + r() * win[2], bar + (Math.floor(r() * 2) - 0.5) * 0.6];
        else if (pick < 0.44) p = onBox(r, url[0], url[1], url[2], url[3], 0.4);
        else {
          const k = Math.floor(r() * 3);
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * 1.8;
          p = [bdots[k][0] + Math.cos(a) * d, bdots[k][1] + Math.sin(a) * d];
          o[3] = k === 2 ? 1 : 0;
        }
        o[0] = sx(p[0]);
        o[1] = sy(p[1]);
        o[2] = 5;
        return;
      }
      let x: number, y: number, z: number;
      const g = r();
      if (g < 0.45) {
        const k = i + 0.5;
        const phi = Math.acos(1 - (2 * (k % 4000)) / 4000);
        const th = Math.PI * (1 + Math.sqrt(5)) * k;
        x = Math.cos(th) * Math.sin(phi);
        y = Math.cos(phi);
        z = Math.sin(th) * Math.sin(phi);
      } else if (g < 0.78) {
        const m = Math.floor(r() * 4) * (Math.PI / 4);
        const a = r() * Math.PI * 2;
        x = Math.cos(a) * Math.cos(m);
        y = Math.sin(a);
        z = Math.cos(a) * Math.sin(m);
      } else {
        const lat = [-0.5, 0, 0.5][Math.floor(r() * 3)];
        const a = r() * Math.PI * 2;
        const c = Math.cos(Math.asin(lat));
        x = Math.cos(a) * c;
        y = lat;
        z = Math.sin(a) * c;
        o[3] = lat === 0 && r() < 0.5 ? 1 : 0;
      }
      o[0] = x * R;
      o[1] = y * R;
      o[2] = z * R;
    }),
  };
}

/** marketing: a bar chart that rises, with a yellow trend arrow. z = bar index (1–4), 0 for the arrow, −1 for the axes. */
export function chart(n: number): Shape {
  const { base, left, right, bars, line, head } = CHART;
  return {
    kind: KIND.chart,
    data: fill(n, 61, (_i, r, o) => {
      const pick = r();
      let p: [number, number];
      if (pick < 0.12) {
        p = r() < 0.6 ? onLine(r, left, base, right, base, 2.2) : onLine(r, left, base, left, 8, 2.2);
        o[2] = -1;
      } else if (pick < 0.72) {
        const k = Math.floor(r() * bars.length);
        const [bx, top, bw] = bars[k];
        p = [bx + r() * bw, top + r() * (base - top)];
        o[2] = k + 1;
      } else if (pick < 0.94) {
        const k = Math.floor(r() * (line.length - 1));
        p = onLine(r, line[k][0], line[k][1], line[k + 1][0], line[k + 1][1], 3);
        o[3] = 1;
      } else {
        const tip = line[line.length - 1];
        const [a, b] = head[Math.floor(r() * head.length)];
        p = onLine(r, tip[0], tip[1], a, b, 3);
        o[3] = 1;
      }
      o[0] = sx(p[0]);
      o[1] = sy(p[1]);
    }),
  };
}

/**
 * drone: a quadcopter seen from the front at three-quarters, hovering.
 * Blade particles: xy = rotor centre, z = 10 × (rotor index + 1) + s, where s (−1…1)
 * is the place along the two-bladed prop; the shader spins it. z = −1: faint prop disc.
 */
export function drone(n: number): Shape {
  const { body, cam, arms, rotors, legs } = QUAD;
  return {
    kind: KIND.rotor,
    data: fill(n, 71, (_i, r, o) => {
      const pick = r();
      let p: [number, number];
      if (pick < 0.2) {
        p = [body[0] + r() * body[2], body[1] + r() * body[3]];
      } else if (pick < 0.23) {
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * cam[2];
        p = [cam[0] + Math.cos(a) * d, cam[1] + Math.sin(a) * d];
        o[3] = 1;
      } else if (pick < 0.4) {
        const [ax, ay, bx, by, w] = arms[Math.floor(r() * arms.length)];
        p = onLine(r, ax, ay, bx, by, w);
      } else if (pick < 0.46) {
        const [rx, ry, , mast] = rotors[Math.floor(r() * rotors.length)];
        p = onLine(r, rx, ry, rx, ry + mast, 1.6);
      } else if (pick < 0.8) {
        const k = Math.floor(r() * rotors.length);
        const [rx, ry] = rotors[k];
        o[0] = sx(rx);
        o[1] = sy(ry);
        o[2] = 10 * (k + 1) + (r() * 2 - 1);
        o[3] = r() < 0.05 ? 1 : 0;
        return;
      } else if (pick < 0.9) {
        const [rx, ry, R] = rotors[Math.floor(r() * rotors.length)];
        const a = r() * Math.PI * 2;
        p = [rx + Math.cos(a) * R, ry + Math.sin(a) * R * 0.26];
        o[2] = -1;
      } else {
        const [ax, ay, bx, by] = legs[Math.floor(r() * legs.length)];
        p = onLine(r, ax, ay, bx, by, 2);
      }
      o[0] = sx(p[0]);
      o[1] = sy(p[1]);
    }),
  };
}
