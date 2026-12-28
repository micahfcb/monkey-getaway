/** What a toy does without being told: it blinks, looks at things with the eyes first and the head later, breathes, and its loose parts lag behind. */
import { Quaternion, Vector3 } from "three";
import type { Figure } from "./figure.ts";
import type { Pose } from "./pose.ts";
import { Spring, Spring3 } from "./spring.ts";

const v = new Vector3(), w = new Vector3(), q = new Quaternion();
const limit = (x: number, most: number) => Math.max(-most, Math.min(most, x));

export class Alive {
  /** Place in the world that he looks at, or null for straight ahead. */
  readonly target = new Vector3(); looking = false;
  /** Limits of the head, in radians. */
  most = 1.15;
  private yaw = new Spring(); private pitch = new Spring(); private eyeX = new Spring(); private eyeY = new Spring(); private blink = 0; private next: number; private seed: number;
  private speed = new Spring3(); private last = new Vector3(); private lags = Array.from({ length: 8 }, () => new Spring3()); private fresh = true;
  constructor(seed: number) { this.seed = seed; this.next = 1 + seed * 2; }

  look(p: Vector3 | null): void { this.looking = p !== null; if (p) this.target.copy(p); }
  cut(): void { this.fresh = true; }

  /** Changes face and breath of the goal pose. Call it before the pose follows. */
  face(p: Pose, dt: number, time: number): void {
    this.next -= dt; if (this.next < 0) { this.next = 1.8 + ((Math.sin(time * 91.7 + this.seed * 40) + 1) / 2) * 3.6; this.blink = 0.15; }
    if (this.blink > 0) { this.blink -= dt; p.lid = 1; }
    const breath = Math.sin(time * 2.3 + this.seed * 9); p.chestX += breath * 0.018; p.long += breath * 0.006;
  }

  /** Turns eyes and head, and lets tail, ears and tuft trail. Call it after the root has its place, before `apply`. */
  frame(f: Figure, dt: number): void {
    let yaw = 0, pitch = 0;
    if (this.looking) {
      f.root.updateWorldMatrix(true, false); v.copy(this.target); f.root.worldToLocal(v); v.y -= f.tall + 0.12;
      yaw = Math.atan2(v.x, v.z); pitch = Math.atan2(-v.y, Math.hypot(v.x, v.z));
      if (Math.abs(yaw) > 2.5) yaw = Math.sign(yaw) * 2.5;
    }
    const g = f.gaze, headYaw = limit(yaw, this.most), headPitch = limit(pitch, 0.6); if (Math.abs(headYaw - this.yaw.x) > 0.9 && this.blink <= 0 && this.next > 0.5) this.next = 0;
    g.yaw = this.yaw.to(headYaw * 0.86, 8.5, 0.75, dt); g.pitch = this.pitch.to(headPitch * 0.8, 8.5, 0.75, dt);
    g.eyeX = this.eyeX.to(limit(yaw - g.yaw, 0.42), 45, 1, dt); g.eyeY = this.eyeY.to(limit(-(pitch - g.pitch), 0.3), 45, 1, dt);

    v.setFromMatrixPosition(f.root.matrixWorld); if (this.fresh || v.distanceToSquared(this.last) > 9) { this.fresh = false; this.last.copy(v); this.speed.set(w.set(0, 0, 0)); for (const l of this.lags) l.set(w); }
    if (dt <= 0) return;
    // Air and inertia push loose parts against the way that he moves. Seen from the toy.
    w.copy(v).sub(this.last).divideScalar(Math.max(dt, 1 / 240)); this.last.copy(v); this.speed.to(w, 16, 1, dt); f.root.getWorldQuaternion(q).invert(); v.copy(this.speed.x).applyQuaternion(q).multiplyScalar(-0.16); const l = v.length(); if (l > 1) v.divideScalar(l);
    for (let i = 0; i < 8; i++) { f.drag[i].copy(this.lags[i].to(i ? w : v, 15 - i * 0.6, 0.38 + i * 0.05, dt)); w.copy(this.lags[i].x); }
  }
}
