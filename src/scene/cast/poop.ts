/**
 * The giant poop, boss of the volcano in the rush, and the friend whom he has caught. He draws every `mode` of src/sim/rush/levels/poop.ts. Strings, puddles, goo and the small ones that he throws belong to things/poopden.ts.
 *
 * root: his place and heading, and his size
 *   body: leans over his foot and is squeezed there. low, mid, top, tip lie one above the other, and each one is a little later than the one below
 *   free: the stars, which do not lean with him
 */
import { Bone, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type MeshLambertMaterial } from "three";
import { bendOf, xOf } from "../../sim/rush/shape.ts";
import type { GameEvent, GameState } from "../../sim/types.ts";
import { throwsShade, toView, turn, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { freed, raftAt, RAFT } from "../things/raft.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import { sewn, type Figure } from "./figure.ts";
import type { Pattern } from "./files.ts";
import type { Manner } from "./hero.ts";
import { ACTS, FEEL, newShape, type Now, type Shape } from "./poop-acts.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring, Springs } from "./spring.ts";

/** He is sewn this much smaller, like art/cast/poop.py says. */
export const SIZE = 4.4;
/** Seconds of a hop, and how high the highest one is. */
const HOP = 0.46, HIGH = 0.62;
/** Farther away his light form is enough. */
const FINE = 21;
const REST = newShape(), v = new Vector3(), w = new Vector3(), axis = new Vector3();
const near = (x: number) => Math.atan2(Math.sin(x), Math.cos(x)), clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
/** Where his mouth is over the water, for whatever flies into it. */
export const MOUTH = { up: 1.75, before: 1.5 };

export class Poop {
  readonly root = new Group(); readonly captive: Figure; private body = new Group(); private free = new Group(); private kit: Kit; private material: MeshLambertMaterial; private skeleton: Skeleton; private bones = new Map<string, Bone>(); private home = new Map<string, Vector3>();
  private near: SkinnedMesh; private far: SkinnedMesh; private goal = newShape(); private shape = new Springs(FEEL); private yaw = new Spring(); private beat = 0; private bend = [new Spring(), new Spring(), new Spring()]; private roll = [new Spring(), new Spring(), new Spring()]; private was = new Vector3();
  private here = false; private round = -1; private now: Now = { t: 0, time: 0, look: 0, dizzy: 0 }; private blink = 2; private gazeX = new Spring(); private gazeY = new Spring(); private star = [new Spring(), new Spring()];
  private manner: Manner; private small = newPose(); private smallFollow = new Follower(); private smallAlive = new Alive(0.2); private out = 0; private raft = { x: 0, y: 0, z: 0 };

  constructor(pattern: Pattern, captive: Figure, manner: Manner, kit: Kit, fibre: number) {
    this.captive = captive; this.manner = manner; this.kit = kit; captive.bones.get("food")?.scale.setScalar(0.001);
    const list = pattern.joints.map((j) => { const b = new Bone(), p = j.parent < 0 ? [0, 0, 0] : pattern.joints[j.parent].pos; b.name = j.name; b.position.set(j.pos[0] - p[0], j.pos[1] - p[1], j.pos[2] - p[2]); this.bones.set(j.name, b); this.home.set(j.name, b.position.clone()); return b; });
    pattern.joints.forEach((j, i) => (j.parent >= 0 ? list[j.parent] : j.name.startsWith("star") ? this.free : this.body).add(list[i]));
    this.skeleton = new Skeleton(list, pattern.joints.map((j) => new Matrix4().makeTranslation(-j.pos[0], -j.pos[1], -j.pos[2]))); this.material = sewn(pattern, 1.1, fibre);
    const mesh = (g: Pattern["near"]) => { const x = new SkinnedMesh(g, this.material); x.bind(this.skeleton, new Matrix4()); x.frustumCulled = false; this.root.add(x); return x; };
    this.root.add(this.body, this.free); this.root.scale.setScalar(SIZE); this.near = mesh(pattern.near); this.far = mesh(pattern.far); throwsShade(this.root, true); this.show(false);
  }
  dispose(): void { this.material.dispose(); this.skeleton.dispose(); }
  private show(on: boolean): void { this.here = this.root.visible = this.captive.root.visible = on; }
  private bone(name: string): Bone { return this.bones.get(name)!; }

  /** Whatever touches him goes through his stuffing as a wave. */
  event(e: GameEvent, _s?: GameState): void {
    if (!this.here) return; if (e.type === "bossHit") { this.shape.kick("tall", -5); this.shake(7); } else if (e.type === "bossNo") { this.shape.kick("tall", 3); this.shake(4); } else if (e.type === "string") { this.shape.kick("tall", 3); this.shake(5); }
  }
  private shake(power: number): void { this.bend.forEach((x, i) => { x.v -= power * (0.5 + 0.4 * i); }); }

  frame(f: Frame): void {
    const { state: s, dt, time, camera } = f, b = s.boss, foe = s.rush?.foe; if (b?.id !== "poop" || !foe) { if (this.here) this.show(false); return; }
    // Behind the leaves he is at the next bend at once.
    const first = !this.here || foe.round !== this.round, n = this.now, goal = Object.assign(this.goal, REST); if (!this.here) this.show(true); this.round = foe.round;
    Object.assign(n, { t: b.modeTime, time, look: foe.look, dizzy: b.dizzy }); (ACTS[b.mode] ?? ACTS.run)(goal, n);
    // While he is torn he looks at the string, at the puddle, and at the string again.
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + ((Math.sin(time * 77) + 1) / 2) * 3; if (this.blink < 0.13) goal.lid = Math.max(goal.lid, 1);
    if (first) this.shape.jump(goal); const x = this.shape.to(goal, dt), calm = this.kit.reducedMotion ? 0.5 : 1;

    const before = this.beat; this.beat = (this.beat + dt / HOP) % 1; const q = this.beat, high = Math.max(0, x.hop) * HIGH * calm, up = 4 * q * (1 - q) * high, press = Math.max(0, 1 - Math.min(q, 1 - q) / 0.16) * Math.min(1, high * 2);
    if (this.beat < before && x.hop > 0.5 && foe.struck < 0) { this.kit.ripple(b.pos.x, b.pos.z, 0.5); this.kit.burst("drop", { x: b.pos.x, y: 0.15, z: b.pos.z - 0.8 }, 3); }
    // On his back he lies on the side of his lowest turn. He swims a little deeper while he sits there.
    const lies = Math.sin(clamp(-x.lean, 0, 1.5)) * SIZE * 0.36, deep = b.mode === "dizzy" || b.mode === "bow" ? 0.35 : 0.12; toView(b.pos, v); v.y = up + lies - deep; this.root.position.copy(v);
    // He looks to where he goes, and in the end to the friend and to the player.
    let want = turn(b.yaw); if (b.mode === "bow") { toView(b.modeTime < 1.3 ? raftAt(s, this.raft) : s.monkey.pos, w); want = b.modeTime < 1.3 ? Math.atan2(camera.position.x - v.x, camera.position.z - v.z) : Math.atan2(w.x - v.x, w.z - v.z) * 0.6; }
    const spin = b.mode === "slip" ? 5 * Math.PI * (1 - (1 - Math.min(1, b.modeTime / 0.8)) ** 2) * calm : 0; if (first) this.yaw.set(want); this.root.rotation.y = this.yaw.to(this.yaw.x + near(want - this.yaw.x), 9, 0.8, dt) + x.twist + (calm === 1 ? near(spin) : 0);
    const tall = clamp(1 + x.tall + (0.05 * (1 - press) * Math.min(1, high) - 0.20 * press) * calm, 0.6, 1.35), wide = 1 / Math.sqrt(tall);
    this.body.scale.set(wide, tall, wide); this.body.rotation.set(x.lean, 0, x.sway * calm);
    this.jelly(x, v, dt, first, calm); this.face(x, s, dt, time, b.mode); this.limbs(x); this.extras(b.mode, b.dizzy, dt, time); this.root.updateMatrixWorld(true);
    const away = camera.position.distanceTo(v); this.near.visible = away < FINE; this.far.visible = !this.near.visible; this.kit.shadeUnder({ x: b.pos.x, y: 0, z: b.pos.z }, 1.9 * (1 - 0.2 * up), 0.95 - 0.3 * up); this.keep(s, dt, time, camera.position);
  }

  /** Each turn of him follows the one below it, a little later and a little farther, up to the tip. */
  private jelly(x: Shape, at: Vector3, dt: number, first: boolean, calm: number): void {
    const vx = first || dt <= 0 ? 0 : clamp((at.x - this.was.x) / dt, -9, 9), vy = first || dt <= 0 ? 0 : clamp((at.y - this.was.y) / dt, -6, 6); this.was.copy(at); let lean = x.lean * 0.12, sway = x.sway * 0.35 + vx * 0.018;
    ["mid", "top", "tip"].forEach((name, i) => {
      const a = this.bend[i], b = this.roll[i]; if (first) { a.set(0); b.set(0); } lean = a.to(lean - vy * 0.010 * (i + 1), 13 - 2.5 * i, 0.22, dt); sway = b.to(sway, 12 - 2.5 * i, 0.22, dt); const k = (0.35 + 0.35 * i) * calm; this.bone(name).rotation.set(clamp(lean * k * 2, -0.6, 0.6), 0, clamp(sway * k * 1.6, -0.6, 0.6));
    });
  }

  private face(x: Shape, s: GameState, dt: number, time: number, mode: string): void {
    let ex = 0, ey = 0; const foe = s.rush!.foe!, line = foe.pick !== undefined && foe.pick >= 0 ? foe.strings?.[foe.pick] : undefined;
    if (mode !== "dizzy" && mode !== "slip") {
      // At the bananas that he wants, but every now and then at the monkey.
      const wants = line && (mode === "yum" || mode === "torn") && Math.sin(time * 2.3) > -0.55; if (wants) { const z = foe.z - 3.5, low = mode === "torn" && Math.sin(time * 5) > 0; w.set(xOf(line.path) + bendOf(z), low ? 0.1 : 4.4, -z); } else toView(s.monkey.pos, w);
      this.root.worldToLocal(w); w.y -= 0.49; ex = clamp(Math.atan2(w.x, Math.max(0.1, w.z)), -0.55, 0.55); ey = clamp(Math.atan2(w.y, Math.hypot(w.x, w.z)), -0.42, 0.42);
    }
    const gx = this.gazeX.to(ex, 34, 1, dt), gy = this.gazeY.to(ey, 34, 1, dt), swirl = x.swirl > 0.8;
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const pupil = this.bone(`pupil${t}`); pupil.rotation.set(-gy, gx, 0); pupil.scale.setScalar(swirl ? 0.9 : 1); this.bone(`lid${t}`).rotation.x = clamp(x.lid, -0.12, 1) * 1.95;
      const b = this.bone(`brow${t}`), h = this.home.get(b.name)!; b.position.set(h.x, h.y + x.brow * 0.018 - Math.max(0, x.frown) * 0.016, h.z); b.rotation.z = k * x.frown * 0.5;
      const e = this.bone(`swirl${t}`); e.scale.setScalar(swirl ? clamp(x.swirl, 1, 1.06) : 0.001); e.quaternion.setFromAxisAngle(axis.set(k * 0.139, -0.059, 0.989), -k * time * 9);
    }
    const mouth = this.bone("mouth"), open = Math.max(0, x.mouth); mouth.scale.set((0.45 + 0.55 * Math.min(1, open * 1.5)) * act.mix(1, 0.55, clamp(x.round, 0, 1)), Math.max(0.02, open * act.mix(1, 1.1, x.round)), 1); mouth.position.copy(this.home.get("mouth")!); if (open < 0.08) mouth.position.z -= 0.06;
    const tongue = this.bone("tongue"), out = clamp(x.tongue, 0, 1.3) * Math.min(1, open * 3); tongue.scale.setScalar(out < 0.05 ? 0.001 : out); tongue.rotation.set(-0.12 * Math.sin(time * 9), 0, 0.42 * Math.sin(time * 4.5) * out);
  }

  private limbs(x: Shape): void {
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const up = x[`up${t}`], front = x[`front${t}`], bend = x[`bend${t}`], across = act.smooth(0.8, 1.3, front); this.bone(`arm${t}`).rotation.set(0, -k * front, k * up, "YZX"); this.bone(`fore${t}`).rotation.set(0, -k * bend * across, k * bend * clamp(up * 3, -1, 1) * (1 - across));
      const foot = this.bone(`foot${t}`), h = this.home.get(foot.name)!, kick = Math.max(0, x.kick); foot.position.set(h.x, h.y + 0.05 * kick, h.z + 0.09 * kick); foot.rotation.x = -0.9 * kick;
    }
  }

  /** Stars around him. */
  private extras(mode: string, dizzy: number, dt: number, time: number): void {
    const on = mode === "dizzy" && dizzy > 0.05; this.star.forEach((x, i) => { const k = x.to(on ? 1 : 0, 15, 0.4, dt), a = time * 4 + i * Math.PI, o = this.bone(`star${i}`); o.scale.setScalar(k < 0.02 ? 0.001 : k * 1.5); o.position.set(Math.sin(a) * 0.40, 0.92 + 0.03 * Math.sin(time * 6 + i), Math.cos(a) * 0.40); o.rotation.set(0, Math.sin(time * 2.4 + i) * 0.6, time * 1.6 * (i ? 1 : -1)); });
  }

  /** The friend holds on to the bars and calls. When the cage is open, he hops out of the door, and dances there. */
  private keep(s: GameState, dt: number, time: number, eye: Vector3): void {
    const f = this.captive, p = rest(this.small); this.out = !freed(s) ? 0 : s.phase === "won" ? 1 : Math.min(1, this.out + dt / 0.7); let up = 0;
    if (this.out === 0) act.caged(p, time); else if (this.out < 1) act.fly(p, time, 0.6 - this.out * 1.4, 0); else up = act.dance(p, time, 0, this.manner.jump);
    toView(raftAt(s, this.raft), v); f.root.position.copy(v); f.root.position.y += f.middle * RAFT.size + up + Math.sin(Math.PI * this.out) * 0.35; f.root.position.z += act.smooth(0, 1, this.out) * 1.1; f.root.rotation.set(0, 0, 0);
    toView(s.monkey.pos, w); this.smallAlive.look(this.out < 1 ? w : eye); this.smallAlive.face(p, dt, time); this.smallFollow.to(p, dt, this.manner.pace); this.smallAlive.frame(f, dt); f.apply(this.smallFollow.now); f.root.scale.multiplyScalar(RAFT.size); f.root.updateMatrixWorld(true);
  }
}
