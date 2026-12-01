/*
 * Shared geometry for the five field shapes. All in a 100×100 box.
 * Used by the static SVG glyphs, the particle targets (concept A) and the
 * seal morph (concept C), so every concept draws the same five forms.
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

/** Drone (top view): body, four arms out to four rotors. */
export const DRONE = {
  body: [40, 40, 20, 20] as [number, number, number, number],
  rotors: [
    [22, 22],
    [78, 22],
    [22, 78],
    [78, 78],
  ] as [number, number][],
  rotorR: 15,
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
