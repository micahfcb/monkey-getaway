/** The queen on her flower swing. She floats beside the way, looks after him, and takes him aboard when he falls. */
import { type PerspectiveCamera, Vector3 } from "three";
import type { GameEvent, Vec3 } from "../../sim/types.ts";
import { toView, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import type { Figure } from "./figure.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring, Spring3 } from "./spring.ts";

const v = new Vector3(), w = new Vector3();
/** What one queen does now: her place, whether she carries him, and whether she watches. `waves`: she has just set him down. */
export type Seat = { pos: Vec3; catching: boolean; sees: boolean; waves?: boolean };
/** Half of her width in the rush, with flower, cape and tail, in metres. */
const WIDE = 0.8;
export class Queen {
  readonly figure: Figure; private kit: Kit; private goal = newPose(); private follow = new Follower(); private alive = new Alive(0.8); private place = new Spring3(); private started = false; private yaw = new Spring(); private tilt = new Spring(); private roll = new Spring(); private carry = 0; private greet = 0; private saw = true; private seek = 0; private last = new Vector3(); private speed = new Vector3(); private cape = Array.from({ length: 4 }, () => new Spring());
  constructor(figure: Figure, kit: Kit) { this.figure = figure; this.kit = kit; this.figure.bones.get("food")?.scale.setScalar(0.001); }

  event(e: GameEvent): void { if (e.type === "grab" && this.saw) this.greet = 1.6; else if (e.type === "catch") this.follow.kick("long", -3); }
  /** Where he sits while she carries him: beside her on the flower. */
  seat(out: Vector3): Vector3 { return this.figure.bones.has("guest") ? this.figure.at("guest", out) : out.copy(this.figure.root.position); }

  frame({ state: s, dt, time, camera }: Frame, her: Seat = s.queen): void {
    const f = this.figure, p = rest(this.goal), { catching } = her, calm = this.kit.reducedMotion ? 0.4 : 1;
    this.carry += ((catching ? 1 : 0) - this.carry) * Math.min(1, dt * 9); if ((her.sees && !this.saw) || her.waves) this.greet = Math.max(this.greet, 1.2); else if (!her.sees) this.greet = 0; this.saw = her.sees; this.greet = Math.max(0, this.greet - dt); this.seek += ((her.sees || catching ? 0 : 1) - this.seek) * Math.min(1, dt * 6);
    toView(her.pos, v); v.y += Math.sin(time * 1.5) * 0.10 * (1 - this.carry); v.y += 0.25 * this.carry;
    if (!this.started || v.distanceToSquared(this.place.x) > 60) { this.place.set(v); this.last.copy(v); this.speed.set(0, 0, 0); this.started = true; this.alive.cut(); }
    this.place.to(v, 9 + 26 * this.carry, 0.8, dt); f.root.position.copy(this.place.x); if (s.rush && !catching && !her.waves) this.inside(camera, f.root.position); const small = her !== s.queen; f.distance(small ? this.kit.quality !== "high" && this.carry < 0.05 : camera.position.distanceTo(this.place.x) > 14); if (dt > 0) { w.copy(this.place.x).sub(this.last).divideScalar(dt); this.speed.lerp(w, Math.min(1, dt * 7)); this.last.copy(this.place.x); }

    // The swing hangs from its blossom, so it trails behind her way. She turns half to him and half to the player.
    toView(s.monkey.pos, w); v.copy(camera.position); const him = Math.atan2(w.x - f.root.position.x, w.z - f.root.position.z), you = Math.atan2(v.x - f.root.position.x, v.z - f.root.position.z), gap = Math.atan2(Math.sin(him - you), Math.cos(him - you));
    const want = you + Math.max(-0.6, Math.min(0.6, gap * 0.5)) * (1 - this.seek) + this.seek * act.sweep(time) * 0.35; let turn = want - this.yaw.x; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); this.yaw.to(this.yaw.x + turn, 5, 0.9, dt);
    const c = Math.cos(this.yaw.x), n = Math.sin(this.yaw.x), ahead = this.speed.x * n + this.speed.z * c, side = this.speed.x * c - this.speed.z * n;
    f.root.rotation.set(this.tilt.to(Math.max(-0.35, Math.min(0.35, ahead * 0.045)) * calm + Math.sin(time * 1.1) * 0.035, 5, 0.35, dt), this.yaw.x, this.roll.to(Math.max(-0.35, Math.min(0.35, -side * 0.045)) * calm + Math.sin(time * 0.83) * 0.03, 5, 0.35, dt), "YXZ");

    this.sit(p, time, her.sees); this.alive.face(p, dt, time); this.follow.to(p, dt, 0.8); w.y += catching ? 0.2 : -0.3; this.alive.look(this.seek > 0.5 ? null : w); this.alive.frame(f, dt); this.robe(time, ahead, side, dt); f.apply(this.follow.now);
    // In the rush three of them glide close beside him, so they are drawn smaller and in the light form. She who dives grows on the way.
    if (small) { f.root.scale.multiplyScalar(0.66 + 0.34 * this.carry); f.root.updateMatrixWorld(false); }
  }

  /** In the rush she is never cut by the edge of the picture. On a narrow screen, or when he slides far aside, she comes in toward him. */
  private inside(camera: Frame["camera"], at: Vector3): void {
    const e = camera.matrixWorld.elements, eye = camera as PerspectiveCamera, x = at.x - e[12], y = at.y - e[13], z = at.z - e[14], deep = -(x * e[8] + y * e[9] + z * e[10]); if (!eye.isPerspectiveCamera || deep < 1.5) return;
    const side = x * e[0] + y * e[1] + z * e[2], most = Math.max(0.6, deep * Math.tan((eye.fov * Math.PI) / 360) * eye.aspect - WIDE), over = Math.abs(side) - most; if (over <= 0) return;
    const by = -Math.sign(side) * over * (1 - this.carry); at.x += e[0] * by; at.z += e[2] * by;
  }

  /** One hand on the rope, legs crossed over the edge. The other hand greets him like a queen. */
  private sit(p: typeof this.goal, time: number, sees: boolean): void {
    const slow = Math.sin(time * 1.3), hail = act.smooth(0, 0.4, this.greet) * act.smooth(0, 0.3, 1.6 - this.greet); p.hipsX = -0.06; p.chestX = 0.03; p.headZ = slow * 0.05;
    p.footLx = 0.10; p.footLy = -0.27; p.footLz = 0.27 + slow * 0.03; p.footRx = -0.08; p.footRy = -0.25; p.footRz = 0.30 - slow * 0.03; p.toeL = 0.5; p.toeR = 0.35;
    p.handLx = act.mix(0.36, 0.30, this.carry); p.handLy = act.mix(0.20, 0.30, this.carry); p.handLz = act.mix(0.02, 0.14, this.carry); p.curlL = 0.9;
    const w1 = Math.sin(time * 5.2) * 0.05; p.handRx = act.mix(-0.24, -0.30, hail) + w1 * hail; p.handRy = act.mix(-0.08, 0.40, hail); p.handRz = act.mix(0.20, 0.16, hail); p.curlR = act.mix(0.5, 0.05, hail); p.wristRz = hail * Math.sin(time * 5.2 - 0.6) * 0.4; p.shrugR = hail * 0.4;
    if (this.carry > 0.4) { p.handRx = -0.42; p.handRy = 0.06; p.handRz = 0.14; }
    // She has lost him: a hand over her eyes, and she looks far to the left and far to the right.
    const k = this.seek, palm = this.figure.palms.R; palm.power = k; palm.fingers.set(1, 0.10, 0.12); palm.back.set(-0.1, 0.9, 0.5); if (k > 0.01) { const f = this.figure, x = p.handRx, y = p.handRy, z = p.handRz, h = f.middle + f.tall; f.put(p, "hand", "R", -0.20, h + 0.235, 0.235); p.handRx = act.mix(x, p.handRx, k); p.handRy = act.mix(y, p.handRy, k); p.handRz = act.mix(z, p.handRz, k); p.shrugR = Math.max(p.shrugR, k * 0.5); p.curlR = act.mix(p.curlR, 0.05, k); p.headY = act.sweep(time) * 0.55 * k; p.chestX += 0.14 * k; p.headX += 0.06 * k; }
    p.brow = sees ? 0.45 : -0.1; p.frown = sees ? 0 : -0.7; p.mouth = this.greet > 0.2 || this.carry > 0.4 ? 0.45 : 0; p.lid = sees ? 0.08 : 0.2; p.tailDown = 0.12; p.tailAside = 0.9; p.tailRoll = 0.10;
  }

  /** The cape flows: each hem follows the one above it. */
  private robe(time: number, ahead: number, side: number, dt: number): void {
    let back = Math.max(-0.15, Math.min(0.9, ahead * 0.10)); const aside = Math.max(-0.5, Math.min(0.5, side * 0.08));
    for (let i = 0; i < 4; i++) { back = this.cape[i].to(back, 9 - i * 1.3, 0.5, dt); for (const [j, t] of (["R", "", "L"] as const).entries()) { const b = this.figure.bones.get(`cape${t}${i}`); if (!b) continue; const wind = Math.sin(time * 2.4 - i * 0.95 + (j - 1) * 0.8) * (0.05 + i * 0.045); b.rotation.set(back * 0.5 + wind + 0.06, 0, -aside * 0.5 + (j - 1) * 0.05 + wind * 0.3 * (j - 1)); } }
  }
}
