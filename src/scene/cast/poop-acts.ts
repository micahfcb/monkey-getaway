/**
 * Key poses of the giant poop, one per `mode` of src/sim/rush/levels/poop.ts. He is fourteen metres ahead, so each act must be known by its outline: how tall he is, where his arms are, what his brows and his tongue do.
 * He is all stuffing: what his foot does, his tip does a moment later. That comes from poop.ts.
 */
import { mix, smooth } from "./acts.ts";

/** All numbers run on springs: how fast, and how far past the goal (1 not at all). */
export const FEEL = {
  /** Radians: lean to the front, sway to his left, and his heading. */
  lean: [10, 0.5], sway: [9, 0.4], twist: [11, 0.6],
  /** Tall and slim above 0, wide and low below 0. hop: how high he hops, 1 is half a metre. */
  tall: [17, 0.24], hop: [12, 1],
  /** 0 open, 1 shut. frown above 0: angry, below 0: worried. mouth: how far it is open, round: 1 makes it small and round. tongue: how far it hangs out. swirl: 1 turns spirals over his eyes. */
  lid: [26, 0.9], brow: [16, 0.5], frown: [16, 0.6], mouth: [22, 0.55], round: [18, 0.9], tongue: [15, 0.5], swirl: [20, 1],
  /** Arms, left and right: up (1.5 straight up, -1.5 down), before him, and the bend of the elbow. */
  upL: [14, 0.38], upR: [13.2, 0.38], frontL: [14, 0.5], frontR: [13.2, 0.5], bendL: [16, 0.45], bendR: [15, 0.45],
  /** The soles: 1 stretched away from him, in the air. */
  kick: [16, 0.4],
} as const satisfies Record<string, readonly [number, number]>;
export type Part = keyof typeof FEEL;
export type Shape = Record<Part, number>;
export const newShape = (): Shape => Object.fromEntries(Object.keys(FEEL).map((k) => [k, 0])) as Shape;

/** What the act needs to know. `t`: seconds in this mode. `look`: -1 left, 1 right, 0 to the monkey. */
export type Now = { t: number; time: number; look: number; dizzy: number };
type Act = (s: Shape, n: Now) => void;
const arms = (s: Shape, up: number, front: number, bend: number) => { s.upL = s.upR = up; s.frontL = s.frontR = front; s.bendL = s.bendR = bend; };
/** The hand on the side to which he looks. `look` is seen from the player, and he faces the player. */
const reach = (s: Shape, look: number, up: number, front: number) => { if (look > 0) { s.upL = up; s.frontL = front; s.bendL = 0; } else if (look < 0) { s.upR = up; s.frontR = front; s.bendR = 0; } };

