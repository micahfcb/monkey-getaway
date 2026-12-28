/** One swing, in its order: hand on the vine, pull, let go, air, grab, eat. And what goes wrong on the way. */
import { between, drive, filter, hiss, loop, ring, room, tone, walls } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { boing, brush, creak, drops, leaves, plop, squeak, strain, thump, whoosh, wood } from "./materials.ts";

export const swing: Recipe[] = [
  // ------------------------------------------------ pull: the tension is heard before it is let go
  { name: "pull.start", seconds: 0.3, lufs: -27, takes: 3, make(o, r, n) { thump(o, r, 0, 0.5, 0.7); strain(o, r, 0.03, 0.2, 330 + 20 * n, 460, 0.8, 60); brush(o, r, 0, 0.16, 900, 1700, 0.5); } },
  { name: "pull.bed", seconds: 2.3, lufs: -26, loop: true, make(o, r) { strain(o, r, 0, 2.28, 400, 400, 1, 34); hiss(o, r, { f: 1000, q: 1.6, rise: 0.001, hold: 9, gain: 0.12 }); return loop(o, 2); } },
  { name: "pull.stitch", seconds: 0.12, lufs: -28, takes: 4, make(o, r, n) { ring(o, 640 + 25 * n, [[1, 0.7, 0.045], [2.2, 0.3, 0.02]]); hiss(o, r, { f: 1500, q: 1.2, rise: 0.001, fall: 0.03, gain: 0.7 }); } }, // one seam after the other gets tight
  { name: "pull.ready", seconds: 0.35, lufs: -24, takes: 2, make(o, r, n) { wood(o, r, 0, 520 + 12 * n, 0.8); strain(o, r, 0.02, 0.14, 520, 640, 0.6); boing(o, 0.02, 390, 0.22, 0.35); } }, // now it is far enough
  { name: "aim", seconds: 0.12, lufs: -29, takes: 3, make(o, r, n) { plop(o, r, 0, 480 + 18 * n, 0.6); hiss(o, r, { f: 2100, q: 1.2, rise: 0.002, fall: 0.03, gain: 0.35 }); } }, // another vine lights up
  { name: "pump", seconds: 0.62, lufs: -25, takes: 2, make(o, r, n) { whoosh(o, r, 0, 0.5, 380, 1300 + 90 * n, 1, 0.55); creak(o, r, 0.22, 0.28, 520 + 20 * n, 0.8); } },
  // ------------------------------------------------ let go: the snap is the reward for the pull
  { name: "release", seconds: 0.5, lufs: -20, takes: 5, make(o, r, n) {
    hiss(o, r, { f: [[0, 800], [0.07, 2700 + 120 * n]], q: 0.9, rise: 0.001, fall: 0.11, gain: 1.1 }); // the cloth jumps back
    tone(o, { f: [[0, 300 + 8 * n], [0.05, 640], [0.2, 430]], wave: "hollow", rise: 0.002, fall: 0.38, gain: 0.7, vib: [24, 0.04] }); // and the vine hums after it
    thump(o, r, 0, 0.7, 0.7); drive(o, 1.5); } },
  { name: "takeoff", seconds: 0.75, lufs: -22, takes: 4, make(o, r, n) { whoosh(o, r, 0, 0.62, 520, 1900 + 130 * n, 1.2, 0.35); leaves(o, r, 0.02, 0.2, 6, 0.6); creak(o, r, 0, 0.12, 700, 0.5); } },
  { name: "air", seconds: 3.3, lufs: -27, loop: true, make(o, r) { hiss(o, r, { f: [[0, 760], [0.9, 1080], [1.8, 700], [2.6, 960], [3.2, 760]], q: 1, rise: 0.001, hold: 9 }); hiss(o, r, { f: 2300, q: 0.7, rise: 0.001, hold: 9, gain: 0.18 }); return loop(o, 3); } },
  // ------------------------------------------------ grab
  { name: "grab.clean", seconds: 0.6, lufs: -18, takes: 5, make(o, r, n) {
    thump(o, r, 0, 0.78 + 0.04 * n, 1.1); hiss(o, r, { f: 2500 + 100 * n, q: 0.8, rise: 0.0008, fall: 0.022, gain: 0.8 }); // the paw closes
    creak(o, r, 0.045, 0.3, 430 + 18 * n, 0.9); leaves(o, r, 0.03, 0.4, 9, 0.6); drive(o, 1.6); walls(o, 0.1); } }, // the vine takes him, and its leaves nod
  { name: "grab.rough", seconds: 0.6, lufs: -24.5, takes: 4, make(o, r, n) { brush(o, r, 0, 0.3, 2400 - 100 * n, 700, 1.1); strain(o, r, 0.02, 0.22, 620, 380, 0.7); thump(o, r, 0.2, 0.8, 0.8); leaves(o, r, 0.05, 0.45, 12, 0.7); } }, // only just: he slides down a little first
  { name: "creak", seconds: 0.6, lufs: -31, takes: 4, make(o, r, n) { creak(o, r, 0, 0.45, 360 + 35 * n, 1); } },
  // ------------------------------------------------ banana and peel
  { name: "eat", seconds: 0.85, lufs: -24.5, takes: 4, make(o, r, n) {
    hiss(o, r, { f: [[0, 1100], [0.12, 2700]], q: 1.8, amp: [[0, 0], [0.03, 0.8], [0.1, 0.7], [0.13, 0]] }); // zip, the peel
    for (const [i, t] of [0.17, 0.36 + 0.01 * n, 0.55].entries()) { const g = 1 - 0.22 * i; plop(o, r, t, 300 + between(r, 0, 60), 0.6 * g); hiss(o, r, { at: t, f: [[0, 1500], [0.08, 600]], q: 1.4, rise: 0.004, fall: 0.09, gain: g }); drops(o, r, t + 0.03, 0.08, 4, 500, 1300, 0.6 * g); } } }, // nom, nom, nom
  { name: "throw", seconds: 0.5, lufs: -22, takes: 4, make(o, r, n) { whoosh(o, r, 0, 0.3, 700, 2300 + 150 * n, 1, 0.35); for (let i = 0; i < 4; i++) hiss(o, r, { at: 0.09 + i * 0.085, f: 1300 + 90 * i, q: 1.5, amp: [[0, 0], [0.03, 0.6 - 0.12 * i], [0.07, 0]] }); thump(o, r, 0, 0.45, 0.5); } }, // it turns over and over
  { name: "peel.none", seconds: 0.36, lufs: -27, takes: 3, make(o, r, n) { brush(o, r, 0, 0.12, 900, 1500 + 80 * n, 0.8); thump(o, r, 0.12, 0.45, 0.7); thump(o, r, 0.23, 0.4, 0.5); } }, // he pats an empty pocket. No buzzer
  { name: "peel.off", seconds: 0.5, lufs: -22, takes: 3, make(o, r, n) { thump(o, r, 0, 0.6, 0.8); boing(o, 0.005, 330 + 25 * n, 0.34, 0.9); hiss(o, r, { at: 0.26, f: [[0, 900], [0.1, 500]], q: 1.2, rise: 0.004, fall: 0.1, gain: 0.5 }); } }, // boing, and it flops down
  // ------------------------------------------------ mistakes: soft, a little silly
  { name: "bump", seconds: 0.7, lufs: -17.5, takes: 4, make(o, r, n) { thump(o, r, 0, 1.35, 1.2); hiss(o, r, { f: [[0, 1700], [0.12, 600]], q: 0.8, rise: 0.001, fall: 0.15, gain: 0.8 }); squeak(o, r, 0.02, 620 + 40 * n, 0.2, 0.7); boing(o, 0.05, 260, 0.45, 0.4); drive(o, 1.7); } },
  { name: "fall", seconds: 0.95, lufs: -23, takes: 2, make(o, r, n) { // a slide on a breathy flute
    const f = 940 + 40 * n; tone(o, { f: [[0, f], [0.15, f * 1.04], [0.85, f * 0.42]], amp: [[0, 0], [0.06, 0.6], [0.6, 0.45], [0.9, 0]], vib: [7, 0.02] });
    hiss(o, r, { f: [[0, f], [0.15, f * 1.04], [0.85, f * 0.42]], q: 5, amp: [[0, 0], [0.05, 0.8], [0.7, 0.5], [0.9, 0]] }); whoosh(o, r, 0, 0.9, 500, 1200, 0.5, 0.7); } },
  { name: "catch", seconds: 0.8, lufs: -18, takes: 3, make(o, r, n) { thump(o, r, 0, 1.15, 1); hiss(o, r, { f: [[0, 1500], [0.3, 500]], q: 0.7, rise: 0.012, fall: 0.32, gain: 0.8 }); boing(o, 0.03, 300 + 15 * n, 0.5, 0.6); brush(o, r, 0.15, 0.4, 900, 1700, 0.35); } }, // into a big pillow
  { name: "splash", seconds: 1.5, lufs: -17, takes: 3, make(o, r, n) {
    hiss(o, r, { f: [[0, 2500 - 100 * n], [0.6, 750]], q: 0.7, rise: 0.004, fall: 0.8, gain: 1 }); tone(o, { f: [[0, 430], [0.12, 210]], rise: 0.003, fall: 0.2, gain: 0.8, drive: 2 }); plop(o, r, 0.05, 260, 0.9);
    drops(o, r, 0.12, 1, 26, 420, 1900, 0.8); room(o, 0.1, 0.5, 3500); } },
  { name: "restart", seconds: 0.95, lufs: -21, takes: 2, make(o, r, n) { for (let i = 0; i < 7; i++) plop(o, r, i * 0.06, 260 * 1.17 ** i + 10 * n, 0.45 + 0.05 * i); thump(o, r, 0.46, 0.7, 0.9); leaves(o, r, 0.48, 0.35, 9, 0.7); drops(o, r, 0.5, 0.35, 5, 900, 2200, 0.4); } }, // bubbles rise, and he sits on the flag tree again
  // ------------------------------------------------ signs of the way
  { name: "flag", seconds: 0.75, lufs: -21, takes: 2, make(o, r, n) { for (const [i, t] of [0, 0.11, 0.24, 0.4].entries()) { hiss(o, r, { at: t, f: 1000 + 160 * i + 40 * n, q: 1, amp: [[0, 0], [0.03, 1 - 0.18 * i], [0.12, 0]] }); thump(o, r, t + 0.02, 0.45, 0.4 - 0.07 * i); } } }, // the cloth unfolds in the wind
  { name: "sight.open", seconds: 0.5, lufs: -26, takes: 2, make(o, r, n) { for (let i = 0; i < 5; i++) { plop(o, r, i * 0.05, (420 + 15 * n) * 1.14 ** i, 0.5); leaves(o, r, i * 0.05, 0.05, 2, 0.8); } } }, // petals
  { name: "sight.shut", seconds: 0.5, lufs: -26, takes: 2, make(o, r, n) { for (let i = 0; i < 4; i++) { tone(o, { at: i * 0.06, f: [[0, (640 - 15 * n) * 0.86 ** i], [0.05, (520 - 15 * n) * 0.86 ** i]], rise: 0.004, fall: 0.08, gain: 0.5 }); leaves(o, r, i * 0.06, 0.05, 2, 0.8); } brush(o, r, 0.2, 0.25, 900, 500, 0.6); } },
  { name: "hint", seconds: 1.3, lufs: -26, takes: 2, make(o, r) { hiss(o, r, { f: [[0, 900], [0.6, 2300], [1.2, 1300]], q: 1.6, amp: [[0, 0], [0.45, 0.6], [1.2, 0]] }); for (let i = 0; i < 8; i++) hiss(o, r, { at: 0.15 + i * 0.11, f: between(r, 1700, 2900), q: 2.5, amp: [[0, 0], [0.03, 0.5], [0.09, 0]] }); } }, // petals drift to the right vine
  { name: "goal", seconds: 0.5, lufs: -20, make(o, r) { thump(o, r, 0, 0.8, 1); wood(o, r, 0, 460, 0.6); for (const t of [0.13, 0.2, 0.27]) strain(o, r, t, 0.04, 700, 900, 0.8); drive(o, 2.2); filter(o, "low", 5000); } }, // a patch is pressed on, and three quick stitches hold it
];
