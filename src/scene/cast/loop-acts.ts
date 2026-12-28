/**
 * Key poses of Lu the loop, one per `mode` of src/sim/bosses/loop.ts. He has no body, only a ring, so he acts with his whole form: he leans, grows, sags, and his curtain
 * opens or shuts. Each act must be known by its outline alone, from the place where the player hangs.
 */
import { mix, smooth } from "./acts.ts";

/** All numbers run on springs: how fast, and how far past the goal (1 not at all). */
export const FEEL = {
  /** Radians of the whole ring over its lowest point: lean to the front, sway to his right, and his heading. */
  lean: [9, 0.45], sway: [9, 0.42], twist: [10, 0.6],
  /** Tall and slim above 0, wide and low below 0. droop: the top hangs down. grow: the ring gets wider. */
  tall: [15, 0.32], droop: [9, 0.4], grow: [13, 0.4],
  /** The curtain: 0 hidden in the edge, 1 shut. */
  shut: [30, 0.6],
  /** 1 blows up the cheeks and the ring beside them. */
  cheeks: [12, 0.35],
  /** 0 open, 1 shut. frown above 0: angry, below 0: worried. mouth: how far it is open, round: 1 makes it small and round. swirl: 1 turns spirals over his eyes. */
  lid: [26, 0.9], brow: [16, 0.5], frown: [16, 0.6], mouth: [20, 0.6], round: [18, 0.9], swirl: [20, 1],
  /** Arms, left and right: up (1.5 straight up, -1.5 down), before him, and the bend of the elbow. */
  upL: [13, 0.38], upR: [12.2, 0.38], frontL: [13, 0.5], frontR: [12.2, 0.5], bendL: [16, 0.4], bendR: [15, 0.4],
  /** Turns the whole wheel a little out of its rest: the swing back before he goes. */
  wound: [8, 0.6],
} as const satisfies Record<string, readonly [number, number]>;
export type Part = keyof typeof FEEL;
export type Shape = Record<Part, number>;
export const newShape = (): Shape => Object.fromEntries(Object.keys(FEEL).map((k) => [k, 0])) as Shape;

/** t: seconds in this mode. stage: 1 to 3. dizzy: 1 falls to 0. */
type Act = (s: Shape, t: number, time: number, stage: number, dizzy: number) => void;
const arms = (s: Shape, up: number, front: number, bend: number) => { s.upL = s.upR = up; s.frontL = s.frontR = front; s.bendL = s.bendR = bend; };
const hump = (a: number, b: number, t: number) => smooth(a, (a + b) / 2, t) * (1 - smooth((a + b) / 2, b, t));

