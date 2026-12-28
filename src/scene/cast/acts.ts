/** Key poses. Each act fills the wanted pose for this moment. Places are in the space of the toy, see pose.ts. */
import type { Pose } from "./pose.ts";

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
type Two = "hand" | "foot";
const put = (p: Pose, what: Two, side: "L" | "R", x: number, y: number, z: number) => { p[`${what}${side}x`] = x; p[`${what}${side}y`] = y; p[`${what}${side}z`] = z; };

/** Hangs from his left hand. sway: how the body moves now, forward and aside, for the legs that come late. */
export function hang(p: Pose, time: number, forward: number, aside: number): void {
  const slow = Math.sin(time * 1.7), kick = Math.sin(time * 1.7 + 1.1);
  p.shrugL = 0.55; p.shrugR = -0.12; p.hipsZ = -0.10 + slow * 0.02; p.chestZ = -0.08; p.headZ = -0.17 + slow * 0.025; p.hipsX = -0.05 + forward * 0.12; p.hipsY = aside * 0.2;
  put(p, "foot", "L", 0.125 - aside * 0.10, -0.385, 0.05 - forward * 0.22 + slow * 0.035); put(p, "foot", "R", -0.120 - aside * 0.10, -0.345, 0.09 - forward * 0.22 + kick * 0.045);
  p.toeL = 0.45; p.toeR = 0.30; p.tailAside = -0.95 + slow * 0.1; p.tailDown = 0.85; p.tailRoll = 0.08 + slow * 0.06; p.brow = 0.15;
}

/** Pulled back: he gathers himself like a spring. k: 0 to 1. */
export function pull(p: Pose, time: number, k: number, ready: boolean): void {
  hang(p, time, 0, 0); const shake = k > 0.8 ? Math.sin(time * 34) * 0.006 * k : 0;
  p.long = 1 + 0.08 * k; p.hipsX = 0.10 + 0.34 * k; p.chestX = -0.12 * k; p.headX = -0.30 * k; p.headZ = -0.10; put(p, "foot", "L", 0.13, mix(-0.38, -0.265, k), mix(0.05, 0.17, k) + shake); put(p, "foot", "R", -0.13, mix(-0.35, -0.245, k), mix(0.09, 0.19, k) - shake);
  p.toeL = p.toeR = 0.1; p.tailAside = -1; p.tailDown = 0.85 + 0.35 * k; p.tailRoll = 0.08 + 0.12 * k; p.frown = 0.5 * k; p.brow = -0.2 * k; p.lid = 0.14 * k; p.ears = -0.5 * k; if (ready) p.mouth = 0.12;
}

/** Swings through, and lets the legs trail, so that he leaves the vine as one long line. along: -1 far back, 1 where he lets go. */
export function swing(p: Pose, time: number, along: number): void {
  hang(p, time, 0, 0); const k = smooth(-0.9, 0.7, along), low = 1 - Math.min(1, Math.abs(along));
  p.long = 1.05 + 0.08 * low; p.hipsX = mix(0.40, 0.34, k); p.chestX = mix(-0.10, -0.22, k); p.headX = mix(-0.25, -0.30, k); put(p, "foot", "L", 0.13, mix(-0.29, -0.43, k), mix(-0.13, -0.20, k)); put(p, "foot", "R", -0.13, mix(-0.27, -0.40, k), mix(-0.16, -0.26, k));
  p.toeL = p.toeR = mix(0.7, 1.15, k); p.tailAside = -0.6; p.tailDown = mix(0.5, 0.85, k); p.brow = 0.6; p.mouth = 0.35; p.ears = -0.6;
}

/**
 * Flies, in three clear pictures. Up: one long slanted line from the left hand to the feet, legs trailing. At the top: a small tuck. Down: the free arm and the feet reach for the vine.
 * up: vertical speed / 5, from 1 rising to -1 falling. near: 0 to 1, the vine is almost there. Returns how much he is stretched, for the slant of the body.
 */
