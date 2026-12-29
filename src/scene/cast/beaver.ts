/** The beaver, a big toy on his dam, and the small friend in his cage. It draws every `mode` of src/sim/rush/levels/beaver.ts. Dam, cage, keys and chips belong to `things`. */
import { Group, Vector3 } from "three";
import type { GameEvent, GameState } from "../../sim/types.ts";
import { toView, turn, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { CAGE } from "../things/cages.ts";
import { freed, raftAt, RAFT } from "../things/raft.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import { ACTS, newStance } from "./beaver-acts.ts";
import type { Figure } from "./figure.ts";
import type { Manner } from "./hero.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring } from "./spring.ts";

/** He is sewn like a monkey and drawn this much bigger: 2.2 times as high as the hero. */
const SIZE = 2.2, /** In the rush he is far ahead, so he is bigger still, and a little more when he runs ahead, or his face could not be read. */ FAR = 4.2;
/** Ground for one left and one right step together. Short legs under a long body. */
const STRIDE = 1.05;
/** He is heavy: all springs are a little slow. */
const PACE = 0.9;
/** Farther than this in one step of the rules, he did not walk: he hops there. */
const HOP = 0.3;
/** The rush: steps per second on his rolling log. */
const PADDLE = 2.1;
/** Seconds of the bow until he turns away from the cage. */
const OPENED = 0.85;
const NONE = newStance();
const v = new Vector3(), w = new Vector3();
const near = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));

export class Beaver {
  /** Place and size of the toy. The figure below it only bends and tips. */
  readonly root = new Group(); readonly figure: Figure; readonly captive: Figure; private kit: Kit;
  private goal = newPose(); private stance = newStance(); private follow = new Follower(); private alive = new Alive(0.55); private here = false; private teeth: number;
  private place = new Vector3(); private from = new Vector3(); private hopping = 1; private steps = 0; private hit = 9; private mode = "";
  private yaw = new Spring(); private pitch = new Spring(); private roll = new Spring(); private lift = new Spring(); private back = new Spring(); private belly = new Spring(); private fan = new Spring(); private elbows = new Spring(); private aside = new Spring(); private flap = Array.from({ length: 4 }, () => new Spring());
  private manner: Manner; private small = newPose(); private smallFollow = new Follower(); private smallAlive = new Alive(0.2); private free = 0;

  constructor(figure: Figure, captive: Figure, manner: Manner, kit: Kit) {
    this.figure = figure; this.captive = captive; this.manner = manner; this.kit = kit; this.teeth = figure.bone("teeth").position.y; figure.legStretch = 1.45;
    this.root.scale.setScalar(SIZE); this.root.add(figure.root); captive.bones.get("food")?.scale.setScalar(0.001); this.show(false);
  }
  private show(on: boolean): void { this.here = this.root.visible = this.captive.root.visible = on; }

  /** Whoever flies against his belly sinks in, and the belly throws him back. */
  event(e: GameEvent, _s?: GameState): void { if (e.type === "bossNo" && this.here) { this.hit = 0; this.belly.v += 150; this.pitch.v -= 2.4; this.follow.kick("headX", 6); this.follow.kick("handLx", 5); this.follow.kick("handRx", -5); this.follow.kick("handLy", 4); this.follow.kick("handRy", 4); } }

  frame({ state: s, dt, time, camera }: Frame): void {
    const b = s.boss; if (b?.id !== "beaver") { if (this.here) this.show(false); return; }
    const first = !this.here, f = this.figure, p = rest(this.goal), c = Object.assign(this.stance, NONE), { mode, modeTime: t } = b; if (first) this.show(true);

    toView(b.pos, v); const foe = s.rush?.foe; if (foe) this.root.scale.setScalar(FAR * (1 + 0.2 * act.smooth(11, 16, foe.lead))); if (foe) v.y = this.perch(foe.struck, mode, v.y, dt); if (first) { this.hopping = 1; this.alive.cut(); } else if (foe) this.steps += dt * PADDLE; else if (v.distanceTo(this.place) > HOP) { this.from.copy(this.root.position); this.hopping = 0; } else if (mode === "run") this.steps += Math.hypot(v.x - this.place.x, v.z - this.place.z) / STRIDE;
    this.place.copy(v); (ACTS[mode] ?? ACTS.show)(f, p, c, t, time, this.steps);
    if (mode === "dizzy") p.lid *= 0.4 + 0.6 * b.dizzy;
    this.hit += dt; if (this.hit < 0.4) { p.lid = -0.12; p.mouth = 0.9; p.brow = 1; p.frown = -0.5; }      // Oof!
    if (this.kit.reducedMotion && mode !== "slip") { c.roll *= 0.5; c.pitch *= 0.6; }

    // Where the rules put him elsewhere at once, he jumps there.
    if (this.hopping < 1) { this.hopping = Math.min(1, this.hopping + dt / 0.34); const k = this.hopping; v.lerpVectors(this.from, v, act.smooth(0, 1, k)); v.y += Math.sin(Math.PI * k) * 0.45; }
    this.root.position.copy(v); let want = turn(b.yaw) + (foe && mode === "gnaw" ? foe.look * 1.1 : 0);
    if (mode === "bow") { toView(t < OPENED ? this.cage(s) : s.monkey.pos, w); want = Math.atan2(w.x - v.x, w.z - v.z); }
    if (first) { this.yaw.set(want); this.follow.jump(p); } this.root.rotation.y = this.yaw.to(this.yaw.x + near(want - this.yaw.x), 9, 0.8, dt);
    f.root.position.set(0, f.middle + this.lift.to(c.lift, 16, 0.6, dt), -this.back.to(c.back, 10, 0.8, dt)); f.root.rotation.set(this.pitch.to(c.pitch, c.snap > 12 ? 15 : 10, 0.62, dt), c.turn, this.roll.to(c.roll, 13, 0.6, dt), "YXZ"); this.root.updateMatrixWorld(true);

    const sees = mode === "show" || mode === "laugh" || (mode === "bow" && t > OPENED); this.alive.most = 0.7; this.alive.look(sees ? toView(s.monkey.pos, w) : null);
    this.alive.face(p, dt, time); this.follow.to(p, dt, PACE); this.alive.frame(f, dt);
    if (mode === "dizzy") { f.gaze.eyeX = Math.cos(time * 7) * 0.4 * b.dizzy; f.gaze.eyeY = Math.sin(time * 7) * 0.3 * b.dizzy; }
    this.lay("L", dt); this.lay("R", dt); f.apply(this.follow.now); this.soft(dt); this.spill(mode); this.keep(s, dt, time, camera.position); this.mode = mode;
  }

