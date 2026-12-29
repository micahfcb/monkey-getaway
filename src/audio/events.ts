/**
 * What each event sounds like. The type demands a line for every event of the contract, so none can be forgotten.
 * Success sings a note of the music, an attempt never does.
 */
import type { GameEvent, GameState } from "../sim/types.ts";
import { chapterOf } from "../sim/rush/chapters.ts";
import { BOSSES, bossMode } from "./boss.ts";
import type { Desk } from "./desk.ts";
import type { Hazards } from "./hazards.ts";
import { QUEEN } from "./music/motif.ts";
import { dance, WET, win } from "./music/pieces.ts";

/** What lasts longer than one event. */
export type Memory = {
  /** Clean grabs in a row: each one is the next step of a small pattern. */
  chain: number;
  hazards: Hazards;
};
type Of<T extends GameEvent["type"]> = Extract<GameEvent, { type: T }>;
type Tell = { [T in GameEvent["type"]]: (d: Desk, e: Of<T>, s: GameState, m: Memory) => void };

export const TELL: Tell = {
  gadget: (d, e) => { if (d.seldom(e.chapter, .25)) d.say(`toy.${e.chapter}`, "action"); },
  // ------------------------------------------------ the vines
  /** He takes a vine more than once in a second: a soft pattern below the music, and no climb without an end. */
  grab: (d, e, _s, m) => {
    if (!e.clean) { d.say("grab.rough", "action"); d.chat("uhoh", { delay: 0.22 }); return; } // the pattern waits, it is not lost
    const n = m.chain++; if (n % 2 === 0) d.say("grab.clean", "action", { gain: 0.4 }); d.step("marimba", [0, 2, 4, 5, 4, 2, 1, 3][n % 8], { gain: 0.38, group: "action" });
  },
  // ------------------------------------------------ dangers
  sign: (_d, e, s, m) => m.hazards.sign(s, e.hazard),
  active: (_d, e, s, m) => m.hazards.active(s, e.hazard),
  land: (_d, e, s, m) => m.hazards.land(s, e.hazard),
  bump: (d, _e, s, m) => {
    if (s.rush?.free) {
      d.say("ball.land", "action", { rate: 1.25, gain: 0.85 });
      return;
    }
    m.chain = 0; d.hush(5, 0.35); d.say("bump", "action"); d.speak("oof", { delay: 0.04 });
  },
  wall: (d, e, _s, m) => { m.chain = 0; d.say("bump", "action", { from: e.pos, gain: 0.7 }); d.speak("oof", { delay: 0.04 }); },
  // ------------------------------------------------ falling: with her it is a game, without her it is wet
  fall: (d, e, _s, m) => { m.chain = 0; d.say("fall", "action", { gain: e.seen ? 0.7 : 1 }); if (e.seen) d.say("queen.there", "voice", { delay: 0.25 }); else d.speak("whoa", { delay: 0.05 }); },
  catch: (d) => { d.hush(4, 0.9); d.say("catch", "action"); QUEEN.forEach((n, i) => { d.step("flute", n, { gain: 1.05, delay: 0.12 + [0, 0.15, 0.3, 0.6][i], length: i === 3 ? 0.9 : 0.2 }); d.step("kalimba", n, { gain: 0.6, delay: 0.12 + [0, 0.15, 0.3, 0.6][i] }); }); },
  splash: (d, e) => { if (!e.water) { d.say("bump", "action", { from: e.pos }); d.speak("oof", { delay: 0.04 }); return; } d.mixer.under(1.3); d.hush(5, 1.1); d.say("splash", "action"); WET.forEach((n, i) => d.step("marimba", n, { gain: 0.75, delay: 0.55 + 0.16 * i + (i === 3 ? 0.06 : 0) })); },
  restart: (d) => { d.mixer.surface(); d.say("restart", "action"); d.speak("brr", { delay: 0.6 }); d.step("kalimba", 4, { gain: 0.7, delay: 0.5 }); },
  // ------------------------------------------------ the rush
  /** One small note for each banana in the air: a line of them is a run upwards. */
  snack: (d, e) => { d.step("kalimba", 3 + (e.bananas % 6), { gain: 0.6 }); if (e.bananas % 12 === 0) d.say("eat", "action", { delay: 0.05 }); },
  /** So close! A quick bright pair of notes. */
  near: (d) => { d.step("uke", 5, { gain: 0.9, length: 0.4 }); d.step("uke", 7, { gain: 0.9, delay: 0.06, length: 0.5 }); },
  /** Caught! His laugh, and four notes up: the same tune each time, one step higher for each friend. */
  tag: (d, e) => { d.say("pals.cheer", "voice", { delay: 0.03 }); d.speak("chant", { delay: 0.5 }); [0, 2, 4, 7].forEach((n, i) => d.step("kalimba", n + e.friend, { gain: 1, delay: 0.07 * i })); },
  // Each of the four moves has its own sound: a swish to the side, one up, one down.
  lane: (d, e) => { d.say("takeoff", "action", { rate: 1.45, gain: 0.55, pan: 0.35 * e.way }); },
  leap: (d) => { d.say("release", "action", { rate: 1.1, gain: 0.8 }); d.chat("hup"); },
  slide: (d) => { d.say("takeoff", "action", { rate: 0.75, gain: 0.7 }); },
  /** Up over the trees: a big spring, a cry of joy, and a run up to the top. */
  zip: (d) => { d.say("release", "action", { rate: 1.25, gain: 1 }); d.say("grab.clean", "action", {}); },
  dive: (d) => { d.hush(4, 1.2); d.say("release", "action", { rate: 0.55, gain: 1.2 }); d.speak("chant", { delay: 0.35 }); [9, 7, 5, 4, 2, 0].forEach((n, i) => d.step("kalimba", n, { gain: 0.8, delay: 0.1 + 0.16 * i })); },
  /** Warm air: a long soft whoosh, and a run up like that of a lily pad, but lighter. */
  lift: (d) => { d.hush(4, 0.9); d.say("takeoff", "action", { rate: 0.6, gain: 1.1 }); d.speak("chant", { delay: 0.3 }); [2, 4, 6, 8].forEach((n, i) => d.step("kalimba", n, { gain: 0.8, delay: 0.05 + 0.1 * i })); },
  /** The great ball goes right through. The small one only makes a silly sound. */
  smash: (d, e) => { if (e.great) { d.say("beaver.crash", "action", { from: e.pos, gain: 0.8 }); d.step("marimba", 0, { gain: 0.8 }); } else d.say("truck.jump", "action", { from: e.pos, rate: 1.5, gain: 0.8 }); },
  rapids: (d) => { d.say("release", "action", { rate: 0.85, gain: 0.9 }); },
  fling: (d) => { d.hush(4, 1.2); d.say("release", "action", { rate: 0.7, gain: 1.1 }); d.say("grab.clean", "action", { delay: 0.04 }); d.speak("chant", { delay: 0.35 }); [0, 2, 4, 5, 7, 9].forEach((n, i) => d.step("kalimba", n, { gain: 0.9, delay: 0.05 + 0.09 * i })); },
  /** A vine tears and takes him along. Leaves rush past. */
  tear: (d, _e, s) => { d.say("beaver.crack", "action", { gain: 0.8 }); if (s.rush?.foe && s.rush.foe.ride >= 0) { d.say("release", "action", { rate: 0.8, gain: 1, delay: 0.05 }); d.speak("oof", { delay: 0.1 }); } },
  /** A whole string of bananas comes down: a plop, and a run down that ends high when it was a good one. */
  string: (d, e) => { d.say("grab.clean", "action", { gain: 0.9 }); [7, 5, 4, 2].forEach((n, i) => d.step("kalimba", n, { gain: 0.8, delay: 0.05 * i })); if (e.good) d.step("uke", 9, { gain: 0.9, delay: 0.24, length: 0.5 }); },
  bend: (d) => { d.say("takeoff", "action", { rate: 0.7, gain: 0.8 }); },
  /** A lesson: each right press is a step higher, and the last one is a small tune. Another button only makes a soft tick. */
  learned: (d, e) => { [0, 2, 4, 7].slice(0, e.got >= e.of ? 4 : 2).forEach((n, i) => d.step("kalimba", n + e.got, { gain: 1, delay: 0.07 * i })); if (e.got >= e.of) d.say("pals.cheer", "voice", { delay: 0.1 }); },
  nope: (d) => { d.say("peel.none", "action", { gain: 0.35 }); },
  flag: (d) => { [0, 4, 7].forEach((n, i) => d.step("flute", n, { gain: 0.8, delay: 0.09 * i, length: 0.25 })); },
  creak: (d) => { d.say("creak", "world", { gain: 1.3, rate: 0.8 }); },
  edge: (d) => { d.say("peel.none", "action", { gain: 0.6 }); },
  /** Her tune comes back, one step for each note. */
  crown: (d, e) => { d.hush(4, 0.8); d.say(e.back ? "queen.there" : "eat", "voice"); QUEEN.forEach((n, i) => d.step("flute", n + 2, { gain: 1, delay: 0.1 + 0.12 * i, length: i === 3 ? 0.8 : 0.2 })); [0, 2, 4, 6].forEach((n, i) => d.step("kalimba", n, { gain: 0.8, delay: 0.1 + 0.07 * i })); },
  /** The last queen has gone: two notes down, and then the heart, see the director. */
  last: (d) => { d.hush(8, 1.6); [3, 1, 0].forEach((n, i) => d.step("flute", n, { gain: 0.8, delay: 0.1 + 0.24 * i, length: 0.4 })); },
  lost: (d) => { d.say("pals.cheer", "voice", { gain: 0.7 }); },
  arrive: (d) => { d.hush(4, 1); d.say("grab.clean", "action"); d.say("pals.cheer", "voice", { delay: 0.05 }); d.speak("chant", { delay: 1.35 }); d.player.change(dance, "beat"); },
  won: (d) => { d.player.change(win, "beat"); },
  // ------------------------------------------------ bosses
  bossMode: (d, e, s) => { const chapter = chapterOf(s.level.id);
    if (!chapter) { if (s.boss) bossMode(d, s.boss, e.mode); return; }
    if (!/^(wind|fling|bow|giggle)$/.test(e.mode) && d.seldom("character", 1.1))
      d.say(`friend.${chapter}`, "others", { gain: .83 }); },
  bossHit: (d, e, s) => { if (!s.boss) return; const { hit: [thing, voice], rate } = BOSSES[s.boss.id]; d.hush(6, 0.9); const chapter = chapterOf(s.level.id);
    d.say(chapter ? `toy.${chapter}` : thing, "reward");
    d.say(chapter ? `friend.${chapter}` : voice, "others", { delay: 0.35, rate: chapter ? .72 : rate }); for (let i = 0; i < 2 + e.stage; i++) d.step("kalimba", 2 + i + e.stage, { gain: 0.9, delay: 0.5 + 0.09 * i }); d.speak("chant", { delay: 1.1 }); },
  bossNo: (d, e, s) => { if (!s.boss) return;
    const chapter = chapterOf(s.level.id);
    if (chapter) { if (d.seldom("bossNo", 2.5)) d.say(`friend.${chapter}`, "others", { rate: 1.35 }); return; }
    const { no: [thing, voice], rate } = BOSSES[s.boss.id]; d.say(thing, "others", { from: e.pos, gain: 1.1 }); if (d.seldom("bossNo", 2.5)) d.say(voice, "others", { delay: 0.4, rate }); },
  /** Onto the wave: a wet swoosh, a cry of joy, and three notes up. The giant one is deeper and longer. */
  surf: (d, e) => { d.say("takeoff", "action", { rate: e.giant ? 0.55 : 0.8, gain: 1 }); d.say("splash", "action", { rate: 1.3, gain: e.giant ? 0.5 : 0.28 }); d.chat("whee", { delay: 0.12 }); (e.giant ? [0, 2, 4, 5, 7, 9] : [2, 4, 7]).forEach((n, i) => d.step("uke", n, { gain: 0.9, delay: 0.07 * i, length: 0.5 })); },
  /** A wave only washes over him. */
  foam: (d) => { d.say("splash", "action", { rate: 1.5, gain: 0.2 }); },
  /** Boing, and up to the clouds. */
  jelly: (d, e) => { d.hush(4, 1.2); d.say("release", "action", { rate: e.whale ? 0.55 : 0.75, gain: 1.1 }); d.say("splash", "action", { rate: 1.2, gain: 0.3 }); d.speak("chant", { delay: 0.35 }); [0, 2, 4, 5, 7, 9].forEach((n, i) => d.step("kalimba", n, { gain: 0.9, delay: 0.1 + 0.08 * i })); },
  /** The lighthouse shows the way: two warm notes. */
  beam: (d) => { [2, 6].forEach((n, i) => d.step("flute", n, { gain: 0.6, delay: 0.16 * i, length: 0.4 })); },
  /** A big soft thing falls on the water. */
  stomp: (d, e) => { d.say("bump", "others", { from: e.pos, rate: 0.7, gain: 0.45 + 0.5 * e.power }); },
  bossWon: (d, _e, s) => { d.hush(5, 1); if (s.boss && !chapterOf(s.level.id)) d.say(BOSSES[s.boss.id].bye, "others", { delay: 0.9, rate: BOSSES[s.boss.id].rate }); d.say("pals.cheer", "voice", { delay: 0.1 }); d.player.change(dance, "beat", 0.3); },
};
