/**
 * The shape of the land around one level, in the axes of the rules: how far the shore is, how high the ground is, and where the
 * seams of the patchwork run. Ground, water, shade and small plants all ask here, so they always fit together.
 */
import type { Level } from "../sim/types.ts";
import { LAY, type Lay } from "./places/lay.ts";
import { clamp, mix, random, smooth } from "./random.ts";
import { palmsOf } from "./jungle/spots.ts";
import { findHosts } from "./things/hosts.ts";

type Point = { x: number; z: number };
export type Land = {
  /** Metres to the shore: positive on land, negative on the water. */
  shore(x: number, z: number): number;
  /** Metres along the nearest shore line, for stitches that follow it. */
  along(x: number, z: number): number;
  height(x: number, z: number): number;
  /** Everything a point of the net needs, for the price of one look at the shore. Slopes are of the real surface. The answer is one object, used again. On the shore itself no way leads away from it, so `dx` and `dz` stay as in the last answer. */
  probe(x: number, z: number): Probe;
  /** Place in the patchwork. Whole numbers are seams. One patch is PATCH metres wide. */
  quilt(x: number, z: number): [number, number];
  /** The smooth lines between water and land: the shore first, then the islands. */
  outlines: Point[][];
  box: { x0: number; x1: number; z0: number; z1: number };
  /** How far a place lies beside the nearest road to a bridge, below 0 on it, and how far along that road. */
  road(x: number, z: number): { aside: number; along: number };
  /** Where the waterfall comes down: a place on the shore, and the direction into the land. */
  falls: { x: number; z: number; nx: number; nz: number } | null;
  /** Middle of the way at a depth z. The mesh is finest there. */
  middle(z: number): number;
  /** Open sea only: where the coast on the left is at a depth z. */
  coast?(z: number): number;
};
/** `dx`, `dz`: which way the distance to the shore grows. `gx`, `gz`: slope of the ground. `u`, `v`: place in the patchwork. */
export type Probe = { shore: number; along: number; dx: number; dz: number; y: number; gx: number; gz: number; u: number; v: number };
export const PATCH = 3.1;
/** The patchwork is turned a little, so that no seam runs straight into the picture. */
export const TURN = 0.5;

/** Half of the width of a road, and its length on the land. */
const ROAD = 1.3, LONG = 24;
/** Half of the width of the waterfall, and its height. */
export const FALLS = { wide: 1.25, high: 3.1, lip: 1.15 };

/** The beach of the sea: how high it gets, and how fast. Its height at d metres from the water is high * (1 - exp(-d * steep)). water.ts turns this around. */
export const BEACH = { high: 2.55, steep: 0.55 };
/** The edge of the open sea: the coast on the left, the beach of the friends, a headland for the lighthouse, and water around all the rest. */
function coastOf(level: Level, beside: number): Point[] {
  const zs = level.shore.map((p) => p.z), z0 = Math.min(...zs), z1 = Math.max(...zs), { x: gx } = level.goal, out: Point[] = [{ x: 230, z: z0 - 60 }], wave = (z: number) => Math.sin(z * 0.071 + level.seed) + 0.6 * Math.sin(z * 0.163 + 1.7);
  const left = (z: number) => { let x = 1e9; for (const p of level.shore) if (Math.abs(p.z - z) < 9) x = Math.min(x, p.x); return x; };
  for (let z = z0 - 60; z < z1 - 12; z += 8) out.push({ x: left(Math.max(z0, z)) - beside * (1 - 0.7 * smooth(z1 - 45, z1, z)) + wave(z) * beside * 0.28, z });
  for (const [x, z] of [[-12, -3], [-6, 0], [0, 0], [7, 0], [14, 1], [21, 5], [27, 13], [28, 23], [22, 32], [8, 40], [-10, 50], [-34, 58], [-70, 66], [-200, 72], [-200, 260], [240, 260]]) out.push({ x: gx + x, z: z1 + z });
  return out;
}
/** Does this place lie inside a closed line? */
function within(line: Point[], x: number, z: number): boolean { let inside = false; for (let i = 0, j = line.length - 1; i < line.length; j = i++) { const a = line[j], b = line[i]; if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) inside = !inside; } return inside; }
/** A round isle of sand below each palm that stands in the water. */
function islesOf(level: Level, r: number): Point[][] {
  return palmsOf(level).map(({ x, z, isle }, k) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, far = r * isle * (1.04 + 0.12 * Math.sin(a * 2 + k) + 0.07 * Math.sin(a * 3 + k * 2.1)); return { x: x + Math.sin(a) * far, z: z + Math.cos(a) * far }; }));
}

