/** Runs a scene through the same code as the game, faster than time, and measures the real mix. Browser only. */
import type { GameEvent, GameState } from "../../sim/types.ts";
import { Director } from "../director.ts";
import { GROUPS } from "../mixer.ts";
import type { Mood, Score } from "../music/score.ts";
import type { Buf } from "../render/dsp.ts";
import { heard, integrated, momentary, truePeak } from "../render/loudness.ts";
import { orders } from "../render/order.ts";
import { PACKS, type PackId } from "../sounds/packs.ts";
import { createGame, LEVELS, step } from "../../sim/index.ts";
import { createPlayer, type PlayerName } from "../../sim/players/hands.ts";
import { Store } from "../store.ts";
import { ALL, beside, KINDS, level, Walk } from "./script.ts";
import { BOSS_MUSIC } from "../music/bosses.ts";
import { after, dance, map, title, win } from "../music/pieces.ts";
import { PLACES } from "../music/places.ts";

const RATE = 48000, STEP = 1 / 60;
export const store = new Store();
const shop = orders((made) => store.add(made));
export const ready = Promise.all((Object.keys(PACKS) as PackId[]).map(async (k) => [k, Math.round(await shop.get(k))] as const));

export type Tape = { mix: Float32Array; music: Float32Array; danger: Float32Array; rest: Float32Array; voices: number; worst: number; usual: number };
export async function record(seconds: number, frame: (d: Director, t: number, n: number) => void): Promise<Tape> {
  await ready;
  const ctx = new OfflineAudioContext(4, Math.ceil(seconds * RATE), RATE), out = ctx.createChannelMerger(4); out.connect(ctx.destination);
  const mono = (n: number) => { const g = ctx.createGain(); g.channelCount = 1; g.channelCountMode = "explicit"; g.connect(out, 0, n); return g; };
  const d = new Director(ctx, store, mono(0)), music = mono(1), danger = mono(2), rest = mono(3), cost: number[] = [];
  for (const g of GROUPS) d.mixer.out[g].connect(g === "music" ? music : g === "danger" ? danger : rest);
  // The same dice in every run, so that two tapes can be compared.
  const real = Math.random; let seed = 12345; const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const run = (n: number) => { Math.random = dice; const start = performance.now(); frame(d, n * STEP, n); d.tick(0.12); cost.push(performance.now() - start); Math.random = real; d.voices.count(); };
  for (let i = 1; i * STEP < seconds - 0.02; i++) void ctx.suspend(i * STEP).then(() => { run(i); void ctx.resume(); });
  run(0);
  const b = await ctx.startRendering(); cost.sort((x, y) => x - y);
  return { mix: b.getChannelData(0), music: b.getChannelData(1), danger: b.getChannelData(2), rest: b.getChannelData(3), voices: d.voices.most, worst: cost[cost.length - 1], usual: cost[Math.floor(cost.length * 0.99)] };
}

// ---------------------------------------------------------- measurements

const r1 = (x: number) => Math.round(x * 10) / 10;
const part = (x: Float32Array, a: number, b: number) => x.slice(Math.round(a * RATE), Math.round(b * RATE));
function high(x: Float32Array, f: number): Buf { const g = Math.tan((Math.PI * f) / RATE), k = Math.SQRT2, c = 1 / (1 + g * (g + k)), o = new Float32Array(x.length); let a = 0, b = 0; for (let i = 0; i < x.length; i++) { const v3 = x[i] - b, v1 = c * a + g * c * v3, v2 = b + g * v1; a = 2 * v1 - a; b = 2 * v2 - b; o[i] = x[i] - k * v1 - v2; } return o; }
const power = (x: Float32Array) => { let s = 0; for (const v of x) s += v * v; return 10 * Math.log10(s / x.length + 1e-12); };
/** Longest silence in seconds. */
const silence = (x: Float32Array, floor = 0.002) => { let best = 0, run = 0; for (let i = 0; i < x.length; i += 480) { let p = 0; for (let k = i; k < Math.min(x.length, i + 480); k++) p = Math.max(p, Math.abs(x[k])); run = p < floor ? run + 0.01 : 0; best = Math.max(best, run); } return best; };
const top = (x: Float32Array) => { let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); return p; };
const numbers = (x: Float32Array) => ({ lufs: r1(integrated(x, RATE)), peak: r1(truePeak(x)), loss: r1(power(heard(x, RATE)) - power(heard(high(high(x, 350), 350), RATE))) });

