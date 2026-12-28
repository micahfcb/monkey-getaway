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
