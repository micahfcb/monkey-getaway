/**
 * What this world is made of: stuffed fabric, rope, wood, water, and breath. Every effect is put together from these,
 * so they belong together. The body of each lies above 200 Hz, because a small tablet has no bass.
 */
import { between, hiss, ring, tone, type Buf, type Rng } from "../render/dsp.ts";

/** Something stuffed that lands: a paw is 0.6, a monkey 1, a truck 2. Round and soft, no click. */
export function thump(o: Buf, r: Rng, at: number, size = 1, gain = 1) {
  const f = 470 / size ** 0.45;
  tone(o, { at, f: [[0, f], [0.08 * size ** 0.5, f * 0.45]], rise: 0.003, fall: 0.17 * size ** 0.6, gain: 0.8 * gain, drive: 2 });
  hiss(o, r, { at, f: [[0, 1100 / size ** 0.3], [0.09, 420]], q: 0.8, rise: 0.002, fall: 0.11 * size ** 0.6, gain: 1.2 * gain });
}
/** A hand on cloth: short and dry. */
export function brush(o: Buf, r: Rng, at: number, len: number, from: number, to: number, gain = 1) {
  hiss(o, r, { at, f: [[0, from], [len, to]], q: 1, amp: [[0, 0], [len * 0.15, gain], [len * 0.5, 0.5 * gain], [len, 0]] });
}
/** Threads that take a load: many tiny grips in a row. `lo` to `hi` is how the tension moves. */
export function strain(o: Buf, r: Rng, at: number, len: number, lo: number, hi: number, gain = 1, many = 48) {
  const n = Math.max(3, Math.round(len * many));
  for (let i = 0; i < n; i++) {
    const k = i / n, f = lo * (hi / lo) ** k * between(r, 0.92, 1.09);
    tone(o, { at: at + len * k + r() * 0.008, f: [[0, f], [0.02, f * 1.12]], wave: "hollow", rise: 0.002, fall: 0.03, gain: gain * between(r, 0.18, 0.42) });
    hiss(o, r, { at: at + len * k, f: f * 2.6, q: 2, rise: 0.002, fall: 0.026, gain: gain * between(r, 0.3, 0.7) });
  }
}
/** A rope that bears somebody: one slow creak, wood and fibre. */
export function creak(o: Buf, r: Rng, at: number, len: number, f: number, gain = 1) {
  let t = 0; const n = Math.round(len * 60);
  for (let i = 0; i < n && t < len; i++) { const k = t / len; ring(o, f * (1 + 0.25 * Math.sin(k * 3)) * between(r, 0.97, 1.03), [[1, 0.5, 0.022], [2.3, 0.35, 0.014], [3.9, 0.15, 0.01]], gain * Math.sin(Math.PI * Math.min(1, k + 0.08)), at + t); t += between(r, 0.011, 0.022) * (1.4 - 0.7 * Math.sin(k * 3)); }
}
/** Air that something pulls along: `lo` to `hi` and back. */
export function whoosh(o: Buf, r: Rng, at: number, len: number, lo: number, hi: number, gain = 1, top = 0.45) {
  hiss(o, r, { at, f: [[0, lo], [len * top, hi], [len, lo * 1.2]], q: 1.2, amp: [[0, 0], [len * top * 0.5, 0.35 * gain], [len * top, gain], [len * 0.75, 0.3 * gain], [len, 0]] });
}
export function wood(o: Buf, r: Rng, at: number, f: number, gain = 1) {
  ring(o, f, [[1, 0.9, 0.12], [2.6, 0.4, 0.05], [5.1, 0.15, 0.02]], gain, at);
  hiss(o, r, { at, f: 1900, q: 0.9, rise: 0.0008, fall: 0.012, gain: 0.35 * gain });
}
/** One round drop. */
export function plop(o: Buf, r: Rng, at: number, f: number, gain = 1) {
  tone(o, { at, f: [[0, f], [0.06, f * 2.2]], rise: 0.002, fall: 0.1, gain: 0.9 * gain });
  hiss(o, r, { at, f: [[0, f * 4], [0.05, f * 2]], q: 1.1, rise: 0.001, fall: 0.04, gain: 0.3 * gain });
}
/** Many drops, high ones short and quiet. */
export function drops(o: Buf, r: Rng, at: number, len: number, count: number, lo = 500, hi = 2200, gain = 1) {
  for (let i = 0; i < count; i++) { const k = r() ** 0.8, f = lo * (hi / lo) ** r(), d = 0.03 + 0.07 * (lo / f); tone(o, { at: at + len * k, f: [[0, f], [d, f * 1.5]], rise: 0.002, fall: d * 1.4, gain: gain * between(r, 0.15, 0.5) * (lo / f) ** 0.35 * (1 - 0.6 * k) }); }
}
/** A stuffed spring: boi-oi-oing, but in cloth. */
export function boing(o: Buf, at: number, f: number, len: number, gain = 1) {
  const wob: [number, number][] = []; for (let i = 0; i <= 14; i++) { const t = (i / 14) * len; wob.push([t, f * (1 + 0.26 * (i % 2 ? 1 : -1) * Math.exp(-2.4 * (i / 14)))]); }
  tone(o, { at, f: wob, wave: "hollow", rise: 0.004, fall: len, len, gain: 0.35 * gain });
  tone(o, { at, f: wob.map(([t, v]) => [t, v * 2] as const), rise: 0.004, fall: len * 0.7, len, gain: 0.6 * gain });
}
/** The squeaker inside a toy. */
export function squeak(o: Buf, r: Rng, at: number, f: number, len: number, gain = 1) {
  tone(o, { at, f: [[0, f], [len * 0.3, f * 1.35], [len, f * 0.9]], wave: "hollow", vib: [31, 0.02], amp: [[0, 0], [len * 0.15, 0.55 * gain], [len * 0.6, 0.35 * gain], [len, 0]] });
  hiss(o, r, { at, f: f * 2, q: 2.5, amp: [[0, 0], [len * 0.2, 0.4 * gain], [len, 0]] });
}
/** Felt leaves that somebody touches. */
export function leaves(o: Buf, r: Rng, at: number, len: number, count: number, gain = 1) {
  for (let i = 0; i < count; i++) hiss(o, r, { at: at + len * (i / count) + r() * 0.02, f: between(r, 1700, 3400), q: 1.1, rise: 0.004, fall: between(r, 0.03, 0.07), gain: gain * between(r, 0.15, 0.5) * (1 - (0.7 * i) / count) });
}
