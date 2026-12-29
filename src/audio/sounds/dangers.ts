/**
 * Trucks, balls and farm animals. Each `.warn` has a rhythm of its own that ends in the moment when it gets dangerous, and it has only
 * one take: a player learns it by heart. CUES keeps how long it is. All of them are toys: they warn, and they do not frighten.
 */
import { between, drive, filter, hiss, loop, ring, tone, voice, walls, type Buf, type Rng } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { boing, brush, creak, drops, plop, squeak, strain, thump, whoosh, wood } from "./materials.ts";

/** Seconds from the start of each warning to its last beat. */
export const CUES = { "truck.warn": 1.5, "jeep.warn": 1.3, "ball.warn": 1.2, "horse.warn": 1.3, "trex.warn": 1.3, "pig.warn": 1.2, "cow.warn": 1.4, "rock.warn": 1.4 } as const;

const rubber = (o: Buf, r: Rng, at: number, f: number, gain = 1) => { tone(o, { at, f: [[0, f * 1.3], [0.05, f]], rise: 0.002, fall: 0.16, gain: 0.9 * gain, drive: 1.6 }); hiss(o, r, { at, f: 1300, q: 1, rise: 0.001, fall: 0.03, gain: 0.7 * gain }); };
const hoof = (o: Buf, r: Rng, at: number, f: number, gain = 1) => { wood(o, r, at, f, gain); thump(o, r, at, 0.7, 0.6 * gain); };

/** The hard edge of a soft thing. A small speaker plays it, and the ear finds it in the middle of the music. */
const knock = (o: Buf, r: Rng, at: number, f: number, gain = 1) => { ring(o, f, [[1, 0.7, 0.06], [1.9, 0.5, 0.04]], gain, at); hiss(o, r, { at, f: 1900, q: 0.9, rise: 0.001, fall: 0.03, gain: 0.7 * gain }); };

