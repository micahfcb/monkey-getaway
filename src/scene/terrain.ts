/**
 * The shape of the land around one level, in the axes of the rules: how far the shore is, how high the ground is, and where the
 * seams of the patchwork run. Ground, water, shade and small plants all ask here, so they always fit together.
 */
import type { Level } from "../sim/types.ts";
import { clamp, mix, random, smooth } from "./random.ts";

type Point = { x: number; z: number };
export type Land = {
  /** Metres to the shore: positive on land, negative on the water. */
  shore(x: number, z: number): number;
  /** Metres along the nearest shore line, for stitches that follow it. */
  along(x: number, z: number): number;
  height(x: number, z: number): number;
  /** Place in the patchwork. Whole numbers are seams. One patch is PATCH metres wide. */
  quilt(x: number, z: number): [number, number];
  /** The smooth lines between water and land: the shore first, then the islands. */
  outlines: Point[][];
  box: { x0: number; x1: number; z0: number; z1: number };
  /** Middle of the way at a depth z. The mesh is finest there. */
  middle(z: number): number;
};
export const PATCH = 3.1;
/** The patchwork is turned a little, so that no seam runs straight into the picture. */
export const TURN = 0.5;

export function createLand(level: Level): Land {
  // Two rounds of corner cutting: the rules give few points, the picture wants a soft line.
  const soften = (line: Point[]): Point[] => { for (let round = 0; round < 3; round++) line = line.flatMap((p, i) => { const q = line[(i + 1) % line.length]; return [{ x: mix(p.x, q.x, 0.25), z: mix(p.z, q.z, 0.25) }, { x: mix(p.x, q.x, 0.75), z: mix(p.z, q.z, 0.75) }]; }); return line; };
  const outline = soften(level.shore), outlines = [outline, ...(level.islands ?? []).map(soften)];
  const xs = outline.map((p) => p.x), zs = outline.map((p) => p.z), last = Math.max(level.goal.z, ...zs);
  const box = { x0: Math.min(...xs) - 62, x1: Math.max(...xs) + 62, z0: Math.min(...zs) - 26, z1: last + 74 };

  // All pieces of all lines: start, way to the end, length, metres walked before it. Each place asks only for the few
  // pieces that can be nearest there, and for the ones at its depth. Squares fill when somebody asks. The answer is exact.
  type Piece = { x: number; z: number; ex: number; ez: number; long: number; before: number };
  const pieces: Piece[] = []; let s0 = 0;
  for (const line of outlines) for (let i = 0, j = line.length - 1; i < line.length; j = i++) { const a = line[j], b = line[i], long = Math.hypot(b.x - a.x, b.z - a.z); pieces.push({ x: a.x, z: a.z, ex: b.x - a.x, ez: b.z - a.z, long, before: s0 }); s0 += long; }
  const CELL = 4, near = new Map<number, Piece[]>(), atDepth = new Map<number, Piece[]>(); let nearest = 0;
  const gap = (p: Piece, x: number, z: number): number => { const px = x - p.x, pz = z - p.z, t = clamp((px * p.ex + pz * p.ez) / (p.long * p.long || 1)), dx = px - p.ex * t, dz = pz - p.ez * t; nearest = t; return dx * dx + dz * dz; };
  function around(x: number, z: number): Piece[] {
    const i = Math.floor(x / CELL), j = Math.floor(z / CELL), key = (i + 5000) * 10000 + j + 5000, known = near.get(key); if (known) return known;
    const far = pieces.map((p) => Math.sqrt(gap(p, (i + 0.5) * CELL, (j + 0.5) * CELL))), reach = Math.min(...far) + CELL * 1.4143, list = pieces.filter((_, k) => far[k] <= reach); near.set(key, list); return list;
  }
  function beside(z: number): Piece[] {
    const j = Math.floor(z / CELL), known = atDepth.get(j); if (known) return known;
    const list = pieces.filter((p) => Math.max(p.z, p.z + p.ez) >= j * CELL && Math.min(p.z, p.z + p.ez) <= (j + 1) * CELL); atDepth.set(j, list); return list;
  }
  let walked = 0;
  function shore(x: number, z: number): number {
    let best = 1e9, inside = false;
    for (const p of around(x, z)) { const far = gap(p, x, z); if (far < best) { best = far; walked = p.before + p.long * nearest; } }
    // Each line that is crossed on the way out changes between water and land, so islands need no special case.
    for (const p of beside(z)) if (p.z > z !== p.z + p.ez > z && x < (p.ex * (z - p.z)) / (p.ez || 1e-9) + p.x) inside = !inside;
    return inside ? -Math.sqrt(best) : Math.sqrt(best);
  }

  const along = (x: number, z: number) => { shore(x, z); return walked; };

  const c = Math.cos(TURN), s = Math.sin(TURN);
  const quilt = (x: number, z: number): [number, number] => {
    const u = (x * c + z * s) / PATCH, v = (z * c - x * s) / PATCH;
    return [u + 0.2 * Math.sin(v * 1.7 + 0.6) + 0.13 * Math.sin(v * 0.63 + u * 0.5), v + 0.2 * Math.sin(u * 1.45 + 2.1) + 0.12 * Math.sin(u * 0.71 - v * 0.4 + 1)];
  };

  // Stuffed hills: round heaps that melt into each other. Low beside the water, high at the back, so the pond lies in a valley.
  const rnd = random(level.seed * 7 + 3), heaps: { x: number; z: number; r: number; h: number }[] = [];
  for (let z = box.z0 - 4; z < box.z1 + 8; z += 6.2) for (let x = box.x0 - 4; x < box.x1 + 8; x += 6.8) {
    const px = x + (rnd() - 0.5) * 4.6, pz = z + (rnd() - 0.5) * 4.2, d = shore(px, pz); if (d < 2.2) continue;
    const back = smooth(8, 46, d); heaps.push({ x: px, z: pz, r: mix(3.4, 8.5, back) + rnd() * 2.2, h: (0.55 + rnd() * 0.95) * mix(0.75, 3.1, back) });
  }
  /** Heaps by square, because each place asks for a few of them only. */
  const SQUARE = 11, squares = new Map<number, typeof heaps>(), square = (i: number, j: number) => (i + 5000) * 10000 + j + 5000;
  for (const h of heaps) for (let i = Math.floor((h.x - h.r) / SQUARE); i <= Math.floor((h.x + h.r) / SQUARE); i++) for (let j = Math.floor((h.z - h.r) / SQUARE); j <= Math.floor((h.z + h.r) / SQUARE); j++) { const k = square(i, j), l = squares.get(k); if (l) l.push(h); else squares.set(k, [h]); }
  function hills(x: number, z: number, d: number): number {
    let sum = 0;
    for (const h of squares.get(square(Math.floor(x / SQUARE), Math.floor(z / SQUARE))) ?? []) { const t = 1 - ((x - h.x) ** 2 + (z - h.z) ** 2) / (h.r * h.r); if (t > 0) { const a = h.h * t * t * (3 - 2 * t) * 0.9; sum = Math.hypot(sum, a) + Math.min(sum, a) * 0.25; } }
    return sum * smooth(0.6, 5, d) + smooth(7, 60, d) * 5.2;
  }

  /** Farms and flag trees stand on a flat place, and no hill grows into a vine. */
  const flats = level.blockers.filter((b) => b.kind !== "cliff").map((b) => ({ x: b.pos.x, z: b.pos.z, r: Math.hypot(b.size.x, b.size.z) / 2, y: 0 }));
  const vines = level.vines.map((v) => ({ x: v.anchor.x, z: v.anchor.z, top: v.anchor.y - v.length - 1.9 }));
  const cap = (x: number, z: number, y: number) => { for (const v of vines) { const d = Math.hypot(x - v.x, z - v.z); if (d < 9) y = Math.min(y, Math.max(v.top, 0.3) + smooth(3, 9, d) * 6); } return y; };
  function height(x: number, z: number): number {
    const d = shore(x, z);
    if (d < 0) return Math.max(-0.9, d * 1.1);
    const [u, v] = quilt(x, z), pu = Math.abs(Math.sin(Math.PI * u)), pv = Math.abs(Math.sin(Math.PI * v)), puff = Math.pow(pu * pv, 0.42);
    let y = hills(x, z, d);
    for (const f of flats) { const k = 1 - smooth(f.r * 0.85, f.r + 3.4, Math.hypot(x - f.x, z - f.z)); y = mix(y, f.y * smooth(0.1, 2.2, d), k); }
    return cap(x, z, y) + 0.36 * (1 - Math.exp(-d * 1.15)) + puff * 0.3 * smooth(0.5, 2, d);
  }
  for (const f of flats) f.y = Math.min(1.1, hills(f.x, f.z, shore(f.x, f.z)));
  /** Middle of the water by depth, smooth. */
  const rows = 64, mids = Array.from({ length: rows + 1 }, (_, i) => {
    const z = mix(Math.min(...zs), Math.max(...zs), i / rows), cut: number[] = [];
    for (let a = 0, b = outline.length - 1; a < outline.length; b = a++) { const p = outline[a], q = outline[b]; if (p.z > z !== q.z > z) cut.push(p.x + ((z - p.z) / (q.z - p.z)) * (q.x - p.x)); }
    return cut.length ? (Math.min(...cut) + Math.max(...cut)) / 2 : NaN;
  });
  for (let i = 0; i <= rows; i++) if (Number.isNaN(mids[i])) mids[i] = mids.find((m, k) => k > i && !Number.isNaN(m)) ?? mids[i - 1] ?? 0;
  const middle = (z: number) => { const t = clamp((z - Math.min(...zs)) / (Math.max(...zs) - Math.min(...zs))) * rows, i = Math.min(rows - 1, Math.floor(t)); return mix(mids[i], mids[i + 1], t - i); };
  return { shore, along, height, quilt, outlines, box, middle };
}
