/**
 * The volcano: ribs of stuffed black rock bend over the way, and warm light comes out of their seams. Ropes with lanterns hang between them.
 * All that glows stands on the banks. Smoke is soft wool. Exciting, not scary.
 */
import type { Plant } from "./grow.ts";
import { CLOTH, mix, mix3, sheet, times, type Plot, type Row, type V3 } from "./plot.ts";

const BLACK: V3[] = [[0.085, 0.06, 0.115], [0.115, 0.07, 0.12], [0.07, 0.06, 0.13]], DEEP: V3 = [0.03, 0.018, 0.045], ROPE: V3 = [0.42, 0.27, 0.3], LAMP: V3[] = [[1, 0.34, 0.08], [1, 0.24, 0.1], [1, 0.4, 0.12]], SMOKE: V3[] = [[0.72, 0.46, 0.56], [0.62, 0.42, 0.62], [0.82, 0.55, 0.52]], LAVA: V3[] = [[0.86, 0.17, 0.035], [0.72, 0.085, 0.04]], LILAC: V3 = [0.3, 0.2, 0.42], PLANT: V3[] = [[0.2, 0.1, 0.34], [0.09, 0.2, 0.3], [0.34, 0.12, 0.3]];

export function growVolcano(p: Plot): Plant[] {
  const { way, rows, span, some, rnd, few, stone, puff, blade, beam, rope, knots, shore, beside, kind } = p, ground = p.ground, end = way.z1 - 24, mid = way.middle;
  const wall = (z: number, s: number) => 2.7 + 0.6 * Math.sin(z * 0.23 + s * 2) + (1 - way.mood(z).wall) * 6, tall = (z: number) => mix(1.6, 9.5, way.mood(z).wall);
  rows.forEach((row, n) => { const { z } = row[0], k = kind(z); knots(row); if (k === "ribs" ? n % 2 === 0 : k === "seams" ? n % 3 === 0 : false) rib(row); else lanterns(row); });
  /** Two ribs of rock grow out of the banks and meet high over the middle. */
  function rib(row: Row): void {
    const { z, y } = row[0], m = mid(z), dye = some(BLACK), left = span(-0.5, 0.5);
    for (const s of [-1, 1]) { const e = shore(z, s) + 0.9, x = m + s * (e + 1.1); const line: V3[] = [[x + s * 0.7, ground(x, z) - 0.8, z + 0.6], [x + s * 0.25, 3, z + 0.35], [m + s * (e + 0.3), 6.2, z + 0.12], [m + s * e * 0.66, y + 1.05, z], [m + left - s * 0.35, y + 0.75, z]]; beam(z, 0, { line, r: (v) => mix(1.02, 0.36, v ** 0.75), dye: times(dye, 1.15), big: true, cloth: CLOTH.rib });
      stone(z, 0, { at: [x + s * 1.2, ground(x, z) + 0.4, z + 0.5], size: [1.7, 1.2, 1.5], yaw: rnd(), dye: some(BLACK), low: DEEP, ember: true, square: 2.7 }); }
    stone(z, 0, { at: [m + left, y + 0.8, z], size: [0.62, 0.5, 0.55], dye: times(dye, 1.2), low: DEEP, ember: true, square: 2.4 });
    rope(z, 0, [[m - shore(z, -1) * 0.72, y + 0.8, z], ...row.map((v): V3 => [v.x, v.y + 0.16, v.z]), [m + shore(z, 1) * 0.72, y + 0.8, z]], ROPE, 0.08);
  }
  /** A rope from bank to bank. Outside the paths lanterns hang on it. */
  function lanterns(row: Row): void {
    const { z, y } = row[0], open = way.mood(z).wall < 0.7, ends = ([-1, 1] as const).map((s): V3 => { const x = beside(z, s, open ? 0.8 : wall(z, s) + 1); if (open) { const g = ground(x, z); beam(z, 0, { line: [[x + s * 0.3, g - 0.3, z], [x + s * 0.1, 4.5, z], [x, y + 1.35, z]], r: (v) => mix(0.24, 0.13, v), dye: times(BLACK[1], 2.2), cloth: CLOTH.rings }); } return [x, y + (open ? 1.2 : 1.7), z]; }), a = row[0], b = row[row.length - 1];
    rope(z, 0, [ends[0], ...row.map((v): V3 => [v.x, v.y + 0.14, v.z]), ends[1]], ROPE, 0.085);
    ([[ends[0], a, -1], [ends[1], b, 1]] as const).forEach(([q, v, s]) => { const wide = Math.abs(q[0] - v.x), many = Math.min(3, Math.floor((wide - 0.9) / 1.15)); for (let i = 0; i < Math.max(1, many); i++) { const x = v.x + s * (many > 0 ? 1.25 + i * 1.15 : wide * 0.8), t = Math.abs(x - v.x) / wide, h = mix(v.y + 0.14, q[1], t), r = span(0.24, 0.33); lamp([x, h - r - 0.16, z], r, z); } });
  }
  function lamp(at: V3, r: number, z: number): void { const dye = some(LAMP); stone(z, 0, { at, size: [r, r * 1.12, r], dye, low: times(dye, 0.6), lamp: true, square: 2.3 }); puff(z, 1, { at: [at[0], at[1] + r * 1.12, at[2]], size: [r * 0.5, 0.08, r * 0.5], dye: ROPE, balls: 1, sway: 0 }); }

  // The banks: walls of stuffed black rock. The seams glow. Violet plants stand before them.
  for (let z = way.z0 - 6; z < way.z1; z += 4.2) for (const s of [-1, 1] as const) {
    const top = tall(z), back = z > end - 4; let y = -0.5, d = wall(z, s), row = 0;
    while (y < top - 0.6) { const h = Math.min(top - y + 0.4, span(2.1, 3.3)), deep = span(1.5, 2.2), dz = (row % 2) * 2.1 + span(-0.5, 0.5), x = beside(z, s, d + deep); if (p.free(x, z + dz, deep) || d > 6) stone(z, 0, { at: [x, y + h / 2, z + dz], size: [deep, h * 0.62, span(1.9, 2.6)], yaw: span(-0.4, 0.4), dye: times(some(BLACK), span(0.9, 1.5)), low: DEEP, ember: true, square: span(2.4, 3) }); y += h * 0.9; d += span(0.5, 1.2); row++; }
    if (!back && rnd() < 0.75 * p.much(z)) { const x = beside(z, s, span(1, 2.1)), w = z + span(-1.5, 1.5), g = ground(x, w), dye = some(PLANT); if (p.free(x, w, 0.8)) for (let i = 0; i < 6; i++) blade(z, i % 2 ? 1 : 0, { at: [x, g - 0.05, w], yaw: i * 1.05 + rnd(), rise: span(0.8, 1.2), long: span(0.9, 1.7), wide: 0.2, droop: 0.5, dye: times(dye, span(0.9, 1.6)) }); }
    if (!back && rnd() < 0.4) { const r = span(0.35, 0.7), x = beside(z, s, span(0.6, 1.6)), w = z + span(-2, 2); if (p.free(x, w, r)) stone(z, 0, { at: [x, ground(x, w) + r * 0.4, w], size: [r * 1.2, r * 0.9, r], yaw: rnd() * 3, dye: some(BLACK), low: DEEP, ember: rnd() < 0.5, square: 2.4 }); }
  }
  // In the seams lava falls down the walls: a ribbon of satin that glows. It lands on the bank, never in the way.
  p.input.sections.forEach((q, i) => { const to = p.input.sections[i + 1]?.from ?? end; if (q.kind === "seams") for (let z = q.from + 6, s: 1 | -1 = -1; z < to - 3 && z < end; z += 11, s = s === 1 ? -1 : 1) fall(z, s); });
  function fall(z: number, s: 1 | -1): void {
    const top = tall(z) - 0.5, wide = span(2, 2.8), face = beside(z, s, 2.7), foot = beside(z, s, 1.1), g = ground(foot, z), long = top + 2.5; if (!p.free(foot, z, 1.3)) return;
    p.plant(z, 0, (c, fine) => sheet(c, { cloth: CLOTH.falls, wide, long, across: [4, 7, 12], along: [6, 10, 16], dye: (_, v) => mix3(LAVA[0], LAVA[1], v), at: (u, v) => { const t = Math.max(0, (v - 0.14) / 0.86), y = v < 0.14 ? top + 0.18 * Math.sin((v / 0.14) * 1.6) : mix(top, g + 0.05, t * t * 0.5 + t * 0.5), out = v < 0.14 ? mix(2.6, 0, v / 0.14) : 0; return [mix(face, foot, Math.sqrt(t)) + s * out - s * Math.sin(u * Math.PI) * 0.35, y, z + (u - 0.5) * wide * (1 + t * 0.3) + 0.12 * Math.sin(u * 14)]; } }, fine));
    for (let i = 0; i < (few ? 3 : 5); i++) { const r = span(0.4, 0.7); puff(z, 0, { at: [foot + s * span(-0.2, 0.6), g + 0.12, z + (i / 4 - 0.5) * wide * 1.3], size: [r, r * 0.7, r], dye: SMOKE[i % 3], low: [0.8, 0.3, 0.14], balls: 1, wool: true, sway: 0.25 }); }
    stone(z, 0, { at: [face + s * 1.8, top * 0.5 - 0.5, z], size: [1.6, top * 0.55, wide * 0.75], dye: BLACK[1], low: DEEP, square: 4 }); for (const d of [-1, 1]) stone(z, 0, { at: [mix(face, foot, 0.1) + s * 0.6, top * 0.5 - 0.3, z + d * (wide * 0.5 + 0.9)], size: [1.5, top * 0.53, 0.9], dye: times(some(BLACK), 1.2), low: DEEP, ember: true, square: 3.2 });
  }
  // On the terraces: round tables of stone, piled up like cushions, a lamp on each. They stay low, so the great cone is in the picture.
  p.input.sections.forEach((q, i) => { const to = p.input.sections[i + 1]?.from ?? end; if (q.kind === "terrace") for (let z = q.from + 4, n = 0; z < to - 2 && z < end; z += 5.5, n++) pile(z, n % 2 ? 1 : -1, n); });
  function pile(z: number, s: 1 | -1, n: number): void {
    const x = beside(z, s, span(3.4, 4.6)), g = ground(x, z), many = 2 + (n >> 1) % 3; if (!p.free(x, z, 1.9)) return; let y = g - 0.1, r = span(1.6, 2);
    for (let i = 0; i < many; i++) { stone(z, 0, { at: [x + span(-0.15, 0.15), y + 0.34, z], size: [r, 0.46, r], yaw: rnd() * 3, dye: times(i % 2 ? LILAC : BLACK[1], i % 2 ? 1 : 1.8), low: DEEP, ember: i % 2 === 0, square: 2.8 }); y += 0.74; r *= 0.78; }
    lamp([x, y + 0.42, z], 0.46, z);
  }
  // Vents: a round chimney of rock, and a warm cloud of wool that climbs out of it.
  p.input.sections.forEach((q, i) => { const to = p.input.sections[i + 1]?.from ?? end; for (let z = q.from + (q.kind === "smoke" ? 5 : 21), s: 1 | -1 = 1; z < to - 3 && z < end; z += q.kind === "smoke" ? 9 : 34, s = s === 1 ? -1 : 1) vent(z, s); });
  function vent(z: number, s: 1 | -1): void {
    const own = kind(z) === "smoke", x = beside(z, s, own ? 2.8 : wall(z, s) + 2.4), g = ground(x, z), h = own ? 2.7 : Math.max(tall(z) * 0.75, 3.4); if (!p.free(x, z, 1.5)) return; stone(z, 0, { at: [x, g + h * 0.4, z], size: [1.7, h * 0.62, 1.7], dye: times(BLACK[1], 1.4), low: DEEP, ember: true, square: 2.5 });
    const dye = some(SMOKE); let y = h + 0.6, r = own ? 0.95 : 0.75, px = x; for (let i = 0; i < (few ? 5 : 7); i++) { puff(z, 0, { at: [px, y, z + span(-0.4, 0.4)], size: [r * 1.15, r, r * 1.1], dye: mix3(dye, [0.85, 0.7, 0.76], i / 8), low: mix3([0.8, 0.3, 0.14], times(dye, 0.6), Math.min(1, i / 3)), balls: few ? 2 : 3, wool: true, sway: 0.25 + i * 0.12, back: true }); y += r * 1.15; px += (own && i > 2 ? -0.7 : 1) * s * r * span(0.1, 0.5); r += span(0.22, own ? 0.5 : 0.42); }
  }
  return p.out;
}