export const ACTS: Record<string, Act> = {
  /** Look how big I am: first low, then tall and leaning over to you, hands at his sides. */
  show(s, t) { const up = smooth(0.12, 0.35, t); s.tall = mix(-0.05, 0.008, up); s.grow = 0.012 * up; s.lean = mix(-0.08, 0.13, up); s.cheeks = up * 0.7; arms(s, mix(-0.9, -0.55, up), 0.3, mix(0.3, 1.5, up)); s.lid = 0.28; s.brow = up; s.frown = 0.3; s.mouth = 0.1; s.shut = 0.27; },
  /** Shut like a purse. Arms out: nobody comes through here. Then he peeks how it went. */
  snap(s, t) { const hard = 1 - smooth(0.25, 0.6, t); s.lean = 0.12 * hard; s.tall = -0.035 * hard; s.grow = -0.02; arms(s, 0.75, 0.55, 0.2 + 0.3 * hard); s.lid = mix(0.2, 0.46, hard); s.frown = mix(0.2, 1, hard); s.brow = mix(0.6, -0.4, hard); s.cheeks = 0.6 * hard; s.mouth = 0; },
  /** Open, and ready: the hem of the curtain peeks out and trembles. In stage 3 he hums and looks away, as if he had not seen anybody. */
  still(s, _t, time, stage) {
    const bored = stage === 3, slow = Math.sin(time * (bored ? 2.6 : 1.7)); s.shut = 0.27 + 0.022 * Math.sin(time * 13) * (0.5 + 0.5 * Math.sin(time * 2.3)); s.sway = slow * (bored ? 0.07 : 0.025); s.tall = 0.008 * Math.sin(time * 3.4);
    if (bored) { arms(s, -1.0, -0.4, 0.6); s.lid = 0.42; s.brow = 0.8; s.mouth = 0.34 + 0.12 * Math.sin(time * 5.2); s.round = 1; s.cheeks = 0.25; }
    else { arms(s, -0.75 + slow * 0.08, 0.35, 0.7); s.upR += 0.12 * Math.sin(time * 6); s.lid = 0.16; s.frown = 0.35; s.brow = 0.1; s.mouth = 0; }
  },
  /** The sign: a deep breath, he leans back and winds himself up like a spring toy, and the curtain slips away. */
  wind(s, t, time) { const k = smooth(0, 0.45, t), shake = k * Math.sin(time * 34); s.lean = -0.26 * k; s.wound = k; s.cheeks = 1.25 * k; s.tall = -0.025 * k + 0.004 * shake; s.sway = 0.012 * shake; s.lid = 0.1; s.frown = 0.75 * k; s.brow = 0.2; s.shut = 0.27 * (1 - k); arms(s, mix(-0.75, 0.55, k), -0.75 * k, 1.1 * k); },
  /** Whee! Round and round, the middle as wide as it gets. */
  turn(s, _t, time) { s.grow = 0.03; s.lean = 0.05 * Math.sin(time * 5); s.mouth = 0.95; s.brow = 1; s.frown = -0.2; s.swirl = 1; s.lid = -0.05; arms(s, 0.05, 0, -0.15); },
  /** The same, but he did not want it. */
  slip(s, t, time) { const fright = 1 - smooth(0.5, 0.9, t); s.grow = 0.035; s.lean = 0.16 * Math.sin(time * 9); s.sway = 0.1 * Math.sin(time * 7.3); s.tall = 0.03 * Math.sin(time * 11); s.mouth = 1.1; s.round = 0.75; s.brow = 1.4; s.frown = -1; s.lid = -0.12; s.swirl = 1 - fright; arms(s, 0.8 * Math.sin(time * 17), 0.3, 0.3); s.upR = 0.8 * Math.sin(time * 17 + 2); },
  /** Like a coin that comes to rest: his lean runs around him, faster and smaller. Then he stands. */
  wobble(s, t) { const k = Math.max(0, 1 - t / 1.0), a = 9 * t + 9 * t * t; s.lean = 0.27 * k * Math.cos(a); s.sway = 0.27 * k * Math.sin(a); s.twist = 0.35 * k * Math.sin(a * 0.5); s.swirl = k > 0.35 ? 1 : 0; s.mouth = 0.5 * k; s.round = 0.8; s.brow = 0.8; s.frown = -0.7 * k; s.lid = 0.1; arms(s, 0.2, 0, 0); s.upL += 0.9 * k * Math.sin(a); s.upR -= 0.9 * k * Math.sin(a); },
  /** Holds his sides and shakes. */
  laugh(s, t, time) { const ha = Math.abs(Math.sin(time * 11)), k = 1 - smooth(0.7, 0.9, t); s.lean = -0.1 * k; s.tall = (ha - 0.5) * 0.07 * k; s.sway = 0.05 * Math.sin(time * 5.5); s.mouth = 0.5 + 0.5 * ha; s.lid = 0.62; s.brow = 0.9; s.frown = -0.1; s.cheeks = 0.5; arms(s, -0.5 + 0.12 * ha, 1.5, 1.7); },
  /** On his way: arms wide, very pleased. */
  roll(s, t, time) { s.lean = 0.05; s.sway = 0.03 * Math.sin(time * 3); s.mouth = 0.55; s.brow = 0.6; s.lid = 0.05; s.tall = -0.05 * hump(0, 0.35, t); arms(s, 0.15, 0, 0.1); },
  /** Somebody flew through: he sags like a tired tyre and staggers. */
  dizzy(s, t, time, _stage, dizzy) { const k = 0.35 + 0.65 * dizzy; s.droop = 0.10 * k; s.tall = -0.05 * k; s.sway = 0.19 * k * Math.sin(time * 4.3); s.lean = 0.10 * k * Math.sin(time * 3.1 + 1); s.twist = 0.25 * k * Math.sin(time * 2.2); s.swirl = dizzy > 0.12 ? 1 : 0; s.mouth = 0.5 + 0.15 * Math.sin(time * 6); s.round = 0.5; s.frown = -0.9; s.brow = 0.5; s.lid = 0.32; arms(s, -1.25, 0.2 * Math.sin(time * 4), 0.35); },
  /** Lost, and a good loser: he lies back under the cage with the curtain shut, and is a slide. */
  bow(s, t, time) { const k = smooth(0.05, 0.5, t), up = smooth(1.35, 1.7, t); s.lean = -0.80 * k * (1 - up); s.shut = k * (1 - up); s.tall = 0.03 * k; s.lid = 0.25; s.brow = 0.8; s.frown = -0.4; s.mouth = 0.35; arms(s, mix(-0.6, 0.35, k), 0.25, 0.2); s.sway = 0.02 * Math.sin(time * 7); },
  /** Round and round with a guest, and he waves. */
  ride(s, _t, time) { s.mouth = 0.85; s.brow = 0.9; s.lid = 0.08; s.sway = 0.05 * Math.sin(time * 2.6); arms(s, 0.5, 0, 0.2); s.upL += 0.55 * Math.sin(time * 9); s.upR += 0.55 * Math.sin(time * 9 + 1.3); },
};
