/** The plushies talk without words: oo and aa. A monkey is small, so its mouth is small too. */
import { hiss, room, voice, walls, type Buf, type Rng, type Vowel } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";

type Points = readonly (readonly [number, number])[];
/** One call: the pitch over time, the vowels, and how long. */
const call = (o: Buf, r: Rng, at: number, len: number, f: Points, say: readonly (readonly [number, Vowel])[], { size = 1.45, breath = 0.16, rough = 0, gain = 1 } = {}) =>
  voice(o, r, { at, f, say, amp: [[0, 0], [Math.min(0.03, len * 0.2), 1], [len * 0.6, 0.8], [len, 0]], size, breath, rough, gain });
const oo = (o: Buf, r: Rng, at: number, f: number, gain = 1, len = 0.17) => call(o, r, at, len, [[0, f * 0.86], [len * 0.45, f * 1.12], [len, f * 0.94]], [[0, "u"], [len * 0.5, "o"], [len, "u"]], { gain });
const aa = (o: Buf, r: Rng, at: number, f: number, gain = 1, len = 0.15) => call(o, r, at, len, [[0, f * 1.05], [len * 0.3, f * 1.2], [len, f * 0.88]], [[0, "o"], [len * 0.3, "a"], [len, "a"]], { gain, rough: 0.12 });
/** "oo-oo-aa-aa", the way this family says that all is well. */
const chant = (o: Buf, r: Rng, at: number, f: number, gain = 1, pace = 1) => { oo(o, r, at, f, gain); oo(o, r, at + 0.2 * pace, f * 1.12, gain); aa(o, r, at + 0.42 * pace, f * 1.42, gain); aa(o, r, at + 0.6 * pace, f * 1.42, gain, 0.24); };

export const throats: Recipe[] = [
  { name: "me.hup", seconds: 0.3, lufs: -22, takes: 4, make(o, r, n) { const f = 480 + 25 * n; call(o, r, 0, 0.18, [[0, f * 0.85], [0.16, f * 1.35]], [[0, "u"], [0.12, "a"]]); walls(o, 0.1); } },
  { name: "me.whee", seconds: 0.75, lufs: -22, takes: 3, make(o, r, n) { const f = 560 + 30 * n; call(o, r, 0, 0.6, [[0, f], [0.18, f * 1.5], [0.4, f * 1.42], [0.6, f * 1.15]], [[0, "u"], [0.12, "i"], [0.6, "i"]]); walls(o, 0.12); } },
  { name: "me.oo", seconds: 0.5, lufs: -22, takes: 5, make(o, r, n) { const f = [500, 540, 520, 580, 470][n]; if (n % 2) { oo(o, r, 0, f); aa(o, r, 0.19, f * 1.35); } else { oo(o, r, 0, f); oo(o, r, 0.18, f * 1.15); } walls(o, 0.1); } },
  { name: "me.mm", seconds: 0.55, lufs: -24, takes: 3, make(o, r, n) { const f = 400 + 22 * n; call(o, r, 0, 0.42, [[0, f], [0.14, f * 1.3], [0.42, f * 0.95]], [[0, "m"], [0.2, "m"], [0.3, "u"]], { breath: 0.08 }); } },
  { name: "me.oof", seconds: 0.35, lufs: -20, takes: 3, make(o, r, n) { const f = 520 + 25 * n; call(o, r, 0, 0.22, [[0, f * 1.2], [0.2, f * 0.7]], [[0, "o"], [0.14, "u"]], { breath: 0.35 }); hiss(o, r, { at: 0.12, f: 1500, q: 1, amp: [[0, 0], [0.04, 0.3], [0.16, 0]] }); } },
  { name: "me.whoa", seconds: 0.85, lufs: -21, takes: 3, make(o, r, n) { const f = 700 + 30 * n; call(o, r, 0, 0.72, [[0, f * 0.8], [0.1, f * 1.15], [0.72, f * 0.55]], [[0, "u"], [0.15, "o"], [0.4, "a"], [0.72, "o"]]); } },
  { name: "me.brr", seconds: 0.7, lufs: -23, takes: 2, make(o, r, n) { const f = 460 + 20 * n; for (let i = 0; i < 8; i++) call(o, r, i * 0.055, 0.05, [[0, f * (1 + 0.03 * i)]], [[0, "u"]], { breath: 0.3, gain: 1 - 0.08 * i }); oo(o, r, 0.47, f * 1.1, 0.7); } }, // he shakes the water off
  { name: "me.uhoh", seconds: 0.5, lufs: -24, takes: 2, make(o, r, n) { const f = 500 + 25 * n; call(o, r, 0, 0.13, [[0, f * 1.2]], [[0, "a"]]); call(o, r, 0.2, 0.22, [[0, f * 0.95], [0.2, f * 0.85]], [[0, "o"]]); } },
  { name: "me.chant", seconds: 1.05, lufs: -20, takes: 3, make(o, r, n) { chant(o, r, 0, 470 + 25 * n); walls(o, 0.14); } },
  // Friends, far and near. Their own sizes come from the speed at which these are played.
  { name: "pals.call", seconds: 1.1, lufs: -25, takes: 2, make(o, r, n) { oo(o, r, 0, 520 + 40 * n, 1, 0.22); oo(o, r, 0.28, 660 + 40 * n, 1, 0.34); room(o, 0.45, 0.9, 2600); } },
  { name: "pals.cheer", seconds: 1.6, lufs: -18, takes: 2, make(o, r, n) { for (const [i, f] of [400, 520, 640, 760].entries()) chant(o, r, 0.02 + 0.05 * i + r() * 0.03, f + 12 * n, 0.8 - 0.1 * i, 0.96 + 0.05 * r()); for (let i = 0; i < 3; i++) aa(o, r, 0.95 + 0.13 * i, 700 + 90 * i, 0.6); room(o, 0.22, 0.6, 3600); } },
  // The queen: lower, round, calm, and she sings a little.
  { name: "queen.there", seconds: 0.75, lufs: -22, takes: 2, make(o, r, n) { const f = 370 + 14 * n; call(o, r, 0, 0.2, [[0, f], [0.2, f * 1.05]], [[0, "o"]], { size: 1.2 }); call(o, r, 0.22, 0.42, [[0, f * 1.5], [0.12, f * 1.52], [0.42, f * 1.25]], [[0, "u"], [0.2, "a"], [0.42, "o"]], { size: 1.2 }); walls(o, 0.14); } },
];
