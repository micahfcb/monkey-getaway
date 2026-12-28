/**
 * Key poses of the beaver, one per `mode` of src/sim/bosses/beaver.ts. Each one must be known by its outline alone, on a small screen:
 * the paws leave the body, or the tail stands up, or the whole toy leans. Places are in his own measure: x his left, y over his soles, z his front.
 */
import type { Figure } from "./figure.ts";
import type { Pose } from "./pose.ts";
import { mix, smooth } from "./acts.ts";

/**
 * What the monkeys do not have. pitch: 1.57 lies on the belly, -1.57 on the back. lift: height of the whole toy. back: a step away from what stands before him. belly: above 0 pressed in. teeth: -1 to 1, they chatter.
 * tail: 0 straight back, 1.4 up behind him, below 0 on the ground. aside: to his left. bend: how much its end curls on. snap: how fast it moves. fan: how much it swells. elbows: 1 stands them out at the sides.
 */
/** Where the fingers point, and where the back of the hand looks. Null: the hand goes on in line with the arm. */
export type Way = readonly [fingers: readonly [number, number, number], back: readonly [number, number, number]];
export type Stance = { pitch: number; roll: number; turn: number; lift: number; back: number; tail: number; aside: number; bend: number; snap: number; belly: number; teeth: number; fan: number; elbows: number; palmL: Way | null; palmR: Way | null };
export const newStance = (): Stance => ({ pitch: 0, roll: 0, turn: 0, lift: 0, back: 0, tail: 0, aside: 0, bend: 0, snap: 9, belly: 0, teeth: 0, fan: 0, elbows: 0, palmL: null, palmR: null });
/** One act: the pose, what the monkeys do not have, seconds in this mode, seconds of the picture, and how far he has walked in steps. */
type Act = (f: Figure, p: Pose, s: Stance, t: number, time: number, steps: number) => void;

const hump = (a: number, b: number, t: number) => smooth(a, (a + b) / 2, t) * (1 - smooth((a + b) / 2, b, t));
const feet = (f: Figure, p: Pose, wide = 0.155) => { f.put(p, "foot", "L", wide, 0.08, 0.014); f.put(p, "foot", "R", -wide, 0.08, 0.014); };
/** Paws flat on the front of the belly, and one that shades the eyes. */
const ON_BELLY_L: Way = [[-0.9, -0.35, 0.25], [0.25, 0.1, 1]], ON_BELLY_R: Way = [[0.9, -0.35, 0.25], [-0.25, 0.1, 1]], ACROSS_L: Way = [[-1, 0.05, -0.25], [-0.2, 0.25, 1]], ACROSS_R: Way = [[1, 0.12, -0.25], [0.2, 0.25, 1]], VISOR: Way = [[1, 0.12, 0.12], [-0.1, 0.9, 0.5]];
const hands = (f: Figure, p: Pose, x: number, y: number, z: number) => { f.put(p, "hand", "L", x, y, z); f.put(p, "hand", "R", -x, y, z); };

