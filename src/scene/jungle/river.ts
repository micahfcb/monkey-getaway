/**
 * The river: a canyon of stuffed stone in ochre and terracotta. Beams, wedged from wall to wall, and rope bridges carry the vines.
 * Satin water falls from the walls. In front of the right wall runs a road for jeeps.
 */
import type { Chapter } from "../../sim/rush/chapters.ts";
import type { Plant } from "./grow.ts";
import { CLOTH, mix, mix3, sheet, times, type Plot, type Row, type V3 } from "./plot.ts";

const STONE: V3[] = [[0.36, 0.15, 0.07], [0.34, 0.12, 0.065], [0.45, 0.235, 0.12], [0.27, 0.095, 0.06]], FOOT: V3 = [0.12, 0.045, 0.045], WOOD: V3[] = [[0.36, 0.2, 0.1], [0.42, 0.25, 0.13]], ROPE: V3 = [0.62, 0.46, 0.25];
const GOLD: V3[] = [[0.42, 0.3, 0.035], [0.3, 0.27, 0.04], [0.5, 0.24, 0.05]], WATER: V3 = [0.055, 0.27, 0.36], FOAM: V3 = [0.62, 0.72, 0.74];

const SILK_STONE: V3[] = [[0.23, 0.16, 0.37], [0.17, 0.13, 0.32], [0.27, 0.20, 0.43], [0.15, 0.21, 0.36]];
const FROST_STONE: V3[] = [[0.34, 0.51, 0.60], [0.30, 0.45, 0.56], [0.48, 0.60, 0.68], [0.23, 0.39, 0.51]];

