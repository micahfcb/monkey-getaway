/** Springs that do not depend on the frame rate. `speed`: how fast, in radians per second. `damp`: 1 arrives without a bounce, 0.5 swings past once or twice. */
import { Vector3 } from "three";

export class Spring {
  x: number; v = 0;
  constructor(x = 0) { this.x = x; }
  to(goal: number, speed: number, damp: number, dt: number): number {
    for (let n = Math.max(1, Math.ceil(dt * speed * 3)), h = dt / n; n > 0; n--) { this.v += (speed * speed * (goal - this.x) - 2 * damp * speed * this.v) * h; this.x += this.v * h; }
    return this.x;
  }
  set(x: number): void { this.x = x; this.v = 0; }
}

export class Spring3 {
  readonly x = new Vector3(); readonly v = new Vector3();
  to(goal: Vector3, speed: number, damp: number, dt: number): Vector3 {
    for (let n = Math.max(1, Math.ceil(dt * speed * 3)), h = dt / n; n > 0; n--) for (const k of AXES) { this.v[k] += (speed * speed * (goal[k] - this.x[k]) - 2 * damp * speed * this.v[k]) * h; this.x[k] += this.v[k] * h; }
    return this.x;
  }
  set(p: Vector3): void { this.x.copy(p); this.v.set(0, 0, 0); }
}
const AXES = ["x", "y", "z"] as const;

/** Many named springs that run after one goal. `feel`: speed and damping of each. */
export class Springs<K extends string> {
  readonly now: Record<K, number>; private keys: K[]; private feel: Record<K, readonly [number, number]>; private springs: Record<K, Spring>;
  constructor(feel: Record<K, readonly [number, number]>) { this.feel = feel; this.keys = Object.keys(feel) as K[]; const all = <T>(make: () => T) => Object.fromEntries(this.keys.map((k) => [k, make()])) as Record<K, T>; this.now = all(() => 0); this.springs = all(() => new Spring()); }
  /** `pace` above 1 is quicker. */
  to(goal: Record<K, number>, dt: number, pace = 1): Record<K, number> { for (const k of this.keys) { const [speed, damp] = this.feel[k]; this.now[k] = this.springs[k].to(goal[k], speed * pace, damp, dt); } return this.now; }
  kick(key: K, speed: number): void { this.springs[key].v += speed; }
  jump(goal: Record<K, number>): void { for (const k of this.keys) { this.springs[k].set(goal[k]); this.now[k] = goal[k]; } }
}