/** What a whole session sounds like, in numbers. */
function judge(t: Tape, seconds: number) {
  let loud = -99; for (let s = 0; s + 3 < seconds; s += 1) loud = Math.max(loud, momentary(part(t.mix, s, s + 3), RATE));
  return { ...numbers(t.mix), loudest: r1(loud), music: r1(integrated(t.music, RATE)), rest: r1(integrated(t.rest, RATE)), silence: r1(silence(part(t.mix, 0.5, seconds - 0.5))), sample: r1(20 * Math.log10(top(t.mix))), voices: t.voices, worstMs: r1(t.worst), usualMs: r1(t.usual) };
}
/** A round of a scripted player by the real rules. */
export async function real(name: PlayerName = "average", seed = 3, number = 1, seconds = 100) {
  const s = createGame(LEVELS[number - 1]), act = createPlayer(name, seed), counts: Record<string, number> = {}; let end = false;
  const t = await record(seconds, (d, _t, n) => {
    if (n === 0) d.screen("play");
    for (const e of end ? [] : step(s, act(s))) { d.event(e, s); counts[e.type] = (counts[e.type] ?? 0) + 1; }
    if (n % 6 === 0) d.update(s);
    if (s.phase === "won" && !end) { end = true; d.screen("result"); }
  });
  return { ...judge(t, seconds), won: s.phase === "won", time: r1(s.time), ...counts };
}
/** A whole pretended level with one mistake of each kind. */
export async function session(l = level(), more = 8) {
  const w = new Walk(l); let end = Infinity;
  const seconds = 14 * 3.15 + 5 * 3.15 + 12 + more;
  const t = await record(seconds, (d, now, n) => {
    if (n === 0) d.screen("play");
    for (const e of w.step(STEP)) d.event(e, w.state);
    if (n % 6 === 0) d.update(w.state);
    if (w.done && end === Infinity) end = now + 3;
    if (now > end) { end = 1e9; w.state.phase = "won"; d.event({ type: "won" }, w.state); d.screen("result"); }
  });
  return judge(t, seconds);
}
const PIECES: [string, Score, Partial<Mood>][] = [
  ["title", title, {}], ["map", map, {}], ["dance", dance, {}], ["win", win, {}], ["after", after, {}],
  ...Object.values(PLACES).flatMap((p): [string, Score, Partial<Mood>][] => [[`${p.id}, begin`, p, {}], [`${p.id}, half`, p, { progress: 0.5 }], [`${p.id}, end`, p, { progress: 0.95 }], [`${p.id}, hidden`, p, { progress: 0.5, hidden: true }]]),
  ...[1, 2, 3].map((stage): [string, Score, Partial<Mood>] => [`beaver ${stage}`, BOSS_MUSIC.beaver, { stage }]), ["beaver dizzy", BOSS_MUSIC.beaver, { stage: 2, open: true }], ["showdown 3", BOSS_MUSIC.loop, { stage: 3 }],
];
/** Every state of the music for itself. */
export async function tunes() {
  const rows = [];
  for (const [name, score, mood] of PIECES) {
    const s = score.once ? 5 : 42, t = await record(s, (d, _t, n) => { if (n === 0) { Object.assign(d.player.mood, mood); d.mixer.hide(!!mood.hidden); d.player.change(score, "now"); } });
    rows.push({ name, ...numbers(part(t.mix, 0.1, s)), silence: r1(silence(part(t.mix, 0.5, score.once ? 4 : s))), voices: t.voices });
  }
  return rows;
}
/** Every event for itself: its loudest 0.4 s, over silence. */
export async function events() {
  const one = async (name: string, e: GameEvent, s: GameState) => { const t = await record(3.2, (d, _t, n) => { if (n === 0) { d.screen("play"); d.update(s); d.player.change(null, "now"); } if (n === 12) d.event(e, s); }), x = part(t.mix, 0.15, 3.2); return { name, lufs: r1(momentary(x, RATE)), peak: r1(truePeak(x)) }; };
  const rows = [];
  for (const [name, e] of Object.entries(ALL)) rows.push(await one(name, e, beside("truck", name.startsWith("boss") ? "beaver" : undefined)));
  for (const kind of KINDS) for (const type of ["sign", "active", "land"] as const) rows.push(await one(`${kind} ${type}`, { type, hazard: 0 }, beside(kind)));
  return rows;
}
/** How far a warning stands above the busiest music, between 1 and 4 kHz, where the ear is best. */
export async function warnings() {
  const rows = [], band = (x: Float32Array) => { const y = high(high(x, 1000), 1000), z = high(high(x, 4000), 4000); return 10 * Math.log10(10 ** (power(y) / 10) - 10 ** (power(z) / 10) + 1e-12); };
  for (const kind of KINDS) {
    const s = beside(kind); s.monkey.pos.z = 14; s.level.goal.z = 15; s.level.hazards[0].from.z = s.level.hazards[0].to.z = 18; // near the friends all instruments play
    const t = await record(12, (d, _t, n) => { if (n === 0) d.screen("play"); if (n % 6 === 0) d.update(s); if (n === 600) d.event({ type: "sign", hazard: 0 }, s); });
    rows.push({ kind, above: r1(band(part(t.danger, 10.05, 11.3)) - band(part(t.music, 10.15, 11.3))), withoutDuck: r1(band(part(t.danger, 10.05, 11.3)) - band(part(t.music, 6, 9.5))) });
  }
  return rows;
}
