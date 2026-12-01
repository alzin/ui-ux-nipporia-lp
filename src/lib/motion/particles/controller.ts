/*
 * Builds the shape sequence for concept A and drives the engine from scroll.
 * Loaded with a dynamic import so none of this is in the first bundle.
 *
 * Sequence: one shape of the work per field, in station order. On load the
 * particles leave the wordmark's two dots and form the first shape. Scroll
 * progress p (0…7, one unit per station) holds each shape through most of
 * its station and morphs to the next one around the boundary, where the
 * field text also changes.
 */
import { ParticleEngine, type Layout } from "./engine";
import { dots, sprite, network, browser, phone, chart, drone, arm, type Shape } from "./shapes";
import type { FieldId } from "@/i18n/motion/types";

export interface ParticleController {
  setProgress(p: number): void;
  setCalm(calm: boolean): void;
  setLayout(l: Layout): void;
  setPointer(x: number, y: number, active: boolean): void;
  tap(x: number, y: number): void;
  resize(): void;
  play(): void;
  pause(): void;
  still(): void;
  destroy(): void;
}

const BUILD: Record<FieldId, (n: number) => Shape> = {
  game: sprite,
  ai: network,
  web: browser,
  mobile: phone,
  marketing: chart,
  drone,
  robotics: arm,
};

export function createParticleController(
  canvas: HTMLCanvasElement,
  fields: FieldId[],
  opts: { mobile: boolean; calm: boolean },
): ParticleController {
  // phones: fewer, larger particles, so a small shape reads as solid blocks instead of speckle
  const n = opts.mobile ? 1800 : 7000;
  const seq: Shape[] = fields.map((f) => BUILD[f](n));

  const engine = new ParticleEngine(canvas, n, dots(n).data, opts.mobile ? 1.25 : 1.6);
  engine.calm = opts.calm;
  let seg = -1;

  const setProgress = (p: number) => {
    // morph from shape i to i+1 while p crosses i+0.75 … i+1.25
    const t = p - 0.75;
    const i = Math.min(Math.max(Math.floor(t), 0), seq.length - 2);
    const m = Math.min(Math.max((t - i) / 0.5, 0), 1);
    if (i !== seg) {
      engine.setPair(seq[i], seq[i + 1]);
      seg = i;
    }
    engine.mix = m;
  };
  setProgress(0);

  return {
    setProgress,
    setCalm: (calm) => {
      engine.calm = calm;
    },
    setLayout: (l) => {
      engine.layout = l;
    },
    setPointer: (x, y, a) => engine.setPointer(x, y, a),
    tap: (x, y) => engine.tap(x, y),
    resize: () => engine.resize(),
    play: () => {
      engine.startIntro();
      engine.start();
    },
    pause: () => engine.stop(),
    still: () => engine.frame(2.2),
    destroy: () => engine.destroy(),
  };
}
