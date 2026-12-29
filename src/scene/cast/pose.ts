/**
 * One pose of a monkey as plain numbers. An act writes the pose that it wants. The figure runs after it on springs, so no act has to think
 * about where the last one stopped, and every stop overshoots a little like stuffed cloth.
 *
 * Places are in the space of the toy: x its left, y up, z its front, and 0 is the middle of the body. Angles are radians.
 * They are written for the hero. The figure moves them to the shoulders, hips and arm length of every other monkey.
 */
const FIELDS = [
  "hipsX", "hipsY", "hipsZ", "chestX", "chestY", "chestZ", "headX", "headY", "headZ",
  // Wrists and ankles.
  "handLx", "handLy", "handLz", "handRx", "handRy", "handRz", "footLx", "footLy", "footLz", "footRx", "footRy", "footRz",
  // Turn of the free hand: X back and forth, Z in and out. Curl: 0 open, 1 a fist. bite: 1 brings the right hand to the mouth.
  "wristLx", "wristLz", "wristRx", "wristRz", "curlL", "curlR", "bite", "toeL", "toeR", "shrugL", "shrugR",
  // Tail: down 0 stands up behind him, 1 hangs. aside: -1 curls to his right, 1 to his left. roll: 0 loose, 1 rolled up.
  "tailDown", "tailAside", "tailRoll",
  // Length of the whole body, with equal volume. 1 at rest.
  "long",
  // Face. lid 0 open, 1 shut. brow up or down, frown: inner ends down. mouth 0 to 1. cheeks: full of banana.
  "lid", "brow", "frown", "mouth", "cheeks", "ears",
] as const;
export type Field = (typeof FIELDS)[number];
export type Pose = Record<Field, number>;

const REST: Pose = Object.fromEntries(FIELDS.map((k) => [k, 0])) as Pose;
Object.assign(REST, { handLx: 0.3, handLy: -0.1, handLz: 0.1, handRx: -0.3, handRy: -0.1, handRz: 0.1, footLx: 0.12, footLy: -0.35, footLz: 0, footRx: -0.12, footRy: -0.35, footRz: 0, curlL: 0.25, curlR: 0.25, tailDown: 0.75, tailAside: -0.8, long: 1 } satisfies Partial<Pose>);

export const newPose = (): Pose => ({ ...REST });
export const rest = (p: Pose): Pose => Object.assign(p, REST);

/** Speed and damping of the spring of each field. Light parts are quick, heavy ones lazy. */
const FEEL: [RegExp, number, number][] = [[/^hand/, 19, 0.62], [/^foot/, 13, 0.42], [/^wrist|^curl/, 24, 0.8], [/^bite/, 15, 0.8], [/^head/, 15, 0.62], [/^hips|^chest/, 14, 0.6], [/^tail/, 7, 0.5], [/^toe|^shrug/, 16, 0.6], [/^long/, 26, 0.38], [/^lid/, 60, 1], [/^ears/, 18, 0.3], [/./, 20, 0.8]];
const SPEED = FIELDS.map((k) => FEEL.find(([r]) => r.test(k))![1]), DAMP = FIELDS.map((k) => FEEL.find(([r]) => r.test(k))![2]);

/** A pose that runs after another one. */
export class Follower {
  readonly now = newPose(); private speed = new Float64Array(FIELDS.length);
  /** `pace` above 1 for small quick monkeys, below 1 for heavy ones. */
  to(goal: Pose, dt: number, pace = 1): Pose {
    // The fastest lids need smaller steps than the rest. A fixed 90 Hz
    // integrator diverges on a quick character even at a steady 30 fps.
    const steps = Math.max(1, Math.ceil(dt * 90));
    for (let i = 0; i < FIELDS.length; i++) {
      const k = FIELDS[i], w = SPEED[i] * pace, d = 2 * DAMP[i] * w;
      const n = Math.max(steps, Math.ceil(dt * w * 2)), h = dt / n;
      let x = this.now[k], v = this.speed[i];
      for (let j = 0; j < n; j++) { v += (w * w * (goal[k] - x) - d * v) * h; x += v * h; }
      this.now[k] = x; this.speed[i] = v;
    }
    return this.now;
  }
  /** A push, such as the jerk of a landing. */
  kick(field: Field, speed: number): void { this.speed[FIELDS.indexOf(field)] += speed; }
  jump(goal: Pose): void { Object.assign(this.now, goal); this.speed.fill(0); }
}
