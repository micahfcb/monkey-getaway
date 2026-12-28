import { hiss, ring, room, walls } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { boing, brush, leaves, plop, thump, whoosh, wood } from "./materials.ts";

/** Buttons are fabric patches with something wooden behind them. The notes that belong to them come from the music. */
export const screens: Recipe[] = [
  { name: "ui.tap", seconds: 0.18, lufs: -24, takes: 3, make(o, r, n) { thump(o, r, 0, 0.42, 0.8); wood(o, r, 0.004, 760 + 20 * n, 0.7); } },
  { name: "ui.back", seconds: 0.24, lufs: -25, takes: 2, make(o, r, n) { wood(o, r, 0, 600 + 12 * n, 0.6); thump(o, r, 0.04, 0.6, 0.8); } },
  { name: "ui.open", seconds: 0.4, lufs: -25, takes: 2, make(o, r, n) { brush(o, r, 0, 0.26, 700, 2100 + 80 * n, 0.9); thump(o, r, 0.2, 0.5, 0.6); leaves(o, r, 0.1, 0.15, 3, 0.4); } }, // a curtain of cloth
  { name: "ui.star", seconds: 0.42, lufs: -22, takes: 2, make(o, r, n) { thump(o, r, 0, 0.6, 1); wood(o, r, 0, 520 + 20 * n, 0.6); hiss(o, r, { at: 0.01, f: [[0, 2600], [0.2, 1400]], q: 1, rise: 0.004, fall: 0.18, gain: 0.25 }); walls(o, 0.14); } },
  { name: "ui.unlock", seconds: 1, lufs: -20, make(o, r) { for (let i = 0; i < 5; i++) { thump(o, r, i * 0.07, 0.42, 0.45 + 0.07 * i); plop(o, r, i * 0.07, 330 * 1.13 ** i, 0.35); } whoosh(o, r, 0.25, 0.3, 700, 2300, 0.8, 0.6); boing(o, 0.46, 420, 0.35, 0.7); thump(o, r, 0.46, 0.9, 1); ring(o, 1180, [[1, 0.25, 0.3], [2.7, 0.08, 0.1]], 0.7, 0.46); room(o, 0.15, 0.6, 4000); } },
];
