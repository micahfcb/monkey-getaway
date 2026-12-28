/**
 * What each event sounds like. The type demands a line for every event of the contract, so none can be forgotten.
 * The order of a hop is a sentence: tension, snap, air, grip. Success sings a note of the music, an attempt never does.
 */
import type { GameEvent, GameState } from "../sim/types.ts";
import { BOSSES, bossMode } from "./boss.ts";
import type { Desk } from "./desk.ts";
import type { Hazards } from "./hazards.ts";
import { QUEEN } from "./music/motif.ts";
import { dance, WET, win } from "./music/pieces.ts";

/** What lasts longer than one event. */
export type Memory = {
  /** Clean grabs in a row: each one is a step higher. */
  chain: number;
  hazards: Hazards;
};
type Of<T extends GameEvent["type"]> = Extract<GameEvent, { type: T }>;
type Tell = { [T in GameEvent["type"]]: (d: Desk, e: Of<T>, s: GameState, m: Memory) => void };

const TOP = 9;
/** Three notes up at once when the chain is long: he flies. */
const flourish = (d: Desk, n: number) => { for (let i = 1; i <= 2; i++) d.step("kalimba", Math.min(10, n + i), { gain: 0.7, delay: 0.07 * i }); };

export const TELL: Tell = {
  // ------------------------------------------------ the swing
  pullStart: (d) => { d.say("pull.start", "action"); },
  pump: (d, e) => { d.say("pump", "action", { rate: 1 + 0.12 * (e.count - 1) }); d.step("marimba", 1 + e.count, { gain: 0.6, group: "action" }); },
  release: (d, e) => { d.say("release", "action", { rate: 0.88 + 0.24 * e.power, gain: 0.6 + 0.45 * e.power }); if (e.power > 0.45) d.chat("hup"); },
  takeoff: (d, _e, s) => { const fast = Math.min(1, Math.hypot(s.monkey.vel.x, s.monkey.vel.y, s.monkey.vel.z) / 9); d.say("takeoff", "action", { rate: 0.85 + 0.3 * fast, gain: 0.6 + 0.4 * fast }); if (s.aim.pumps > 0) d.chat("whee", { delay: 0.08 }); },
  grab: (d, e, _s, m) => {
    if (!e.clean) { d.say("grab.rough", "action"); d.chat("uhoh", { delay: 0.22 }); return; } // the chain waits, it is not lost
    const n = Math.min(TOP, m.chain++);
    d.say("grab.clean", "action"); d.step("marimba", n, { gain: 1.05, delay: 0.015 });
    if (m.chain % 4 === 0) flourish(d, n);
    if (m.chain % 3 === 2) d.chat("oo", { delay: 0.16 });
  },
  // ------------------------------------------------ banana and peel
  eat: (d, e) => { d.say("eat", "action", { delay: 0.1 }); const n = 4 + ((e.bananas + 4) % 5); d.step("kalimba", n, { delay: 0.06 }); d.step("kalimba", Math.min(10, n + 2), { delay: 0.15 }); d.chat("mm", { delay: 0.72 }); },
  throw: (d) => { d.say("throw", "action"); },
  noPeel: (d) => { if (d.seldom("noPeel", 0.25)) d.say("peel.none", "action"); },
  slip: (d, e, s, m) => { const from = m.hazards.slip(s, e.hazard); d.mixer.duck("music", 4, 0.5); d.say("slip", "reward", { from, cut: 16000 }); d.chord("marimba", [79, 74, 70, 67], 0.1, { gain: 0.85, delay: 0.35 }); d.chat("oo", { delay: 0.95 }); },
  peelBounce: (d, e) => { d.say("peel.off", "action", { from: e.pos }); },
  // ------------------------------------------------ dangers
  sign: (_d, e, s, m) => m.hazards.sign(s, e.hazard),
  active: (_d, e, s, m) => m.hazards.active(s, e.hazard),
  land: (_d, e, s, m) => m.hazards.land(s, e.hazard),
  bump: (d, _e, _s, m) => { m.chain = 0; d.hush(5, 0.35); d.say("bump", "action"); d.speak("oof", { delay: 0.04 }); },
  wall: (d, e, _s, m) => { m.chain = 0; d.say("bump", "action", { from: e.pos, gain: 0.7 }); d.speak("oof", { delay: 0.04 }); },
  // ------------------------------------------------ falling: with her it is a game, without her it is wet
  fall: (d, e, _s, m) => { m.chain = 0; d.say("fall", "action", { gain: e.seen ? 0.7 : 1 }); if (e.seen) d.say("queen.there", "voice", { delay: 0.25 }); else d.speak("whoa", { delay: 0.05 }); },
  catch: (d) => { d.hush(4, 0.9); d.say("catch", "action"); QUEEN.forEach((n, i) => { d.step("flute", n, { gain: 1.05, delay: 0.12 + [0, 0.15, 0.3, 0.6][i], length: i === 3 ? 0.9 : 0.2 }); d.step("kalimba", n, { gain: 0.6, delay: 0.12 + [0, 0.15, 0.3, 0.6][i] }); }); },
  splash: (d, e) => { if (!e.water) { d.say("bump", "action", { from: e.pos }); d.speak("oof", { delay: 0.04 }); return; } d.mixer.under(1.3); d.hush(5, 1.1); d.say("splash", "action"); WET.forEach((n, i) => d.step("marimba", n, { gain: 0.75, delay: 0.55 + 0.16 * i + (i === 3 ? 0.06 : 0) })); },
  restart: (d) => { d.mixer.surface(); d.say("restart", "action"); d.speak("brr", { delay: 0.6 }); d.step("kalimba", 4, { gain: 0.7, delay: 0.5 }); },
  // ------------------------------------------------ the way
  flag: (d) => { d.say("flag", "reward"); [0, 2, 4, 5].forEach((n, i) => d.step("uke", n, { gain: 1.15, delay: 0.05 + 0.045 * i, length: 1 })); },
  /** Two notes up and the flowers open, two notes down and they shut. Always the same, because it is a sign. */
  sight: (d, e) => { d.say(e.sees ? "sight.open" : "sight.shut", "reward"); (e.sees ? [3, 5] : [3, 0]).forEach((n, i) => d.step("flute", n, { gain: 0.6, delay: 0.04 + 0.14 * i, length: 0.25 })); },
  hint: (d) => { if (!d.seldom("hint", 2)) return; d.say("hint", "reward"); d.say("pals.call", "voice", { delay: 0.35 }); d.step("flute", 4, { gain: 0.55, delay: 0.15, length: 0.3 }); d.step("flute", 6, { gain: 0.6, delay: 0.45, length: 0.7 }); },
  arrive: (d) => { d.hush(4, 1); d.say("grab.clean", "action"); d.say("pals.cheer", "voice", { delay: 0.05 }); d.speak("chant", { delay: 1.35 }); d.player.change(dance, "beat"); },
  won: (d) => { d.player.change(win, "beat"); },
  // ------------------------------------------------ bosses
  bossMode: (d, e, s) => { if (s.boss) bossMode(d, s.boss, e.mode); },
  bossHit: (d, e, s) => { if (!s.boss) return; const [thing, voice] = BOSSES[s.boss.id].hit; d.hush(6, 0.9); d.say(thing, "reward"); d.say(voice, "others", { delay: 0.35 }); for (let i = 0; i < 2 + e.stage; i++) d.step("kalimba", 2 + i + e.stage, { gain: 0.9, delay: 0.5 + 0.09 * i }); d.speak("chant", { delay: 1.1 }); },
  bossNo: (d, e, s) => { if (!s.boss) return; const [thing, voice] = BOSSES[s.boss.id].no; d.say(thing, "others", { from: e.pos, gain: 1.1 }); if (d.seldom("bossNo", 2.5)) d.say(voice, "others", { delay: 0.4 }); },
  bossWon: (d, _e, s) => { d.hush(5, 1); if (s.boss) d.say(BOSSES[s.boss.id].bye, "others", { delay: 0.9 }); d.say("pals.cheer", "voice", { delay: 0.1 }); d.player.change(dance, "beat", 0.3); },
};
