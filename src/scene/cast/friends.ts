/** The friends on the bank: they wave until he comes, and then they all dance. */
import { Vector3 } from "three";
import type { GameState, MonkeyId } from "../../sim/types.ts";
import type { Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import type { Figure } from "./figure.ts";
import type { Manner } from "./hero.ts";
import { Follower, newPose, rest } from "./pose.ts";

const v = new Vector3();
export class Friend {
  readonly figure: Figure; readonly name: MonkeyId; private manner: Manner; private off: number; private goal = newPose(); private follow = new Follower(); private alive: Alive; private ground = new Vector3(); private odd = 0; private saved = 0; private here = 0;
  constructor(figure: Figure, name: MonkeyId, manner: Manner, off: number) { this.figure = figure; this.name = name; this.manner = manner; this.off = off; this.alive = new Alive(off); }

  /** x, z: his place in the axes of the rules. */
  stand(kit: Kit, x: number, z: number): void {
    this.ground.set(x, kit.height(x, z), -z); this.figure.bones.get("food")?.scale.setScalar(0.001); act.wave(rest(this.goal), 0, this.off, this.manner.jump); this.follow.jump(this.goal);
  }
  frame({ dt, time, camera }: Frame, s: GameState, hero: Vector3): void {
    const f = this.figure, far = camera.position.distanceTo(this.ground); f.distance(far > 11); f.shade(far < 22);
    // Far friends move at half the rate, one after the other. Nobody sees it, and it saves half of the work.
    this.saved += dt; this.odd ^= 1; if (this.here > 0 && far > 16 && this.odd === (this.off > 0.5 ? 1 : 0)) return; const step = this.saved; this.saved = 0; this.here += Math.max(step, 0.001);
    const p = rest(this.goal), done = s.phase === "won" || s.phase === "bossWon" || (s.phase === "arrive" && s.phaseTime > 0.5), up = done ? act.dance(p, time, this.off * 3, this.manner.jump) : act.wave(p, time, this.off, this.manner.jump);
    this.alive.face(p, step, time); this.follow.to(p, step, this.manner.pace); f.root.position.copy(this.ground); f.root.position.y += f.middle + up - 1.6 * (1 - act.smooth(0, 0.4, this.here));      // his files came late: he jumps up from behind the bank
    v.copy(done ? camera.position : hero);
    f.root.rotation.set(0, Math.atan2(v.x - this.ground.x, v.z - this.ground.z) + (this.off - 0.5) * 0.3, 0); v.y = Math.max(v.y, 1); this.alive.look(v); this.alive.frame(f, step); f.apply(this.follow.now);
  }
}
