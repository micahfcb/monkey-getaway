/**
 * Where the jungle grows. A few great trees stand on the banks and reach over the water: their boughs, and leaf bridges between them, carry all vines.
 * Around them: a roof of cushions, walls of bushes behind the banks, and big leaves at the edges. Nothing hangs into the zone of the paths.
 */
import { clamp, mix, random } from "../random.ts";
import { amountAt, kindAt, type JungleInput, type Way } from "./plan.ts";
import { bush, curve, leaf, wood, type Cloth, type Fine, type V3 } from "./shapes.ts";

/** One thing of the jungle. `z`: where it counts. `from`: it is only drawn in forms at least so fine. */
export type Plant = { z: number; from: Fine; draw(c: Cloth, fine: Fine): void };
type Tree = { side: 1 | -1; x: number; y: number; z: number; r: number; top: number; load: number; /** Middle of the trunk, from its foot to its top. */ stem(v: number): V3 };
type Vine = JungleInput["vines"][number];

const BARK: V3[] = [[0.3, 0.155, 0.075], [0.25, 0.14, 0.08], [0.34, 0.185, 0.09]];
/** Greens from the shade to the sun: foot and top of a cushion. */
const DEEP: V3 = [0.008, 0.04, 0.02], GREENS: V3[] = [[0.05, 0.17, 0.028], [0.032, 0.13, 0.045], [0.085, 0.21, 0.03], [0.026, 0.105, 0.05]], FRESH: V3[] = [[0.1, 0.29, 0.03], [0.055, 0.22, 0.05], [0.16, 0.33, 0.035]];
/** Flowers keep to violet, white and coral. Yellow is for bananas, red for trucks, pink for vines. */
const PETALS: V3[] = [[0.42, 0.2, 0.72], [0.86, 0.8, 0.74], [0.84, 0.3, 0.2]];
const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];