export function fly(p: Pose, time: number, up: number, near: number): number {
  const rise = smooth(0.02, 0.24, up), fall = 1 - smooth(-0.44, -0.20, up), tuck = (1 - rise) * (1 - fall) * (1 - near), kick = Math.sin(time * 11) * 0.03, part = (a: number, b: number, c: number) => a * rise + b * tuck + c * (1 - rise - tuck);
  p.long = part(1.13, 0.90, 1.05); p.shrugL = part(0.6, 0.1, 0.6); p.shrugR = 0.05; p.hipsX = part(0.26, -0.40, -0.10); p.chestX = part(-0.22, 0.22, -0.02); p.chestZ = part(0.10, 0, -0.10); p.headX = part(-0.42, 0.05, -0.28); p.headZ = -0.08;
  put(p, "hand", "L", part(0.40, 0.34, 0.37 - 0.14 * near), part(0.58, 0.16, 0.52 + 0.10 * near), part(0.14, 0.20, 0.20 + 0.10 * near)); put(p, "foot", "L", part(0.035, 0.22, 0.17), part(-0.50, -0.20, -0.42) + kick * rise, part(-0.15, 0.10, 0.04)); put(p, "foot", "R", part(-0.165, -0.22, -0.20), part(-0.47, -0.18, -0.35) - kick * rise, part(-0.22, 0.12, 0.08));
  p.toeL = part(1.25, 0.2, 0.5); p.toeR = part(1.1, 0.1, 0.3); p.curlL = part(0.05, 0.6, 0.05 + 0.25 * near); p.tailDown = part(0.55, 0.2, 0.6); p.tailAside = part(-0.35, -1, -1); p.tailRoll = part(0.0, 0.25, 0.10); p.brow = 0.85; p.mouth = 0.62; p.ears = part(-1, 0.3, -0.5); p.lid = -0.1; return rise;
}
/** In flight the free hand stays far out at the side and a little back, so that the banana shows from behind. */
export function flyHand(p: Pose, food: boolean): void { put(p, "hand", "R", -0.47, food ? 0.06 : 0.14, -0.05); p.bite = 0; p.curlR = food ? 0.85 : 0.1; }

/** The free right hand. food: 1 a whole banana, 0 nothing left. Three bites, and he chews after each. */
export function eat(p: Pose, time: number, food: number, wide: number): void {
  // Each third: lift, bite, lower while chewing.
  const t = ((1 - food) * 3) % 1, lift = smooth(0.10, 0.34, t) * (1 - smooth(0.46, 0.72, t)), chew = smooth(0.46, 0.56, t) * (1 - smooth(0.92, 1, t));
  put(p, "hand", "R", -0.43 * wide, 0.05, 0.09); p.bite = lift; p.curlR = 0.85; p.wristRx = mix(0, -0.3, lift);
  p.mouth = Math.max(lift > 0.75 ? 0.75 * (1 - chew) : 0, chew * (0.14 + 0.14 * Math.sin(time * 19))); p.cheeks = chew * (0.8 + 0.3 * Math.sin(time * 19)); p.headX += lift * 0.12 + chew * 0.05 * Math.sin(time * 19); p.headY -= lift * 0.12; p.lid = Math.max(p.lid, chew * 0.35); p.brow += chew * 0.4;
}
/** The free hand with a peel, ready to throw, or with nothing. */
export function idleHand(p: Pose, time: number, peel: boolean, forward: number, wide: number): void {
  put(p, "hand", "R", (peel ? -0.37 : -0.32) * wide, (peel ? 0.0 : -0.13) + Math.sin(time * 1.7 + 0.5) * 0.015, 0.10 - forward * 0.12); p.curlR = peel ? 0.85 : 0.35;
}

/** Still on his vine, and he has won: the free fist goes up and down, and the legs kick. */
export function cheer(p: Pose, time: number): void {
  const beat = Math.sin(time * 9); put(p, "hand", "R", -0.34, 0.46 + beat * 0.12, 0.10); p.bite = 0; p.curlR = 0.8; p.footLz += beat * 0.14; p.footRz -= beat * 0.14; p.mouth = 0.65; p.brow = 0.8; p.long = 1 + beat * 0.03;
}

