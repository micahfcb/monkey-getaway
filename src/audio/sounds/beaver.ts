/** The beaver: big teeth, a round belly, a log, and a good sport. */
import { drive, hiss, loop, ring, room, tone, voice, walls, type Buf, type Rng } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { boing, creak, drops, plop, squeak, strain, thump, whoosh, wood } from "./materials.ts";

type Points = readonly (readonly [number, number])[];
const throat = (o: Buf, r: Rng, at: number, len: number, f: Points, say: Parameters<typeof voice>[2]["say"], rough = 0.25) => voice(o, r, { at, f, say, amp: [[0, 0], [0.03, 1], [len * 0.65, 0.8], [len, 0]], size: 0.98, rough, breath: 0.2 });
const ho = (o: Buf, r: Rng, at: number, f: number) => throat(o, r, at, 0.15, [[0, f * 1.3], [0.15, f * 0.95]], [[0, "o"], [0.12, "u"]]);
const bite = (o: Buf, r: Rng, at: number, f: number, gain = 1) => { ring(o, f, [[1, 0.6, 0.03], [2.2, 0.5, 0.02], [3.7, 0.25, 0.012]], gain, at); hiss(o, r, { at, f: 1700, q: 0.9, rise: 0.001, fall: 0.03, gain: 0.7 * gain }); };

export const beaverSounds: Recipe[] = [
  { name: "beaver.hello", seconds: 1.5, lufs: -18, make(o, r) { thump(o, r, 0, 2, 1.1); throat(o, r, 0.25, 0.4, [[0, 200], [0.2, 300], [0.4, 230]], [[0, "o"], [0.4, "u"]]); for (let i = 0; i < 4; i++) ho(o, r, 0.75 + 0.17 * i, 290 - 12 * i); drive(o, 1.4); walls(o, 0.12); } },
  { name: "beaver.laugh", seconds: 0.85, lufs: -20, takes: 3, make(o, r, n) { for (let i = 0; i < 4; i++) ho(o, r, 0.17 * i, 290 + 15 * n + (i % 2 ? 40 : 0)); } },
  { name: "beaver.huh", seconds: 0.5, lufs: -21, takes: 2, make(o, r, n) { throat(o, r, 0, 0.36, [[0, 230 + 15 * n], [0.12, 220], [0.36, 390]], [[0, "a"], [0.36, "u"]]); } },
  { name: "beaver.ohno", seconds: 0.9, lufs: -19, takes: 2, make(o, r, n) { throat(o, r, 0, 0.75, [[0, 330 + 15 * n], [0.15, 430], [0.75, 210]], [[0, "o"], [0.3, "a"], [0.75, "u"]]); } },
  { name: "beaver.gnaw", seconds: 1.28, lufs: -23, loop: true, make(o, r) { for (let i = 0; i < 12; i++) bite(o, r, 0.005 + i * 0.1, i % 4 === 0 ? 560 : i % 2 ? 440 : 480, i % 4 === 0 ? 1 : 0.65); drive(o, 2.2); return loop(o, 1.2); } },
  { name: "beaver.crack", seconds: 0.9, lufs: -18, takes: 2, make(o, r, n) { creak(o, r, 0, 0.3, 480 + 30 * n, 1); wood(o, r, 0.32, 380, 1.2); bite(o, r, 0.32, 700, 1); thump(o, r, 0.5, 1.6, 1); wood(o, r, 0.5, 300, 0.8); drive(o, 1.5); } },
  { name: "beaver.warn", seconds: 1.2, lufs: -16.5, make(o, r) { for (const [i, t] of [0, 0.3, 0.6, 0.75, 0.9].entries()) { thump(o, r, t, 1.4, 0.7 + 0.08 * i); wood(o, r, t, 360 * 1.08 ** i, 0.8); } throat(o, r, 0.85, 0.32, [[0, 240], [0.32, 420]], [[0, "u"], [0.3, "a"]], 0.4); drive(o, 1.6); } }, // the tail slaps on the log: pat, pat, pat-pat-pat
  { name: "beaver.run", seconds: 0.92, lufs: -21, loop: true, make(o, r) { for (let i = 0; i < 6; i++) { thump(o, r, 0.004 + i * 0.14, 1.3, 0.9); wood(o, r, 0.004 + i * 0.14, i % 2 ? 330 : 370, 0.5); } return loop(o, 0.84); } },
  { name: "beaver.slide", seconds: 1.5, lufs: -18, make(o, r) { strain(o, r, 0, 0.3, 460, 900, 1, 70); whoosh(o, r, 0.2, 1.1, 500, 1900, 1.2, 0.7); tone(o, { at: 0.2, f: [[0, 420], [1, 1050]], amp: [[0, 0], [0.1, 0.35], [0.9, 0.4], [1.05, 0]], vib: [8, 0.03] }); throat(o, r, 0.3, 0.9, [[0, 260], [0.9, 480]], [[0, "o"], [0.5, "a"]]); } },
  { name: "beaver.crash", seconds: 1.6, lufs: -15.5, takes: 2, make(o, r, n) { thump(o, r, 0, 2, 1.3); for (let i = 0; i < 9; i++) wood(o, r, 0.02 + r() * 0.55, 300 + 480 * r() + 10 * n, 0.8 - 0.05 * i); hiss(o, r, { f: [[0, 2200], [0.7, 700]], q: 0.7, rise: 0.004, fall: 0.8, gain: 0.8 }); drops(o, r, 0.25, 1, 18, 400, 1500, 0.6); squeak(o, r, 0.06, 420, 0.2, 0.6); drive(o, 1.6); room(o, 0.12, 0.5, 3000); } }, // into his own dam
  { name: "beaver.belly", seconds: 0.7, lufs: -20, takes: 3, make(o, r, n) { thump(o, r, 0, 1.6, 1); boing(o, 0.01, 235 + 15 * n, 0.5, 1); ho(o, r, 0.42, 300); } }, // it bounces off, and he likes it
  { name: "beaver.dizzy", seconds: 1.45, lufs: -24, loop: true, make(o, r) { for (let i = 0; i < 6; i++) plop(o, r, 0.01 + i * 0.22, [420, 520, 470, 560, 450, 540][i], 0.5); tone(o, { f: [[0, 480], [0.33, 640], [0.66, 480], [1, 640], [1.4, 490]], rise: 0.001, hold: 9, gain: 0.22 }); return loop(o, 1.32); } },
  { name: "beaver.bye", seconds: 1.5, lufs: -19, make(o, r) { throat(o, r, 0, 0.5, [[0, 240], [0.25, 340], [0.5, 280]], [[0, "a"], [0.5, "o"]]); for (let i = 0; i < 5; i++) ho(o, r, 0.6 + 0.16 * i, 280 + 22 * i); walls(o, 0.14); } },
];
