/** Boulders: stuffed gray cloth with two sewn seams, wet at the foot and with a cap of moss. They part the stream and hold the waterfall. One mesh, one draw call. */
import { BufferAttribute, BufferGeometry, IcosahedronGeometry, Mesh, MeshLambertMaterial, type PerspectiveCamera } from "three";
import type { Quality } from "../sim/types.ts";
import { sortAhead } from "./ahead.ts";
import { SHADE_STILL } from "./kit.ts";
import { mix, random } from "./random.ts";
import type { Placement } from "./parts.ts";
import { finish } from "./shade.ts";
import type { Stone } from "./stream.ts";
import type { Land } from "./terrain.ts";

export type Rocks = { root: Mesh; frame(camera: PerspectiveCamera): void; dispose(): void };
export function createRocks(land: Land, stones: Stone[], loose: Placement[], seed: number, quality: Quality): Rocks | null {
  const list = stones.map((o) => ({ x: o.x, y: 0, z: o.z, r: o.r })), f = land.falls, rnd = random(seed * 11 + 5);
  if (f) for (const side of [-1, 1]) for (const [aside, into, r] of [[2.05, 0.1, 0.95], [2.0, 1.5, 1.2], [3.35, 0.55, 0.66], [1.5, 2.9, 0.75]]) { const a = aside * side * mix(0.95, 1.08, rnd()), x = f.x + f.nx * into + f.nz * a, z = f.z + f.nz * into - f.nx * a; list.push({ x, y: Math.max(0, land.height(x, z) - r * 0.35), z, r: r * mix(0.9, 1.12, rnd()) }); }
  for (const o of loose) if (o.kind === "stone") list.push({ x: o.x, y: o.y - 0.05, z: o.z, r: 0.34 * o.size });
  if (!list.length) return null; const p: number[] = [], own: number[] = [], index: number[] = [];
  /** A round ball with shared corners, in three grades. Small stones take a rough one. */
  const balls = (quality === "low" ? [1, 1, 2] : quality === "middle" ? [1, 2, 2] : [1, 2, 3]).map((grade) => {
    const ball = new IcosahedronGeometry(1, grade), at = ball.getAttribute("position"), known = new Map<string, number>(), shape: [number, number, number][] = [], faces: number[] = [];
    for (let i = 0; i < at.count; i++) { const key = `${at.getX(i).toFixed(3)} ${at.getY(i).toFixed(3)} ${at.getZ(i).toFixed(3)}`; let k = known.get(key); if (k === undefined) { k = shape.length; known.set(key, k); shape.push([at.getX(i), at.getY(i), at.getZ(i)]); } faces.push(k); }
    ball.dispose(); return { shape, faces };
  });
  for (const o of list) {
    const { shape, faces } = balls[o.r < 0.36 ? 0 : o.r < 0.7 ? 1 : 2], first = p.length / 3, turn = rnd() * 6.283, c = Math.cos(turn), s = Math.sin(turn), wide = mix(0.95, 1.25, rnd()), deep = mix(0.85, 1.05, rnd()), high = mix(0.7, 0.95, rnd()), a = rnd() * 9, tone = rnd();
    for (const [x, y, z] of shape) {
      // Uneven like a filled bag: flat above, some broad bumps, and pulled in at the seams.
      const seam = Math.exp(-(x * x) * 90) + Math.exp(-((y - 0.1 - 0.15 * x) ** 2) * 90) * 0.7, r = o.r * (1 + 0.13 * Math.sin(x * 2.6 + a) * Math.cos(z * 2.2 - a) + 0.08 * Math.sin(y * 4 + a * 2 + z * 3) - 0.07 * seam), px = x * r * wide, pz = z * r * deep;
      p.push(o.x + px * c + pz * s, o.y + (y > 0 ? y - 0.18 * y * y : y * 0.75) * r * high * 1.15 + o.r * 0.12, -o.z + pz * c - px * s); own.push(x, y, z, tone);
    }
    for (const k of faces) index.push(first + k);
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("aOwn", new BufferAttribute(new Float32Array(own), 4)); const ahead = sortAhead(g, index, p, 75); g.computeVertexNormals();
  const m = finish(new MeshLambertMaterial(), { kind: "felt", near: true, extra: { name: "rock", change(x) {
    x.vertexShader = x.vertexShader.replace("void main() {", "attribute vec4 aOwn; varying vec4 vOwn;\nvoid main() { vOwn = aOwn;");
    x.fragmentShader = x.fragmentShader.replace("void main() {", "varying vec4 vOwn; uniform vec3 uGreen[5];\nvoid main() {").replace("//@surface", `
      vec4 pile = texture2D(uFibre, (abs(wN.y) > .6 ? vW.xz : vW.xy + vW.z) * 1.3); vec3 o = normalize(vOwn.xyz); wN = normalize(wN + (pile.rgr - .5) * .45);
      float a = abs(o.x), b = abs(o.y - .1 - .15 * o.x), line = min(a, b), soft = max(fwidth(line), .004), far = 1. - smoothstep(.02, .07, soft);
      albedo = mix(vec3(.23, .21, .25), vec3(.36, .31, .29), vOwn.w) * (.72 + .5 * pile.b);
      float moss = smoothstep(.35, .62, wN.y + .5 * o.y - .35 + .2 * sin(o.x * 5. + vOwn.w * 20.) * sin(o.z * 4.)); albedo = mix(albedo, .68 * mix(uGreen[2], uGreen[1], pile.a) * (.7 + .5 * pile.b), moss);
      albedo *= 1. - .5 * exp(-line * 26.) * far; float sewn = (1. - smoothstep(.016, .016 + soft, line)) * smoothstep(0., .25, sin((a < b ? atan(o.y, o.z) : atan(o.x, o.z)) * 26.)); albedo = mix(albedo, vec3(.72, .64, .5), sewn * far);
      albedo *= mix(.38, 1., smoothstep(.02, .2, vW.y + .05 * sin(vOwn.x * 9.)));`);
  } } });
  const root = new Mesh(g, m); root.name = "rocks"; root.layers.enable(SHADE_STILL); root.frustumCulled = false;
  return { root, frame: ahead.frame, dispose() { g.dispose(); m.dispose(); } };
}