/** Throws the peel over the shoulder of his free arm. t: 0 to 1. */
export function throwPeel(p: Pose, t: number): void {
  const back = smooth(0, 0.18, t) * (1 - smooth(0.22, 0.42, t)), out = smooth(0.24, 0.42, t) * (1 - smooth(0.7, 1, t));
  put(p, "hand", "R", mix(mix(-0.36, -0.36, back), -0.16, out), mix(mix(0, 0.40, back), 0.16, out), mix(mix(0.1, -0.20, back), 0.52, out)); p.curlR = t < 0.36 ? 0.9 : 0.05; p.chestY += back * -0.30 + out * 0.42; p.mouth = Math.max(p.mouth, out * 0.6); p.frown = 0.5;
}

/** Hit: everything flies apart, then he falls. */
export function tumble(p: Pose, time: number, k: number): void {
  const a = time * 15; put(p, "hand", "L", 0.42, 0.24 + Math.sin(a) * 0.20, Math.cos(a) * 0.20); put(p, "hand", "R", -0.42, 0.24 + Math.cos(a) * 0.20, Math.sin(a) * 0.20); put(p, "foot", "L", 0.22, -0.32, Math.sin(a * 0.9) * 0.22); put(p, "foot", "R", -0.22, -0.32, -Math.sin(a * 0.9) * 0.22);
  p.curlL = p.curlR = 0; p.headX = -0.2; p.headZ = Math.sin(a * 0.5) * 0.25; p.mouth = 0.9; p.brow = 1; p.frown = -0.8; p.lid = -0.12; p.tailDown = 0.35; p.tailRoll = 0.05; p.tailAside = 1 + Math.sin(a * 0.6) * 0.5; p.ears = 0.8; p.long = 1 + 0.05 * k;
}

/** Sits beside the queen: safe, and a little ashamed at first. t: seconds. */
export function carried(p: Pose, time: number, t: number): void {
  const glad = smooth(0.5, 0.9, t), dangle = Math.sin(time * 5);
  p.hipsX = -0.25; p.chestX = 0.20; p.headX = -0.10; p.headZ = 0.14; put(p, "foot", "L", 0.13, -0.27, 0.33 + dangle * 0.05); put(p, "foot", "R", -0.13, -0.27, 0.33 - dangle * 0.05); p.toeL = p.toeR = 0.2;
  put(p, "hand", "L", mix(0.24, 0.30, glad), mix(-0.05, 0.40, glad), mix(0.24, 0.12, glad) + dangle * 0.03 * glad); put(p, "hand", "R", -0.34, 0.12, 0.10); p.curlR = 0.6; p.curlL = 0.05;
  p.brow = mix(0.9, 0.5, glad); p.frown = mix(-0.8, 0, glad); p.mouth = mix(0.1, 0.55, glad); p.tailDown = 0.6; p.tailAside = 0.8; p.tailRoll = 0.15;
}

/** In the water up to the chest: paddles, blinks and spits. */
export function swim(p: Pose, time: number, t: number): void {
  const a = time * 8; put(p, "hand", "L", 0.40, 0.10 + Math.sin(a) * 0.09, 0.14 + Math.cos(a) * 0.10); put(p, "hand", "R", -0.40, 0.10 - Math.sin(a) * 0.09, 0.14 - Math.cos(a) * 0.10); put(p, "foot", "L", 0.14, -0.34, Math.sin(a) * 0.16); put(p, "foot", "R", -0.14, -0.34, -Math.sin(a) * 0.16);
  p.headX = -0.22; p.headZ = Math.sin(a * 0.5) * 0.08; p.lid = t < 0.55 ? 0.85 : 0.2; p.cheeks = t < 0.75 ? 1.3 : 0; p.mouth = t > 0.75 && t < 1 ? 0.4 : 0.05; p.brow = 0.8; p.frown = -0.7; p.ears = 0.7; p.tailDown = 0.4; p.tailAside = -1;
}
/** Shakes the water out: head, belly and tail one after the other. k: 1 to 0. */
export function shakeOff(p: Pose, time: number, k: number): void { const a = time * 34; p.headY += Math.sin(a) * 0.55 * k; p.hipsY += Math.sin(a - 0.9) * 0.40 * k; p.chestY += Math.sin(a - 0.4) * 0.3 * k; p.lid = Math.max(p.lid, k > 0.15 ? 1 : 0); p.ears = Math.sin(a) * 1.4 * k; }

