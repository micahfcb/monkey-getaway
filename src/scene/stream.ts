/**
 * The stream: where its stones lie, where the waterfall comes down, and how the water runs between them.
 * `across` counts metres from the left bank to the right one, `along` metres down the river. Lines of the same `across` are the way of the
 * water: they come close where the bed is narrow, and go around islands. Single stones bend them further in the shader of water.ts.
 */
import type { Level } from "../sim/types.ts";
import type { Lay } from "./places/lay.ts";
import { clamp, mix, random } from "./random.ts";
import type { Land } from "./terrain.ts";

export type Stone = { x: number; z: number; /** Half of its width. */ r: number };
type Spot = { x: number; z: number };
/** The water changes its way up to so many radii around a stone. */
export const BEND = 3.6;

const beside = (p: Spot, a: Spot, b: Spot): number => { const ex = b.x - a.x, ez = b.z - a.z, t = clamp(((p.x - a.x) * ex + (p.z - a.z) * ez) / (ex * ex + ez * ez || 1)); return Math.hypot(p.x - a.x - ex * t, p.z - a.z - ez * t); };

/** Stones where nobody flies: they lie at the sides, in small groups, so that the middle stays clear to see. */
export function stonesOf(level: Level, land: Land, lay: Lay): Stone[] {
  const out: Stone[] = [], rnd = random(level.seed * 17 + 9); if (!lay.flow) return out;
  const hops = level.vines.flatMap((v) => v.next.map((n) => [v.anchor, level.vines[n].anchor] as const)), { z0, z1 } = land.box, tries = Math.round((z1 - z0) * 14 * lay.stones); let left = Math.round(((z1 - z0 - 100) / 5) * lay.stones);
  for (let i = 0; i < tries && left > 0; i++) {
    const z = mix(z0 + 24, z1 - 72, rnd()), x = land.middle(z) + (rnd() - 0.5) * 34, d = -land.shore(x, z), r = mix(0.3, 0.72, rnd() ** 1.6);
    if (d < r * 0.4 || d > 2.6 || hops.some(([a, b]) => beside({ x, z }, a, b) < 1.25 + r) || out.some((o) => Math.hypot(o.x - x, o.z - z) < BEND * 0.75 * (o.r + r))) continue;
    if ((level.bridges ?? []).some((b) => beside({ x, z }, b.from, b.to) < b.width / 2 + 0.9 + r)) continue;
    if (level.arena && Math.hypot(x - level.arena.center.x, z - level.arena.center.z) < 12) continue;
    out.push({ x, z, r }); left--;
  }
  return out;
}

export type Net = { x0: number; z0: number; step: number; w: number; h: number; /** Metres to the shore, below 0 on the water. */ shore: Float32Array };
/** Solves the way of the water on a net: `across` and `along` for each point. */
export function streamOn(level: Level, land: Land, { x0, z0, step, w, h, shore }: Net): { across: Float32Array; along: Float32Array } {
  const n = w * h, across = new Float32Array(n), along = new Float32Array(n), kind = new Uint8Array(n), islands = level.islands ?? [];
  const first = Math.min(...level.shore.map((p) => p.z)) + 3.2, last = Math.max(...level.shore.map((p) => p.z)) - 3.2;
  // First guess: the share between both banks, and the way along the middle.
  let walked = 0, wide = 0, rows = 0; const middle: number[] = [];
  for (let j = 0; j < h; j++) { const m = land.middle(z0 + j * step); middle.push(m); if (j) walked += Math.hypot(m - middle[j - 1], step); for (let i = 0; i < w; i++) along[j * w + i] = walked; }
  const edges: [number, number][] = [];
  for (let j = 0; j < h; j++) { let a = 1e9, b = -1e9; for (let i = 0; i < w; i++) if (shore[j * w + i] < 0) { const x = x0 + i * step; if (x < a) a = x; if (x > b) b = x; } edges.push([a - step / 2, b + step / 2]); if (b > a) { wide += b - a + step; rows++; } }
  wide /= rows || 1;
  const which = (x: number, z: number): number => islands.findIndex((line) => { let mx = 0, mz = 0, r = 0; for (const p of line) { mx += p.x / line.length; mz += p.z / line.length; } for (const p of line) r = Math.max(r, Math.hypot(p.x - mx, p.z - mz)); return Math.hypot(x - mx, z - mz) < r + 0.3; });
  const isles = islands.map(() => ({ sum: 0, count: 0, value: 0 }));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, x = x0 + i * step, z = z0 + j * step, [a, b] = edges[j]; across[k] = b > a ? clamp((x - a) / (b - a), -0.3, 1.3) * wide : wide / 2;
    // 0 water, 1 bank, 2 nothing, 3 and more: islands.
    if (shore[k] < 0) continue; const isle = x > a && x < b ? which(x, z) : -1;
    if (isle >= 0) { kind[k] = 3 + isle; isles[isle].sum += across[k]; isles[isle].count++; } else if (z < first || z > last) kind[k] = 2; else { kind[k] = 1; across[k] = x < middle[j] ? 0 : wide; }
  }
  for (const o of isles) o.value = o.sum / (o.count || 1);
  const sides = [-1, 1, -w, w];
  for (let round = 0; round < 130; round++) {
    const speed = round < 6 ? 1 : 1.72;
    for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
      const k = j * w + i; if (shore[k] >= 0) continue; let sa = 0, wa = 0, sl = 0, wl = 0;
      for (const o of sides) {
        const m = k + o, t = kind[m]; if (t === 0) { sa += across[m]; wa++; sl += along[m]; wl++; continue; } if (t === 2) { sl += along[m]; wl++; continue; } // The source and the end of the river keep their first guess, so that the metres go on evenly.
        // The bank lies somewhere between two points. The nearer it is, the more it counts.
        const share = Math.max(0.2, shore[k] / (shore[k] - shore[m] || -1e-6)), value = t === 1 ? across[m] : isles[t - 3].value; sa += value / share; wa += 1 / share;
      }
      if (wa) across[k] += (sa / wa - across[k]) * speed; if (wl > 1 && j > 1 && j < h - 2) along[k] += (sl / wl - along[k]) * speed;
    }
    if (round % 6 === 5) { for (const o of isles) o.sum = o.count = 0; for (let k = w; k < n - w; k++) if (kind[k] > 2) for (const o of sides) if (kind[k + o] === 0) { const s = isles[kind[k] - 3]; s.sum += across[k + o]; s.count++; } for (const o of isles) if (o.count) o.value = o.sum / o.count; }
  }
  // Points on land carry the lines on below the sand, so that no line breaks at the edge.
  for (let k = w; k < n - w; k++) if (kind[k]) {
    let sa = 0, sl = 0, c = 0; for (const o of sides) if (kind[k + o] === 0) { const m = k + o, share = Math.max(0.3, shore[m] / (shore[m] - shore[k] || -1e-6)), wall = kind[k] === 1 ? across[k] : kind[k] === 2 ? across[m] : isles[kind[k] - 3].value; sa += across[m] + (wall - across[m]) / share; sl += along[m]; c++; }
    if (c) { across[k] = sa / c; if (kind[k] !== 2) along[k] = sl / c; }
  }
  return { across, along };
}
