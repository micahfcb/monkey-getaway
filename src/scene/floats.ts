/** What drifts on the water: felt water lilies, petals and leaves. In a stream the leaves swim down a few metres, sink, and come again. They ride the same waves and rings as the satin. One mesh, one draw call. */
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, MeshLambertMaterial, type PerspectiveCamera } from "three";
import { sortAhead } from "./ahead.ts";
import { random } from "./random.ts";
import { finish } from "./shade.ts";
import type { Lay } from "./places/lay.ts";
import type { Stone } from "./stream.ts";
import type { Land } from "./terrain.ts";
import { SWELL, tide, type Water } from "./water.ts";

const PINK = [0xe87a9c, 0xee9ab2, 0xf6dcdf], GOLD = 0xf3c04a, PAD = 0x3f7f3a;
export function createFloats(land: Land, water: Water, lay: Lay, stones: Stone[], seed: number, amount: number): { root: Mesh; dispose(): void } {
  const rnd = random(seed * 7 + 3), p: number[] = [], n: number[] = [], c: number[] = [], spot: number[] = [], trip: number[] = [], index: number[] = [], ink = new Color();
  let at = [0, 0, 0, 1], go = [0, 0, 0];
  const point = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => { p.push(x, y, z); n.push(nx, ny, nz); c.push(ink.r, ink.g, ink.b); spot.push(...at); trip.push(...go); return p.length / 3 - 1; };
  /** A cupped petal from the middle outward: `a` its direction, `lift` how far the tip stands up. */
  function petal(a: number, from: number, long: number, wide: number, lift: number, color: number): void {
    ink.setHex(color); const s = Math.sin(a), k = Math.cos(a), rows = [[0, 0.35], [0.45, 1], [0.8, 0.78], [1, 0.12]], first = p.length / 3, slope = lift / long;
    for (const [t, w] of rows) for (const side of [-1, 0, 1]) { const o = from + t * long, x = side * w * wide * 0.5, y = 0.03 + lift * t * t + (side ? 0.16 * wide * w : 0); point(s * o + k * x, y, k * o - s * x, -s * slope * t - k * side * 0.4, 1, -k * slope * t + s * side * 0.4); }
    for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) { const o = first + r * 3 + q; index.push(o, o + 3, o + 1, o + 1, o + 3, o + 4); }
  }
  function lily(size: number): void {
    const turn = rnd() * 6.28, sides = 14; ink.setHex(PAD); const mid = point(0, 0.02, 0, 0, 1, 0); let last = -1;
    for (let i = 0; i <= sides; i++) { const a = turn + 0.25 + (i / sides) * 5.8, r = size * (1.15 + 0.05 * Math.sin(i * 2.1)), o = point(Math.sin(a) * r, 0.045, Math.cos(a) * r, Math.sin(a) * -0.25, 1, Math.cos(a) * -0.25); if (last >= 0) index.push(mid, last, o); last = o; }
    for (let i = 0; i < 8; i++) petal(turn + i * 0.785, size * 0.1, size * 0.74, size * 0.46, size * 0.26, PINK[0]);
    for (let i = 0; i < 6; i++) petal(turn + 0.4 + i * 1.047, size * 0.06, size * 0.5, size * 0.36, size * 0.44, PINK[2]);
    ink.setHex(GOLD); const top = point(0, size * 0.4, 0, 0, 1, 0); last = -1;
    for (let i = 0; i <= 8; i++) { const a = i * 0.785, o = point(Math.sin(a) * size * 0.17, size * 0.24, Math.cos(a) * size * 0.17, Math.sin(a), 0.5, Math.cos(a)); if (last >= 0) index.push(top, last, o); last = o; }
  }
  /** The way of a leaf: metres, and trips per second. False when a stone or the bank is in it. */
  function swims(x: number, z: number): boolean {
    const s = water.stream(x, z); if (!s) return true; const fast = Math.hypot(s[0], s[1]); if (fast < 0.2) return false; const half = 3, dx = (s[0] / fast) * half, dz = (s[1] / fast) * half; go = [dx * 2, -dz * 2, fast / (half * 2)];
    for (let t = -1; t <= 1; t += 0.25) { const a = x + dx * t, b = z + dz * t; if (land.shore(a, b) > -0.5 || stones.some((o) => Math.hypot(o.x - a, o.z - b) < o.r + 0.4)) return false; } return true;
  }
  // Drifts: a lily or two with petals and leaves around them, and quiet water between.
  const { x0, x1, z0, z1 } = land.box, drifts: { x: number; z: number }[] = [];
  for (let tries = 0; tries < 2600 && drifts.length < 34; tries++) {
    const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0), d = land.shore(x, z); if (d > -1.2 || drifts.some((o) => Math.hypot(o.x - x, o.z - z) < 4.6)) continue; drifts.push({ x, z });
    const place = (far: number): boolean => { const a = rnd() * 6.28, r = far * Math.sqrt(rnd()), px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r, s = land.shore(px, pz); at = [px, -pz, rnd(), Math.min(1, -s / 2.5)]; return s < -0.6 && swims(px, pz); };
    if (rnd() < lay.floats.lilies && place(0.3)) lily(0.34 + rnd() * 0.16);
    if (lay.floats.leaves.length) for (let i = Math.round((3 + rnd() * 5) * (0.5 + 0.5 * amount)); i > 0; i--) if (place(2.4)) { const leaf = rnd() < 0.42, l = leaf ? 0.3 : 0.2; petal(rnd() * 6.28, -l / 2, l * (0.8 + rnd() * 0.5), l * (leaf ? 0.5 : 0.8), 0.05, (leaf || lay.flow ? lay.floats.leaves : PINK)[Math.floor(rnd() * 3)]); }
  }
  const g = new BufferGeometry(), put = (name: string, list: number[], size: number) => g.setAttribute(name, new BufferAttribute(new Float32Array(list), size));
  put("position", p, 3); put("normal", n, 3); put("color", c, 3); put("aSpot", spot, 4); if (lay.flow) put("aTrip", trip, 3); 
  // Only what swims before the camera is drawn.
  const place = new Float32Array((spot.length / 4) * 3); for (let i = 0; i < spot.length / 4; i++) place[i * 3 + 2] = spot[i * 4 + 1]; const ahead = sortAhead(g, index, place, 64);
  const skin = finish(new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }), { kind: "felt", extra: { name: lay.flow ? "leaves" : "floats", change(s) {
    s.uniforms.uRing = water.rings; Object.assign(s.uniforms, tide);
    s.vertexShader = s.vertexShader.replace("void main() {", `${SWELL}\nattribute vec4 aSpot; ${lay.flow ? "attribute vec3 aTrip;" : ""}\nvoid main() {`).replace("#include <begin_vertex>", `
      vec2 on = aSpot.xy + vec2(sin(uTime * .21 + aSpot.z * 40.), cos(uTime * .17 + aSpot.z * 60.)) * .22 * aSpot.w; ${lay.flow ? "float trip = fract(uTime * aTrip.z + aSpot.z), sunk = smoothstep(0., .07, trip) * smoothstep(1., .93, trip); on += aTrip.xy * (trip - .5);" : "const float sunk = 1.;"} float spin = .5 * sin(uTime * .15 + aSpot.z * 30.), cs = cos(spin), sn = sin(spin);
      vec3 transformed = vec3(on.x + (position.x * cs - position.z * sn) * sunk, position.y - .1 * (1. - sunk), on.y + (position.x * sn + position.z * cs) * sunk); transformed.y += swell(transformed.xz, aSpot.w) + .02;`);
  } } });
  const root = new Mesh(g, skin); root.frustumCulled = false; root.name = "floats"; root.onBeforeRender = (_r, _s, camera) => ahead.frame(camera as PerspectiveCamera);
  return { root, dispose() { g.dispose(); skin.dispose(); } };
}