export const ACTS: Record<string, Act> = {
  /** I am the greatest, and I am hungry: he rubs his belly. */
  show(s, { time }) { const rub = Math.sin(time * 7); s.lean = -0.08; s.tall = 0.05 + 0.02 * rub; s.sway = 0.06 * Math.sin(time * 3.5); arms(s, -0.55, 1.15, 1.2 + 0.25 * rub); s.lid = 0.34; s.mouth = 0.3; s.tongue = 0.6; s.brow = 0.5; s.hop = 0.35; },
  /** A light hop, arms at his sides. */
  run(s, { time }) { s.hop = 1; arms(s, -0.2 + 0.35 * Math.sin(time * 11), 0.3, 0.7); s.lid = 0.16; s.mouth = 0.2; s.brow = 0.2; s.sway = 0.05 * Math.sin(time * 5.5); },
  /** These bananas there are mine: tongue out, one arm points to them. */
  yum(s, { time, look }) { s.hop = 0.75; arms(s, -0.5, 1.1, 1.2 + 0.2 * Math.sin(time * 8)); reach(s, look, 0.75 + 0.18 * Math.sin(time * 9), 0.25); s.sway = 0.12 * look; s.twist = 0.16 * look; s.lid = 0.1; s.brow = 0.8; s.mouth = 0.55; s.tongue = 0.95 + 0.15 * Math.sin(time * 9); },
  /** Both arms up, and down. */
  toss(s, { t }) { const down = smooth(0.32, 0.46, t); arms(s, mix(1.25, -0.5, down), mix(-0.2, 1.1, down), 0.1); s.lean = mix(-0.22, 0.26, down); s.tall = mix(0.10, -0.08, down); s.frown = 0.9; s.lid = 0.12; s.mouth = mix(0.2, 0.7, down); s.hop = 0.3; },
  /** My bananas! Hands to his cheeks, the mouth a round hole. */
  gasp(s, { t, time }) { const k = smooth(0, 0.08, t); s.tall = 0.14 * k; s.lean = -0.12; arms(s, 0.55, 0.95, 1.5); s.mouth = 1; s.round = 1; s.brow = 1.6; s.frown = -1.1; s.lid = -0.14; s.sway = 0.03 * Math.sin(time * 34); s.hop = 0; },
  /** Only that string is left, and below it lies his own puddle. He wants it and does not want it: he looks there, and holds his growling belly. */
  torn(s, { time, look }) { const growl = Math.sin(time * 26); s.hop = 0.25; s.tall = -0.05 + 0.025 * growl; s.lean = 0.05; arms(s, -0.5, 1.2, 1.45); s.sway = 0.10 * look + 0.05 * Math.sin(time * 4.5); s.twist = 0.18 * look; s.frown = -1.2; s.brow = 0.8; s.mouth = 0.3 + 0.12 * growl; s.round = 0.5; s.lid = 0.02; },
  /** Nothing else is in the world now: the mouth goes up and down, both hands stuff it. */
  gobble(s, { time }) { const chew = Math.abs(Math.sin(time * 15)); s.lean = -0.18; s.hop = 1.15; s.tall = 0.06 * chew; arms(s, 0.75 - 0.5 * chew, 0.9, 1.1); s.upR = 0.25 + 0.5 * chew; s.mouth = 0.35 + 0.75 * chew; s.lid = 0.55; s.brow = 0.7; s.tongue = 0; },
  /** Wh-wh-whoa! */
  wobble(s, { t, time }) { const k = 1 - smooth(0.95, 1.25, t); s.lean = (-0.32 + 0.2 * Math.sin(time * 9)) * k; s.sway = 0.34 * k * Math.sin(time * 12); s.upL = 0.2 + 1.1 * Math.sin(time * 19) * k; s.upR = 0.2 + 1.1 * Math.sin(time * 19 + 2.6) * k; s.mouth = 0.9; s.round = 0.8; s.brow = 1.4; s.frown = -1.2; s.lid = -0.12; s.kick = 0.9 * k * Math.abs(Math.sin(time * 14)); s.hop = 0.2; },
  /** First a burp that shakes all of him, then he holds his belly and laughs. */
  laugh(s, { t, time }) { const burp = smooth(0.05, 0.16, t) * (1 - smooth(0.42, 0.55, t)), ha = Math.abs(Math.sin(time * 11)); s.hop = 0.2; s.lean = mix(-0.14, 0.24, burp); s.tall = mix((ha - 0.5) * 0.10, -0.10 + 0.03 * Math.sin(time * 40), burp); s.mouth = mix(0.5 + 0.5 * ha, 1.15, burp); s.round = burp; s.lid = mix(0.7, 0.9, burp); s.brow = 0.8; arms(s, -0.5 + 0.12 * ha, 1.2, 1.4); },
  /** All gone! He crosses his arms, turns away and will not look. */
  pout(s, { time }) { s.twist = 0.75; s.lean = -0.1; s.tall = -0.06; arms(s, -0.35, 1.35, 1.7); s.frown = 1.3; s.brow = -0.3; s.lid = 0.55; s.mouth = 0; s.sway = 0.03 * Math.sin(time * 5); s.hop = 0.15; },
  /** Both soles in the air. */
  slip(s, { t, time }) { s.lean = -1.42 * smooth(0, 0.18, t); s.kick = 1; s.upL = 1.1 * Math.sin(time * 17); s.upR = 1.1 * Math.sin(time * 17 + 2); s.mouth = 1.15; s.round = 0.8; s.brow = 1.6; s.frown = -1.3; s.lid = -0.14; s.tongue = 0; },
  /** He sits up again, flat and soft, and the world turns. */
  dizzy(s, { time, dizzy }) { const k = 0.4 + 0.6 * dizzy; s.tall = -0.17 * k; s.sway = 0.22 * k * Math.sin(time * 4.3); s.lean = 0.12 * k * Math.sin(time * 3.1 + 1); s.swirl = 1; s.mouth = 0.45; s.round = 0.4; s.tongue = 0.8; s.frown = -0.9; s.brow = 0.4; s.lid = 0.25; arms(s, -1.0, 0.2 * Math.sin(time * 3), 0.1); s.kick = 0.4; },
  /** Lost. A deep bow, and then he claps, and is glad about it himself. */
  bow(s, { t, time }) { const down = smooth(0.25, 0.6, t) * (1 - smooth(1.3, 1.65, t)), clap = smooth(1.6, 1.9, t); s.lean = 0.5 * down; s.tall = -0.16 * down; arms(s, mix(-0.5, 0.1, clap), mix(0.4, 1.25, clap), 0.3 + 0.5 * clap * Math.abs(Math.sin(time * 9))); s.lid = 0.2 + 0.6 * down; s.frown = -0.5; s.brow = 0.5; s.mouth = 0.2 + 0.5 * clap; s.hop = 0.5 * clap; },
};
