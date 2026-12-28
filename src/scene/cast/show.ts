/** The page where the player picks a monkey. The picked one hangs on the first vine, looks into the camera, and waves in his own way. */
import { Matrix4, Vector3 } from "three";
import { toView, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import type { Figure } from "./figure.ts";
import type { Manner } from "./hero.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring } from "./spring.ts";

const UP = new Vector3(0, 1, 0), DOWN = new Vector3(0, -1, 0), hand = new Vector3(), left = new Vector3(), front = new Vector3(), m = new Matrix4();

export class Show {
  readonly figure: Figure; private manner: Manner; private kit: Kit; private goal = newPose(); private follow = new Follower(); private alive = new Alive(0.6); private since = 0; private drop = new Spring(0.5);
  constructor(figure: Figure, manner: Manner, kit: Kit) { this.figure = figure; this.manner = manner; this.kit = kit; this.pose(0); this.follow.jump(this.goal); figure.distance(false); figure.shade(true); figure.wet.value = 0; figure.fist = 0; for (const n of ["food", "bite0", "bite1", "bite2"]) figure.bone(n).scale.setScalar(0.001); }

  private pose(time: number): void {
    const p = rest(this.goal), { pace, jump } = this.manner, calm = this.kit.reducedMotion ? 0.3 : 1, a = time * 7.5 * pace, hello = act.smooth(0.15, 0.4, this.since) * (1 - act.smooth(2.6, 3.1, this.since % 6.5)), bob = Math.abs(Math.sin(time * 3.2 * pace)) * 0.03 * jump * calm;
    act.hang(p, time, 0, Math.sin(time * 1.3 * pace) * 0.4 * calm); p.headZ = -0.06 + Math.sin(time * 1.9) * 0.05; p.long += bob; p.mouth = 0.25 + 0.4 * hello; p.brow = 0.5;
    p.handRx = act.mix(-0.33, -0.36 + Math.sin(a) * 0.09 * calm, hello); p.handRy = act.mix(-0.10, 0.40, hello); p.handRz = 0.14; p.curlR = act.mix(0.35, 0, hello); p.wristRz = hello * Math.sin(a - 0.7) * 0.35 * calm; p.shrugR = 0.3 * hello;
  }

  frame({ state: s, dt, time, camera }: Frame): void {
    const f = this.figure; this.since += dt; this.pose(time); this.alive.face(this.goal, dt, time); this.follow.to(this.goal, dt, this.manner.pace);
    const vine = s.level.vines.find((v) => v.id === s.monkey.vine) ?? s.level.vines[0]; toView({ x: vine.anchor.x, y: vine.anchor.y - vine.length, z: vine.anchor.z }, hand);
    front.copy(camera.position).sub(hand).setY(0).normalize(); left.crossVectors(UP, front);
    // He slides down the vine onto his place, and bounces there.
    hand.y += this.drop.to(0, 9 * this.manner.pace, 0.4 * this.manner.firm, dt);
    f.holdL.power = 1; f.holdL.at.copy(hand); f.holdL.up.copy(UP); f.under(hand, DOWN, left, this.follow.now.long, f.root.position); f.root.position.addScaledVector(front, 0.2);  // before the lowest leaf of the vine
    f.root.quaternion.setFromRotationMatrix(m.makeBasis(left, UP, front));
    this.alive.look(camera.position); this.alive.frame(f, dt); f.apply(this.follow.now);
  }
  /** Lets go, so that he can be a hero or a friend again. */
  end(): void { this.figure.holdL.power = 0; }
}
