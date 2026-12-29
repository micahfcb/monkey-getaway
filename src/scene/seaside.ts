/** What the sea leaves on its beaches: starfish and scallop shells of felt on the sand, and reefs of coral between boulders beside the way. One mesh, one draw call. */
import { BufferAttribute, BufferGeometry, Color, Mesh, MeshLambertMaterial, type PerspectiveCamera } from "three";
import type { Level } from "../sim/types.ts";
import { sortAhead } from "./ahead.ts";
import { SHADE_STILL } from "./kit.ts";
import type { Lay } from "./places/lay.ts";
import { mix, random } from "./random.ts";
import { finish } from "./shade.ts";
import type { Stone } from "./stream.ts";
import type { Land } from "./terrain.ts";

/** Boulders of the reefs: small groups in the open water, never where somebody flies, drives or looks along. */
export function reefsOf(level: Level, land: Land, lay: Lay): Stone[] {
  const out: Stone[] = [], rnd = random(level.seed * 19 + 4); if (!lay.sea) return out;
  const ways = [...level.vines.flatMap((v) => v.next.map((n) => [v.anchor, level.vines[n].anchor, 4.6] as const)), ...level.hazards.map((h) => [h.from, h.to, 3.4] as const)], zs = level.shore.map((p) => p.z), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const clear = (x: number, z: number, r: number) => land.shore(x, z) < -1 - r && ways.every(([a, b, room]) => { const ex = b.x - a.x, ez = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1))); return Math.hypot(x - a.x - ex * t, z - a.z - ez * t) > room + r; }) && !(level.arena && Math.hypot(x - level.arena.center.x, z - level.arena.center.z) < 15);
  for (let z = z0 + 12, side = 1; z < z1 - 8; z += mix(11, 18, rnd()) / lay.sea.reef, side = rnd() < 0.7 ? -side : side) for (let tries = 0; tries < 6; tries++) {
    const x = land.middle(z) + side * mix(6.5, 13, rnd()); if (!clear(x, z, 1)) continue;
    for (let i = 0, n = 2 + Math.floor(rnd() * 3); i < n; i++) { const a = rnd() * 6.283, far = i ? 1.2 + rnd() * 0.9 : 0, r = i ? mix(0.45, 0.85, rnd()) : mix(0.95, 1.4, rnd()), px = x + Math.sin(a) * far, pz = z + Math.cos(a) * far; if (clear(px, pz, r)) out.push({ x: px, z: pz, r }); }
    break;
  }
  return out;
}