export function createLand(level: Level, lay: Lay = LAY[level.place]): Land {
  // Two rounds of corner cutting: the rules give few points, the picture wants a soft line.
  const soften = (line: Point[]): Point[] => { for (let round = 0; round < 3; round++) line = line.flatMap((p, i) => { const q = line[(i + 1) % line.length]; return [{ x: mix(p.x, q.x, 0.25), z: mix(p.z, q.z, 0.25) }, { x: mix(p.x, q.x, 0.75), z: mix(p.z, q.z, 0.75) }]; }); return line; };
  const way = soften(level.shore), { sea } = lay, xs = way.map((p) => p.x), zs = way.map((p) => p.z), last = Math.max(level.goal.z, ...zs);
  const outline = sea ? soften(coastOf(level, sea.coast)) : way, outlines = [outline, ...(level.islands ?? []).map(soften), ...(sea ? islesOf(level, sea.isle) : [])];
  const box = { x0: Math.min(...xs) - 62 - (sea ? sea.coast : 0), x1: Math.max(...xs) + 62, z0: Math.min(...zs) - 26, z1: last + 74 };

  // All pieces of all lines: start, way to the end, length, metres walked before it. Each place asks only for the few
  // pieces that can be nearest there, and for the ones at its depth. Squares fill when somebody asks. The answer is exact.
  type Piece = { x: number; z: number; ex: number; ez: number; long: number; before: number; line: number };
  const pieces: Piece[] = []; let s0 = 0;
  for (const [k, line] of outlines.entries()) for (let i = 0, j = line.length - 1; i < line.length; j = i++) { const a = line[j], b = line[i], long = Math.hypot(b.x - a.x, b.z - a.z); pieces.push({ x: a.x, z: a.z, ex: b.x - a.x, ez: b.z - a.z, long, before: s0, line: k }); s0 += long; }
  /** At sea an edge that runs inside another isle is no shore, or a valley would cross the sand there. */
  const edge = sea ? pieces.filter((p) => !outlines.some((o, k) => k > 0 && k !== p.line && within(o, p.x + p.ex / 2, p.z + p.ez / 2))) : pieces;
  /** `side`: 1 for a square that is all land, -1 for all water, 0 when the shore runs through it. */
  type Square = { list: Piece[]; side: number };
  const CELL = 4, near = new Map<number, Square>(), broad = new Map<number, Square>(), atDepth = new Map<number, Piece[]>(); let nearest = 0, offX = 0, offZ = 0;
  const gap = (p: Piece, x: number, z: number): number => { const px = x - p.x, pz = z - p.z, t = clamp((px * p.ex + pz * p.ez) / (p.long * p.long || 1)), dx = px - p.ex * t, dz = pz - p.ez * t; nearest = t; offX = dx; offZ = dz; return dx * dx + dz * dz; };
  /** Of the pieces in `from`, the ones that can be nearest somewhere in a square of this size. */
  function closest(from: Piece[], known: Map<number, Square>, i: number, j: number, size: number): Square {
    const key = (i + 5000) * 10000 + j + 5000, old = known.get(key); if (old) return old;
    const x = (i + 0.5) * size, z = (j + 0.5) * size, far = new Float64Array(from.length); let least = 1e9; for (let k = 0; k < from.length; k++) { far[k] = Math.sqrt(gap(from[k], x, z)); if (far[k] < least) least = far[k]; }
    const reach = least + size * 1.4143, list: Piece[] = []; for (let k = 0; k < from.length; k++) if (far[k] <= reach) list.push(from[k]);
    const made = { list, side: least < size * 0.708 ? 0 : wet(x, z) ? -1 : 1 }; known.set(key, made); return made;
  }
  let hereI = 1e9, hereJ = 1e9, here: Square;
  function around(x: number, z: number): Square {
    const i = Math.floor(x / CELL), j = Math.floor(z / CELL); if (i === hereI && j === hereJ) return here; hereI = i; hereJ = j;
    return (here = near.get((i + 5000) * 10000 + j + 5000) ?? closest(closest(edge, broad, Math.floor(i / 6), Math.floor(j / 6), CELL * 6).list, near, i, j, CELL));
  }
  function beside(z: number): Piece[] {
    const j = Math.floor(z / CELL), known = atDepth.get(j); if (known) return known;
    const list = pieces.filter((p) => Math.max(p.z, p.z + p.ez) >= j * CELL && Math.min(p.z, p.z + p.ez) <= (j + 1) * CELL); atDepth.set(j, list); return list;
  }
  /** Each line that is crossed on the way out changes between water and land, so islands need no special case. At sea isles overlap: there each line is
   *  counted for itself, and water is what lies inside the first line and in no isle. The pieces of one line follow each other. */
  function wet(x: number, z: number): boolean {
    let open = false, inside = false, line = 0;
    for (const p of beside(z)) { if (sea && p.line !== line) { if (!line) open = inside; else if (inside) return false; inside = false; line = p.line; } if (p.z > z !== p.z + p.ez > z && x < (p.ex * (z - p.z)) / (p.ez || 1e-9) + p.x) inside = !inside; }
    return line ? open && !inside : inside;
  }
  let walked = 0, awayX = 0, awayZ = 0;
  function shore(x: number, z: number): number {
    const { list, side } = around(x, z); let best = 1e9;
    for (let i = 0; i < list.length; i++) { const p = list[i], far = gap(p, x, z); if (far < best) { best = far; walked = p.before + p.long * nearest; awayX = offX; awayZ = offZ; } }
    return (side || (wet(x, z) ? -1 : 1)) * Math.sqrt(best);
  }

  const along = (x: number, z: number) => { shore(x, z); return walked; };

  const c = Math.cos(TURN), s = Math.sin(TURN);
  let qu = 0, qv = 0;
  function quilted(x: number, z: number): void {
    const u = (x * c + z * s) / PATCH, v = (z * c - x * s) / PATCH;
    qu = u + 0.2 * Math.sin(v * 1.7 + 0.6) + 0.13 * Math.sin(v * 0.63 + u * 0.5); qv = v + 0.2 * Math.sin(u * 1.45 + 2.1) + 0.12 * Math.sin(u * 0.71 - v * 0.4 + 1);
  }
  const quilt = (x: number, z: number): [number, number] => { quilted(x, z); return [qu, qv]; };

  // Stuffed hills: round heaps that melt into each other. Low beside the water, high at the back, so the pond lies in a valley.
  const rnd = random(level.seed * 7 + 3), heaps: { x: number; z: number; r: number; h: number }[] = [];
  for (let z = box.z0 - 4; z < box.z1 + 8; z += 6.2) for (let x = box.x0 - 4; x < box.x1 + 8; x += 6.8) {
    const px = x + (rnd() - 0.5) * 4.6, pz = z + (rnd() - 0.5) * 4.2, d = shore(px, pz); if (d < 2.2) continue;
    const back = smooth(8, 46, d); heaps.push({ x: px, z: pz, r: mix(3.4, 8.5, back) + rnd() * 2.2, h: (0.55 + rnd() * 0.95) * mix(lay.hills.near, lay.hills.far, back) });
  }
  /** Heaps by square, because each place asks for a few of them only. */
  const SQUARE = 11, squares = new Map<number, typeof heaps>(), square = (i: number, j: number) => (i + 5000) * 10000 + j + 5000;
  for (const h of heaps) for (let i = Math.floor((h.x - h.r) / SQUARE); i <= Math.floor((h.x + h.r) / SQUARE); i++) for (let j = Math.floor((h.z - h.r) / SQUARE); j <= Math.floor((h.z + h.r) / SQUARE); j++) { const k = square(i, j), l = squares.get(k); if (l) l.push(h); else squares.set(k, [h]); }
  function hills(x: number, z: number, d: number): number {
    let sum = 0;
    for (const h of squares.get(square(Math.floor(x / SQUARE), Math.floor(z / SQUARE))) ?? []) { const t = 1 - ((x - h.x) ** 2 + (z - h.z) ** 2) / (h.r * h.r); if (t > 0) { const a = h.h * t * t * (3 - 2 * t) * 0.9; sum = Math.hypot(sum, a) + Math.min(sum, a) * 0.25; } }
    return sum * smooth(0.6, 5, d) + smooth(7, 60, d) * lay.hills.valley + smooth(lay.bank.from, lay.bank.to, d) * lay.bank.high;
  }

  /** Farms and flag trees stand on a flat place, and no hill grows into a vine. */
  const flats = level.blockers.filter((b) => b.kind !== "cliff").map((b) => ({ x: b.pos.x, z: b.pos.z, r: Math.hypot(b.size.x, b.size.z) / 2, y: 0 }));
  const vines = level.vines.map((v) => ({ x: v.anchor.x, z: v.anchor.z, top: v.anchor.y - v.length - 1.9 }));
  const cap = (x: number, z: number, y: number) => { for (const v of vines) { if (Math.abs(z - v.z) > 9) continue; const d = Math.hypot(x - v.x, z - v.z); if (d < 9) y = Math.min(y, Math.max(v.top, 0.3) + smooth(3, 9, d) * 6); } return y; };
  /** Jeeps come out of the hills on a road, so the bank is cut there. */
  const roads = (level.bridges ?? []).flatMap(({ from, to }) => { const l = Math.hypot(to.x - from.x, to.z - from.z), nx = (from.x - to.x) / l, nz = (from.z - to.z) / l; return [{ ...from, nx, nz }, { ...to, nx: -nx, nz: -nz }]; }), track = { aside: 99, along: 0 };
  function road(x: number, z: number): { aside: number; along: number } {
    track.aside = 99;
    for (const o of roads) { const dx = x - o.x, dz = z - o.z, along = dx * o.nx + dz * o.nz; if (along < -3 || along > LONG + 6) continue; const aside = Math.max(Math.abs(dx * o.nz - dz * o.nx) - ROAD, -along - 1.2, along - LONG); if (aside < track.aside) { track.aside = aside; track.along = along; } }
    return track;
  }
  /** The waterfall: on the left bank, in the first half of the way, far from bridges, walls and the trees of the vines. */
  let falls: Land["falls"] = null;
  if (lay.falls) {
    const hosts = findHosts(level, (x, z) => (shore(x, z) > 0.35 ? 1 : -1)), zone = Math.max(...zs) - Math.min(...zs); let best = 1e9;
    for (let i = 0; i < outline.length; i++) {
      const p = outline[i], q = outline[(i + 1) % outline.length], l = Math.hypot(q.x - p.x, q.z - p.z) || 1; let nx = (q.z - p.z) / l, nz = -(q.x - p.x) / l; if (shore(p.x + nx * 0.5, p.z + nz * 0.5) < 0) { nx = -nx; nz = -nz; }
      const t = (p.z - Math.min(...zs)) / zone; if (nx > -0.55 || t < 0.1 || t > 0.62) continue;
      const room = Math.min(...hosts.map((h) => Math.hypot(h.x - p.x - nx * 2, h.z - p.z - nz * 2) - 3.4), ...level.blockers.map((b) => Math.hypot(b.pos.x - p.x, b.pos.z - p.z) - 7), ...roads.map((o) => Math.hypot(o.x - p.x, o.z - p.z) - 6), ...level.vines.map((v) => Math.hypot(v.anchor.x - p.x, v.anchor.z - p.z) - 3.6));
      // It should be seen from the start, and look at the player.
      const cost = Math.max(0, 1.2 - room) * 6 + Math.abs(t - 0.24) * 5 + nz * -2.2; if (cost < best) { best = cost; falls = { x: p.x, z: p.z, nx, nz }; }
    }
  }
  /** The rock step that the waterfall comes over. */
  function step(x: number, z: number, y: number): number {
    if (!falls) return y; const dx = x - falls.x, dz = z - falls.z, inside = dx * falls.nx + dz * falls.nz, aside = Math.abs(dx * falls.nz - dz * falls.nx); if (aside > 9 || inside > 16 || inside < -2) return y;
    const rock = FALLS.high * smooth(0.25, FALLS.lip, inside) * (1 - smooth(9, 16, inside)), side = 1 - smooth(2.6, 6.5, aside), bed = 0.3 * (1 - smooth(FALLS.wide * 0.8, FALLS.wide * 1.25, aside)) * smooth(0.6, 1.4, inside);
    return mix(y, Math.max(y * 0.4, rock), side) - bed;
  }
  const height = (x: number, z: number): number => rise(x, z, shore(x, z));
  function rise(x: number, z: number, d: number): number {
    if (sea) return d < 0 ? Math.max(-1.3, d * BEACH.high * BEACH.steep) : sands(x, z, d);
    if (d < 0) return Math.max(-0.9, d * 1.1);
    quilted(x, z); const pu = Math.abs(Math.sin(Math.PI * qu)), pv = Math.abs(Math.sin(Math.PI * qv)), puff = Math.pow(pu * pv, 0.42);
    let y = hills(x, z, d);
    for (const f of flats) { if (Math.abs(z - f.z) > f.r + 3.4) continue; const k = 1 - smooth(f.r * 0.85, f.r + 3.4, Math.hypot(x - f.x, z - f.z)); y = mix(y, f.y * smooth(0.1, 2.2, d), k); }
    if (roads.length) { const { aside, along } = road(x, z); y = Math.min(y, 0.04 + Math.max(0, along) * 0.03 + smooth(0, 3.4, aside) * 8); }
    return cap(x, z, step(x, z, y)) + 0.36 * (1 - Math.exp(-d * 1.15)) + puff * 0.3 * smooth(0.5, 2, d);
  }
  /** Beaches rise evenly, so that the picture of the water knows where the swell ends on them. Hills begin behind the sand. */
  function sands(x: number, z: number, d: number): number {
    const back = smooth(lay.beach * 0.6, lay.beach * 1.5, d); let y = BEACH.high * (1 - Math.exp(-d * BEACH.steep)); if (back <= 0) return y;
    quilted(x, z); y += hills(x, z, d) * back + Math.pow(Math.abs(Math.sin(Math.PI * qu) * Math.sin(Math.PI * qv)), 0.42) * 0.3 * back; return cap(x, z, y);
  }
  for (const f of flats) f.y = Math.min(1.1, hills(f.x, f.z, shore(f.x, f.z)));
  /** Middle of the water by depth, smooth. */
  const rows = 64, mids = Array.from({ length: rows + 1 }, (_, i) => {
    const z = mix(Math.min(...zs), Math.max(...zs), i / rows), cut: number[] = [];
    for (let a = 0, b = way.length - 1; a < way.length; b = a++) { const p = way[a], q = way[b]; if (p.z > z !== q.z > z) cut.push(p.x + ((z - p.z) / (q.z - p.z)) * (q.x - p.x)); }
    return cut.length ? (Math.min(...cut) + Math.max(...cut)) / 2 : NaN;
  });
  for (let i = 0; i <= rows; i++) if (Number.isNaN(mids[i])) mids[i] = mids.find((m, k) => k > i && !Number.isNaN(m)) ?? mids[i - 1] ?? 0;
  const middle = (z: number) => { const t = clamp((z - Math.min(...zs)) / (Math.max(...zs) - Math.min(...zs))) * rows, i = Math.min(rows - 1, Math.floor(t)); return mix(mids[i], mids[i + 1], t - i); };
  /** The first water from the left. */
  const coast = sea && ((z: number) => { const at = Math.min(z, Math.max(...zs) - 14); let x = 1e9; for (let a = 0, b = outline.length - 1; a < outline.length; b = a++) { const p = outline[a], q = outline[b]; if (p.z > at !== q.z > at) x = Math.min(x, p.x + ((at - p.z) / (q.z - p.z)) * (q.x - p.x)); } return Math.min(x, middle(z) - 19); });
  const out: Probe = { shore: 0, along: 0, dx: 0, dz: 0, y: 0, gx: 0, gz: 0, u: 0, v: 0 }, E = 0.16;
  function probe(x: number, z: number): Probe {
    const d = shore(x, z), far = d || 1; out.shore = d; out.along = walked; if (Math.abs(d) > 1e-4) { out.dx = awayX / far; out.dz = awayZ / far; } out.y = rise(x, z, d); quilted(x, z); out.u = qu; out.v = qv; out.gx = out.gz = 0;
    if (d >= -1.6) { out.gx = (rise(x + E, z, d + out.dx * E) - out.y) / E; out.gz = (rise(x, z + E, d + out.dz * E) - out.y) / E; }
    return out;
  }
  return { shore, along, height, probe, quilt, road, falls, outlines, box, middle, ...(coast && { coast }) };
}
