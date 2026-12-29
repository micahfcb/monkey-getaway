/**
 * Key poses of the soccer ball, one per `mode` of src/sim/rush/levels/ball.ts. He is far ahead, so each act must be known by its outline: how tall he is, where his arms are, what his brows do.
 * Where he bounces and how the water squeezes him comes from the rules and is added in ball.ts.
 */
import { mix, smooth } from "./acts.ts";

/** All numbers run on springs: how fast, and how far past the goal (1 not at all). */
export const FEEL = {
  /** Radians: lean to the front, sway to his right, and his heading. */
  lean: [11, 0.5], sway: [9, 0.45], twist: [11, 0.6],
  /** Tall and slim above 0, wide and low below 0. */
  tall: [19, 0.26],
  /** 0 open, 1 shut. frown above 0: angry, below 0: worried. smug: one brow goes up. mouth: how far it is open, round: 1 makes it small and round. swirl: 1 turns spirals over his eyes. */
  lid: [26, 0.9], brow: [16, 0.5], frown: [16, 0.6], smug: [14, 0.6], mouth: [20, 0.6], round: [18, 0.9], swirl: [20, 1],
  /** Arms, left and right: up (1.5 straight up, -1.5 down), before him, and the bend of the elbow. */
  upL: [14, 0.38], upR: [13.2, 0.38], frontL: [14, 0.5], frontR: [13.2, 0.5], bendL: [16, 0.45], bendR: [15, 0.45],
  /** Legs: 1 drawn up under him, -1 long. kick: they swing in turn. */
  tuck: [16, 0.5],
} as const satisfies Record<string, readonly [number, number]>;
export type Part = keyof typeof FEEL;
export type Shape = Record<Part, number>;
export const newShape = (): Shape => Object.fromEntries(Object.keys(FEEL).map((k) => [k, 0])) as Shape;

/** What the act needs to know. `t`: seconds in this mode. `up`: metres over the water. `ride`: 0 to 1 in his leap at the monkey, or -1. `trick`: 0 to 1 in a high bounce, or -1. */
export type Now = { t: number; time: number; up: number; ride: number; trick: number; dizzy: number };
type Act = (s: Shape, n: Now) => void;
const arms = (s: Shape, up: number, front: number, bend: number) => { s.upL = s.upR = up; s.frontL = s.frontR = front; s.bendL = s.bendR = bend; };

export const ACTS: Record<string, Act> = {
  /** Look at me: chest out, hands at his sides, one brow up. */
  show(s, { t, time, trick }) { const k = smooth(0.1, 0.4, t); s.lean = -0.16 * k; s.tall = 0.05 * k; arms(s, mix(-0.6, -0.55, k), 0.25, 1.5 * k); s.smug = 1; s.lid = 0.3; s.mouth = 0.25; s.brow = 0.6; s.sway = 0.06 * Math.sin(time * 5); if (trick >= 0) { arms(s, 0.9, 0, 0); s.mouth = 0.9; } },
  /** Arms fly up while he falls and go down while he climbs. In a high bounce he throws them wide: a trick for the stands. */
  run(s, { up, trick, time }) { const high = smooth(0.3, 2.2, up); arms(s, mix(-0.55, 0.75, high), 0.2, mix(0.9, 0.1, high)); s.tuck = high; s.smug = 0.8; s.lid = 0.18; s.brow = 0.3; s.mouth = mix(0.12, 0.65, high); s.sway = 0.07 * Math.sin(time * 2.6); if (trick >= 0) { arms(s, 0.9, 0, 0); s.mouth = 0.9; s.lid = 0.62; s.brow = 1; } },
  /** A hard landing: both fists down, and small balls jump out. */
  crack(s, { up }) { const down = 1 - smooth(0.1, 0.8, up); arms(s, mix(1.25, -0.9, down), 0.3, 0.2); s.frown = 0.9; s.lid = 0.12; s.mouth = 0.55; s.lean = 0.14 * down; s.tuck = 1 - down; },
  /** He sits down deep, looks along his nose, and trembles. Then he runs up. */
  aim(s, { t, time }) { const shake = 0.012 * Math.sin(time * 41); s.tall = -0.13 + shake; s.lean = -0.18; s.frown = 1.15; s.brow = -0.5; s.lid = 0.34; s.mouth = 0.05; arms(s, -0.35, -0.9, 0.3); s.tuck = 0.3; s.sway = shake * 2; if (t > 0.4) { s.lean = 0.2; s.tall = 0.04; arms(s, 0.2, -1.1, 0.2); } },
  /** In the air, right at you: arms wide, the biggest mouth of the sea. In his last metres he sees what he flies into. */
  gnaw(s, { ride }) { const oh = smooth(0.72, 0.9, ride); s.lean = 0.3; s.tall = 0.10; arms(s, 0.55, 0.35, 0); s.frown = mix(1, -1, oh); s.brow = oh; s.mouth = 1; s.round = oh; s.lid = -0.1; s.tuck = -0.6; },
  /** Stuck in a net, by accident. Everything kicks. */
  wobble(s, { t, time }) { const k = 1 - smooth(1.1, 1.4, t); s.lean = -0.35 * k; s.sway = 0.2 * k * Math.sin(time * 13); s.mouth = 0.9; s.round = 0.8; s.brow = 1.3; s.frown = -1.1; s.lid = -0.12; arms(s, 0.7 * Math.sin(time * 19), 0.5, 0.2); s.upR = 0.7 * Math.sin(time * 19 + 2.4); s.tuck = Math.sin(time * 16); s.tall = 0.04 * Math.sin(time * 21); },
  /** Holds his belly and shakes. */
  laugh(s, { time }) { const ha = Math.abs(Math.sin(time * 11)); s.lean = -0.16; s.tall = (ha - 0.5) * 0.08; s.mouth = 0.55 + 0.45 * ha; s.lid = 0.66; s.brow = 0.9; s.smug = 0.4; arms(s, -0.45 + 0.12 * ha, 1.4, 1.5); s.tuck = 0.5; },
  /** Goal! The wrong one. */
  slip(s, { time }) { s.mouth = 1.1; s.round = 0.9; s.brow = 1.5; s.frown = -1.2; s.lid = -0.14; s.tall = -0.05; arms(s, 0.9 * Math.sin(time * 18), 0.4, 0.2); s.upR = 0.9 * Math.sin(time * 18 + 2); s.tuck = Math.sin(time * 15); },
  /** All his air is gone for a moment. */
  dizzy(s, { time, dizzy }) { const k = 0.4 + 0.6 * dizzy; s.tall = -0.15 * k; s.sway = 0.2 * k * Math.sin(time * 4.3); s.lean = 0.1 * k * Math.sin(time * 3.1 + 1); s.swirl = 1; s.mouth = 0.45; s.round = 0.6; s.frown = -0.9; s.brow = 0.4; s.lid = 0.25; arms(s, -1.2, 0.2 * Math.sin(time * 3), 0.1); s.tuck = 0.8; },
  /** Lost, and a good loser: he bows so low that he gets quite flat, and then he claps. */
  bow(s, { t, time }) { const down = smooth(0.25, 0.6, t) * (1 - smooth(1.3, 1.65, t)), clap = smooth(1.6, 1.9, t); s.lean = 0.42 * down; s.tall = -0.20 * down; arms(s, mix(-0.5, 0.1, clap), mix(0.4, 1.25, clap), 0.3 + 0.5 * clap * Math.abs(Math.sin(time * 9))); s.lid = 0.2 + 0.6 * down; s.frown = -0.5; s.brow = 0.5; s.mouth = 0.2 + 0.4 * clap; },
};
