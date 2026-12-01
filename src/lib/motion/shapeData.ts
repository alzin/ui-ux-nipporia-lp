/*
 * Shared geometry for the seven field shapes. All in a 100×100 box.
 * Used by the static SVG glyphs, the particle targets (concept A) and the
 * seal morph (concept C), so every concept draws the same forms.
 */

/** An original 10×9 pixel creature ("hopper"). X = filled. Eyes are holes. */
export const SPRITE = [
  "...XXXX...",
  "..XXXXXX..",
  ".XXXXXXXX.",
  ".XX.XX.XX.",
  ".XXXXXXXX.",
  "XXXXXXXXXX",
  ".XXXXXXXX.",
  "..X....X..",
  ".XX....XX.",
];

/** Node graph for AI: points and the links between them. */
export const NODES: [number, number][] = [
  [18, 30], [46, 14], [80, 26], [30, 58], [62, 50], [86, 66], [48, 86], [14, 80],
];
export const LINKS: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [4, 6], [6, 7], [3, 7], [2, 5],
];
/** the node that "thinks" (highlighted) */
export const HOT_NODE = 4;

/** Phone outline and cards (x, y, w, h). */
export const PHONE = { x: 28, y: 6, w: 44, h: 88, r: 8 };
export const PHONE_CARDS: [number, number, number, number][] = [
  [34, 18, 32, 14],
  [34, 37, 32, 14],
  [34, 56, 32, 14],
];

/** Browser window (web): outline, tab bar, address bar, three dots, and a globe inside. */
export const BROWSER = {
  win: [8, 16, 84, 70] as [number, number, number, number],
  bar: 27,
  url: [31, 19.5, 55, 5] as [number, number, number, number],
  dots: [
    [14, 21.8],
    [19.5, 21.8],
    [25, 21.8],
  ] as [number, number][],
  globe: { x: 50, y: 57, r: 22 },
};

/** Rising bar chart (marketing): baseline, axes, four bars [x, top, width], a trend line and its arrow head. */
export const CHART = {
  base: 86,
  left: 12,
  right: 92,
  bars: [
    [20, 68, 12],
    [37, 56, 12],
    [54, 42, 12],
    [71, 26, 12],
  ] as [number, number, number][],
  line: [
    [26, 58],
    [43, 46],
    [60, 32],
    [77, 17],
    [85, 10.5],
  ] as [number, number][],
  head: [
    [76, 11.5],
    [82, 19.5],
  ] as [number, number][],
};

/**
 * Quadcopter seen from the front at three-quarters (drone).
 * rotors: [x, y, radius, mast length]; the two front rotors first (bigger, nearer).
 */
export const QUAD = {
  body: [38, 50, 24, 13] as [number, number, number, number],
  cam: [50, 67, 3.5] as [number, number, number],
  arms: [
    [40, 57, 16, 47, 3.2],
    [60, 57, 84, 47, 3.2],
    [42, 52, 29, 39, 2.4],
    [58, 52, 71, 39, 2.4],
  ] as [number, number, number, number, number][],
  rotors: [
    [16, 40, 16, 7],
    [84, 40, 16, 7],
    [29, 33, 11, 6],
    [71, 33, 11, 6],
  ] as [number, number, number, number][],
  legs: [
    [44, 63, 38, 77],
    [56, 63, 62, 77],
    [33, 77, 43, 77],
    [57, 77, 67, 77],
  ] as [number, number, number, number][],
};

/** Robot arm (side view): base, shoulder → elbow → wrist, a gripper holding a block. */
export const ARM = {
  base: [28, 84, 44, 10] as [number, number, number, number],
  shoulder: [50, 80] as [number, number],
  elbow: [34, 50] as [number, number],
  wrist: [68, 30] as [number, number],
  /** gripper: from the wrist, one finger up and one finger across */
  fingers: [
    [72, 28, 72, 12],
    [72, 28, 90, 28],
  ] as [number, number, number, number][],
  block: [75, 14, 13, 12] as [number, number, number, number],
};
