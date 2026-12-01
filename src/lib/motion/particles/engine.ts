/*
 * Living Particles engine (concept A). Plain WebGL 1, no library.
 * Every particle has a "from" and a "to" target; the vertex shader blends
 * them, adds each shape's own motion (hop, think, float, rotor, arm, browser, chart),
 * an intro that grows out of the wordmark's two dots, and a pointer that
 * pushes particles away (they spring back because nothing is stored).
 */
import type { Shape } from "./shapes";

const VERT = `
precision highp float;
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec2 aDots;
attribute float aSeed;
uniform float uMix, uIntro, uTime, uKindFrom, uKindTo, uSize, uDpr, uPush, uBurst, uCalm;
uniform vec2 uRes, uCenter, uPointer, uBurstAt;
uniform float uScale;
varying float vAccent;
varying float vAlpha;

vec2 rot(vec2 v, float a) {
  return vec2(v.x * cos(a) - v.y * sin(a), v.x * sin(a) + v.y * cos(a));
}

vec3 moveShape(vec4 p, float kind, float seed) {
  vec2 xy = p.xy;
  float a = 1.0;
  if (kind == 1.0) {            // hop
    float h = abs(sin(uTime * 2.6));
    xy.y += h * 0.26 - 0.08;
    xy.x *= 1.0 + (1.0 - h) * 0.05;
  } else if (kind == 2.0) {     // think: jitter + a pulse travelling along links
    xy += 0.012 * vec2(sin(uTime * 2.1 + seed * 40.0), cos(uTime * 1.7 + seed * 31.0));
    float pulse = fract(uTime * 0.45 + seed * 0.0);
    a = 0.55 + 0.45 * smoothstep(0.12, 0.0, abs(p.z - pulse));
    if (p.z == 0.0) a = 0.95;
  } else if (kind == 8.0) {     // web: browser window; the globe inside turns
    if (p.z > 4.0) {
      xy.y += sin(uTime * 1.1) * 0.012;
    } else {
      float t = uTime * 0.6;
      float x = p.x * cos(t) - p.z * sin(t);
      float zn = (p.x * sin(t) + p.z * cos(t)) / 0.405;
      float k = 1.0 / (1.55 - zn * 0.55);
      xy = vec2(0.0, -0.1288) + vec2(x, p.y) * k;
      a = 0.35 + 0.65 * (zn * 0.5 + 0.5);
    }
  } else if (kind == 9.0) {     // marketing: bars breathe up from the baseline, the arrow rides along
    float lift = sin(uTime * 1.5 - p.z * 0.9);
    if (p.z > 0.5) {
      float Yb = -0.6624;
      xy.y = Yb + (xy.y - Yb) * (0.92 + 0.08 * lift);
    } else if (p.z > -0.5) {
      xy.y += sin(uTime * 1.5 - 3.0) * 0.025;
    }
  } else if (kind == 4.0) {     // float
    xy.y += sin(uTime * 1.3) * 0.035;
    xy.x += sin(uTime * 0.9) * 0.01;
  } else if (kind == 6.0) {     // drone: hover; each two-bladed prop spins around its rotor
    if (p.z > 5.0) {
      float k1 = floor((p.z + 1.5) / 10.0);
      float s = p.z - 10.0 * k1;
      float R = k1 < 2.5 ? 0.2944 : 0.2024;
      float th = uTime * 16.0 + k1 * 1.7;
      xy = p.xy + vec2(cos(th) * s * R, sin(th) * s * R * 0.26);
    } else if (p.z < -0.5) {
      a = 0.35;
    }
    xy.y += sin(uTime * 1.6) * 0.03;
  } else if (kind == 7.0) {     // robot arm: shoulder and elbow turn
    vec2 S = vec2(0.0, -0.552);
    vec2 E = vec2(-0.2944, 0.0);
    float a1 = sin(uTime * 0.8) * 0.16;
    float a2 = sin(uTime * 0.8 + 1.3) * 0.32;
    if (p.z > 0.5) xy = S + rot(xy - S, a1);
    if (p.z > 1.5) {
      vec2 E2 = S + rot(E - S, a1);
      xy = E2 + rot(xy - E2, a2);
    }
  } else {                      // still: a slow breath
    xy *= 1.0 + sin(uTime * 0.8 + seed * 6.0) * 0.004;
  }
  return vec3(xy, a);
}

void main() {
  vec3 A = moveShape(aFrom, uKindFrom, aSeed);
  vec3 B = moveShape(aTo, uKindTo, aSeed);
  // stagger the blend a little per particle so the change sweeps across
  float m = clamp((uMix - aSeed * 0.25) / 0.75, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec2 shape = mix(A.xy, B.xy, m);
  // curl the path a bit mid-flight (calm: morph in place and dim instead)
  shape += vec2(sin(aSeed * 50.0), cos(aSeed * 37.0)) * 0.18 * sin(m * 3.14159) * (1.0 - uCalm);
  float alpha = mix(A.z, B.z, m) * (1.0 - uCalm * 0.8 * sin(m * 3.14159));

  // intro: full = burst out of the wordmark dots; calm = fade in where they belong
  vec2 start = mix(aDots, shape, uCalm);
  float im = clamp((uIntro - aSeed * 0.35) / 0.65, 0.0, 1.0);
  im = 1.0 - pow(1.0 - im, 3.0);
  vec2 s = mix(start, shape, im);
  alpha *= mix(1.0, im, uCalm);

  vec2 px = uCenter + vec2(s.x, -s.y) * uScale;

  // pointer push
  vec2 d = px - uPointer;
  float dist = length(d);
  float r = 120.0 * uDpr;
  float f = uPush * exp(-(dist * dist) / (r * r));
  px += normalize(d + 0.0001) * f * 70.0 * uDpr;
  // burst on tap / click
  vec2 db = px - uBurstAt;
  float fb = uBurst * exp(-dot(db, db) / (260.0 * 260.0 * uDpr * uDpr));
  px += vec2(cos(aSeed * 91.0), sin(aSeed * 73.0)) * fb * 220.0 * uDpr;

  vec2 clip = (px / uRes) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  float accent = mix(aFrom.w, aTo.w, m);
  if (uIntro < 1.0) accent = max(accent, 1.0 - im);
  vAccent = accent;
  vAlpha = alpha;
  gl_PointSize = uSize * uDpr * (0.7 + fract(aSeed * 13.7) * 0.6) * (1.0 + accent * 0.35);
}
`;