/** The banana dance: hips left and right, arms take turns, and a jump on every second beat. Returns how high he is. `off`: his place in the row. */
export function dance(p: Pose, time: number, off: number, big: number): number {
  const beat = time * 2.1 * Math.PI + off * 0.35, s = Math.sin(beat), hop = Math.abs(Math.sin(beat)), turn = Math.sin(beat * 0.5);
  p.hipsZ = s * 0.20; p.chestZ = -s * 0.24; p.headZ = s * 0.16; p.hipsY = turn * 0.30; put(p, "hand", "L", 0.32, mix(0.10, 0.60, smooth(-0.4, 0.6, s)), 0.14); put(p, "hand", "R", -0.32, mix(0.10, 0.60, smooth(-0.4, 0.6, -s)), 0.14); p.shrugL = 0.35; p.shrugR = 0.35; p.curlL = p.curlR = 0.7;
  put(p, "foot", "L", 0.15, -0.36 + Math.max(0, s) * 0.09, 0.02 + Math.max(0, s) * 0.08); put(p, "foot", "R", -0.15, -0.36 + Math.max(0, -s) * 0.09, 0.02 + Math.max(0, -s) * 0.08);
  p.long = 0.94 + hop * 0.12; p.mouth = 0.6 + 0.2 * s; p.brow = 0.7; p.lid = 0.12; p.tailDown = 0.45; p.tailAside = -0.95 + s * 0.45; p.tailRoll = 0.1; p.ears = s * 0.5; return hop * 0.13 * big;
}

/** Stands and waves with the left arm. Every friend has an own beat and an own height. */
export function wave(p: Pose, time: number, off: number, eager: number): number {
  const a = time * (7 + off) + off * 9, bounce = Math.abs(Math.sin(time * (3.4 + off * 0.8) + off * 7)) * eager; stand(p);
  put(p, "hand", "L", 0.30 + Math.sin(a) * 0.11, 0.56 + Math.cos(a) * 0.02, 0.10); p.shrugL = 0.5; p.curlL = 0; p.wristLz = Math.sin(a - 0.7) * 0.35; put(p, "hand", "R", -0.27, -0.06 + bounce * 0.10, 0.12);
  p.chestZ = 0.08; p.headZ = 0.10 * Math.sin(a * 0.5); p.mouth = 0.55; p.brow = 0.6; p.tailDown = 0.45; p.tailAside = 0.9 + Math.sin(time * 3 + off * 5) * 0.5; p.long = 0.97 + bounce * 0.07; return bounce * 0.10;
}
export function stand(p: Pose): void { put(p, "foot", "L", 0.135, -0.352, 0.02); put(p, "foot", "R", -0.135, -0.352, 0.02); p.tailDown = 0.45; }

/** Holds on to the bars of a cage and calls. */
export function caged(p: Pose, time: number): void {
  const jump = Math.abs(Math.sin(time * 4.2)); stand(p); put(p, "hand", "L", 0.17, 0.18, 0.27); put(p, "hand", "R", -0.17, 0.18, 0.27); p.curlL = p.curlR = 0.9;
  p.headZ = Math.sin(time * 2.1) * 0.12; p.brow = 0.8; p.frown = -0.8; p.mouth = 0.2 + jump * 0.2; p.long = 0.97 + jump * 0.05; p.tailDown = 0.2;
}
/** Glances back over the shoulder, and smiles at the player. */
export function peek(p: Pose, k: number): void { p.chestY -= 0.45 * k; p.hipsY -= 0.25 * k; p.headX -= 0.05 * k; p.mouth = Math.max(p.mouth, 0.28 * k); p.brow = Math.max(p.brow, 0.7 * k); }
/** Looks left, waits, looks right, waits: -1 to 1. */
export const sweep = (time: number): number => { const t = (time / 2.6) % 1; return mix(-1, 1, smooth(0.05, 0.32, t) - smooth(0.55, 0.82, t)); };
export { mix, smooth };
