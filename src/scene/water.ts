/**
 * The water: one sheet of quilted satin. It breathes in slow waves, dents and rings when something touches it, and mirrors the sky.
 * Still water has diamonds sewn into it. In a stream (FLOW) the seams follow the way of the water from stream.ts, and all cross seams are arrows that slide down the river.
 */
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Vector3, Vector4, type PerspectiveCamera } from "three";
import type { Quality } from "../sim/types.ts";
import { FALLEN, fallen } from "./fall.ts";
import { SHADE, look } from "./shade.ts";
import type { Light } from "./places/light.ts";
import { sortAhead } from "./ahead.ts";
import type { Lay } from "./places/lay.ts";
import { BEND, streamOn, type Stone } from "./stream.ts";
import type { Level } from "../sim/types.ts";
import type { Land } from "./terrain.ts";

const RINGS = 5;
const WAVES = /* glsl */ `
uniform vec4 uRing[${RINGS}];
/** Height, then slope in x and z of one ring at a place. */
vec3 ring(vec2 p, vec4 r) {
  vec2 v = p - r.xy; float d = max(length(v), .02), front = r.z * 2.4, inside = d - front, k = r.w * exp(-r.z * 1.7);
  float hull = exp(-inside * inside * 2.2) , wave = sin(inside * 6.5);
  float dent = -1.1 * exp(-d * d * 2.6) * exp(-r.z * 7.) * r.w;
  return vec3(hull * wave * .13 * k + dent, v / d * (hull * cos(inside * 6.5) * .85 * k - dent * d * 3.));
}`;
/** Height of the water at a place in renderer axes. Needs `uTime`. */
export const SWELL = /* glsl */ `
${WAVES}
float swell(vec2 p, float calm) {
  float y = (sin(p.x * .8 + uTime * .7) * .05 + sin(p.y * 1.1 - uTime * .55 + p.x * .4) * .04) * calm;
  for (int i = 0; i < ${RINGS}; i++) if (uRing[i].w > 0.) y += ring(p, uRing[i]).x * calm;
  return y;
}`;
const VERTEX = /* glsl */ `
${SHADE}
${SWELL}
attribute float aShore, aAlong; varying vec3 vW; varying float vShore, vAlong;
#ifdef FLOW
attribute vec4 aFlow; attribute vec3 aStone; varying vec4 vFlow; varying vec3 vStone;
#endif
void main() {
  #ifdef FLOW
  vFlow = aFlow; vStone = aStone;
  #endif
  vW = position; vShore = aShore; vAlong = aAlong; float calm = smoothstep(0., 2.5, -aShore);
  vW.y += swell(vW.xz, calm);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
}`;
const FRAGMENT = /* glsl */ `
#define SHADE_FRAGMENT
${SHADE}
${FALLEN}
${WAVES}
#ifdef FLOW
#define PILE vec2(way.x, way.y - late) * .95
#else
#define PILE q * 1.1
#endif
uniform sampler2D uFibre; uniform vec3 uShallow, uDeep, uHill; varying vec3 vW; varying float vShore, vAlong;
#ifdef FLOW
uniform float uPace; uniform vec3 uFoot; varying vec4 vFlow; varying vec3 vStone;
float luck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
#endif
void main() {
  vec3 view = cameraPosition - vW; float far = length(view); view /= far;
  // Slow swell under the cloth. It lets the sheen wander.
  vec2 p = vW.xz, tilt = vec2(cos(p.x * .8 + uTime * .7) * .06 + cos(p.x * .47 - p.y * .72 + uTime * .42) * .11, cos(p.y * 1.1 - uTime * .55 + p.x * .4) * .06 + sin(p.x * .54 + p.y * .81 - uTime * .36) * .13);
  float crest = 0.;
  for (int i = 0; i < ${RINGS}; i++) if (uRing[i].w > 0.) { vec3 r = ring(p, uRing[i]); tilt -= r.yz * .55; crest += max(r.x, 0.); }
  #ifdef FLOW
  // way: metres across and along the stream. Stones push it aside.
  vec2 way = vFlow.xy; float quick = length(vFlow.zw); vec2 down = vFlow.zw / max(quick, .01), side = vec2(-down.y, down.x); float wool = 0., grain = max(fwidth(p.x), fwidth(p.y));
  if (vStone.z > 0.) {
    vec2 v = p - vStone.xy; float R = vStone.z, on = dot(v, down), off = dot(v, side), r = max(length(v), .01), near = 1. - smoothstep(R * 1.8, R * ${BEND.toFixed(1)}, r); way += vec2(-off, on) * min(R * R / (r * r), 1.) * near;
    // Foam: a ruffle around the stone, and two threads that open behind it.
    wool = 1. - smoothstep(0., grain * 1.5, r - R * 1.12 - .045 * abs(sin(atan(on, off) * 4. + uTime * .6)) - .03 * sin(uTime * 2.1 + vStone.x * 7.));
    wool = max(wool, (1. - smoothstep(.02, .035 + grain, abs(abs(off) - R * .95 - on * .3))) * step(0., on) * near * smoothstep(-.4, .5, sin(on * 9. - uTime * 7.)));
  }
  // Long lanes along the stream. Each cross seam is an arrow with its tip down the river, and slides that way. No two lanes have the same speed.
  const vec2 SIZE = vec2(1.12, 1.75); float a = way.x / SIZE.x, lane = floor(a), l = a - lane - .5, late = uTime * uPace * (.8 + .4 * luck(vec2(lane, 3.)));
  float b = (way.y - late) / SIZE.y + luck(vec2(lane, 9.)) + abs(l) * .62; vec2 cell = vec2(lane, floor(b)), f = vec2(l, b - cell.y - .5), d = (.5 - abs(f)) * SIZE;
  mat2 turn = mat2(side.x, down.x, side.y, down.y);
  float blurry = max(fwidth(way.x), fwidth(way.y)), crisp = 1. - smoothstep(.06, .6, blurry), seam = min(d.x, d.y), run = d.x < d.y ? f.y * SIZE.y : f.x * SIZE.x;
  // Rapids: where the bed is narrow, small quick waves and dashes of white felt.
  float rush = smoothstep(1.08, 1.5, quick); vec2 g = vec2(way.x / .5, (way.y - uTime * uPace * 1.7) / 2.3); g.y += luck(vec2(floor(g.x), 5.)); vec2 at = floor(g); g = (g - at - .5) * vec2(.5, 2.3);
  float dash = length(vec2(g.x + .06 * sin(g.y * 5.), max(abs(g.y) - .5 - .25 * luck(at), 0.))) - .045 * (1. - .5 * abs(g.y));
  wool = max(wool, (1. - smoothstep(0., grain * 1.4 + .01, dash)) * step(1. - .42 * rush - .1, luck(at + 7.)) * (1. - smoothstep(.12, .5, blurry)));
  tilt += side * sin(way.x * 5.3 + sin(way.y * 1.3 - uTime * 2.6)) * (.05 + .1 * rush) * crisp + down * sin(way.y * 3.1 - uTime * uPace * 4.2 + 1.7 * sin(way.x * 2.)) * (.03 + .12 * rush) * crisp;
  // Rings of foam run out from the foot of the waterfall.
  float foot = distance(p, uFoot.xy); if (foot < 4.2) { float fade = uFoot.z * (1. - smoothstep(1.4, 4.2, foot)), beat = fract(foot * .8 - uTime * 1.1 + .06 * sin(atan(p.y - uFoot.y, p.x - uFoot.x) * 9.)); wool = max(wool, smoothstep(1. - .45 * fade, 1. - .45 * fade + .08 + grain, beat) * step(.02, fade) * (1. - smoothstep(.97, 1., beat))); tilt += (p - uFoot.xy) / max(foot, .1) * sin(foot * 5. - uTime * 6.9) * .2 * fade; }
  // Broad bands of sheen wander down the river. They still show the current far away, where no seam can be seen.
  tilt += down * .2 * sin(way.y * .62 - uTime * uPace * .75 + sin(way.x * .9) * 1.4) + side * .1 * sin(way.x * 1.35 + sin(way.y * .4 - uTime * uPace * .5));
  #else
  // Quilting: diamonds, sewn with a light thread. The satin is pulled in at each seam and wrinkles there.
  const mat2 turn = mat2(.7071, .7071, -.7071, .7071); vec2 q = turn * (p + tilt * .5) / 1.05, cell = floor(q), f = q - cell - .5, d = (.5 - abs(f)) * 1.05;
  float blurry = max(fwidth(q.x), fwidth(q.y)) * 1.05, crisp = 1. - smoothstep(.05, .5, blurry), seam = min(d.x, d.y), run = (d.x < d.y ? f.y : f.x) * 1.05;
  #endif
  vec2 f5 = f * f; f5 = f * f5 * f5 * 32.;
  vec2 puff = f * .30 + f5 * .42; puff *= vec2(1. - .5 * f.y * f.y * 4., 1. - .5 * f.x * f.x * 4.);
  float gather = exp(-seam * 6.5); vec4 pile = texture2D(uFibre, PILE);
  float wrinkle = (sin(run * 31. + cell.x * 3.) + .6 * sin(run * 53. + cell.y * 5.)) * gather * .16;
  puff += (d.x < d.y ? vec2(0., wrinkle) : vec2(wrinkle, 0.)) + (pile.rg - .5) * .10;
  tilt += (puff * turn) * crisp;
  vec3 n = normalize(vec3(tilt.x, 1., tilt.y));
  float deep = smoothstep(.2, 4.6, -vShore), sun = dot(n, uKey); vec2 arrives = fallen(vW);
  vec3 cloth = mix(uShallow, uDeep, deep) * (.93 + .14 * fract(cell.x * .37 + cell.y * .61)) * (1. - .34 * gather * crisp);
  float thread = (1. - smoothstep(.013, .013 + max(blurry, .008), seam)) * smoothstep(0., .12, sin(run * 25.) + .35) * (1. - smoothstep(.03, .1, blurry));
  cloth = mix(cloth, cloth * 1.4 + vec3(.05, .12, .18), thread * .7); cloth *= .86 + .28 * pile.a;
  float bright = mix(.06, 1., arrives.x), edge = mix(.55, 1., smoothstep(.05, .7, -vShore)) * mix(.55, 1., arrives.y);
  vec3 c = cloth * (uKeyColor * max((sun + .2) / 1.2, 0.) * bright + shadeFill(vW, n) * edge);
  // Satin mirrors softly: hills low, sky high, and a long smooth sheen toward the sun.
  vec3 r = reflect(-view, n); r.y = abs(r.y); float graze = 1. - max(dot(n, view), 0.), mirror = .10 + .62 * graze * graze * graze;
  c = mix(c, mix(uHill, shadeSky(r), smoothstep(.02, .34, r.y)), mirror * edge * mix(.6, 1., arrives.x));
  float h = max(dot(n, normalize(uKey + view)), 0.);
  #ifdef FLOW
  // The low sun lies in gold on every ripple that looks at it.
  c += uKeyColor * vec3(1., .66, .28) * (pow(h, 14.) * .055 + pow(h, 44.) * .17 + pow(h, 160.) * .3) * bright;
  #else
  c += uKeyColor * (pow(h, 14.) * .11 + pow(h, 60.) * .24) * bright;
  #endif
  // Foam is a trim of white felt: round scallops with a sewn line, and a soft shade below its edge. It slides in and out a little.
  float bow = abs(sin(vAlong * 5.)), out1 = .16 + .13 * sqrt(bow) + .035 * sin(uTime * .8 + vAlong * .35), soft = max(fwidth(vShore), .012), near = 1. - smoothstep(.1, .3, soft);
  float trim = -vShore - mix(.25, out1, near), felt = 1. - smoothstep(-soft, soft, trim);
  c *= 1. - .42 * (1. - felt) * (1. - smoothstep(0., .16, trim)) * near;
  float sewn = (1. - smoothstep(.012, .012 + soft, abs(-vShore - .13))) * smoothstep(0., .3, sin(vAlong * 30.)) * near * near;
  vec3 white = mix(vec3(.84, .92, 1.), vec3(.35, .66, .95), sewn * .8) * (.9 + .1 * smoothstep(0., -.1, trim));
  c = mix(c, white * (uKeyColor * .33 * bright + uFillUp * .42) * (.82 + .3 * pile.b), felt * .95);
  #ifdef FLOW
  c = mix(c, vec3(.9, .95, 1.) * (uKeyColor * .33 * bright + uFillUp * .5) * (.8 + .35 * pile.b), wool * .92);
  #endif
  c += vec3(.5, .62, .7) * smoothstep(.02, .13, crest) * bright;
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Metres before the camera where the water ends. The haze and the woods hide its end there. */
const LAST = 105;
export type Water = { root: Mesh; /** x, z, age and power of each ring. */ rings: { value: Vector4[] }; ripple(x: number, z: number, power: number): void; frame(dt: number, camera: PerspectiveCamera): void; /** Metres per second of the stream at a place, in the axes of the rules. Null on still water. */ stream(x: number, z: number): [number, number] | null; dispose(): void };
export function createWater(level: Level, land: Land, light: Light, lay: Lay, stones: Stone[], quality: Quality): Water {
  const line = land.outlines[0], xs = line.map((p) => p.x), zs = line.map((p) => p.z), step = quality !== "high" ? 0.95 : lay.flow ? 0.68 : 0.62, x0 = Math.min(...xs) - step, z0 = Math.min(...zs) - step, w = Math.ceil((Math.max(...xs) + step - x0) / step) + 1, h = Math.ceil((Math.max(...zs) + step - z0) / step) + 1;
  const shore = new Float32Array(w * h), p: number[] = [], s: number[] = [], along: number[] = [], way: number[] = [], stone: number[] = [], index: number[] = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) shore[j * w + i] = land.shore(x0 + i * step, z0 + j * step);
  const flow = lay.flow ? streamOn(level, land, { x0, z0, step, w, h, shore }) : null;
  // Points beside a stone exist once more for it, so that every triangle knows one stone or none.
  const near = (x: number, z: number) => stones.findIndex((o) => Math.hypot(o.x - x, o.z - z) < BEND * o.r + step * 0.75), known = stones.map(() => new Map<number, number>()), free = new Map<number, number>();
  const point = (k: number, by: number): number => {
    const ids = by < 0 ? free : known[by], old = ids.get(k); if (old !== undefined) return old; const i = k % w, j = Math.floor(k / w), x = x0 + i * step, z = z0 + j * step; ids.set(k, s.length);
    // Corners of the net that lie on land go below the sand.
    p.push(x, -0.4 * Math.max(0, shore[k] - 0.05), -z); s.push(shore[k]); along.push(shore[k] > -2.5 ? land.along(x, z) : 0);
    if (flow) {
      const a = flow.across, l = i ? k - 1 : k, r = i < w - 1 ? k + 1 : k, u = j ? k - w : k, d = j < h - 1 ? k + w : k, ax = (a[r] - a[l]) / ((r - l) * step), az = (a[d] - a[u]) / (((d - u) / w) * step), fast = Math.min(2, Math.hypot(ax, az)), size = Math.hypot(ax, az) || 1;
      // Down the river is a quarter turn from the direction across it.
      way.push(a[k], flow.along[k], ((-az / size) || 0) * Math.max(0.2, fast), -(ax / size || 0) * Math.max(0.2, fast)); if (by < 0) stone.push(0, 0, 0); else stone.push(stones[by].x, -stones[by].z, stones[by].r);
    }
    return s.length - 1;
  };
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const k = j * w + i, q = [k, k + 1, k + w, k + w + 1]; if (!q.some((c) => shore[c] < 0.1)) continue;
    const by = flow && stones.length ? near(x0 + (i + 0.5) * step, z0 + (j + 0.5) * step) : -1, [a, b, c, d] = q.map((c) => point(c, by)); index.push(a, b, c, b, d, c);
  }
  const g = new BufferGeometry(), put = (name: string, list: number[], size: number) => g.setAttribute(name, new BufferAttribute(new Float32Array(list), size)); put("position", p, 3); put("aShore", s, 1); put("aAlong", along, 1); if (flow) { put("aFlow", way, 4); put("aStone", stone, 3); } const ahead = sortAhead(g, index, p, LAST);
  const rings = Array.from({ length: RINGS }, () => new Vector4(0, 0, 0, 0)); let next = 0;
  const hill = light.greens[2].map((c) => c * 1.5);
  const m = new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: { ...(quality !== "low" && { MOVING: 1 }), ...(flow && { FLOW: 1 }) }, uniforms: { ...look, ...fallen, uRing: { value: rings }, uPace: { value: lay.flow }, uFoot: { value: land.falls ? new Vector3(land.falls.x - land.falls.nx * 0.5, -land.falls.z + land.falls.nz * 0.5, 1) : new Vector3() }, uHill: { value: new Vector3(...hill) } } });
  const root = new Mesh(g, m); root.name = "water"; root.frustumCulled = false;
  return {
    root, rings: { value: rings },
    stream(x, z) {
      if (!flow) return null; const a = flow.across, i = Math.max(1, Math.min(w - 2, Math.round((x - x0) / step))), k = Math.max(1, Math.min(h - 2, Math.round((z - z0) / step))) * w + i;
      return [(-(a[k + w] - a[k - w]) / (2 * step)) * lay.flow, ((a[k + 1] - a[k - 1]) / (2 * step)) * lay.flow];
    },
    ripple(x, z, power) { rings[next].set(x, -z, 0, power); next = (next + 1) % RINGS; },
    frame(dt, camera) { ahead.frame(camera); for (const r of rings) if (r.w > 0) { r.z += dt; r.y -= lay.flow * dt; if (r.z > 3) r.w = 0; } },
    dispose() { g.dispose(); m.dispose(); },
  };
}
