/** The air of each place: an endless bed that never says anything important. */
import { between, hiss, loop, tone, type Buf, type Rng } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { drops, leaves } from "./materials.ts";

const bird = (o: Buf, r: Rng, at: number, f: number, notes: number, gain = 0.25) => { for (let i = 0; i < notes; i++) tone(o, { at: at + i * 0.12, f: [[0, f * (1 + 0.05 * i)], [0.04, f * 1.18], [0.09, f * 0.97]], amp: [[0, 0], [0.02, gain], [0.09, 0]] }); };
const cricket = (o: Buf, at: number, f: number, gain = 0.12) => { for (let i = 0; i < 4; i++) tone(o, { at: at + i * 0.055, f, amp: [[0, 0], [0.012, gain], [0.04, 0]] }); };
const always = { rise: 0.001, hold: 99 } as const;

export const pondAir: Recipe[] = [
  { name: "air.pond", seconds: 10.6, lufs: -37, loop: true, make(o, r) { // a mild wind in felt leaves, a few birds, and the edge of the water
    hiss(o, r, { f: [[0, 480], [3, 760], [6, 520], [10, 480]], q: 0.8, ...always, gain: 0.3 });
    for (const [t, f, n] of [[0.8, 2100, 3], [2.9, 2700, 2], [4.4, 1900, 4], [6.9, 2500, 3], [8.6, 2050, 2]] as const) bird(o, r, t, f, n);
    for (let t = 0.3; t < 10; t += between(r, 0.9, 1.7)) drops(o, r, t, 0.35, 3, 450, 1000, 0.35);
    leaves(o, r, 3, 1.2, 9, 0.3); leaves(o, r, 7.6, 1, 7, 0.3); return loop(o, 10); } },
];
export const riverAir: Recipe[] = [
  { name: "air.river", seconds: 8.6, lufs: -36, loop: true, make(o, r) { hiss(o, r, { f: [[0, 700], [3, 950], [6, 760], [8.5, 700]], q: 0.7, ...always, gain: 0.35 }); drops(o, r, 0, 8.5, 190, 420, 1700, 0.5); bird(o, r, 2.2, 1700, 2, 0.2); bird(o, r, 6.1, 1500, 3, 0.2); return loop(o, 8); } },
];
export const oceanAir: Recipe[] = [
  { name: "air.ocean", seconds: 12.6, lufs: -36, loop: true, make(o, r) { // three slow waves, and somebody with wings
    hiss(o, r, { f: 520, q: 0.6, ...always, gain: 0.2 }); for (const t of [0.2, 4.3, 8.3]) { hiss(o, r, { at: t, f: [[0, 420], [1.6, 1300], [3.8, 600]], q: 0.7, amp: [[0, 0], [1.5, 0.8], [2.2, 0.55], [4, 0]] }); drops(o, r, t + 1.8, 1.6, 22, 700, 1900, 0.2); }
    for (const [t, f] of [[3.1, 980], [3.5, 900], [9.6, 1050]] as const) tone(o, { at: t, f: [[0, f], [0.1, f * 1.25], [0.32, f * 0.9]], wave: "hollow", amp: [[0, 0], [0.05, 0.13], [0.32, 0]] }); return loop(o, 12); } },
];
export const volcanoAir: Recipe[] = [
  { name: "air.volcano", seconds: 9.6, lufs: -37, loop: true, make(o, r) { // warm porridge, far below, and an evening full of crickets
    hiss(o, r, { f: [[0, 380], [4, 560], [9.5, 380]], q: 0.7, ...always, gain: 0.35 }); for (let t = 0.2; t < 9; t += between(r, 0.35, 0.9)) tone(o, { at: t, f: [[0, 240], [0.09, 460]], rise: 0.01, fall: 0.14, gain: between(r, 0.15, 0.4) });
    for (let t = 0.5; t < 9; t += 1.15) cricket(o, t + r() * 0.2, 2900); return loop(o, 9); } },
];