  /** The floor of the cage. Its door looks to heading 180 degrees. */
  private cage(s: GameState): { x: number; y: number; z: number } { if (s.rush) return raftAt(s, this.raft); const c = s.level.arena!.center; return { x: c.x + CAGE.x, y: CAGE.y, z: c.z + CAGE.z }; }

  private raft = { x: 0, y: 0, z: 0 }; private up = 0;
  /** The rush: how high he stands. On his log, higher while he bites at a vine, and in the water after a hit. */
  private perch(struck: number, mode: string, stand: number, dt: number): number { this.up += ((mode === "gnaw" ? -0.3 : 0) - this.up) * (1 - Math.exp(-9 * dt)); return mode === "bow" ? 0.28 : struck < 0 ? stand + this.up : act.mix(stand, 0.05, act.smooth(0.12, 0.5, struck)) + Math.sin(Math.PI * act.smooth(0, 0.5, struck)) * 0.9; }

  /** The paws turn to their new way, never at once. */
  private lay(t: "L" | "R", dt: number): void { const way = this.stance[`palm${t}`], p = this.figure.palms[t], k = 1 - Math.exp(-16 * dt); p.power += ((way ? 1 : 0) - p.power) * k; if (way) { p.fingers.lerp(v.set(...way[0]).normalize(), k); p.back.lerp(v.set(...way[1]).normalize(), k); } }

  /** What the monkeys do not have: a tail of four joints, each later than the one before, the belly and the teeth. */
  private soft(dt: number): void {
    const f = this.figure, c = this.stance, aside = this.aside.to(c.aside, 8, 0.5, dt); let lift = c.tail;
    for (let i = 0; i < 4; i++) { const before = lift; lift = this.flap[i].to(lift, c.snap * (1.5 - i * 0.12), 0.5, dt); f.bone(`flap${i}`).rotation.set(i ? lift * 0.16 + c.bend * 0.28 + (lift - before) * 0.35 : lift * 0.62, aside * 0.3, 0); }
    f.bone("flap0").scale.setScalar(1 + this.fan.to(c.fan, 12, 0.45, dt)); f.elbows = this.elbows.to(c.elbows, 12, 0.8, dt);
    const dent = Math.max(-0.05, Math.min(0.19, this.belly.to(c.belly, 22, 0.20, dt) * 0.034)), belly = f.bone("belly"), teeth = f.bone("teeth"); belly.position.z = 0.15 - dent; belly.scale.set(1 + dent * 0.8, 1 + dent * 0.8, 1); teeth.rotation.x = c.teeth * 0.10; teeth.position.y = this.teeth + c.teeth * 0.006;
  }

  /** A puff of cotton when he falls. */
  private spill(mode: string): void {
    const { x, y, z } = this.root.position;
    if (mode === "dizzy" && this.mode === "slip") this.kit.burst("cotton", { x, y: y + 0.5, z: -z }, 12);
  }

  /** The friend holds on to the bars and calls. When the cage is open, he hops out of the door, and dances there. */
  private keep(s: GameState, dt: number, time: number, eye: Vector3): void {
    const f = this.captive, p = rest(this.small), rush = !!s.rush, locked = rush ? !freed(s) : s.boss!.parts.find((x) => x.id === "tiny")?.on ?? false; let up = 0;
    this.free = locked || (!rush && s.boss!.modeTime < OPENED) ? 0 : Math.min(1, this.free + dt / 0.7); if (s.phase === "won") this.free = 1;
    if (this.free === 0) act.caged(p, time);
    else if (this.free < 1) act.fly(p, time, 0.6 - this.free * 1.4, 0); else up = act.dance(p, time, 0, this.manner.jump);
    toView(this.cage(s), v); f.root.position.copy(v); f.root.position.y += f.middle + up + Math.sin(Math.PI * this.free) * 0.35; f.root.position.z += act.smooth(0, 1, this.free) * 0.75; f.root.position.y -= act.smooth(0.5, 1, this.free) * 0.14;      // down onto the log before the door
    f.root.rotation.set(0, 0, 0); if (rush) f.root.position.y += (RAFT.size - 1) * f.middle;
    toView(s.monkey.pos, w); this.smallAlive.look(this.free < 1 ? w : eye); this.smallAlive.face(p, dt, time); this.smallFollow.to(p, dt, this.manner.pace); this.smallAlive.frame(f, dt); f.apply(this.smallFollow.now); if (rush) { f.root.scale.multiplyScalar(RAFT.size); f.root.updateMatrixWorld(true); }
  }
}
