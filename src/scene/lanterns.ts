/** Lanterns of ribbed felt: on bent poles beside the way, and some that float up into the evening. Their light is warm and breathes. Two draw calls: the toys and their glow. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, Mesh, MeshLambertMaterial, ShaderMaterial, type PerspectiveCamera } from "three";
import type { Level } from "../sim/types.ts";
import { sortAhead } from "./ahead.ts";
import { mix, random } from "./random.ts";
import { SHADE, finish, look } from "./shade.ts";
import type { Land } from "./terrain.ts";

const SHADES = [0xffa53a, 0xff7a3c, 0xffc457, 0xff6f73], WOOD = 0x6b4131;
/** Metres. Farther away a lantern is a speck in the haze, and on a long way they would all be drawn. */
const FAR = 140;
export type Lanterns = { root: Group; frame(camera: PerspectiveCamera): void; dispose(): void };
export function createLanterns(level: Level, land: Land, every: number, seed: number, amount: number): Lanterns {
  const rnd = random(seed * 29 + 2), p: number[] = [], c: number[] = [], own: number[] = [], index: number[] = [], gp: number[] = [], gc: number[] = [], gu: number[] = [], gi: number[] = [], ink = new Color();
  // own: 1 for glowing cloth, number for its beat, and how high it swims.
  let beat = 0, swim = 0;
  const point = (x: number, y: number, z: number, k: number, hot: number) => { p.push(x, y, -z); c.push(ink.r * k, ink.g * k, ink.b * k); own.push(hot, beat, swim); return p.length / 3 - 1; };
  // A long way of the rush has other lights too: fewer lanterns there, and lighter forms.
  const rush = !!level.sections; if (rush) { every *= 1.5; amount *= 0.55; }
  function lantern(x: number, y: number, z: number, r: number): void {
    beat = rnd(); const n = rush ? 12 : 16, rows: [number, number][] = [[0.34, -0.98], [0.78, -0.72], [1, -0.1], [0.88, 0.5], [0.42, 0.92]]; ink.setHex(SHADES[Math.floor(rnd() * 4)]); const first = p.length / 3;
    for (const [w, h] of rows) for (let i = 0; i <= n; i++) { const a = (i / n) * 6.2832, k = r * w * (i % 2 ? 0.9 : 1.04); point(x + Math.sin(a) * k, y + h * r * 1.05, z + Math.cos(a) * k, i % 2 ? 0.55 : 1.1, 1); }
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < n; i++) { const o = first + j * (n + 1) + i; index.push(o, o + 1, o + n + 1, o + 1, o + n + 2, o + n + 1); }
    ink.setHex(WOOD); for (const [h, w] of [[-1.04, 0.42], [0.96, 0.5]]) { const mid = point(x, y + (h + 0.12) * r * 1.05, z, 1.2, 0); let last = -1; for (let i = 0; i <= 8; i++) { const a = (i / 8) * 6.2832, o = point(x + Math.sin(a) * r * w, y + (h - 0.06) * r * 1.05, z + Math.cos(a) * r * w, 0.9, 0); if (last >= 0) index.push(mid, last, o); last = o; } }
    ink.setHex(0xff9a3c); const o = gp.length / 3; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { gp.push(x, y, -z); gc.push(u * r * 4.4, v * r * 4.4, beat, swim); gu.push(u, v, 1); } gi.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const free = (x: number, z: number) => level.vines.every((v) => Math.hypot(v.anchor.x - x, v.anchor.z - z) > 2.6 && v.next.every((n) => { const b = level.vines[n].anchor, a = v.anchor, ex = b.x - a.x, ez = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1))); return Math.hypot(x - a.x - ex * t, z - a.z - ez * t) > 2.4; }))
    && level.hazards.every((h) => Math.hypot(h.from.x - x, h.from.z - z) > 3 && Math.hypot(h.to.x - x, h.to.z - z) > 3) && level.blockers.every((b) => Math.hypot(b.pos.x - x, b.pos.z - z) > Math.hypot(b.size.x, b.size.z) / 2 + 0.8);
  const { z0, z1 } = land.box; let side = 1;
  for (let z = z0 + 24; z < z1 - 62; z += every * mix(0.4, 0.65, rnd())) {
    side = -side; let x = land.middle(z); while (land.shore(x, z) < 1.15 && Math.abs(x - land.middle(z)) < 30) x += side * 0.3; if (land.shore(x, z) < 1 || !free(x, z)) continue;
    // A pole that bends over toward the water, so the light hangs above the edge.
    const y = land.height(x, z) - 0.1, tall = mix(2.1, 2.9, rnd()); ink.setHex(WOOD); beat = 0; swim = 0; let last: number[] = [];
    for (const [t, out] of [[0, 0], [0.55, 0.02], [0.82, 0.14], [0.97, 0.42], [1, 0.8]]) { const row = [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * 6.2832, r = 0.075; return point(x - side * (out - Math.cos(a) * r * (1 - out)), y + t * tall + Math.cos(a) * r * out, z + Math.sin(a) * r, 0.8 + 0.3 * t, 0); }); if (last.length) for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; index.push(last[i], last[j], row[i], last[j], row[j], row[i]); } last = row; }
    lantern(x - side * 0.8, y + tall - 0.5, z, 0.33);
    // Its light lies on the cloth below, and follows the shape of the land.
    const o = gp.length / 3, n = rush ? 4 : 6, wide = 2.7, mx = x - side * 0.45; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1, v = (j / n) * 2 - 1, px = mx + u * wide, pz = z + v * wide; gp.push(px, Math.max(land.height(px, pz), 0) + 0.1, -pz); gc.push(0, 0, beat, 0); gu.push(u, v, 2.1); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = o + j * (n + 1) + i; gi.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); }
  }
  for (let i = 0, n = Math.round(((z1 - z0) / 9) * amount); i < n; i++) { const z = mix(z0 + 20, z1 - 30, rnd()), s = rnd() < 0.5 ? -1 : 1; swim = 1; lantern(land.middle(z) + s * mix(9, 26, rnd()), mix(6, 13, rnd()), z, mix(0.38, 0.6, rnd())); }
  const g = new BufferGeometry(); for (const [name, list, size] of [["position", p, 3], ["color", c, 3], ["aOwn", own, 3]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(list), size)); const ahead = sortAhead(g, index, p, FAR, 0, Infinity); g.computeVertexNormals();
  const move = "transformed.y += aOwn.z * .5 * sin(uTime * .35 + aOwn.y * 40.); transformed.x += (.04 + .4 * aOwn.z) * sin(uTime * (.9 - .6 * aOwn.z) + aOwn.y * 30.) * step(.01, aOwn.y);";
  const m = finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "felt", near: true, extra: { name: "lantern", change(x) {
    x.vertexShader = x.vertexShader.replace("void main() {", "attribute vec3 aOwn; varying vec2 vHot;\nvoid main() { vHot = aOwn.xy;").replace("#include <begin_vertex>", `#include <begin_vertex>\n${move}`);
    x.fragmentShader = x.fragmentShader.replace("void main() {", "varying vec2 vHot;\nvoid main() {").replace("//@done", "outgoingLight = mix(outgoingLight, albedo * (.3 + 1.05 * face * face) * (.75 + .35 * smoothstep(-.6, .5, wN.y * -1.)) * (.92 + .08 * sin(uTime * 2.3 + vHot.y * 40.)) + vec3(.3, .13, .02) * face * face * face, vHot.x);\n//@done");
  } } });
  const h = new BufferGeometry(); h.setAttribute("position", new BufferAttribute(new Float32Array(gp), 3)); h.setAttribute("aForm", new BufferAttribute(new Float32Array(gc), 4)); h.setAttribute("aDisc", new BufferAttribute(new Float32Array(gu), 3)); const glows = sortAhead(h, gi, gp, FAR, 0, Infinity);
  const halo = new ShaderMaterial({
    transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms: { ...look },
    vertexShader: `${SHADE} attribute vec4 aForm; attribute vec3 aDisc; varying vec2 vP; varying vec3 vW; varying float vK;
      void main() { vec3 transformed = position; vec3 aOwn = vec3(1., aForm.zw); if (aDisc.z < 2.) { ${move} } vP = aDisc.xy; vK = aDisc.z * (.9 + .1 * sin(uTime * 2.3 + aForm.z * 40.)); vec4 v = viewMatrix * vec4(transformed, 1.); vW = transformed; v.xy += aForm.xy; v.z += aDisc.z < 2. ? .5 : .12; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE} varying vec2 vP; varying vec3 vW; varying float vK;
      void main() { float k = max(1. - length(vP), 0.); gl_FragColor = vec4(vec3(1., .42, .1) * k * k * .3 * vK * (1. - .7 * hazeAt(vW)), 1.); }`,
  });
  const root = new Group(), toys = new Mesh(g, m), glow = new Mesh(h, halo); toys.frustumCulled = glow.frustumCulled = false; glow.renderOrder = 3; root.name = "lanterns"; root.add(toys, glow);
  return { root, frame(camera) { ahead.frame(camera); glows.frame(camera); }, dispose() { g.dispose(); m.dispose(); h.dispose(); halo.dispose(); } };
}
