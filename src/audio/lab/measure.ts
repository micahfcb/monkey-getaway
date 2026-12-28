/**
 * Numbers for every recipe, because nobody can listen in a test.
 *   node src/audio/lab/measure.ts [name ...]   prints the table, of all or of the sounds that begin so
 *   node src/audio/lab/measure.ts --write      also renews render/levels.ts: run it after a change to any recipe
 */
import { writeFileSync } from "node:fs";
import { filter, peak, SR, type Buf } from "../render/dsp.ts";
import { heard, momentary } from "../render/loudness.ts";
import type { Recipe } from "../render/recipe.ts";
import { take } from "../render/shop.ts";
import { PACKS } from "../sounds/packs.ts";

const power = (x: ArrayLike<number>) => { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; return s / x.length; };
const dB = (p: number) => 10 * Math.log10(p + 1e-12);
const BANDS = [125, 250, 400, 630, 1000, 1600, 2500, 4000, 6300];
export function measureTake(x: Buf) {
  const top = peak(x), ear = heard(x, SR) as Buf, small = filter(filter(x.slice(), "high", 350), "high", 350);
  let first = 0; while (first < x.length && Math.abs(x[first]) < 0.05 * top) first++;
  let clipped = 0, mean = 0; for (const v of x) { if (Math.abs(v) > 0.999) clipped++; mean += v; }
  const e = BANDS.map((f) => power(filter(ear.slice() as Buf, "band", f, 2))), all = e.reduce((a, b) => a + b);
  return {
    seconds: x.length / SR, peak: top, lufs: momentary(x, SR), /** Milliseconds until something is heard. */ late: (first / SR) * 1000, clipped, dc: Math.abs(mean / x.length),
    /** Where the ear finds the middle of its energy, in Hz, and the part above 3 kHz: too much of that is harsh. */
    centre: Math.exp(BANDS.reduce((s, f, i) => s + (Math.log(f) * e[i]) / all, 0)), sharp: (e[7] + e[8]) / all,
    /** Decibels that a small speaker takes away. */
    loss: dB(power(ear)) - dB(power(heard(small, SR))), start: Math.abs(x[0]), end: Math.abs(x[x.length - 1]),
    finite: x.every(Number.isFinite),
  };
}
export type Row = { r: Recipe; takes: ReturnType<typeof measureTake>[]; lufs: number };
export const table = (only: string[] = []): Row[] => Object.values(PACKS).flat().filter((r) => !only.length || only.some((x) => r.name.startsWith(x))).map((r) => {
  const takes = Array.from({ length: r.takes ?? 1 }, (_, n) => measureTake(take(r, n)));
  return { r, takes, lufs: takes.reduce((s, t) => s + t.lufs, 0) / takes.length };
});

if (process.argv[1]?.endsWith("lab/measure.ts")) {
  const only = process.argv.slice(2).filter((x) => !x.startsWith("--")), rows = table(only), n = (x: number, d = 0) => x.toFixed(d).padStart(6);
  console.log("sound              takes   s    full target   gain  late centre sharp%  loss spread");
  for (const { r, takes, lufs } of rows) {
    const t = takes[0], g = r.lufs - lufs, spread = Math.max(...takes.map((x) => x.lufs)) - Math.min(...takes.map((x) => x.lufs));
    console.log(`${r.name.padEnd(18)} ${String(takes.length).padStart(3)} ${n(t.seconds, 2)} ${n(lufs, 1)} ${n(r.lufs, 1)} ${n(g, 1)} ${n(t.late)} ${n(t.centre)} ${n(t.sharp * 100)} ${n(t.loss, 1)} ${n(spread, 1)} ${g > 0 ? "OVER" : ""}${t.loss > 5 ? " DEEP" : ""}${t.sharp > 0.3 ? " SHARP" : ""}${t.finite ? "" : " BROKEN"}`);
  }
  for (const [pack, list] of Object.entries(PACKS)) { const s = performance.now(); let seconds = 0; for (const r of list) for (let i = 0; i < (r.takes ?? 1); i++) seconds += take(r, i).length / SR; console.log(`${pack.padEnd(14)} ${String(list.length).padStart(3)} sounds, ${seconds.toFixed(1)} s, ${((seconds * SR * 4) / 1e6).toFixed(1)} MB, ${(performance.now() - s).toFixed(0)} ms of work here`); }
  if (process.argv.includes("--write") && !only.length) {
    writeFileSync(new URL("../render/levels.ts", import.meta.url), `/** Loudness of each recipe at full level, in LUFS. Written by lab/measure.ts, so that no tablet has to work it out. */\nexport const LEVELS: Record<string, number[]> = {\n${rows.map(({ r, takes }) => `  ${JSON.stringify(r.name)}: [${takes.map((t) => t.lufs.toFixed(2)).join(", ")}],`).join("\n")}\n};\n`);
    console.log("wrote render/levels.ts");
  }
}