const STARS = [0xe2622c, 0xe8486e, 0xf0a23a, 0x9a5bd0], SHELLS = [0xf6d9c4, 0xf2a08c, 0xfbeedd, 0xcfa6e6], CORALS = [0xc9604f, 0xd98a45, 0x7a63b8, 0x3d9c94];
export type Seaside = { root: Mesh; frame(camera: PerspectiveCamera): void; dispose(): void };
export function createSeaside(level: Level, land: Land, reefs: Stone[], seed: number, amount: number): Seaside {
  const p: number[] = [], c: number[] = [], index: number[] = [], rnd = random(seed * 23 + 8), ink = new Color();
  let ox = 0, oy = 0, oz = 0, cs = 1, sn = 0, tx = 0, tz = 0;
  /** Puts the tool at a place on the ground, turned and leaning with it. Axes of the rules. */
  const go = (x: number, z: number, y: number, lean: boolean) => { const a = rnd() * 6.283; ox = x; oy = y; oz = z; cs = Math.cos(a); sn = Math.sin(a); tx = lean ? (land.height(x + 0.3, z) - land.height(x - 0.3, z)) / 0.6 : 0; tz = lean ? (land.height(x, z + 0.3) - land.height(x, z - 0.3)) / 0.6 : 0; };
  const point = (x: number, y: number, z: number, light = 1): number => { const u = x * cs + z * sn, v = z * cs - x * sn; p.push(ox + u, oy + y + u * tx + v * tz, -(oz + v)); c.push(ink.r * light, ink.g * light, ink.b * light); return p.length / 3 - 1; };
  function star(size: number): void {
    ink.setHex(STARS[Math.floor(rnd() * 4)]); const mid = point(0, size * 0.34, 0, 1.25), n = 20; let last: number[] = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 6.2832, arm = Math.pow(0.5 + 0.5 * Math.cos(a * 5), 1.5), r = size * (0.36 + 0.64 * arm), row = [0.45, 0.82, 1].map((k, j) => point(Math.sin(a) * r * k, size * [0.27, 0.16, -0.05][j] * (0.75 + 0.4 * arm), Math.cos(a) * r * k, j === 0 && i % 4 === 0 ? 1.7 : 1 - j * 0.12));
      if (i) { index.push(mid, last[0], row[0]); for (let j = 0; j < 2; j++) index.push(last[j], last[j + 1], row[j], row[j], last[j + 1], row[j + 1]); } last = row;
    }
  }
  function shell(size: number): void {
    ink.setHex(SHELLS[Math.floor(rnd() * 4)]); const n = 12; let last: number[] = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n - 0.5) * 2.5, rib = i % 2, row = [0, 0.4, 0.75, 1].map((k) => { const r = size * k * (1 + 0.06 * rib) * (0.8 + 0.2 * Math.cos(a)); return point(Math.sin(a) * r, size * (0.05 + 0.5 * Math.sin(Math.min(1, k * 1.05) * 2.6) * Math.cos(a * 0.9)) + rib * 0.05 * size * k, Math.cos(a) * r, rib ? 1.12 : 0.78); });
      if (i) for (let j = 0; j < 3; j++) index.push(last[j], last[j + 1], row[j], row[j], last[j + 1], row[j + 1]); last = row;
    }
  }
  /** A branch of stuffed felt with a round, pale tip. It forks. */
  function branch(x: number, y: number, z: number, a: number, lean: number, long: number, thick: number, left: number): void {
    const dx = Math.sin(a) * Math.sin(lean), dy = Math.cos(lean), dz = Math.cos(a) * Math.sin(lean), ux = Math.cos(a), uz = -Math.sin(a), vx = dy * -uz, vy = dx * uz - dz * ux, vz = dy * ux, rows: number[][] = [];
    for (const [t, w, l] of [[0, 1, 0.7], [0.55, 0.86, 0.95], [0.9, 0.95, 1.2], [1.06, 0.55, 1.55]]) rows.push(Array.from({ length: 6 }, (_, i) => { const b = (i / 6) * 6.2832, s = Math.sin(b) * thick * w, k = Math.cos(b) * thick * w; return point(x + dx * long * t + ux * s + vx * k, y + dy * long * t + vy * k, z + dz * long * t + uz * s + vz * k, l); }));
    const tip = point(x + dx * long * 1.14, y + dy * long * 1.14, z + dz * long * 1.14, 1.7);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; index.push(rows[r][i], rows[r][j], rows[r + 1][i], rows[r][j], rows[r + 1][j], rows[r + 1][i]); } for (let i = 0; i < 6; i++) index.push(rows[3][i], rows[3][(i + 1) % 6], tip);
    if (left) for (const s of [-1, 1]) branch(x + dx * long * 0.6, y + dy * long * 0.6, z + dz * long * 0.6, a + s * mix(0.9, 1.6, rnd()), Math.min(1, lean * 0.6 + mix(0.35, 0.6, rnd())), long * 0.66, thick * 0.76, left - 1);
  }
  for (const o of reefs) {
    if (o.r < 0.55 && rnd() < 0.5) continue; ink.setHex(CORALS[Math.floor(rnd() * 4)]); const a = rnd() * 6.283, far = o.r * 1.15; go(o.x + Math.sin(a) * far, o.z + Math.cos(a) * far, -0.5, false);
    for (let i = 0, n = o.r > 0.9 ? 3 : 2; i < n; i++) branch(0, 0, 0, (i / n) * 6.283 + rnd(), mix(0.15, 0.5, rnd()), mix(0.8, 1.15, rnd()) * (0.7 + 0.4 * o.r), 0.2, amount < 0.6 ? 0 : 1);
  }
  const { z0, z1 } = land.box, spots: { x: number; z: number }[] = [], want = Math.round(((z1 - z0) / 3) * amount);
  for (let tries = 0; tries < 6000 && spots.length < want; tries++) {
    const z = mix(z0 + 20, z1 - 50, rnd()), x = land.middle(z) + (rnd() - 0.5) * 40, d = land.shore(x, z); if (d < 0.7 || d > 5.5 || spots.some((o) => Math.hypot(o.x - x, o.z - z) < 0.9) || level.blockers.some((b) => Math.hypot(b.pos.x - x, b.pos.z - z) < Math.hypot(b.size.x, b.size.z) / 2 + 0.4) || Math.hypot(level.goal.x - x, level.goal.z - z) < 2.4) continue;
    spots.push({ x, z }); go(x, z, land.height(x, z) + 0.02, true); if (rnd() < 0.45) star(mix(0.26, 0.46, rnd())); else shell(mix(0.2, 0.36, rnd()));
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(c), 3)); const ahead = sortAhead(g, index, p, 60); g.computeVertexNormals();
  const m = finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), { kind: "felt", near: true, extra: { name: "seaside", change(x) {
    x.fragmentShader = x.fragmentShader.replace("//@surface", "vec4 pile = texture2D(uFibre, (abs(wN.y) > .6 ? vW.xz : vW.xy + vW.z) * 2.2); wN = normalize(wN + (pile.rgr - .5) * .4); albedo *= .74 + .5 * pile.b;");
  } } });
  const root = new Mesh(g, m); root.name = "seaside"; root.frustumCulled = false; root.layers.enable(SHADE_STILL);
  return { root, frame: ahead.frame, dispose() { g.dispose(); m.dispose(); } };
}