const FRAG = `
precision mediump float;
varying float vAccent;
varying float vAlpha;
void main() {
  vec3 paper = vec3(0.957, 0.945, 0.918);
  vec3 nano = vec3(1.0, 0.824, 0.122);
  gl_FragColor = vec4(mix(paper, nano, step(0.5, vAccent)), vAlpha * 0.92);
}
`;

export interface Layout {
  cx: number; // CSS px
  cy: number;
  scale: number; // CSS px for 1 unit of shape space
}

export class ParticleEngine {
  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private n: number;
  private bFrom: WebGLBuffer;
  private bTo: WebGLBuffer;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private dpr: number;
  private raf = 0;
  private running = false;
  private t0 = performance.now();
  private introStart = -1;
  private push = 0;
  private pushTarget = 0;
  private pointer = { x: -9999, y: -9999 };
  private burst = 0;
  private burstAt = { x: 0, y: 0 };
  private kinds = { from: 0, to: 0 };
  mix = 0;
  /** calm: in-place morphs, fade-in intro, shapes hold still, no burst */
  calm = false;
  layout: Layout = { cx: 0, cy: 0, scale: 100 };

  constructor(private canvas: HTMLCanvasElement, n: number, dots: Float32Array, dprCap: number) {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) throw new Error("no webgl");
    this.gl = gl;
    this.n = n;
    this.dpr = Math.min(window.devicePixelRatio || 1, dprCap);

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    gl.useProgram(p);
    this.prog = p;

    const attr = (name: string, size: number, data: Float32Array, usage: number) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(p, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return b;
    };
    const empty = new Float32Array(n * 4);
    this.bFrom = attr("aFrom", 4, empty, gl.DYNAMIC_DRAW);
    this.bTo = attr("aTo", 4, empty, gl.DYNAMIC_DRAW);
    const d2 = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      d2[i * 2] = dots[i * 4];
      d2[i * 2 + 1] = dots[i * 4 + 1];
    }
    attr("aDots", 2, d2, gl.STATIC_DRAW);
    const seeds = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = Math.sin(i * 12.9898 + 1.3) * 43758.5453;
      seeds[i] = v - Math.floor(v);
    }
    attr("aSeed", 1, seeds, gl.STATIC_DRAW);

    for (const k of ["uMix", "uIntro", "uTime", "uKindFrom", "uKindTo", "uSize", "uDpr", "uPush", "uBurst", "uRes", "uCenter", "uPointer", "uBurstAt", "uScale", "uCalm"]) {
      this.u[k] = gl.getUniformLocation(p, k);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this.resize();
  }

  get count() {
    return this.n;
  }

  setPair(from: Shape, to: Shape) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bFrom);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, from.data);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bTo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, to.data);
    this.kinds = { from: from.kind, to: to.kind };
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.max(1, Math.round(r.width * this.dpr));
    this.canvas.height = Math.max(1, Math.round(r.height * this.dpr));
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  startIntro() {
    if (this.introStart < 0) this.introStart = performance.now();
  }

  setPointer(x: number, y: number, active: boolean) {
    this.pointer = { x: x * this.dpr, y: y * this.dpr };
    this.pushTarget = active ? 1 : 0;
  }

  tap(x: number, y: number) {
    if (this.calm) return;
    this.burstAt = { x: x * this.dpr, y: y * this.dpr };
    this.burst = 1;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.frame();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  /** draw one frame (also used for a single still frame) */
  frame(time?: number) {
    const gl = this.gl;
    const now = performance.now();
    const t = time ?? (this.calm ? 2.2 : (now - this.t0) / 1000);
    const intro = this.introStart < 0 ? 0 : Math.min((now - this.introStart) / (this.calm ? 1400 : 1900), 1);
    this.push += (this.pushTarget - this.push) * 0.08;
    this.burst *= 0.92;
    const u = this.u;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.uMix, this.mix);
    gl.uniform1f(u.uCalm, this.calm ? 1 : 0);
    gl.uniform1f(u.uIntro, time !== undefined ? 1 : intro);
    gl.uniform1f(u.uTime, t);
    gl.uniform1f(u.uKindFrom, this.kinds.from);
    gl.uniform1f(u.uKindTo, this.kinds.to);
    gl.uniform1f(u.uSize, this.canvas.width < 900 * this.dpr ? 3.3 : 3.1);
    gl.uniform1f(u.uDpr, this.dpr);
    gl.uniform1f(u.uPush, this.push);
    gl.uniform1f(u.uBurst, this.burst);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(u.uCenter, this.layout.cx * this.dpr, this.layout.cy * this.dpr);
    gl.uniform1f(u.uScale, this.layout.scale * this.dpr);
    gl.uniform2f(u.uPointer, this.pointer.x, this.pointer.y);
    gl.uniform2f(u.uBurstAt, this.burstAt.x, this.burstAt.y);
    gl.drawArrays(gl.POINTS, 0, this.n);
  }

  destroy() {
    this.stop();
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
