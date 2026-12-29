/**
 * The soccer ball, boss of the oceans in the rush, and the friend whom he has caught. He draws every `mode` of src/sim/rush/levels/ball.ts. Goals, nets, stands and the small balls belong to things/ballden.ts.
 *
 * root: his place and heading, and his size
 *   body: leans over his lowest point, and is squeezed there, so he always stands on the water
 *     ball: turns around his own middle. Face, arms, legs and curl ride on it
 *   free: the stars, which do not lean with him
 */
import { Bone, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type MeshLambertMaterial } from "three";
import { bounceOf } from "../../sim/rush/levels/ball.ts";
import type { GameEvent, GameState } from "../../sim/types.ts";
import { throwsShade, toView, turn, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { freed, raftAt, RAFT } from "../things/raft.ts";
import { ACTS, FEEL, newShape, type Now, type Shape } from "./ball-acts.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import { sewn, type Figure } from "./figure.ts";
import type { Pattern } from "./files.ts";
import type { Manner } from "./hero.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring, Springs } from "./spring.ts";

/** He is sewn this much smaller, like art/cast/soccer.py says. */
const SIZE = 5;
/** Bounces that take longer than this are for the stands: he turns over once in the air. */
const TRICK = 1.02;
/** Farther away his light form is enough. */
const FINE = 21;
const REST = newShape(), v = new Vector3(), w = new Vector3(), axis = new Vector3();
const near = (x: number) => Math.atan2(Math.sin(x), Math.cos(x)), clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export class Ball {
  readonly root = new Group(); readonly captive: Figure; private body = new Group(); private free = new Group(); private kit: Kit; private material: MeshLambertMaterial; private skeleton: Skeleton; private bones = new Map<string, Bone>(); private home = new Map<string, Vector3>();
  private near: SkinnedMesh; private far: SkinnedMesh; private goal = newShape(); private shape = new Springs(FEEL); private yaw = new Spring(); private high = new Spring(); private curl = new Spring(); private spin = 0;
  private here = false; private round = -1; private now: Now = { t: 0, time: 0, up: 0, ride: -1, trick: -1, dizzy: 0 }; private blink = 2; private gazeX = new Spring(); private gazeY = new Spring(); private star = [new Spring(), new Spring()];
  private manner: Manner; private small = newPose(); private smallFollow = new Follower(); private smallAlive = new Alive(0.2); private out = 0; private raft = { x: 0, y: 0, z: 0 };

  constructor(pattern: Pattern, captive: Figure, manner: Manner, kit: Kit, fibre: number) {
    this.captive = captive; this.manner = manner; this.kit = kit; captive.bones.get("food")?.scale.setScalar(0.001);
    const list = pattern.joints.map((j) => { const b = new Bone(), p = j.parent < 0 ? [0, 0, 0] : pattern.joints[j.parent].pos; b.name = j.name; b.position.set(j.pos[0] - p[0], j.pos[1] - p[1], j.pos[2] - p[2]); this.bones.set(j.name, b); this.home.set(j.name, b.position.clone()); return b; });
    pattern.joints.forEach((j, i) => (j.parent >= 0 ? list[j.parent] : j.name === "ball" ? this.body : this.free).add(list[i]));
    this.skeleton = new Skeleton(list, pattern.joints.map((j) => new Matrix4().makeTranslation(-j.pos[0], -j.pos[1], -j.pos[2]))); this.material = sewn(pattern, 1.1, fibre);
    const mesh = (g: Pattern["near"]) => { const x = new SkinnedMesh(g, this.material); x.bind(this.skeleton, new Matrix4()); x.frustumCulled = false; this.root.add(x); return x; };
    this.root.add(this.body, this.free); this.root.scale.setScalar(SIZE); this.near = mesh(pattern.near); this.far = mesh(pattern.far); throwsShade(this.root, true); this.show(false);
  }
  dispose(): void { this.material.dispose(); this.skeleton.dispose(); }
  private show(on: boolean): void { this.here = this.root.visible = this.captive.root.visible = on; }
  private bone(name: string): Bone { return this.bones.get(name)!; }

  /** Whatever touches him goes through his stuffing as a wave. */
  event(e: GameEvent, _s?: GameState): void {
    if (!this.here) return; if (e.type === "stomp") { this.shape.kick("tall", -2.6 * e.power); this.curl.v -= 9 * e.power; } else if (e.type === "bossHit") this.shape.kick("tall", 4); else if (e.type === "bossNo") this.shape.kick("tall", -3);
  }

  frame(f: Frame): void {
    const { state: s, dt, time, camera } = f, b = s.boss, foe = s.rush?.foe; if (b?.id !== "soccer" || !foe) { if (this.here) this.show(false); return; }
    // Behind the leaves he is at the next bend at once.
    const first = !this.here || foe.round !== this.round, bounce = bounceOf(s), n = this.now, goal = Object.assign(this.goal, REST); if (!this.here) this.show(true); this.round = foe.round;
    Object.assign(n, { t: b.modeTime, time, up: bounce.up, ride: foe.ride, trick: (b.mode === "run" || b.mode === "show") && bounce.long > TRICK && bounce.up > 0 ? bounce.q : -1, dizzy: b.dizzy }); (ACTS[b.mode] ?? ACTS.run)(goal, n);
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + ((Math.sin(time * 77) + 1) / 2) * 3; if (this.blink < 0.13) goal.lid = Math.max(goal.lid, 1);
    if (first) this.shape.jump(goal); const x = this.shape.to(goal, dt), calm = this.kit.reducedMotion ? 0.5 : 1;

    // His height follows the rules. Only where one bounce ends before the next begins, it glides.
    if (first) this.high.set(bounce.up); const up = Math.abs(bounce.up - this.high.x) < 0.5 ? bounce.up : this.high.x + (bounce.up - this.high.x) * (1 - Math.exp(-20 * dt)); this.high.x = Math.max(0, up);
    toView(b.pos, v); v.y = this.high.x - (b.mode === "dizzy" || b.mode === "bow" ? 0.25 : 0.1); this.root.position.copy(v);
    // He looks to where he goes, and in the end to the friend and to the player.
    let want = turn(b.yaw); if (b.mode === "bow") { toView(b.modeTime < 1.3 ? raftAt(s, this.raft) : s.monkey.pos, w); want = b.modeTime < 1.3 ? Math.atan2(camera.position.x - v.x, camera.position.z - v.z) : Math.atan2(w.x - v.x, w.z - v.z) * 0.6; }
    if (first) this.yaw.set(want); this.root.rotation.y = this.yaw.to(this.yaw.x + near(want - this.yaw.x), 9, 0.8, dt) + x.twist;
    // Long while he falls fast, flat where the water stops him. What he loses in height goes to his sides.
    const quick = bounce.up > 0.02 ? 0.09 * Math.abs(2 * bounce.q - 1) * Math.min(1, bounce.long) : 0, tall = clamp(1 + x.tall + (quick - 0.30 * bounce.press * Math.min(1, bounce.long + 0.2)) * calm, 0.55, 1.3), wide = 1 / Math.sqrt(tall);
    this.body.scale.set(wide, tall, wide); this.body.rotation.set(x.lean, 0, x.sway * calm);
    this.turn(n, b.mode, dt, first); this.face(x, s, dt, time, b.mode); this.limbs(x, n); this.extras(b.mode, b.dizzy, dt, time); this.root.updateMatrixWorld(true);
    const away = camera.position.distanceTo(v); this.near.visible = away < FINE; this.far.visible = !this.near.visible; this.kit.shadeUnder({ x: b.pos.x, y: 0, z: b.pos.z }, 1.9 * (1 - 0.1 * Math.min(4, bounce.up)), 0.95 - 0.12 * Math.min(4, bounce.up)); this.keep(s, dt, time, camera.position);
  }

  /** Once over in a high bounce. In the net he rolls over, more and more slowly, until his face is up again. */
  private turn({ trick, t }: Now, mode: string, dt: number, first: boolean): void {
    const ball = this.bone("ball"), calm = this.kit.reducedMotion; let to = 0; if (trick >= 0 && !calm) to = -2 * Math.PI * act.smooth(0.12, 0.88, trick); else if (mode === "slip" && !calm) to = 4 * Math.PI * (1 - (1 - Math.min(1, t / 0.9)) ** 2);
    this.spin = first || trick >= 0 || mode === "slip" ? to : near(this.spin) * Math.exp(-12 * dt); ball.rotation.x = this.spin;
  }

  private face(x: Shape, s: GameState, dt: number, time: number, mode: string): void {
    let ex = 0, ey = 0; if (mode !== "dizzy" && mode !== "slip") { toView(s.monkey.pos, w); this.root.worldToLocal(w); w.y -= 0.56; ex = clamp(Math.atan2(w.x, Math.max(0.1, w.z)), -0.45, 0.45); ey = clamp(Math.atan2(w.y, Math.hypot(w.x, w.z)), -0.36, 0.3); }
    const gx = this.gazeX.to(ex, 42, 1, dt), gy = this.gazeY.to(ey, 42, 1, dt), swirl = x.swirl > 0.8;
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const pupil = this.bone(`pupil${t}`); pupil.rotation.set(-gy, gx, 0); pupil.scale.setScalar(swirl ? 0.9 : 1); this.bone(`lid${t}`).rotation.x = clamp(x.lid + (k > 0 ? 0.18 * x.smug : 0), -0.12, 1) * 1.95;
      const b = this.bone(`brow${t}`), h = this.home.get(b.name)!; b.position.set(h.x, h.y + x.brow * 0.018 - Math.max(0, x.frown) * 0.016 + (k > 0 ? -0.012 : 0.03) * x.smug, h.z); b.rotation.z = k * x.frown * 0.5 - (k < 0 ? 0.22 * x.smug : 0);
      const e = this.bone(`swirl${t}`); e.scale.setScalar(swirl ? clamp(x.swirl, 1, 1.06) : 0.001); e.quaternion.setFromAxisAngle(axis.set(k * 0.118, -0.099, 0.988), -k * time * 9);
    }
    const mouth = this.bone("mouth"), open = Math.max(0, x.mouth); mouth.scale.set((0.45 + 0.55 * Math.min(1, open * 1.5)) * act.mix(1, 0.55, clamp(x.round, 0, 1)), Math.max(0.02, open * act.mix(1, 1.05, x.round)), 1); mouth.position.copy(this.home.get("mouth")!); if (open < 0.08) mouth.position.z -= 0.06;
  }

  private limbs(x: Shape, n: Now): void {
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const up = x[`up${t}`], front = x[`front${t}`], bend = x[`bend${t}`], across = act.smooth(0.8, 1.3, front); this.bone(`arm${t}`).rotation.set(0, -k * front, k * up, "YZX"); this.bone(`fore${t}`).rotation.set(0, -k * bend * across, k * bend * clamp(up * 3, -1, 1) * (1 - across));
      // The legs hang a little behind his way, and are drawn up at the top of a bounce.
      const leg = this.bone(`leg${t}`), h = this.home.get(leg.name)!, tuck = n.up > 0.05 ? x.tuck : 0; leg.position.set(h.x, h.y + 0.07 * Math.max(0, tuck), h.z); leg.rotation.set(-0.7 * Math.max(0, tuck) + 0.35 * Math.max(0, -tuck), 0, k * 0.25 * Math.max(0, tuck)); this.bone(`foot${t}`).rotation.x = 0.35 * tuck;
    }
  }

  /** Stars around him, and his curl, which is always a little late. */
  private extras(mode: string, dizzy: number, dt: number, time: number): void {
    const on = mode === "dizzy" && dizzy > 0.05; this.star.forEach((x, i) => { const k = x.to(on ? 1 : 0, 15, 0.4, dt), a = time * 4 + i * Math.PI, o = this.bone(`star${i}`); o.scale.setScalar(k < 0.02 ? 0.001 : k * 1.5); o.position.set(Math.sin(a) * 0.42, 0.98 + 0.03 * Math.sin(time * 6 + i), Math.cos(a) * 0.42); o.rotation.set(0, Math.sin(time * 2.4 + i) * 0.6, time * 1.6 * (i ? 1 : -1)); });
    const c = this.curl.to(0.05 * Math.sin(time * 7), 13, 0.25, dt); this.bone("curl").rotation.x = clamp(c, -0.7, 0.7);
  }

  /** The friend holds on to the bars and calls. When the cage is open, he hops out of the door, and dances there. */
  private keep(s: GameState, dt: number, time: number, eye: Vector3): void {
    const f = this.captive, p = rest(this.small); this.out = !freed(s) ? 0 : s.phase === "won" ? 1 : Math.min(1, this.out + dt / 0.7); let up = 0;
    if (this.out === 0) act.caged(p, time); else if (this.out < 1) act.fly(p, time, 0.6 - this.out * 1.4, 0); else up = act.dance(p, time, 0, this.manner.jump);
    toView(raftAt(s, this.raft), v); f.root.position.copy(v); f.root.position.y += f.middle * RAFT.size + up + Math.sin(Math.PI * this.out) * 0.35; f.root.position.z += act.smooth(0, 1, this.out) * 1.1; f.root.rotation.set(0, 0, 0);
    toView(s.monkey.pos, w); this.smallAlive.look(this.out < 1 ? w : eye); this.smallAlive.face(p, dt, time); this.smallFollow.to(p, dt, this.manner.pace); this.smallAlive.frame(f, dt); f.apply(this.smallFollow.now); f.root.scale.multiplyScalar(RAFT.size); f.root.updateMatrixWorld(true);
  }
}
