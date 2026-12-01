/*
 * Builds the shape sequence for concept A and drives the engine from scroll.
 * Loaded with a dynamic import so none of this is in the first bundle.
 *
 * Sequence: [K0, W0, K1, W1, … K6, W6] where K = kanji, W = work shape.
 * Scroll progress p (0…7, one unit per station) maps to s = 2p, so each
 * station shows its kanji first, then rebuilds it into the work shape.
 */
import { ParticleEngine, type Layout } from "./engine";
import { dots, glyph, sprite, network, globe, phone, ripples, drone, arm, type Shape } from "./shapes";

export interface KanjiController {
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

export async function createKanjiController(
  canvas: HTMLCanvasElement,
  kanji: string[],
  opts: { mobile: boolean; calm: boolean },
): Promise<KanjiController> {
  const n = opts.mobile ? 2600 : 7000;
  const family = getComputedStyle(document.body).getPropertyValue("--font-zen").trim() || "sans-serif";
  try {
    await document.fonts.load(`900 120px ${family}`, kanji.join(""));
  } catch {
    /* fall back to whatever font is available */
  }

  const work: Shape[] = [sprite(n), network(n), globe(n), phone(n), ripples(n), drone(n), arm(n)];
  const seq: Shape[] = [];
  kanji.forEach((k, i) => {
    seq.push(glyph(n, k, family, 100 + i));
    seq.push(work[i]);
  });

  const engine = new ParticleEngine(canvas, n, dots(n).data, opts.mobile ? 1.25 : 1.6);
  engine.calm = opts.calm;
  let seg = -1;

  const setProgress = (p: number) => {
    // hold each shape for a while, then blend to the next
    const s = Math.min(Math.max(p * 2 - 0.15, 0), seq.length - 1);
    const i = Math.min(Math.floor(s), seq.length - 2);
    const f = s - i;
    if (i !== seg) {
      engine.setPair(seq[i], seq[i + 1]);
      seg = i;
    }
    const m = Math.min(Math.max((f - 0.3) / 0.45, 0), 1);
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
