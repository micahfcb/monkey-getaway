/** The band that travels along: ukulele, marimba, a flute with much air, a tub with one string, plushies who hum, and hands on wood. */
import { between, drive, filter, hiss, hz, level, loop, pluck, ring, room, shape, tone, voice, walls, type Buf, type Rng } from "../render/dsp.ts";
import type { Recipe } from "../render/recipe.ts";
import { brush, thump, wood } from "./materials.ts";

/** An instrument is one recipe per recorded note, named `name.midi`, at most half an octave from the notes that it plays. */
const note = (inst: string, midi: number, seconds: number, lufs: number, make: (o: Buf, r: Rng) => Buf | void, loops = false): Recipe => ({ name: `${inst}.${midi}`, seconds, lufs, note: midi, loop: loops || undefined, make });

const uke = (m: number) => note("uke", m, 1.3, -22, (o, r) => { // nylon strings on a small box, played with the soft side of a thumb
  pluck(o, r, hz(m), 0.36, 0.991); level(o); ring(o, hz(m), [[1, 0.3, 0.6], [2, 0.14, 0.3]]); filter(o, "band", 560, 0.9, 0.75, 0.6); ring(o, 390, [[1, 0.14, 0.06], [1.9, 0.08, 0.04]]);
  hiss(o, r, { f: 1700, q: 1, rise: 0.0008, fall: 0.01, gain: 0.16 }); shape(o, { rise: 0.001, hold: 0.1, fall: 1.3 }); walls(o, 0.1); });
const marimba = (m: number) => note("marimba", m, 1.2, -21, (o, r) => { // rosewood, a wool mallet, and the pipe below the bar
  const f = hz(m), long = Math.min(1.1, 0.45 * (440 / f) ** 0.5 + 0.2); ring(o, f, [[1, 1, long], [3.93, 0.2, 0.12], [9.4, 0.05, 0.03]]); tone(o, { f, rise: 0.004, fall: long * 1.1, gain: 0.35 });
  if (m < 62) { ring(o, f, [[2, 0.8, long * 0.7], [3, 0.7, long * 0.55], [4, 0.4, long * 0.4]], m < 52 ? 1.6 : 0.8); drive(o, 2.6); filter(o, "band", 620, 0.7, 0.3, 1); } // overtones carry the low bars on a small speaker
  hiss(o, r, { f: 900, q: 0.9, rise: 0.001, fall: 0.025, gain: 0.3 }); room(o, 0.12, 0.6, 3600); });
const flute = (m: number) => note("flute", m, 2.6, -22, (o, r) => { // bamboo: more breath than tone at first, and it leans into the note
  const f = hz(m), amp = [[0, 0], [0.05, 0.7], [0.16, 1], [1.6, 0.8], [2.4, 0]] as const, vib = [5.1, 0.006] as const, glide = (k: number) => [[0, f * k * 0.965], [0.07, f * k]] as const;
  tone(o, { f: glide(1), amp, vib }); tone(o, { f: glide(2), amp, vib, gain: 0.2 }); tone(o, { f: glide(3), amp, vib, gain: 0.07 });
  hiss(o, r, { f, q: 7, amp: [[0, 0], [0.025, 0.95], [0.14, 0.42], [1.6, 0.34], [2.4, 0]] }); hiss(o, r, { f: Math.min(4200, f * 3), q: 0.8, amp: [[0, 0], [0.02, 0.22], [0.12, 0.05], [2, 0.04], [2.4, 0]] }); room(o, 0.18, 0.9, 4000); });
const tub = (m: number) => note("tub", m, 0.9, -21, (o, r) => { // one fat string on a wash tub
  pluck(o, r, hz(m), 0.35, 0.987); level(o); tone(o, { f: [[0, hz(m) * 1.03], [0.05, hz(m)]], wave: "saw", rise: 0.004, fall: 0.5, gain: 0.45 }); drive(o, 2.6); filter(o, "band", 520, 0.8, 0.4, 1.1); filter(o, "low", 2400, 0.7); shape(o, { rise: 0.002, hold: 0.1, fall: 0.9 }); });
