/** What the three later worlds share: where the way ends and the land begins, the rows of vines, and the small pieces that all of them sew. */
import { clamp, mix, random } from "../random.ts";
import type { Plant } from "./grow.ts";
import { amountAt, kindAt, type JungleInput, type Way } from "./plan.ts";
import { CLOTH, bush, curve, leaf, rock, sheet, wood, type Bush, type Cloth, type Fine, type Leaf, type Rock, type V3, type Wood } from "./shapes.ts";

export type Row = JungleInput["vines"];
export const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
/** The knots that tie the vines, in the colour of their cord (DRESS in things/skin.ts). */
const KNOT: Record<string, V3> = { river: [0.2, 0.24, 0.03], ocean: [0.03, 0.24, 0.13], volcano: [0.62, 0.27, 0.05] };
/** Pennants: cream, teal, coral and violet. Yellow, red and pink have a meaning. */
export const FLAGS: V3[] = [[0.78, 0.68, 0.5], [0.05, 0.36, 0.36], [0.78, 0.27, 0.15], [0.3, 0.17, 0.52]];

export function plotOf(input: JungleInput, way: Way, ground: (x: number, z: number) => number, amount: number) {
  const rnd = random(input.seed * 53 + 17), out: Plant[] = [], few = amount < 0.6, span = (a: number, b: number) => mix(a, b, rnd()), some = <T>(l: readonly T[]): T => l[Math.floor(rnd() * l.length)];
  const plant = (z: number, from: Fine, draw: Plant["draw"]) => { out.push({ z, from, draw }); };
  const known = new Map<string, number>();
  /** The first dry place beside the way, in metres from its middle. At sea: the edge of the free zone. */
  const shore = (z: number, side: number): number => {
    const key = `${Math.round(z)} ${side}`, old = known.get(key); if (old !== undefined) return old;
    const m = way.middle(z), h = way.half(z); let d = h; if (input.place !== "ocean") while (d < 40 && ground(m + side * d, z) < 0.12) d += 0.4; known.set(key, d); return d;
  };
  const rows: Row[] = []; for (const v of [...input.vines].sort((a, b) => a.z - b.z || a.x - b.x)) { const row = rows.at(-1); if (row && Math.abs(row[0].z - v.z) < 0.6) row.push(v); else rows.push([v]); }
  const puff = (z: number, from: Fine, b: Omit<Bush, "seed" | "low"> & { low?: V3 }) => { const seed = Math.floor(rnd() * 1e6), low = b.low ?? times(b.dye, 0.35); plant(z, from, (c, fine) => bush(c, { ...b, seed, low }, fine)); };
  const stone = (z: number, from: Fine, r: Omit<Rock, "seed" | "low"> & { low?: V3 }) => { const seed = Math.floor(rnd() * 1e6), low = r.low ?? times(r.dye, 0.5); plant(z, from, (c, fine) => rock(c, { ...r, seed, low }, fine)); };
  const beam = (z: number, from: Fine, w: Wood) => plant(z, from, (c, fine) => wood(c, w, fine));
  const blade = (z: number, from: Fine, l: Leaf) => plant(z, from, (c, fine) => leaf(c, l, fine));
  /** A rope through points. `sag`: how far it hangs down between two of them. */
  const rope = (z: number, from: Fine, points: V3[], dye: V3, r = 0.075, sag = 0) => {
    const line: V3[] = []; points.forEach((p, i) => { const n = points[i + 1]; line.push(p); if (n && sag) line.push([mix(p[0], n[0], 0.5), mix(p[1], n[1], 0.5) - sag * Math.min(1, Math.hypot(n[0] - p[0], n[2] - p[2]) / 5), mix(p[2], n[2], 0.5)]); });
    beam(z, from, { line, r: () => r, dye, cloth: CLOTH.rope });
  };
  /** Triangles of cloth along a line. They hang only where no vine hangs. */
  const pennants = (z: number, a: V3, b: V3, many: number, size: number, from: Fine = 0) => {
    for (let i = 0; i < many; i++) { const t = (i + 0.5) / many, x = mix(a[0], b[0], t), y = mix(a[1], b[1], t) - 0.04, w = mix(a[2], b[2], t), l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, ex = (b[0] - a[0]) / l, ez = (b[2] - a[2]) / l, dye = FLAGS[(i + Math.floor(z)) & 3];
      plant(z, from, (c, fine) => sheet(c, { at: (u, v) => { const k = (u - 0.5) * size * (1 - v * 0.94); return [x + ex * k, y - v * size * 1.25, w + ez * k + 0.06 * Math.sin(v * 3)]; }, wide: size, long: size * 1.25, dye: () => dye, cloth: CLOTH.sail, sway: (_, v) => v * 0.5, across: [1, 1, 2], along: [1, 2, 3] }, fine)); }
  };
  /** The knots with which a row of vines is tied. */
  const knots = (row: Row, up = 0.1) => { for (const v of row) puff(v.z, 0, { at: [v.x, v.y + up, v.z], size: [0.3, 0.26, 0.3], dye: KNOT[input.place ?? ""] ?? KNOT.river, balls: 1, sway: 0 }); };
  return {
    input, way, ground, amount, few, rnd, span, some, out, rows, plant, shore, puff, stone, beam, blade, rope, pennants, knots,
    /** A place so many metres beside the edge. */
    beside: (z: number, side: number, d: number): number => way.middle(z) + side * (shore(z, side) + d),
    kind: (z: number) => kindAt(input.sections, z), much: (z: number) => amountAt(input.sections, z),
    free: (x: number, z: number, r: number): boolean => input.keep.every((k) => Math.hypot(k.x - x, k.z - z) > k.r + r),
  };
}
export type Plot = ReturnType<typeof plotOf>;
export { clamp, curve, mix, sheet, CLOTH, type Cloth, type Fine, type V3 };