export const dangers: Recipe[] = [
  // Warnings on the course. Direction survives mono playback. The two taps
  // mean "blocked", without choosing the left or right path for the player.
  { name: "path.across", seconds: 0.35, lufs: -18, make(o, r) {
    for (const t of [0, 0.13]) { wood(o, r, t, 715, 0.88); thump(o, r, t, 0.7, 0.8); }
    drive(o, 1.7);
  } },
  { name: "path.over", seconds: 0.38, lufs: -18, make(o, r) {
    thump(o, r, 0, 0.65, 0.65);
    strain(o, r, 0.025, 0.28, 420, 1350, 1.15, 85);
    brush(o, r, 0.04, 0.31, 620, 2300, 0.5);
    drive(o, 1.8);
  } },
  { name: "path.under", seconds: 0.38, lufs: -18, make(o, r) {
    wood(o, r, 0, 1150, 0.4);
    strain(o, r, 0.025, 0.28, 1350, 420, 1.15, 85);
    brush(o, r, 0.04, 0.31, 2300, 620, 0.65);
    drive(o, 1.8);
  } },
  // vroom, vroom, VROOOM: up it goes
  { name: "truck.warn", seconds: 1.55, lufs: -15.5, make(o, r) {
    motor3(o, r, 0, 0.36, 95, 165, 0.75); motor3(o, r, 0.42, 0.36, 100, 190, 0.85); motor3(o, r, 0.84, 0.66, 105, 285, 1.1); for (const t of [0, 0.42, 0.84]) thump(o, r, t, 1.2, 0.5); drive(o, 1.8); filter(o, "band", 900, 0.6, 0.6, 0.8); } },
  { name: "motor", seconds: 1.9, lufs: -28, loop: true, make(o, r) { for (let i = 0; i < 27; i++) { const t = i * 0.0667, g = [1, 0.75, 0.9, 0.7][i % 4]; tone(o, { at: t, f: [[0, 300], [0.05, 190]], wave: "hollow", rise: 0.004, fall: 0.075, gain: g, drive: 1.5 }); hiss(o, r, { at: t, f: 700, q: 1, rise: 0.004, fall: 0.06, gain: 0.7 * g }); } return loop(o, 1.6); } }, // 15 soft beats in a second
  { name: "truck.jump", seconds: 1.1, lufs: -20, takes: 2, make(o, r, n) { boing(o, 0, 250 + 15 * n, 0.4, 0.8); hiss(o, r, { f: [[0, 700], [0.4, 1800], [1, 700]], q: 0.9, amp: [[0, 0], [0.08, 1], [0.5, 0.5], [1, 0]] }); tone(o, { f: [[0, 260], [0.35, 400], [1, 310]], wave: "saw", vib: [23, 0.02], amp: [[0, 0], [0.05, 0.4], [0.6, 0.25], [1, 0]] }); filter(o, "low", 3800); } },
  { name: "truck.land", seconds: 0.9, lufs: -20, takes: 3, make(o, r, n) { thump(o, r, 0, 2, 1.2); squeak(o, r, 0.04, 430 + 20 * n, 0.16, 0.5); boing(o, 0.05, 230, 0.4, 0.5); hiss(o, r, { f: [[0, 1700], [0.4, 700]], q: 0.7, rise: 0.004, fall: 0.45, gain: 0.7 }); drops(o, r, 0.12, 0.6, 10, 450, 1500, 0.5); drive(o, 1.5); } },
  // a skid, and off it goes
  { name: "slip", seconds: 1.45, lufs: -17, takes: 3, make(o, r, n) {
    strain(o, r, 0, 0.28, 520, 1050 + 60 * n, 1, 70); tone(o, { f: [[0, 480], [0.25, 1150 + 50 * n], [0.32, 1100]], amp: [[0, 0], [0.04, 0.5], [0.26, 0.45], [0.34, 0]], vib: [9, 0.02] });
    for (let i = 0; i < 6; i++) { const t = 0.34 + i * 0.125 * (1 + 0.08 * i); whoosh(o, r, t, 0.13, 700 * 0.93 ** i, 1900 * 0.93 ** i, 0.75 * 0.85 ** i, 0.5); }
    plop(o, r, 1.12, 420, 0.8); squeak(o, r, 1.14, 700, 0.18, 0.5); drive(o, 1.3); } },
  // parp-parp, and it comes
  { name: "jeep.warn", seconds: 1.35, lufs: -16.5, make(o, r) { for (const [t, len] of [[0, 0.13], [0.2, 0.2]] as const) for (const f of [392, 494]) tone(o, { at: t, f: [[0, f * 0.95], [0.03, f]], wave: "hollow", amp: [[0, 0], [0.02, 0.6], [len * 0.8, 0.5], [len, 0]], drive: 1.5 }); motor3(o, r, 0.5, 0.8, 130, 330, 1); drive(o, 1.6); } },
  { name: "jeep.pass", seconds: 0.95, lufs: -21, takes: 2, make(o, r, n) { motor3(o, r, 0, 0.9, 300 + 12 * n, 210, 0.9); whoosh(o, r, 0, 0.9, 500, 1700, 1, 0.4); } },
  // tap, tap, tap-tap-tap: faster and faster on a foot
  { name: "ball.warn", seconds: 1.25, lufs: -16.3, make(o, r) { for (const [i, t] of [0, 0.34, 0.6, 0.79, 0.93, 1.03, 1.1].entries()) { rubber(o, r, t, 380 * 1.07 ** i, 0.7 + 0.05 * i); knock(o, r, t, 1250 * 1.05 ** i); } drive(o, 2.4); } },
  { name: "ball.fly", seconds: 0.95, lufs: -22, takes: 2, make(o, r, n) { rubber(o, r, 0, 420 + 20 * n, 1.2); whoosh(o, r, 0.02, 0.85, 600, 1700, 0.9, 0.4); } },
  { name: "ball.land", seconds: 0.7, lufs: -22, takes: 3, make(o, r, n) { [0, 0.24, 0.4, 0.51].forEach((t, i) => rubber(o, r, t, 370 + 12 * n, 0.62 ** i)); } },
  // clop-clop, and a neigh that climbs
  { name: "horse.warn", seconds: 1.4, lufs: -17, make(o, r) { voice(o, r, { at: 0, f: [[0, 520], [0.2, 900], [0.5, 820], [0.85, 480]], amp: [[0, 0], [0.06, 1], [0.6, 0.7], [0.85, 0]], say: [[0, "i"], [0.4, "e"], [0.85, "a"]], size: 1.1, rough: 0.2, vib: [13, 0.07] }); hoof(o, r, 0.88, 520, 0.6); hoof(o, r, 1.02, 470, 0.6); hoof(o, r, 1.22, 420, 0.9); walls(o, 0.1); drive(o, 2.4); } },
  { name: "horse.kick", seconds: 0.7, lufs: -20, takes: 2, make(o, r, n) { hoof(o, r, 0, 430 + 20 * n, 1.2); thump(o, r, 0.01, 1.4, 1); whoosh(o, r, 0.04, 0.55, 500, 1500, 0.8, 0.4); for (let i = 0; i < 12; i++) hiss(o, r, { at: 0.05 + r() * 0.4, f: between(r, 1800, 3200), q: 1.5, rise: 0.003, fall: 0.03, gain: 0.3 }); } }, // straw everywhere
  // A big one with a small voice: two steps, then rrrRAAH?
  { name: "trex.warn", seconds: 1.4, lufs: -16.5, make(o, r) { for (const t of [0, 0.3]) { thump(o, r, t, 1.7, 0.8); knock(o, r, t, 950, 1.2); } voice(o, r, { at: 0.5, f: [[0, 150], [0.35, 240], [0.6, 330], [0.8, 250]], amp: [[0, 0], [0.1, 0.7], [0.5, 1], [0.82, 0]], say: [[0, "u"], [0.35, "a"], [0.8, "o"]], size: 1.15, rough: 0.5 }); drive(o, 3.2); filter(o, "band", 1500, 0.7, 0.6, 1); } },
  { name: "trex.throw", seconds: 0.8, lufs: -20, takes: 2, make(o, r, n) { voice(o, r, { f: [[0, 260 + 20 * n], [0.15, 380], [0.3, 260]], amp: [[0, 0], [0.03, 1], [0.3, 0]], say: [[0, "a"], [0.3, "o"]], rough: 0.4 }); whoosh(o, r, 0.05, 0.65, 500, 1700, 1, 0.35); } },
  // oink, oink-oink
  { name: "pig.warn", seconds: 1.25, lufs: -17, make(o, r) { for (const [i, t] of [0, 0.5, 0.78].entries()) { voice(o, r, { at: t, f: [[0, 290 + 30 * i], [0.08, 470 + 40 * i], [0.2, 340]], amp: [[0, 0], [0.03, 1], [0.12, 0.6], [0.21, 0]], say: [[0, "o"], [0.09, "i"], [0.2, "m"]], size: 1.1, rough: 0.7, breath: 0.4 }); } drops(o, r, 0.95, 0.25, 7, 320, 900, 1); } },
  { name: "pig.mud", seconds: 0.8, lufs: -20, takes: 2, make(o, r, n) { plop(o, r, 0, 280 + 20 * n, 1); hiss(o, r, { f: [[0, 1300], [0.4, 450]], q: 1.1, rise: 0.006, fall: 0.45, gain: 1 }); drops(o, r, 0.05, 0.5, 16, 260, 900, 0.9); } },
  // moo, and a bell round her neck
  { name: "cow.warn", seconds: 1.45, lufs: -17, make(o, r) { voice(o, r, { f: [[0, 210], [0.3, 290], [0.9, 270], [1.2, 215]], amp: [[0, 0], [0.12, 0.8], [0.8, 1], [1.2, 0]], say: [[0, "m"], [0.3, "u"], [0.7, "o"], [1.2, "u"]], size: 1, rough: 0.12 }); for (const t of [0, 0.5, 1, 1.18, 1.36]) ring(o, 1040, [[1, 0.8, 0.12], [1.52, 0.6, 0.09], [2.7, 0.3, 0.05]], 0.7, t); drive(o, 2.2); filter(o, "band", 1500, 0.7, 0.7, 0.9); } },
  { name: "cow.step", seconds: 0.7, lufs: -21, takes: 2, make(o, r, n) { hoof(o, r, 0, 330 + 10 * n, 1); hoof(o, r, 0.24, 300, 0.9); ring(o, 720, [[1, 0.5, 0.09], [1.52, 0.4, 0.07]], 0.6, 0.1); thump(o, r, 0, 1.5, 0.5); } },
  // stones that push up: krr, krr, KRR
  { name: "rock.warn", seconds: 1.45, lufs: -17, make(o, r) { for (const [i, t] of [0, 0.44, 0.88].entries()) { creak(o, r, t, 0.3 + 0.08 * i, 290 * 1.2 ** i, 1); hiss(o, r, { at: t, f: [[0, 500], [0.3, 1000 + 200 * i]], q: 1, amp: [[0, 0], [0.1, 0.6 + 0.2 * i], [0.36, 0]] }); thump(o, r, t, 1.3, 0.6); } drive(o, 1.6); } },
  { name: "rock.rise", seconds: 0.7, lufs: -20, takes: 2, make(o, r, n) { thump(o, r, 0, 1.7, 1); hiss(o, r, { f: [[0, 600], [0.2, 1500]], q: 0.9, rise: 0.01, fall: 0.4, gain: 1 }); for (let i = 0; i < 7; i++) wood(o, r, 0.08 + r() * 0.4, between(r, 500, 1100) + 10 * n, 0.4); } },
  { name: "soft.land", seconds: 0.5, lufs: -23, takes: 3, make(o, r, n) { thump(o, r, 0, 1.3 + 0.1 * n, 1); hiss(o, r, { f: [[0, 1000], [0.2, 450]], q: 0.9, rise: 0.004, fall: 0.2, gain: 0.5 }); } },
];

/** One press on the pedal. */
function motor3(o: Buf, r: Rng, at: number, len: number, from: number, to: number, gain: number) {
  const amp = [[0, 0], [len * 0.2, 0.7], [len * 0.7, 1], [len, 0]] as const, revs = (k: number) => [[0, from * k], [len * 0.75, to * k], [len, to * 0.9 * k]] as const;
  tone(o, { at, f: revs(1), wave: "saw", amp, len, gain: 0.55 * gain, vib: [19, 0.02], drive: 2 });
  tone(o, { at, f: revs(2), wave: "hollow", amp, len, gain: 0.6 * gain, vib: [23, 0.025] });
  tone(o, { at, f: revs(4), wave: "hollow", amp, len, gain: 0.3 * gain, vib: [23, 0.02] });
  hiss(o, r, { at, f: [[0, 600], [len, 1500]], q: 0.9, amp, len, gain: 0.6 * gain });
}