const hum = (m: number) => note("hum", m, 3.3, -25, (o, r) => { // three plushies behind you, mouths almost shut
  for (const [d, size, v] of [[0.996, 1.25, 4.7], [1, 1.4, 5.3], [1.005, 1.1, 4.3]] as const) voice(o, r, { f: hz(m) * d, amp: [[0, 0.8], [3.3, 0.8]], say: [[0, "u"], [1.6, "o"], [3.3, "u"]], size, breath: 0.22, vib: [v, 0.007] });
  filter(o, "low", 2600, 0.7); return loop(o, 3); }, true);
const kalimba = (m: number) => note("kalimba", m, 1.3, -23, (o, r) => { // thumbs on tongues of metal over a wooden box: the voice of everything that is won
  const f = hz(m); ring(o, f, [[1, 1, 0.9], [2, m < 70 ? 0.5 : 0.1, 0.5], [1.004, 0.3, 0.7], [2.76, 0.12, 0.16], [5.4, 0.06, 0.05]]); ring(o, 420, [[1, 0.16, 0.05]]); hiss(o, r, { f: 1900, q: 1, rise: 0.0008, fall: 0.012, gain: 0.2 }); room(o, 0.16, 0.8, 4200); });
const reed = (m: number) => note("reed", m, 0.9, -21, (o, r) => { // a bassoon with a mouth full of wood: the beaver
  const f = hz(m); tone(o, { f: [[0, f * 1.1], [0.03, f * 0.98], [0.07, f]], wave: "saw", rise: 0.01, hold: 0.24, fall: 0.5 }); tone(o, { f: f * 1.004, wave: "hollow", rise: 0.01, hold: 0.2, fall: 0.45, gain: 0.8 });
  drive(o, 1.8); filter(o, "band", [[0, 380], [0.06, 720], [0.4, 520]], 1.6, 0.3, 1.1); filter(o, "low", 2600); hiss(o, r, { f: 1100, q: 2, rise: 0.001, fall: 0.03, gain: 0.2 }); room(o, 0.12, 0.5, 3000); });
const log = (m: number) => note("log", m, 0.6, -21, (o, r) => { // a hollow log
  const f = hz(m); ring(o, f, [[1, 0.8, 0.3], [2.05, 0.8, 0.24], [3.1, 0.6, 0.18], [4.3, 0.35, 0.1]]); thump(o, r, 0, 0.9, 0.35); drive(o, 2.4); filter(o, "band", 640, 0.7, 0.3, 1); walls(o, 0.12); });

/** Everything that the title and the first place need. */
export const band: Recipe[] = [
  uke(57), uke(64), uke(71), uke(78), marimba(48), marimba(57), marimba(67), marimba(77), marimba(87), flute(67), flute(75), flute(84), tub(38), tub(47), tub(56), hum(62), hum(71), kalimba(64), kalimba(74), kalimba(84),
  { name: "shaker", seconds: 0.14, lufs: -29, takes: 4, make(o, r, n) { hiss(o, r, { f: 3000 + 150 * n, q: 0.8, amp: [[0, 0], [0.018, 1], [0.05, 0.4], [0.12, 0]] }); for (let i = 0; i < 6; i++) ring(o, between(r, 1700, 3300), [[1, 0.35, 0.014]], 0.6, r() * 0.06); } }, // rice in a pouch
  { name: "block", seconds: 0.2, lufs: -26, takes: 2, make(o, r, n) { wood(o, r, 0, n ? 700 : 560); } },
  { name: "knee", seconds: 0.25, lufs: -23, takes: 3, make(o, r, n) { thump(o, r, 0, 0.8 + 0.06 * n, 1); brush(o, r, 0, 0.06, 1500, 900, 0.7); } }, // a hand on a stuffed knee
  { name: "clap", seconds: 0.2, lufs: -24, takes: 3, make(o, r) { for (let i = 0; i < 4; i++) hiss(o, r, { at: i ? r() * 0.02 : 0, f: between(r, 800, 1350), q: 1.3, rise: 0.001, fall: between(r, 0.05, 0.08), gain: between(r, 0.5, 1) }); walls(o, 0.2); } }, // soft paws
  { name: "drum", seconds: 0.35, lufs: -21, takes: 2, make(o, r, n) { thump(o, r, 0, 1.5 + 0.1 * n, 1.1); drive(o, 1.4); } },
];
export const beaverBand: Recipe[] = [reed(55), reed(63), reed(72), log(50), log(60), log(69)];