export function grow(input: JungleInput, way: Way, ground: (x: number, z: number) => number, amount: number): Plant[] {
  const rnd = random(input.seed * 47 + 11), out: Plant[] = [], span = (a: number, b: number) => mix(a, b, rnd()), some = <T>(l: T[]): T => l[Math.floor(rnd() * l.length)];
  const plant = (z: number, from: Fine, draw: Plant["draw"]) => { if (!left) out.push({ z, from, draw }); };
  /** In a section with a smaller `amount` some decoration is left out. The dice are still thrown, so all others stay in their places. Nothing that carries a vine goes. */
  let left = false; const thin = random(input.seed * 13 + 7), maybe = (z: number, draw: () => void) => { const was = left, much = amountAt(input.sections, z); if (much < 1 && thin() > much) left = true; draw(); left = was; };
  /** The first dry place beside the way. */
  const known = new Map<string, number>(), shore = (z: number, side: number): number => {
    const key = `${Math.round(z)} ${side}`, old = known.get(key); if (old !== undefined) return old;
    const m = way.middle(z); let d = way.half(z); while (d < 40 && ground(m + side * d, z) < 0.12) d += 0.4; known.set(key, d); return d;
  };
  const beside = (z: number, side: number, d: number) => way.middle(z) + side * (shore(z, side) + d);
  const free = (x: number, z: number, r: number) => input.keep.every((k) => Math.hypot(k.x - x, k.z - z) > k.r + r);
  /** On weak tablets there are fewer pieces of everything, never fewer kinds. */
  const few = amount < 0.6, thatch = few ? 21 : 30;
  const sunAt = (z: number, high: number) => mix(1, mix(0.2, 0.95, clamp((high - 2) / 11)), way.mood(z).gloom);

  /** A stuffed bush. `balls`: 1 for moss and knots. */
  const puff = (z: number, from: Fine, at: V3, size: V3, dye: V3, o: { sun?: number; balls?: number; low?: V3; sway?: number; bloom?: boolean; tufts?: number; back?: boolean } = {}) => { const seed = Math.floor(rnd() * 1e6), sun = o.sun ?? sunAt(z, at[1] + size[1] * 0.5), low = o.low ?? mix3(DEEP, dye, 0.16); plant(z, from, (c, fine) => bush(c, { ...o, at, size, dye, low, seed, sun }, fine)); };
  const blade = (z: number, from: Fine, l: Parameters<typeof leaf>[1]) => { const sun = l.sun ?? sunAt(z, l.at[1] + 2.4); plant(z, from, (c, fine) => leaf(c, { ...l, sun }, fine)); };
  /** A fan of big leaves out of one point. `toward`: the heading of its middle. */
  function fan(z: number, at: V3, toward: number, open: number, many: number, long: number, from: Fine, hang = false): void { maybe(z, () => fanOut(z, at, toward, open, many, long, from, hang)); }
  function fanOut(z: number, at: V3, toward: number, open: number, many: number, long: number, from: Fine, hang: boolean): void {
    const dye = some(FRESH), cuts = rnd() < 0.55 ? 5 : 0, heart = !cuts && rnd() < 0.5;
    for (let i = 0; i < many; i++) { const k = many > 1 ? i / (many - 1) - 0.5 : 0, size = long * span(0.78, 1.12) * (1 - 0.35 * Math.abs(k)); blade(z, i % 2 && from < 2 ? ((from + 1) as Fine) : from, { at, yaw: toward + k * open + span(-0.15, 0.15), rise: hang ? span(-0.7, -0.1) : span(0.75, 1.2) - Math.abs(k) * 0.5, long: size, wide: size * (cuts ? 0.2 : heart ? 0.36 : 0.23), droop: hang ? 0.35 : span(0.42, 0.72), dye: times(dye, span(0.72, 1.1)), cuts, heart, roll: span(-0.25, 0.25) }); }
  }
  function flower(z: number, at: V3, size: number): void { maybe(z, () => bloom(z, at, size)); }
  function bloom(z: number, at: V3, size: number): void { const dye = some(PETALS), yaw = rnd() * 6; for (let i = 0; i < 5; i++) blade(z, 1, { at, yaw: yaw + i * 1.2566, rise: 0.5, long: size, wide: size * 0.42, droop: 0.35, dye, heart: true, sun: 0.9 }); puff(z, 1, [at[0], at[1] + size * 0.12, at[2]], [size * 0.2, size * 0.2, size * 0.2], [0.9, 0.62, 0.2], { sun: 1, balls: 1, low: [0.6, 0.3, 0.06], sway: 0 }); }

  // Every row of vines, and the places of the great single things: the fallen giant and the gates of roots. Both stand at a row, and its vines hang from them.
  const rows: Vine[][] = []; for (const v of [...input.vines].sort((a, b) => a.z - b.z || a.x - b.x)) { const row = rows.at(-1); if (row && Math.abs(row[0].z - v.z) < 0.6) row.push(v); else rows.push([v]); }
  const kind = (z: number) => kindAt(input.sections, z), rowAt = (z: number) => rows.reduce((a, b) => (Math.abs(b[0].z - z) < Math.abs(a[0].z - z) ? b : a)), logs = new Set<Vine[]>(), gates = new Set<Vine[]>();
  input.sections.forEach((s, i) => { const to = input.sections[i + 1]?.from ?? way.z1; if (s.kind === "trunk") logs.add(rowAt((s.from + to) / 2)); if (s.kind === "roots") for (let z = s.from + 8; z < to - 5; z += 17) gates.add(rowAt(z)); });
  const single = (z: number, most: number) => [...logs, ...gates].some((r) => Math.abs(r[0].z - z) < most);

  // Great trees, now left, now right. Each stands where no danger waits.
  const trees: Tree[] = [], end = way.z1 - 26; let side: 1 | -1 = rnd() < 0.5 ? 1 : -1;
  for (let want = way.z0 - 3; want < end; want += span(11.5, 15)) {
    if (kind(want) === "tunnel" || single(want, 5)) continue;
    side = side === 1 ? -1 : 1; let best: { cost: number; x: number; z: number } | null = null;
    for (let dz = -5; dz <= 5; dz += 0.7) for (const d of [2, 3, 4.2]) { const z = want + dz, x = beside(z, side, d), cost = Math.abs(dz) + d * 1.4; if ((!best || cost < best.cost) && free(x, z, 1.7)) best = { cost, x, z }; }
    if (best) trees.push({ side, ...best, y: ground(best.x, best.z) - 0.25, r: span(0.62, 0.86), top: span(13, 16), load: 0, stem: () => [0, 0, 0] });
  }
  const barkOf = new Map(trees.map((t) => [t, some(BARK)]));
  for (const t of trees) {
    const { x, y, z, r, top } = t, s = t.side, line: V3[] = [[x, y, z], [x + s * 0.25, mix(y, top, 0.3), z + 0.2], [x - s * 0.3, mix(y, top, 0.65), z - 0.1], [x - s * 1.1, top, z + span(-0.6, 0.6)]], dye = barkOf.get(t)!, turn = rnd() * 6; const stem = curve(line); t.stem = (v) => stem(clamp(v), [0, 0, 0]);
    plant(z, 0, (c, fine) => wood(c, { line, r: (v) => r * mix(1.05, 0.6, v), dye, foot: 0.95, folds: 5, turn, sun: sunAt(z, 6) }, fine));
    for (let i = 0; i < (few ? 2 : 3); i++) { const a = turn + i * 2.1, far = i ? span(2, 3) : 0; puff(z, 0, [x - s * 1.1 + Math.cos(a) * far, top + (i ? span(-0.6, 0.6) : 1.6), z + Math.sin(a) * far], [span(2.8, 3.5), span(1.5, 2), span(2.8, 3.5)], some(GREENS), { sun: 0.95, balls: few ? 2 : 3, back: true }); }
    // Ferns at its foot, and a plant that sits high on the trunk.
    fan(z, [x - s * 0.7, y + 0.35, z - 0.7], s > 0 ? -2.2 : 2.2, 3, 5, 1.5, 1); if (rnd() < 0.8) fan(z, [x - s * 0.55, mix(y, top, 0.36), z - 0.45], s > 0 ? -2.3 : 2.3, 2.6, 5, 1.9, 1, true);
  }

  // Every row of vines gets something to hang from.
  const near = (z: number, side: number, most: number) => trees.filter((t) => t.side === side && Math.abs(t.z - z) < most).sort((a, b) => Math.abs(a.z - z) + a.load * 3 - Math.abs(b.z - z) - b.load * 3)[0];
  rows.forEach((row, n) => {
    for (const v of row) puff(v.z, 0, [v.x, v.y + 0.1, v.z], [0.3, 0.26, 0.3], [0.09, 0.25, 0.03], { sun: 0.85, balls: 1, sway: 0 });
    if (logs.has(row)) { giant(row); return; } if (gates.has(row)) gate(row[0].z);
    const { z } = row[0], left = near(z, -1, 17), right = near(z, 1, 17), bridge = left && right && n % 4 === 2, t = !left ? right : !right ? left : Math.abs(left.z - z) + left.load * 3 < Math.abs(right.z - z) + right.load * 3 ? left : right;
    if (gates.has(row) || kind(z) === "tunnel" || !t || [...logs, ...gates].some((r) => r[0].z > z && r[0].z - z < 15)) hangBridge(row, side_(z, -1), side_(z, 1)); else if (bridge) hangBridge(row, left, right); else reach(row, t);
  });

  /** Where a liana leaves the picture when no tree is near. */
  function side_(z: number, s: number): { x: number; z: number } { return { x: way.middle(z) + s * (shore(z, s) + 0.4), z }; }
  /** A point of the arch over the way, from 0 on the left bank to 1 on the right one. Its shoulders are high, so that it stays off the outer paths. */
  function arch(z: number, t: number, high: number, out: number): V3 {
    const a = Math.PI * (1 - t), c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** 2.8 + Math.abs(s) ** 2.8) ** (-1 / 2.8), side = c < 0 ? -1 : 1, x = way.middle(z) + c * k * (shore(z, side) + out); return [x, Math.max(0, high * s * k) + (s < 0.05 ? ground(x, z) - 0.2 : 0), z];
  }
  /** The leaf tunnel: hoops of bent wood, thatched with big leaves. The sun shines through them. */
  function hoop(z: number): void {
    const high = span(10, 10.6), dye = some(BARK), line: V3[] = []; for (let i = 0; i <= 8; i++) { const p = arch(z, i / 8, high, 1.1); line.push([p[0], p[1], p[2] + span(-0.35, 0.35)]); }
    plant(z, 0, (c, fine) => wood(c, { line, r: () => 0.17, dye: times(dye, 0.8), sun: 0.3 }, fine));
    for (let i = 0; i < thatch; i++) {
      const t = (i + rnd()) / thatch, dz = i % 2 ? 1.6 : 0, p = arch(z + dz, t, high + 0.25, 1.35), s = t < 0.5 ? -1 : 1, top = 1 - Math.abs(t - 0.5) * 2, long = span(2.1, 3);
      // On the sides they hang along the hoop, at the top they lie across it.
      blade(z, i % (few ? 2 : 3) ? 0 : 1, { at: [p[0] - s * 0.25, p[1] + 0.35, p[2]], yaw: s * mix(1.75, 1.2, rnd()) + (rnd() < 0.35 ? Math.PI : 0) * top, rise: mix(-1.1, -0.05, top), long, wide: long * 0.33, droop: mix(0.15, 0.3, top), dye: times(some(FRESH), span(0.55, 1.05)), sun: span(0.35, 0.9), heart: rnd() < 0.4, roll: span(-0.3, 0.3) });
    }
    for (const t of [0.09, 0.2, 0.33, 0.5, 0.67, 0.8, 0.91]) { const p = arch(z + 1, t + span(-0.03, 0.03), high + 1.6, 2.6); puff(z, 0, [p[0], Math.max(p[1], 1.4), p[2]], [span(2, 2.6), span(1.7, 2.2), 2.3], times(some(GREENS), 0.55), { sun: 0.5, back: true, balls: few ? 2 : 3 }); }
    for (const s of [-1, 1]) if (rnd() < 0.55) { const p = arch(z, s < 0 ? 0.13 : 0.87, high, 0.8); flower(z, [p[0] - s * 0.2, p[1], p[2] - 0.5], span(0.45, 0.65)); }
  }
  /** The fallen giant. It lies on both banks, high over all paths. */
  function giant(row: Vine[]): void {
    const { z, y } = row[0], s = rnd() < 0.5 ? 1 : -1, R = 1.3, at = y + 0.12 + R, mid = way.middle(z), a = mid + s * (shore(z, s) + 4.4), b = mid - s * (shore(z, -s) + 7.5), dye: V3 = [0.27, 0.15, 0.085], line: V3[] = [[a, at + 0.35, z - 0.2], [mix(a, b, 0.25), at + 0.02, z], [mix(a, b, 0.5), at, z], [mix(a, b, 0.75), at + 0.03, z], [b, at + 0.5, z + 0.4]], moss: V3 = [0.055, 0.17, 0.03];
    plant(z, 0, (c, fine) => wood(c, { line, r: (v) => R * mix(1.12, 0.92, v), dye, sun: 0.9, big: true, moss }, fine));
    // Its roots stand in the air like a star, and the ground that it tore out hangs between them.
    puff(z, 0, [a + s * 0.25, at + 0.35, z - 0.2], [0.7, 1.75, 1.75], [0.2, 0.11, 0.06], { sun: 0.7, balls: 1, sway: 0, low: [0.06, 0.03, 0.015] });
    for (let i = 0; i < 11; i++) { const q = (i / 11) * 6.283 + rnd() * 0.3, long = span(2.1, 3.5), up = Math.sin(q), dz = Math.cos(q), l: V3[] = [[a - s * 0.2, at + 0.35 + up * 0.8, z - 0.2 + dz * 0.8], [a + s * 0.45, at + 0.35 + up * long * 0.6, z - 0.2 + dz * long * 0.6], [a + s * span(0.2, 1), at + 0.35 + up * long + span(-0.4, 0.4), z - 0.2 + dz * long]]; plant(z, i % 2 ? 1 : 0, (c, fine) => wood(c, { line: l, r: (v) => mix(0.42, 0.07, v), dye: times(dye, 0.9), sun: 0.8 }, fine)); }
    // Two old stumps carry it in their forks.
    for (const [x, e] of [[a - s * 2.1, s], [b + s * 2.2, -s]]) {
      const g = ground(x, z), top = at + 0.7, wide = 0.62;
      for (const d of [-1, 1]) { const l: V3[] = [[x + e * 0.5, g - 0.3, z + d * 0.25], [x + e * 0.35, mix(g, at, 0.45), z + d * 0.4], [x + e * 0.1, at - R * 0.7, z + d * 1.15], [x, top, z + d * 1.75]]; plant(z, 0, (c, fine) => wood(c, { line: l, r: (v) => wide * mix(1.1, 0.5, v), dye: times(dye, 1.15), foot: 0.6, sun: 0.75 }, fine)); }
    }
    // Heaps of earth and bushes stand at their feet. Ferns and flowers have settled on its back.
    for (const x of [a - s * 0.6, b + s * 1.5]) { const g = ground(x, z), h = at - R - g; puff(z, 0, [x, g + h * 0.45, z + 0.6], [2.5, h * 0.62, 2.4], times(some(GREENS), 0.8), { tufts: 6 }); }
    for (let i = 0; i < 6; i++) { const x = mix(a, b, 0.14 + i * 0.145); fan(z, [x, at + R * 0.9, z + span(-0.5, 0.3)], span(0, 6), 5, 5, span(1, 1.7), i % 2 ? 1 : 0); if (i % 2) puff(z, 0, [x + 0.6, at + R * 0.86, z - 0.3], [span(0.8, 1.2), 0.45, 0.8], some(GREENS), { balls: 3, bloom: true }); }
    flower(z, [mix(a, b, 0.3), at + R * 0.75, z - R * 0.75], 0.75); flower(z, [mix(a, b, 0.66), at + R * 0.8, z - R * 0.7], 0.6);
  }
  /** A gate of old roots. From each bank a bundle climbs, bends over the water and is lost in the other one. */
  function gate(z: number): void {
    const mid = way.middle(z), dye = some(BARK), moss: V3 = [0.05, 0.16, 0.03];
    for (const s of [-1, 1]) {
      const e = shore(z, s), far = shore(z, -s);
      for (let i = 0; i < 4; i++) {
        const o = 0.8 + i * 0.75, w = span(-0.5, 0.5), x = mid + s * (e + o), l: V3[] = [[x + s * span(0.3, 1.2), ground(x, z) - 0.4, z + w * 3], [x, 2.6, z + w * 2 + span(-0.4, 0.4)], [mid + s * (e + o * 0.55), 5.6, z + w + span(-0.5, 0.5)], [mid + s * (e * 0.72 + i * 0.35), 8.6 + i * 0.4, z + span(-0.5, 0.5)], [mid + s * e * 0.1, 9.5 + i * 0.35, z + span(-0.4, 0.4)], [mid - s * far * 0.65, 9.3 + i * 0.4, z + span(-0.6, 0.6)], [mid - s * (far + 1.4), 8.4 + i * 0.5, z + span(-0.8, 0.8)]], thick = span(0.34, 0.52) * (i ? 0.85 : 1.15);
        plant(z, 0, (c, fine) => wood(c, { line: l, r: (v) => thick * (mix(1, 0.42, v) + 0.7 * Math.exp(-v * 13)), dye: times(dye, 1 - i * 0.08), sun: sunAt(z, 6), moss: i % 2 ? moss : undefined }, fine));
      }
      // Thin roots hang down outside the paths.
      for (let i = 0; i < 5; i++) { const x = mid + s * (e + span(0.2, 2.2)), y = span(7.2, 8.6), low = span(3.4, 5.4), q = z + span(-0.9, 0.9), l: V3[] = [[x, y, q], [x + span(-0.2, 0.2), mix(y, low, 0.5), q + 0.1], [x + span(-0.2, 0.2), low, q]]; plant(z, 1, (c, fine) => wood(c, { line: l, r: (v) => mix(0.075, 0.025, v), dye, sun: 0.7 }, fine ? 1 : 0)); }
      const x = mid + s * (e + 1); puff(z, 0, [x + s * 0.6, ground(x, z) + 0.3, z - 0.6], [1.3, 0.8, 1], some(GREENS), { bloom: true, tufts: 4 }); fan(z, [x + s * 0.2, 5.4, z - 0.4], -s * 2.2, 3, 5, 1.6, 0, true); flower(z, [mid + s * (e + 0.7), 3.6, z - 0.8], 0.55);
    }
  }

  /** A bough from a great tree over all paths. */
  function reach(row: Vine[], t: Tree): void {
    t.load++; const list = t.side > 0 ? [...row].reverse() : row, first = list[0], last = list[list.length - 1], s = t.side, z = first.z, from = t.stem((first.y - span(1.8, 0.6) - t.y) / (t.top - t.y)), dye = barkOf.get(t)!, thick = span(0.5, 0.64);
    const line: V3[] = [from, [mix(t.x, first.x, 0.34), first.y + span(0.5, 1.1), mix(t.z, z, 0.42)], [mix(t.x, first.x, 0.74), first.y + span(0.65, 1.1), mix(t.z, z, 0.86)]], width = (v: number) => thick * (mix(1, 0.28, v ** 0.7) + 0.35 * Math.exp(-v * 14));
    list.forEach((v, i) => { const next = list[i + 1]; line.push([v.x, v.y + 0.27, v.z]); if (next) line.push([mix(v.x, next.x, 0.5), v.y + 0.27 + span(0.12, 0.34), z + span(-0.55, 0.55)]); }); line.push([last.x - s * 1.3, last.y + 0.75, z + 0.3], [last.x - s * 2.1, last.y + 1.25, z + 0.9]);
    plant(z, 0, (c, fine) => wood(c, { line, r: width, dye, sun: sunAt(z, 9) }, fine));
    // Moss lies on top, and leaves stand on it. Nothing hangs below, so the vines stay alone there.
    for (const k of [0, 1]) { const a = line[1 + k], b = line[2 + k], q = span(0.3, 0.7); puff(z, 1, [mix(a[0], b[0], q), mix(a[1], b[1], q) + 0.34, mix(a[2], b[2], q)], [span(0.7, 1), 0.36, 0.55], some(GREENS), { balls: 1 }); }
    fan(z, [line[2][0], line[2][1] + 0.3, line[2][2]], rnd() * 6, 4.5, 5, 1.35, 1); fan(z, [last.x - s * 1.7, last.y + 0.9, z + 0.4], -s * 1.57, 3.6, 6, 1.5, 0);
    if (rnd() < 0.4) flower(z, [line[2][0] - s * 0.5, line[2][1] + 0.55, line[2][2] - 0.3], 0.5);
  }
  /** Two twisted lianas from tree to tree, with leaves on them. */
  function hangBridge(row: Vine[], left: { x: number; z: number }, right: { x: number; z: number }): void {
    const { z, y } = row[0], a = row[0], b = row[row.length - 1], line: V3[] = [[left.x, y + 2.2, left.z], [mix(left.x, a.x, 0.6), y + 0.95, mix(left.z, z, 0.8)], ...row.map((v): V3 => [v.x, v.y + 0.2, v.z]), [mix(right.x, b.x, 0.6), y + 0.95, mix(right.z, z, 0.8)], [right.x, y + 2.2, right.z]];
    for (const k of [0, Math.PI]) { const turns = 9, twist = line.length > 1 ? (at: V3, v: number): V3 => [at[0], at[1] + Math.sin(v * turns * 6.283 + k) * 0.11, at[2] + Math.cos(v * turns * 6.283 + k) * 0.11] : (at: V3) => at; plant(z, k ? 1 : 0, (c, fine) => { const dense: V3[] = [], n = fine === 2 ? 36 : fine === 1 ? 20 : 10; for (let i = 0; i <= n; i++) { const s = (i / n) * (line.length - 1), j = Math.min(line.length - 2, Math.floor(s)), q = s - j, e = q * q * (3 - 2 * q); dense.push(twist([mix(line[j][0], line[j + 1][0], q), mix(line[j][1], line[j + 1][1], e), mix(line[j][2], line[j + 1][2], e)], i / n)); } wood(c, { line: dense, r: () => (fine ? 0.13 : 0.2), dye: [0.2, 0.19, 0.06], sun: sunAt(z, 9) }, fine ? 1 : 0); }); }
    for (let x = a.x - 3.4; x < b.x + 3.6; x += span(0.7, 1.1)) { const q = clamp((x - left.x) / (right.x - left.x)); blade(z, rnd() < 0.5 ? 0 : 1, { at: [x, y + 0.42 + (x < a.x || x > b.x ? 0.45 : 0), z + span(-0.15, 0.15)], yaw: rnd() * 6.283, rise: span(0.2, 0.9), long: span(0.75, 1.15), wide: 0.36, droop: 0.35, dye: times(some(FRESH), 0.9), heart: true, sun: mix(0.6, 1, q) }); }
  }

  for (const [i, s] of input.sections.entries()) if (s.kind === "tunnel") for (let z = s.from; z < (input.sections[i + 1]?.from ?? end); z += 3.4) hoop(z);
  // Roof, walls and leaves at the edges, step by step along the way.
  for (let z = way.z0 - 6; z < way.z1; z += 3.1) {
    const mood = way.mood(z), mid = way.middle(z), back = z > end - 4;
    for (const s of [-1, 1] as const) {
      const edge = shore(z, s), x = (d: number) => mid + s * (edge + d), dark = 1 - 0.45 * mood.gloom, put = (d: number, dz: number, high: number, size: V3, dye: V3, from: Fine = 0) => { const px = x(d), pz = z + dz; if (d < 9 && !free(px, pz, Math.max(size[0], size[2]) * 0.8)) return; const all = d > 9 || amountAt(input.sections, z) === 1; (all ? (_: number, f: () => void) => f() : maybe)(z, () => puff(z, from, [px, ground(px, pz) + high, pz], size, times(dye, dark), { bloom: high < 2.4 && rnd() < 0.34, tufts: few || !all ? 0 : d < 6 ? 4 : d < 9 ? 2 : 0, balls: few ? (d < 6 ? 3 : 2) : d < 6 ? 4 : 3, back: d > 9 })); };
      // Walls: low bushes in front, then taller, then the dark back that closes the gaps.
      if (rnd() < 0.55 + 0.35 * mood.wall) { const r = span(0.9, 1.5) * mix(0.8, 1.15, mood.wall); put(span(3.4, 4.8), span(-1, 1), r * 0.45, [r * 1.15, r, r], some(GREENS)); }
      if (rnd() < 0.3 + 0.7 * mood.wall) { const r = span(1.9, 2.6) * mix(0.6, 1, mood.wall); put(span(6.4, 8.2), span(-1, 1), r * mix(0.4, 1.05, mood.wall), [r * 1.1, r * 1.15, r], some(GREENS)); }
      if (rnd() < (mood.wall - 0.4) * 1.6) { const r = span(2.9, 3.7); put(span(10, 12.5), span(-1, 1), r * 1.7, [r * 1.15, r * 1.35, r * 1.1], times(some(GREENS), 0.8)); }
      if (rnd() < mood.roof * 0.85) { const r = span(3, 4); put(span(9.5, 12), span(-1, 1), span(10, 12), [r * 1.2, r * 0.9, r], times(some(GREENS), 0.75)); }
      // Big leaves rise behind the edge and lean toward the light over the water. They end before the paths.
      if (!back && rnd() < (0.42 + 0.5 * mood.wall) * mix(0.6, 1, amount)) { const d = span(1.9, 3.2), px = x(d), pz = z + span(-1, 1); if (free(px, pz, 1.4)) { fan(z, [px, ground(px, pz), pz], -s * span(1.2, 2.2), 3.1, 6 + Math.floor(rnd() * 2), span(2.5, 3.7), 0); if (rnd() < 0.35) flower(z, [px - s * 0.5, ground(px, pz) + span(1, 1.7), pz - 0.5], span(0.5, 0.7)); } }
      // Low ferns between the big ones cover the lawn.
      for (const q of [0, 1]) if (!back && rnd() < 0.95 * mix(0.4, 1, amount)) { const px = x(q ? span(0.9, 2.6) : span(2.4, 5)), pz = z + q * 1.5; if (free(px, pz, 0.8)) fan(z, [px, ground(px, pz) - 0.05, pz], -s * 1.6 + span(-1, 1), 4.2, 4, span(1.05, 1.8), 1); if (q && rnd() < 0.3) flower(z, [px, ground(px, pz) + 0.5, pz], span(0.3, 0.45)); }
      // The roof: heavy cushions over the banks, with leaves hanging from their edge.
      if (rnd() < mood.roof) { const r = span(2.4, 3.2), px = mid + s * span(edge - 1, edge + 3.5), py = span(10.7, 12); puff(z, 0, [px, py, z], [r * 1.15, r * 0.62, r], times(some(GREENS), 0.62), { sun: 0.3, balls: few ? 2 : 3 }); if (rnd() < 0.8) fan(z, [mid + s * (edge + span(-0.8, 1)), span(9, 10.2), z - 0.6], -s * 2.2, 3, 6, span(1.9, 2.7), 0, true); }
    }
    // Over the middle the roof is thinner and higher: light falls through its gaps.
    if (rnd() < mood.roof * 0.72) { const r = span(2.1, 2.9); puff(z, 0, [mid + span(-5, 5), span(12.6, 14), z], [r * 1.3, r * 0.55, r], times(some(GREENS), 0.7), { sun: 0.4, back: true, balls: few ? 2 : 3 }); }
  }
  return out;
}
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