export function growRiver(p: Plot, chapter?: Chapter): Plant[] {
  const stones = chapter === "frost" ? FROST_STONE : chapter === "silk" ? SILK_STONE : STONE;
  const footDye: V3 = chapter === "frost" ? [0.12, 0.23, 0.33] : chapter === "silk" ? [0.085, 0.07, 0.19] : FOOT;
  const { way, rows, span, some, rnd, few, stone, puff, blade, beam, rope, knots, pennants, beside, kind } = p, end = way.z1 - 24, ground = p.ground;
  /** Metres from the water to the wall. On the right a road lies between them. */
  const wall = (z: number, s: number) => (s > 0 ? 5.6 : 1.7) + 0.4 * Math.sin(z * 0.21 + s) + (1 - way.mood(z).wall) * (s > 0 ? 9 : 2.6);
  /** On the left the canyon never ends: where the land opens, two low steps of it stay. */
  const tall = (z: number, s: number) => mix(s > 0 ? 2 : 3.6 + 1.3 * Math.sin(z * 0.17), s > 0 ? 10.2 : 12, way.mood(z).wall);

  // Every row of vines hangs from a beam or from a bridge. Two walls carry them, or two posts where the land is open.
  rows.forEach((row, n) => { const z = row[0].z, k = kind(z); knots(row); if (k === "bridges" ? n % 2 === 0 : k !== "bank" && n % 7 === 3) bridge(row); else if (k === "bank" || way.mood(z).wall < 0.55) gate(row); else trunk(row, n); });
  function trunk(row: Row, n: number): void {
    const { z, y } = row[0], a = beside(z, -1, wall(z, -1) + 1), b = beside(z, 1, wall(z, 1) + 1), t = n % 2 ? 0.35 : -0.35, dye = some(WOOD), r = span(0.2, 0.38), bend = () => span(-0.22, 0.22);
    const line: V3[] = [[a, y + 0.9 + t, z + span(-0.4, 0.4)], [mix(a, row[0].x, 0.6), y + 0.5 + t * 0.4 + bend(), z + bend()], ...row.map((v): V3 => [v.x, v.y + r + 0.04, v.z + bend() * 0.5]), [mix(b, row[row.length - 1].x, 0.6), y + 0.45 - t * 0.4, z], [b, y + 0.9 - t, z + span(-0.4, 0.4)]];
    beam(z, 0, { line, r: (v) => r * mix(1.15, 0.85, v), dye }); for (const v of row) puff(z, 1, { at: [v.x, v.y + r, v.z], size: [0.13, r + 0.05, r + 0.06], dye: ROPE, balls: 1, sway: 0 });
  }
  /** Two posts and a beam, like the gate of a ranch, with pennants outside the paths. */
  function gate(row: Row): void {
    const { z, y } = row[0], a = beside(z, -1, 0.7), b = beside(z, 1, 0.7), dye = some(WOOD); for (const x of [a, b]) { const g = ground(x, z); beam(z, 0, { line: [[x, g - 0.3, z], [x + 0.04, mix(g, y, 0.5), z], [x, y + 0.75, z]], r: (v) => mix(0.24, 0.18, v), dye }); puff(z, 1, { at: [x, y + 0.3, z], size: [0.27, 0.2, 0.27], dye: ROPE, balls: 1, sway: 0 }); }
    beam(z, 0, { line: [[a - 0.9, y + 0.42, z], ...row.map((v): V3 => [v.x, v.y + 0.24, v.z]), [b + 0.9, y + 0.42, z]], r: () => 0.17, dye: times(dye, 1.1) }); pennants(z, [a + 0.2, y + 0.2, z - 0.1], [row[0].x - 0.6, y + 0.12, z - 0.1], 3, 0.42, 1); pennants(z, [row[row.length - 1].x + 0.6, y + 0.12, z - 0.1], [b - 0.2, y + 0.2, z - 0.1], 3, 0.42, 1);
  }
  /** A bridge of planks and rope from wall to wall. The vines are tied below its planks. */
  function bridge(row: Row): void {
    const { z, y } = row[0], a = beside(z, -1, wall(z, -1) + 0.8), b = beside(z, 1, wall(z, 1) + 0.8), long = b - a, deep = 0.95, high = (t: number) => y + 0.24 + 1.5 * (2 * t - 1) ** 2, dye: V3 = [0.5, 0.29, 0.14];
    p.plant(z, 0, (c, fine) => sheet(c, { ring: true, cloth: CLOTH.planks, wide: 2.4, long, across: [4, 4, 4], along: [10, 16, 26], dye: (u) => times(dye, u > 0.2 && u < 0.8 ? 0.85 : 1.1), sun: 0.9, at: (u, v) => { const q = Math.round(u * 4) % 4, dz = q === 0 || q === 3 ? -deep : deep, up = q < 2 ? 0 : 0.12; return [mix(a, b, v), high(v) + up, z + dz]; } }, fine));
    for (const dz of [-deep, deep]) {
      const line: V3[] = []; for (let i = 0; i <= 8; i++) { const t = i / 8; line.push([mix(a, b, t), high(t) + 1.02 - 0.2 * Math.sin(t * Math.PI), z + dz]); } rope(z, 0, line, ROPE, 0.06); if (dz > 0 && few) continue;
      for (let i = 1; i < 14; i++) { const t = i / 14, x = mix(a, b, t); beam(z, dz < 0 ? 0 : 1, { line: [[x, high(t), z + dz], [x, high(t) + 0.5, z + dz], [x, high(t) + 1 - 0.2 * Math.sin(t * Math.PI), z + dz]], r: () => 0.035, dye: ROPE, cloth: CLOTH.rope }); }
    }
    const t0 = 0.05, t1 = 0.95; for (const [f, g] of [[t0, 0.32], [0.32, 0.5], [0.5, 0.68], [0.68, t1]]) pennants(z, [mix(a, b, f), high(f) + 0.98, z - deep - 0.05], [mix(a, b, g), high(g) + 0.84, z - deep - 0.05], few ? 2 : 3, 0.36, 0);
  }

  // The walls: rows of big cushions, each a little behind the one below, so the sky stays wide. Gold bushes and grass on their ledges.
  for (let z = way.z0 - 6; z < way.z1; z += 4.4) for (const s of [-1, 1] as const) {
    const mood = way.mood(z).wall, far = wall(z, s), top = tall(z, s), back = z > end - 4; if (mood < 0.3 && s > 0) { if (rnd() < 0.8) low(z, s); continue; }
    const base = Math.min(ground(beside(z, s, far), z), ground(beside(z, s, far), z + 2), ground(beside(z, s, far), z - 2)); let y = base - 0.9, d = far, row = 0; while (y < top - 0.8) {
      const h = Math.min(top - y, span(2.6, 3.7)), wide = span(2.5, 3.1), deep = span(1.5, 2.1), dz = (row % 2) * 2.2 + span(-0.4, 0.4), x = beside(z, s, d + deep);
      stone(z, 0, { at: [x, y + h / 2, z + dz], size: [deep, h * 0.56, wide], yaw: span(-0.16, 0.16), dye: times(some(stones), mix(0.9, 1.12, y / 10)), low: mix3(footDye, stones[0], y < 1 ? 0.2 : 0.5), square: span(3.6, 5.5), sun: s > 0 ? 0.9 : 1 });
      y += h * 0.97; d += span(0.35, 1.0); row++;
    }
    // Low steps of stone lead from the water up to the wall, so no empty lawn lies between them. On the right they leave the road free.
    if (!back) for (const [e, h, r] of s < 0 ? [[0.95, 0.55, 0.85], [2.3, 1.15, 1.2]] : [[1.0, 0.5, 0.8], [5.2, 1.3, 1.1]]) for (const o of [0, 2.2]) { const w = z + o + span(-0.35, 0.35), q = beside(z, s, e + span(-0.2, 0.2)), g = ground(q, w); if (rnd() < 0.86 && p.free(q, w, r)) stone(z, o ? 1 : 0, { at: [q, g + h * 0.32, w], size: [r, h * 0.8, span(1, 1.45)], yaw: span(-0.3, 0.3), dye: times(some(stones), 1.05), low: footDye, square: 3 }); }
    const x = beside(z, s, d + 1.6); puff(z, 0, { at: [x, y + 0.5, z], size: [span(1.5, 2.2), span(0.9, 1.3), 2], dye: some(GOLD), balls: few ? 2 : 3, tufts: few ? 0 : 3 });
    // Grass hangs over a ledge now and then, and stones have rolled to the foot.
    if (rnd() < 0.5) { const h = span(3, 6.5), q = beside(z, s, far + h * 0.13 + 0.2), dye = some(GOLD); for (let i = 0; i < 5; i++) blade(z, i % 2 ? 1 : 0, { at: [q, h, z + (i - 2) * 0.28], yaw: -s * (1.57 + (i - 2) * 0.3), rise: 0.5, long: span(0.9, 1.4), wide: 0.2, droop: 0.9, dye: times(dye, span(0.9, 1.4)) }); }
    if (!back && rnd() < 0.55) { const r = span(0.4, 0.85), q = beside(z, s, s > 0 ? far - 0.4 : span(0.7, 1.3)), w = z + span(-1.5, 1.5); if (p.free(q, w, r)) stone(z, 0, { at: [q, ground(q, w) + r * 0.4, w], size: [r * 1.2, r * 0.8, r], yaw: rnd() * 3, dye: some(stones), square: 2.6 }); }
    if (!back && rnd() < 0.5 * p.much(z)) { const q = beside(z, s, span(0.6, 1.4)), w = z + span(-2, 2); if (p.free(q, w, 0.6)) tuft(z, q, w); }
  }
  function tuft(z: number, x: number, w: number): void { const dye = some(GOLD), g = ground(x, w) - 0.05; for (let i = 0; i < 6; i++) blade(z, i % 2 ? 1 : 0, { at: [x, g, w], yaw: i * 1.05 + rnd(), rise: 1.15, long: span(0.7, 1.2), wide: 0.09, droop: 0.4, dye: times(dye, span(0.9, 1.5)) }); }
  /** Where the walls open: low gold bushes, and one red rock here and there. */
  function low(z: number, s: 1 | -1): void {
    const d = span(6.5, 9), x = beside(z, s, d), g = ground(x, z); if (!p.free(x, z, 1.6)) return; if (rnd() < 0.3) { const h = span(2.2, 5); stone(z, 0, { at: [beside(z, s, d + 7), g + h * 0.45, z], size: [2.2, h * 0.6, 2.4], yaw: rnd(), dye: some(stones), low: footDye }); }
    puff(z, 0, { at: [x, g + 0.4, z], size: [span(1, 1.6), span(0.7, 1.1), 1.2], dye: some(GOLD), tufts: few ? 0 : 4, balls: 3 }); tuft(z, beside(z, s, span(2.5, 4.5)), z + span(-1.5, 1.5));
  }

  // Water falls from the left wall into the river, and foam of wool stands where it lands.
  for (const [i, s] of p.input.sections.entries()) { const to = p.input.sections[i + 1]?.from ?? end; if (s.kind === "falls") for (let z = s.from + 7, k = 0; z < to - 4; z += 15, k++) fall(z, k % 3 === 2 ? 1 : -1, span(2.6, 3.6)); else if (s.kind !== "bank") fall((s.from + to) / 2 + span(-4, 4), -1, 2.4); }
  function fall(z: number, s: 1 | -1, wide: number): void {
    if (z < way.z0 + 8 || !p.free(beside(z, s, 0.5), z, 1.6)) return; const top = tall(z, s) - 0.6, face = beside(z, s, 2.1), foot = beside(z, s, -0.7), long = top + 3;
    p.plant(z, 0, (c, fine) => sheet(c, { cloth: CLOTH.falls, wide, long, across: [4, 7, 12], along: [6, 10, 16], dye: (_, v) => mix3(WATER, FOAM, Math.max(0, v - 0.72) * 2.4 + (v < 0.12 ? 0.35 : 0)), at: (u, v) => { const t = Math.max(0, (v - 0.14) / 0.86), y = v < 0.14 ? top + 0.18 * Math.sin((v / 0.14) * 1.6) : top * (1 - t * t * 0.5 - t * 0.5) + 0.02, out = v < 0.14 ? mix(2.4, 0, v / 0.14) : 0, bow = Math.sin(u * Math.PI) * 0.35; return [mix(face, foot, Math.sqrt(t)) + s * out - s * bow, y, z + (u - 0.5) * wide * (1 + t * 0.25) + 0.12 * Math.sin(u * 14)]; } }, fine));
    for (let i = 0; i < (few ? 4 : 7); i++) { const r = span(0.4, 0.85); puff(z, i < 4 ? 0 : 1, { at: [foot + s * span(-0.2, 0.7), 0.12, z + (i / 6 - 0.5) * wide * 1.35], size: [r, r * 0.75, r], dye: FOAM, low: [0.45, 0.62, 0.66], balls: 1, wool: true, sway: 0.25 }); }
    stone(z, 0, { at: [face + s * 1.7, top * 0.5 - 0.5, z], size: [1.6, top * 0.55, wide * 0.7], dye: stones[3], low: footDye, square: 4 }); for (const d of [-1, 1]) stone(z, 0, { at: [mix(face, foot, 0.1) + s * 0.5, top * 0.5 - 0.3, z + d * (wide * 0.5 + 0.9)], size: [1.5, top * 0.55, 0.85], dye: some(stones), low: mix3(footDye, stones[0], 0.3), square: 3.2 });
  }
  return p.out;
}
