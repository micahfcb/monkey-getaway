/**
 * The ocean: palms on small isles lean over the way, arches of kelp stand out of the water, and boats lie at anchor. Ropes from palm to mast carry the vines.
 * Hardly anything stands on the right, so the sun and the wide sea stay in the picture.
 */
import type { Plant } from "./grow.ts";
import { CLOTH, FLAGS, mix, sheet, times, type Plot, type Row, type V3 } from "./plot.ts";

const TRUNK: V3[] = [[0.6, 0.36, 0.2], [0.5, 0.29, 0.17]], FROND: V3[] = [[0.07, 0.3, 0.12], [0.12, 0.36, 0.1], [0.04, 0.24, 0.15]], KELP: V3[] = [[0.1, 0.27, 0.07], [0.15, 0.3, 0.05], [0.07, 0.24, 0.1]], ROPE: V3 = [0.74, 0.58, 0.36], MAST: V3 = [0.55, 0.33, 0.18], SAIL: V3 = [0.86, 0.74, 0.56], SAND: V3 = [0.5, 0.31, 0.17], WHITE: V3 = [0.86, 0.8, 0.72];
type Post = { side: 1 | -1; x: number; y: number; z: number };

export function growOcean(p: Plot): Plant[] {
  const { way, rows, span, some, rnd, few, stone, puff, blade, beam, rope, knots, pennants, shore, beside, kind } = p, posts: Post[] = [], ground = p.ground, mid = (z: number) => way.middle(z);
  for (const o of p.input.palms ?? []) palm(o.x, o.z, o.side, o.isle);
  // Boats at anchor. Their masts carry the ropes.
  p.input.sections.forEach((s, i) => { const to = p.input.sections[i + 1]?.from ?? way.z1 - 30; if (s.kind === "masts") for (let z = s.from + 3, side: 1 | -1 = 1; z < to; z += 9.5, side = side === 1 ? -1 : 1) boat(z, side); });
  // Every row hangs from a rope. Where nothing is near that could hold it, a mast stands on a float.
  rows.forEach((row, n) => { const { z } = row[0]; knots(row); if (kind(z) === "kelp" && !p.input.above?.some((q) => Math.abs(q - z) < 15)) arch(row, n); else line(row, hold(z, -1), hold(z, 1)); });

  function hold(z: number, side: 1 | -1): Post { const near = posts.filter((o) => o.side === side && Math.abs(o.z - z) < 8.5).sort((a, b) => Math.abs(a.z - z) - Math.abs(b.z - z))[0]; return near ?? buoy(z + span(0.6, 1.4), side); }
  function line(row: Row, a: Post, b: Post): void {
    const { y } = row[0], first = row[0], last = row[row.length - 1]; rope(first.z, 0, [[a.x, a.y, a.z], ...row.map((v): V3 => [v.x, v.y + 0.12, v.z]), [b.x, b.y, b.z]], ROPE, 0.085, 0);
    for (const [q, v] of [[a, first], [b, last]] as const) { const t = Math.min(0.75, 1.2 / Math.max(1, Math.abs(q.x - v.x))); pennants(first.z, [q.x, q.y - 0.1, q.z], [mix(v.x, q.x, t), mix(v.y + 0.1, q.y, t * 0.8), mix(v.z, q.z, t)], Math.min(few ? 3 : 5, Math.max(1, Math.round(Math.abs(q.x - v.x) / 0.8))), 0.46); } void y;
  }
  function palm(x: number, z: number, s: 1 | -1, size: number): void {
    const g = ground(x, z), lean = span(0.9, 1.7), top: V3 = [x - s * lean, span(8.9, 9.7), z - span(0.2, 0.9)], line: V3[] = [[x, g - 0.4, z], [x + s * 0.55, 2.8, z + 0.25], [x + s * 0.25, 6, z + 0.1], top], dye = some(TRUNK), green = some(FROND);
    // Far away the net of the ground is too wide for so small an isle, so a cushion of sand lies in it.
    stone(z, 0, { at: [x, 0, z], size: [2.6 * size, Math.max(0.4, g + 0.2), 2.6 * size], dye: SAND, low: times(SAND, 0.75), square: 2.5, sun: 0.8 });
    beam(z, 0, { line, r: (v) => mix(0.44, 0.24, v), dye, foot: 0.35, folds: 6, cloth: CLOTH.rings }); posts.push({ side: s, x: x - s * lean * 0.72, y: 8.55, z: top[2] + 0.2 });
    const many = few ? 8 : 11; for (let i = 0; i < many; i++) { const a = (i / many) * 6.283 + rnd() * 0.3, up = i % 2; blade(z, i % 4 === 3 ? 1 : 0, { at: [top[0], top[1] + 0.1, top[2]], yaw: a, rise: up ? 0.85 : 0.35, long: span(3.4, 4.3), wide: span(0.6, 0.75), droop: up ? 0.75 : 0.85, dye: times(green, span(0.8, 1.25)), cuts: 7, roll: span(-0.3, 0.3) }); }
    for (let i = 0; i < 3; i++) puff(z, i ? 1 : 0, { at: [top[0] + Math.cos(i * 2.1) * 0.3, top[1] - 0.25, top[2] + Math.sin(i * 2.1) * 0.3 - 0.1], size: [0.27, 0.27, 0.27], dye: [0.34, 0.17, 0.08], balls: 1, sway: 0 });
    if (rnd() < 0.7) for (let i = 0; i < 5; i++) blade(z, i % 2 ? 1 : 0, { at: [x + s * 1.1 * size, g + 0.02, z - 0.7], yaw: i * 1.3, rise: 1, long: span(0.8, 1.3), wide: 0.13, droop: 0.5, dye: some(FROND) });
  }
  /** A slim mast on a round float. */
  function buoy(z: number, s: 1 | -1): Post {
    const x = mid(z) + s * (shore(z, s) + 0.5), dye = times(MAST, span(0.9, 1.2)); if (p.input.keep.some((k) => Math.hypot(k.x - x, k.z - z) < k.r + 0.6)) z += 1.6;
    stone(z, 0, { at: [x, 0.12, z], size: [0.85, 0.34, 0.85], dye: some(FLAGS), low: times(FLAGS[1], 0.5), square: 2.3 }); stone(z, 1, { at: [x, 0.44, z], size: [0.52, 0.2, 0.52], dye: WHITE, square: 2.3 }); beam(z, 0, { line: [[x, 0, z], [x + s * 0.06, 4.5, z], [x, 9.3, z]], r: (v) => mix(0.17, 0.1, v), dye });
    flag([x, 9.2, z], s, z); const o: Post = { side: s, x, y: 8.75, z }; posts.push(o); return o;
  }
  function flag(at: V3, s: number, z: number): void { const dye = some(FLAGS); p.plant(z, 0, (c, fine) => sheet(c, { at: (u, v) => [at[0] + s * v * 1.3, at[1] - 0.05 - u * 0.62 * (1 - v * 0.85) - v * 0.3, at[2] + 0.12 * Math.sin(v * 5)], wide: 0.62, long: 1.3, dye: () => dye, cloth: CLOTH.sail, sway: (_, v) => v * 0.9, across: [1, 1, 2], along: [2, 4, 7] }, fine)); }
  /** A round felt boat with a sail. It lies beside the way, and its net hangs up to dry. */
  function boat(z: number, s: 1 | -1): void {
    const x = mid(z) + s * (shore(z, s) + 2.6), long = 3.1, wide = 1.35, band = some([FLAGS[1], FLAGS[2], FLAGS[3]]), high = 10.6; if (!p.free(x, z, 2.6) || (p.input.palms ?? []).some((o) => Math.abs(o.z - z) < 6 && o.side === s)) return;
    p.plant(z, 0, (c, fine) => sheet(c, { cloth: CLOTH.sail, wide: 3.4, long: long * 2, across: [6, 10, 12], along: [6, 12, 16], dye: (u) => (Math.abs(u - 0.5) > 0.47 ? WHITE : Math.abs(u - 0.5) > 0.16 ? band : times(WHITE, 0.7)), at: (u, v) => { const a = (u - 0.5) * Math.PI, e = v * 2 - 1, w = wide * Math.sqrt(Math.max(0, 1 - Math.abs(e) ** 2.6)), rise = 0.95 + 0.55 * e * e; return [x + Math.sin(a) * w, -0.35 + (1 - Math.cos(a)) * (rise + 0.35), z + e * long]; } }, fine));
    stone(z, 0, { at: [x, 0.55, z], size: [wide * 0.86, 0.12, long * 0.8], dye: times(MAST, 1.3), square: 2.4 });
    beam(z, 0, { line: [[x, 0.3, z + 0.3], [x, 5, z + 0.3], [x, high, z + 0.3]], r: (v) => mix(0.17, 0.09, v), dye: MAST }); beam(z, 0, { line: [[x, 2, z + 0.2], [x + s * 0.25, 2.05, z - 1.4], [x + s * 0.5, 2.15, z - 2.9]], r: () => 0.09, dye: MAST });
    p.plant(z, 0, (c, fine) => sheet(c, { cloth: CLOTH.sail, wide: 3, long: 7.6, across: [3, 5, 8], along: [6, 12, 12], sun: 0.8, dye: (_, v) => (Math.round(v * 12) % 5 > 2 || v < 0.05 ? band : times(SAIL, 0.8)), sway: (u, v) => Math.sin(u * 3.1) * 0.25 * (1 - v), at: (u, v) => { const w = u * (1 - v) * 3; return [x + s * (0.12 + w * 0.17 + 0.55 * Math.sin(u * Math.PI) * (1 - v)), mix(2.25, high - 0.5, v), z + 0.15 - w]; } }, fine));
    flag([x, high, z + 0.3], s, z); posts.push({ side: s, x, y: 8.9, z: z + 0.3 });
    const o = z + 4.7, q = mid(o) + s * (shore(o, s) + 1.9); if (p.free(q, o, 1)) { rope(o, 0, [[x, 8.6, z + 0.3], [q, 6.2, o], [q + s * 0.3, 7.6, o + 4.6]], ROPE, 0.06); p.plant(o, 0, (c, fine) => sheet(c, { cloth: CLOTH.net, wide: 7, long: 3, across: [5, 8, 12], along: [3, 4, 6], dye: () => [0.62, 0.46, 0.3], sway: (_, v) => v * 0.4, at: (u, v) => { const top = u < 0.5 ? mix(8.6, 6.2, Math.sin(u * Math.PI)) : mix(7.6, 6.2, Math.sin(u * Math.PI)); return [mix(x, q, Math.min(1, u * 2)) + s * 0.2 * v, top - v * (2.6 + 0.8 * Math.sin(u * Math.PI)), mix(z + 0.3, o + 4.6, u)]; } }, fine)); }
  }
  /** Two stalks of kelp bend over the way and hold each other. Leaves stand off outside, and small floats sit on them. */
  function arch(row: Row, n: number): void {
    const { z, y } = row[0], dye = some(KELP), m = mid(z); void n;
    for (const s of [-1, 1] as const) {
      const e = shore(z, s) + span(0.2, 0.7), f = shore(z, -s), w = s * 0.14, line: V3[] = [[m + s * (e + 0.7), -0.6, z + w], [m + s * (e + 0.85), 3, z + w * 2], [m + s * (e + 0.1), 6.3, z + w], [m + s * e * 0.62, y + 0.75, z], [m, y + 0.62 + w, z - w], [m - s * f * 0.55, y + 0.8, z - w], [m - s * f * 0.98, y + 1.9, z + w * 2]];
      beam(z, 0, { line, r: (v) => mix(0.24, 0.09, v) * (1 + 0.5 * Math.exp(-v * 9)), dye });
      beam(z, few ? 2 : 1, { line: line.map(([a, b, c], i): V3 => [a + s * 0.22 * Math.cos(i * 2.2), b + 0.1, c + 0.3 * Math.sin(i * 2.2)]), r: (v) => mix(0.13, 0.06, v), dye: times(dye, 1.3) });
      const spots: [number, V3][] = [[1.6, [m + s * (e + 0.85), 1.6, z]], [3, [m + s * (e + 0.85), 3, z]], [4.4, [m + s * (e + 0.6), 4.4, z]], [5.8, [m + s * (e + 0.2), 5.8, z]], [7, [m + s * e * 0.82, 7.1, z]], [8, [m + s * e * 0.5, y + 0.8, z]], [8.6, [m + s * e * 0.2, y + 0.7, z]]];
      spots.forEach(([h, at], i) => { for (const k of few && i % 2 ? [0] : i < 5 ? [0, 1, 2] : [0, 1]) { const up = i >= 5; blade(z, k === 2 || few && k ? 1 : 0, { at, yaw: up ? span(-0.9, 0.9) + (k ? Math.PI : 0) : s * (1.57 + (k - 1) * 0.8 + span(-0.3, 0.3)), rise: up ? span(0.7, 1.1) : span(0.2, 0.9), long: up ? span(1.3, 2) : span(2.4, 3.8), wide: up ? span(0.26, 0.36) : span(0.36, 0.52), droop: up ? 0.3 : span(0.5, 0.9), dye: times(some(KELP), span(0.8, 1.35)), roll: span(-0.4, 0.4) }); } if (i % 2 && i < 6) stone(z, i > 3 ? 1 : 0, { at: [at[0] - s * 0.1, h + 0.3, z - 0.32], size: [0.2, 0.26, 0.2], dye: [0.4, 0.26, 0.6], square: 2 }); });
      if (rnd() < 0.6) stone(z, 0, { at: [m + s * (e + 1), -0.1, z + 0.4], size: [1.3, 0.55, 1], yaw: rnd(), dye: [0.4, 0.24, 0.34], low: [0.12, 0.08, 0.16], square: 2.5 });
    }
    // The vines are tied to the kelp with a short piece of rope.
    rope(z, 0, [[m - shore(z, -1) * 0.8, y + 0.75, z], ...row.map((v): V3 => [v.x, v.y + 0.2, v.z]), [m + shore(z, 1) * 0.8, y + 0.75, z]], ROPE, 0.06); void beside;
  }
  return p.out;
}