export const ACTS: Record<string, Act> = {
  /** Full of himself: pats his belly, left and right in turn, and it wobbles. */
  show(f, p, s, t, time) {
    const beat = time * 9, l = Math.max(0, Math.sin(beat)), r = Math.max(0, -Math.sin(beat)); feet(f, p);
    f.put(p, "hand", "L", 0.20 + l * 0.26, 0.36 + l * 0.18, 0.31 - l * 0.06); f.put(p, "hand", "R", -0.20 - r * 0.26, 0.36 + r * 0.18, 0.31 - r * 0.06);
    s.palmL = ON_BELLY_L; s.palmR = ON_BELLY_R; p.chestX = -0.16; p.headX = -0.14; p.headZ = Math.sin(beat * 0.5) * 0.10; p.curlL = p.curlR = 0.1; p.brow = 0.7; p.lid = 0.28; p.mouth = 0.35; s.pitch = -0.06; s.roll = Math.sin(beat * 0.5) * 0.05;
    s.belly = -0.35 * Math.max(0, Math.cos(beat * 2)); s.tail = 1.05; s.aside = Math.sin(time * 3) * 0.3; s.bend = 0.25;
  },
  /** On his belly in the water: head up, arms and tail push. */
  swim(f, p, s, t, time) {
    const a = time * 10; s.pitch = 1.12; s.lift = -0.20; s.roll = Math.sin(a) * 0.10; p.headX = -0.95; p.headZ = -s.roll; p.mouth = 0.1; p.brow = 0.3; p.lid = 0.1;
    f.put(p, "hand", "L", 0.34 + Math.cos(a) * 0.08, 0.72 + Math.sin(a) * 0.20, 0.12 + Math.cos(a) * 0.10); f.put(p, "hand", "R", -0.34 + Math.cos(a) * 0.08, 0.72 - Math.sin(a) * 0.20, 0.12 - Math.cos(a) * 0.10);
    f.put(p, "foot", "L", 0.17, 0.06, Math.sin(a) * 0.05); f.put(p, "foot", "R", -0.17, 0.06, -Math.sin(a) * 0.05); s.tail = -0.75 + Math.sin(a * 0.8) * 0.45; s.bend = Math.cos(a * 0.8) * 0.5;
  },
  /** Fair warning: one paw points up at the vine, and the tail slaps the ground three times. The runtime turns the paw to the vine. */
  warn(f, p, s, t) {
    const beat = (t * 3.4) % 1, up = smooth(0.0, 0.45, beat) * (1 - smooth(0.62, 0.72, beat)), hit = hump(0.70, 0.95, beat); feet(f, p, 0.17);
    p.brow = 0.9; p.frown = 0.2; p.mouth = 0.55 - 0.2 * hit; p.headX = -0.22; p.lid = -0.05; s.tail = mix(-0.42, 1.25, up); s.bend = mix(-0.15, 0.5, up); s.back = 0.10; s.snap = beat > 0.6 ? 34 : 15; s.pitch = 0.05 + hit * 0.10; p.long = 1 - hit * 0.07;
  },
  /** Stretches up on his toes and nibbles at the knot, quick and small. */
  gnaw(f, p, s, t, time) {
    const n = Math.sin(time * 30); f.put(p, "foot", "L", 0.16, 0.05, 0.0); f.put(p, "foot", "R", -0.16, 0.05, 0.0); p.toeL = p.toeR = 0.55; p.long = 1.08; s.lift = 0.05;
    f.put(p, "hand", "L", 0.13, 0.90 + n * 0.012, 0.36); f.put(p, "hand", "R", -0.13, 0.86 - n * 0.012, 0.36); p.curlL = p.curlR = 0.95; p.headX = -0.42 + n * 0.07; p.headZ = Math.sin(time * 5) * 0.14; p.mouth = 0.35 + n * 0.25; s.teeth = n; p.lid = 0.35; p.frown = 0.5; p.cheeks = 0.5 + n * 0.4;
    s.back = 0.08; s.pitch = 0.10; s.roll = Math.sin(time * 5) * 0.05; s.tail = -0.30; s.aside = Math.sin(time * 6) * 0.35;
  },
  /** The vine is off: he throws up both arms. */
  snap(f, p, s, t) { const k = smooth(0, 0.16, t); feet(f, p); hands(f, p, 0.40, mix(0.7, 0.95, k), 0.12); p.curlL = p.curlR = 0; p.mouth = 0.8; p.brow = 1; s.pitch = -0.16 * k; s.lift = 0.10 * hump(0, 0.4, t); s.tail = 0.8; },
  /** Bent over with his behind and tail in the air: the whole body saws at the trunk. */
  chew(f, p, s, t, time) {
    const n = Math.sin(time * 22), saw = Math.sin(time * 5.5); f.put(p, "foot", "L", 0.20, 0.08, 0.03); f.put(p, "foot", "R", -0.20, 0.08, 0.03); f.put(p, "hand", "L", 0.24, 0.62, 0.42); f.put(p, "hand", "R", -0.24, 0.56, 0.42); p.curlL = p.curlR = 0.8;
    s.back = 0.17; s.pitch = 0.52 + n * 0.035; p.hipsX = 0.08; p.headX = -0.30 + n * 0.10; p.headY = saw * 0.32; p.chestY = saw * 0.14; p.headZ = saw * 0.18; p.mouth = 0.45 + n * 0.35; s.teeth = n; p.lid = 0.45; p.frown = 0.8; p.cheeks = 0.6 + n * 0.5; s.tail = 0.95 + n * 0.10; s.bend = 0.35; s.aside = -saw * 0.25; s.roll = saw * 0.05;
  },
  /** The tree goes: one push, and then a big sweep of the arm, like at the theatre. */
  crack(f, p, s, t) {
    const push = smooth(0, 0.18, t) * (1 - smooth(0.28, 0.46, t)), sweep = smooth(0.32, 0.55, t); feet(f, p, 0.17); f.put(p, "hand", "L", mix(0.14, 0.46, sweep), mix(0.58, 0.70, sweep), mix(0.42, 0.12, sweep)); f.put(p, "hand", "R", -mix(0.14, 0.29, sweep), mix(0.58, 0.37, sweep), mix(0.42, 0.06, sweep));
    p.curlL = 0; p.curlR = sweep * 0.6; s.pitch = push * 0.28 - sweep * 0.10; p.headZ = -sweep * 0.16; p.headX = -0.08; p.mouth = 0.6; p.brow = 0.8; p.lid = sweep * 0.3; s.tail = 0.6; s.bend = 0.3;
  },
  /** His secret, first part: arms crossed, nose in the air, eyes shut, and the tail stands up behind him like the fan of a peacock, so it shows from the front too. He sees nothing. One foot taps. */
  proud(f, p, s, t, time) {
    const tap = Math.max(0, Math.sin(time * 9)); feet(f, p, 0.17); p.toeR = -tap * 0.5; f.put(p, "hand", "L", 0.030, 0.500, 0.285); f.put(p, "hand", "R", -0.030, 0.425, 0.330); s.palmL = ACROSS_L; s.palmR = ACROSS_R; p.curlL = p.curlR = 0.2;
    p.headX = -0.36; p.headY = Math.sin(time * 1.6) * 0.20; p.headZ = 0.12; p.lid = 1; p.brow = 1; p.frown = -0.3; p.chestX = -0.10; s.pitch = -0.17; s.roll = Math.sin(time * 2.2) * 0.045; s.lift = 0.015 * tap; s.tail = 1.36; s.bend = 0.1; s.fan = 0.75; s.elbows = 1; s.aside = Math.sin(time * 2.2) * 0.12; s.belly = -0.4; p.long = 1.03;
  },
  /** Stage 3: he bends far to the front with a paw over his eyes, and looks along the log. */
  look(f, p, s, t, time) {
    const scan = Math.sin(t * 5.2); feet(f, p, 0.17); f.put(p, "hand", "R", -0.230, 0.895, 0.225); s.palmR = VISOR; p.curlR = 0.05; p.shrugR = 0.5; f.put(p, "hand", "L", 0.31, 0.36, 0.02); p.curlL = 0.7;
    s.pitch = 0.36; p.headX = -0.24; p.headY = scan * 0.50; p.chestY = scan * 0.20; p.lid = 0.18; p.brow = -0.3; p.frown = 0.7; s.tail = 0.30; s.aside = -scan * 0.35; s.bend = -0.2;
  },
  /** His secret, second part: he waddles home, belly first, arms out, and looks at nothing but the dam. Steps follow the ground. */
  run(f, p, s, t, time, steps) {
    const a = steps * Math.PI * 2, l = Math.sin(a), up = Math.abs(Math.cos(a)); f.put(p, "foot", "L", 0.17, 0.08 + Math.max(0, Math.cos(a)) * 0.10, l * 0.13); f.put(p, "foot", "R", -0.17, 0.08 + Math.max(0, -Math.cos(a)) * 0.10, -l * 0.13); p.toeL = Math.max(0, -l) * 0.6; p.toeR = Math.max(0, l) * 0.6;
    f.put(p, "hand", "L", 0.43, 0.50 - l * 0.10, 0.10 - l * 0.22); f.put(p, "hand", "R", -0.43, 0.50 + l * 0.10, 0.10 + l * 0.22); p.curlL = p.curlR = 0.15;
    s.roll = Math.cos(a) * -0.17; p.headZ = -s.roll * 0.8; s.pitch = 0.22; p.headX = -0.24; p.hipsY = l * 0.16; p.chestY = -l * 0.20; s.lift = up * 0.055; p.long = 0.97 + up * 0.05; p.mouth = 0.45; p.brow = 0.5; p.lid = 0.1; s.belly = 0.3 - up * 0.6; s.tail = 0.55 + up * 0.35; s.aside = -l * 0.35; s.bend = 0.2;
  },
  /** One foot on the peel: he tips back, to the front, and back, with arms like a windmill, and then he has it. */
  wobble(f, p, s, t, time) {
    const k = 1 - smooth(0.85, 1.15, t), a = t * 17, tip = Math.sin(t * 8.4 + 1.2) * k; f.put(p, "foot", "L", 0.10, 0.08, 0.02); f.put(p, "foot", "R", -0.24, 0.08 + 0.17 * k, 0.10 * k); p.toeR = -0.5 * k;
    f.put(p, "hand", "L", mix(0.30, 0.42, k), 0.60 + Math.sin(a) * 0.30 * k, 0.05 + Math.cos(a) * 0.26 * k); f.put(p, "hand", "R", -mix(0.30, 0.42, k), 0.60 - Math.sin(a) * 0.30 * k, 0.05 - Math.cos(a) * 0.26 * k); p.curlL = p.curlR = 0;
    s.pitch = -0.20 * k + tip * 0.26; s.roll = -0.26 * k + tip * 0.16; p.headX = -tip * 0.3; p.headZ = 0.24 * k; p.lid = k > 0.1 ? -0.12 : 0.3; p.brow = k; p.frown = -0.8 * k; p.mouth = mix(0.15, 0.85, k); s.teeth = Math.sin(time * 40) * k; s.tail = 0.85 + Math.sin(a * 0.5) * 0.55 * k; s.aside = Math.cos(a * 0.5) * 0.8 * k; s.snap = 16; s.belly = Math.sin(a) * 0.5 * k;
  },
  /** Holds his belly and shakes with laughter. */
  laugh(f, p, s, t, time) {
    const ha = Math.abs(Math.sin(time * 11)); feet(f, p, 0.17); f.put(p, "hand", "L", 0.215, 0.36 + ha * 0.03, 0.320); f.put(p, "hand", "R", -0.200, 0.29 + ha * 0.03, 0.320); s.palmL = ON_BELLY_L; s.palmR = ON_BELLY_R; p.curlL = p.curlR = 0.2; s.pitch = -0.30 + ha * 0.10; p.headX = -0.40 + ha * 0.16; p.headZ = Math.sin(time * 4) * 0.14; p.lid = 0.86; p.mouth = 0.6 + ha * 0.4; p.brow = 0.8; p.cheeks = 0.8; p.long = 0.96 + ha * 0.06; s.belly = ha * 1.1 - 0.4; s.tail = 0.55 + ha * 0.25; s.aside = Math.sin(time * 4) * 0.4;
  },
  /** On his back, feet first, all four in the air. */
  slip(f, p, s, t, time) {
    const k = smooth(0, 0.16, t), a = time * 18; s.pitch = -1.36 * k; s.turn = Math.sin(t * 9) * 0.22; s.lift = -0.17 * k + 0.18 * hump(0, 0.22, t); s.snap = 18; f.put(p, "foot", "L", 0.22, 0.10 + Math.sin(a) * 0.04, 0.12); f.put(p, "foot", "R", -0.22, 0.10 - Math.sin(a) * 0.04, 0.12); p.toeL = p.toeR = -0.4;
    f.put(p, "hand", "L", 0.36 + Math.sin(a) * 0.05, 0.92, 0.18 + Math.cos(a) * 0.12); f.put(p, "hand", "R", -0.36 - Math.cos(a) * 0.05, 0.92, 0.18 + Math.sin(a) * 0.12); p.curlL = p.curlR = 0; p.headX = 0.45; p.lid = -0.12; p.brow = 1; p.frown = -0.9; p.mouth = 1; s.tail = -1.8; s.bend = -0.5; s.belly = Math.sin(a) * 0.4;
  },
  /** Sits in his own hole. Head and body go round, each a little later than the other. The runtime fades it with `dizzy`. */
  dizzy(f, p, s, t, time) {
    const a = time * 3.6; f.put(p, "foot", "L", 0.24, 0.17, 0.30); f.put(p, "foot", "R", -0.24, 0.17, 0.30); p.toeL = -0.5 + Math.sin(a) * 0.15; p.toeR = -0.5 - Math.sin(a) * 0.15; s.lift = -0.125; f.put(p, "hand", "L", 0.36, 0.30, 0.16); f.put(p, "hand", "R", -0.36, 0.30, 0.16); p.curlL = p.curlR = 0.1;
    s.pitch = -0.08 + Math.sin(a) * 0.10; s.roll = Math.cos(a) * 0.10; p.headX = 0.12 + Math.sin(a - 0.8) * 0.22; p.headZ = Math.cos(a - 0.8) * 0.26; p.lid = 0.42; p.brow = 0.6; p.frown = -1; p.mouth = 0.35; s.tail = -0.10; s.aside = 0.5;
  },
  /** A good loser: he opens the cage, bows with one paw on his heart, and then waves. */
  bow(f, p, s, t, time) {
    const open = 1 - smooth(0.7, 1.0, t), down = smooth(0.95, 1.35, t) * (1 - smooth(1.9, 2.3, t)), wave = smooth(2.2, 2.6, t), a = time * 7; feet(f, p, 0.165);
    f.put(p, "hand", "L", mix(mix(0.16, 0.40, down), 0.38 + Math.sin(a) * 0.09, wave), mix(mix(0.46, 0.62, down), 1.02, wave), mix(mix(0.40, -0.06, down), 0.10, wave)); f.put(p, "hand", "R", mix(0.05, -0.16, open), mix(0.44, 0.42, open), mix(0.33, 0.40, open)); p.wristLz = wave * Math.sin(a - 0.7) * 0.35; p.shrugL = wave * 0.4; p.curlL = open * 0.7; p.curlR = 0.3; if (open < 0.5) s.palmR = ACROSS_R;
    s.pitch = 0.42 * open + 0.72 * down - 0.05 * wave; p.headX = mix(-0.1, 0.35, down); p.headZ = 0.12 * wave; p.lid = down * 0.95 + wave * 0.1; p.mouth = 0.25 + wave * 0.4; p.brow = 0.5; s.tail = 0.35 + down * 0.9 + wave * 0.4; s.aside = wave * Math.sin(time * 5) * 0.4; s.bend = 0.2;
  },
};
