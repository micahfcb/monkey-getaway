/** The pond: one sheet of quilted satin. It breathes in slow waves, dents and rings when something touches it, and mirrors the sky. */
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Vector3, Vector4 } from "three";
import type { Quality } from "../sim/types.ts";
import { FALLEN, fallen } from "./fall.ts";
import { SHADE, look } from "./shade.ts";
import type { Light } from "./places/light.ts";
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
void main() {
  vW = position; vShore = aShore; vAlong = aAlong; float calm = smoothstep(0., 2.5, -aShore);
  vW.y = swell(vW.xz, calm);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
}`;
const FRAGMENT = /* glsl */ `
#define SHADE_FRAGMENT
${SHADE}
${FALLEN}
${WAVES}
uniform sampler2D uFibre; uniform vec3 uShallow, uDeep, uHill; varying vec3 vW; varying float vShore, vAlong;
void main() {
  vec3 view = cameraPosition - vW; float far = length(view); view /= far;
  // Slow swell under the cloth. It lets the sheen wander.
  vec2 p = vW.xz, tilt = vec2(cos(p.x * .8 + uTime * .7) * .06 + cos(p.x * .47 - p.y * .72 + uTime * .42) * .11, cos(p.y * 1.1 - uTime * .55 + p.x * .4) * .06 + sin(p.x * .54 + p.y * .81 - uTime * .36) * .13);
  float crest = 0.;
  for (int i = 0; i < ${RINGS}; i++) if (uRing[i].w > 0.) { vec3 r = ring(p, uRing[i]); tilt -= r.yz * .55; crest += max(r.x, 0.); }
  // Quilting: diamonds, sewn with a light thread. The satin is pulled in at each seam and wrinkles there.
  const mat2 turn = mat2(.7071, .7071, -.7071, .7071); vec2 q = turn * (p + tilt * .5) / 1.05, cell = floor(q), f = q - cell - .5, d = (.5 - abs(f)) * 1.05;
  float blurry = max(fwidth(q.x), fwidth(q.y)) * 1.05, crisp = 1. - smoothstep(.05, .5, blurry), seam = min(d.x, d.y), run = (d.x < d.y ? f.y : f.x) * 1.05;
  vec2 f5 = f * f; f5 = f * f5 * f5 * 32.;
  vec2 puff = f * .30 + f5 * .42; puff *= vec2(1. - .5 * f.y * f.y * 4., 1. - .5 * f.x * f.x * 4.);
  float gather = exp(-seam * 6.5); vec4 pile = texture2D(uFibre, q * 1.1);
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
  c += uKeyColor * (pow(h, 14.) * .11 + pow(h, 60.) * .24) * bright;
  // Foam is a trim of white felt: round scallops with a sewn line, and a soft shade below its edge. It slides in and out a little.
  float bow = abs(sin(vAlong * 5.)), out1 = .16 + .13 * sqrt(bow) + .035 * sin(uTime * .8 + vAlong * .35), soft = max(fwidth(vShore), .012), near = 1. - smoothstep(.1, .3, soft);
  float trim = -vShore - mix(.25, out1, near), felt = 1. - smoothstep(-soft, soft, trim);
  c *= 1. - .42 * (1. - felt) * (1. - smoothstep(0., .16, trim)) * near;
  float sewn = (1. - smoothstep(.012, .012 + soft, abs(-vShore - .13))) * smoothstep(0., .3, sin(vAlong * 30.)) * near * near;
  vec3 white = mix(vec3(.84, .92, 1.), vec3(.35, .66, .95), sewn * .8) * (.9 + .1 * smoothstep(0., -.1, trim));
  c = mix(c, white * (uKeyColor * .33 * bright + uFillUp * .42) * (.82 + .3 * pile.b), felt * .95);
  c += vec3(.5, .62, .7) * smoothstep(.02, .13, crest) * bright;
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export type Water = { root: Mesh; /** x, z, age and power of each ring. */ rings: { value: Vector4[] }; ripple(x: number, z: number, power: number): void; frame(dt: number): void; dispose(): void };
export function createWater(land: Land, light: Light, quality: Quality): Water {
  const line = land.outlines[0], xs = line.map((p) => p.x), zs = line.map((p) => p.z), step = quality === "low" ? 0.8 : 0.55, x0 = Math.min(...xs) - 0.5, z0 = Math.min(...zs) - 0.5, w = Math.ceil((Math.max(...xs) + 0.5 - x0) / step) + 1, h = Math.ceil((Math.max(...zs) + 0.5 - z0) / step) + 1;
  const shore = new Float32Array(w * h), id = new Int32Array(w * h).fill(-1), p: number[] = [], s: number[] = [], along: number[] = [], index: number[] = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) shore[j * w + i] = land.shore(x0 + i * step, z0 + j * step);
  const point = (k: number) => { if (id[k] < 0) { id[k] = s.length; p.push(x0 + (k % w) * step, 0, -(z0 + Math.floor(k / w) * step)); s.push(shore[k]); along.push(shore[k] > -2.5 ? land.along(x0 + (k % w) * step, z0 + Math.floor(k / w) * step) : 0); } return id[k]; };
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const k = j * w + i, q = [k, k + 1, k + w, k + w + 1]; if (q.some((c) => shore[c] < 0.1)) { const [a, b, c, d] = q.map(point); index.push(a, b, c, b, d, c); } }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("aShore", new BufferAttribute(new Float32Array(s), 1)); g.setAttribute("aAlong", new BufferAttribute(new Float32Array(along), 1)); g.setIndex(index); g.computeBoundingSphere();
  const rings = Array.from({ length: RINGS }, () => new Vector4()); let next = 0;
  const hill = light.greens[2].map((c) => c * 1.5);
  const m = new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: quality === "low" ? {} : { MOVING: 1 }, uniforms: { ...look, ...fallen, uRing: { value: rings }, uShallow: { value: new Vector3(...light.shallow) }, uDeep: { value: new Vector3(...light.deep) }, uHill: { value: new Vector3(...hill) } } });
  const root = new Mesh(g, m); root.name = "water";
  return {
    root, rings: { value: rings },
    ripple(x, z, power) { rings[next].set(x, -z, 0, power); next = (next + 1) % RINGS; },
    frame(dt) { for (const r of rings) if (r.w > 0) { r.z += dt; if (r.z > 3) r.w = 0; } },
    dispose() { g.dispose(); m.dispose(); },
  };
}
