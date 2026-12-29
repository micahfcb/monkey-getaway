/** The monkey that the player moves. It reads the state of the rules, picks an act, and adds weight: late sway, overshoot, stretch and settling. */
import { Matrix4, Quaternion, Vector3 } from "three";
import type { GameEvent, GameState, Vec3 } from "../../sim/types.ts";
import { toView, type Kit } from "../kit.ts";
import { bendOf, heightAt } from "../../sim/rush/shape.ts";
import { thrownAt } from "../../sim/rush/ocean.ts";
import type { Frame } from "../parts.ts";
import * as act from "./acts.ts";
import { ride } from "./riding.ts";
import { mount } from "../../sim/rush/gadgets.ts";
import { Alive } from "./alive.ts";
import { surf } from "./sea-acts.ts";
import type { Figure } from "./figure.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring, Spring3 } from "./spring.ts";

/** How each monkey moves: pace of all springs, softness of the body on the vine (1 is firm), size of its jumps. */
export type Manner = { pace: number; firm: number; jump: number };
/** The banana is a little too big for him, so that the player sees it from behind. */
const BANANA = 1.35;
const UP = new Vector3(0, 1, 0);
const v = new Vector3(), w = new Vector3(), fwd = new Vector3(), left = new Vector3(), up = new Vector3(), m = new Matrix4(), q = new Quaternion();
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export class Hero {
  readonly figure: Figure; private kit: Kit; private manner: Manner;
  private goal = newPose(); private follow = new Follower(); private alive = new Alive(0.3);
  /** The rush: he went by himself in the last picture. */
  private went = false;
  /** Has he reached his friends on the land? Behind a boss he never does, so there he hangs on: on this vine, for so many seconds. */
  private ashore = false; private perch: Vector3 | null = null; private perched = 0;
  private hung = false; private started = false; private body = new Vector3(); private slip = new Spring3(); private hang = new Spring3(); private lean = new Spring3(); private grip = new Spring(); private squeeze = new Spring();
  private bumped = 9; private wet = 0; private shaking = 0; private sinceGrab = 9; private peekIn = 7; private peeking = 0; private glance = 0; private drops = 0; private facing = new Quaternion(); private landing = new Vector3(); private speed = new Vector3(); private last = new Vector3();
  constructor(figure: Figure, kit: Kit, manner: Manner) { this.figure = figure; this.kit = kit; this.manner = manner; }

  middle(out: Vector3): Vector3 { return out.copy(this.body); }

  event(e: GameEvent, s: GameState): void {
    const p = this.follow, soft = 1 / this.manner.firm;
    if (e.type === "grab") { this.sinceGrab = 0; this.peekIn = 5; this.squeeze.v = 26; p.kick("long", 3.2 * soft); p.kick("footLz", 2.2); p.kick("footRz", 2.6); p.kick("headX", 3); p.kick("ears", 6); p.kick("shrugL", 4); }
    else if (e.type === "bump" || e.type === "wall") {
      // A ball bouncing off a strong belly gets a squash, never a fall.
      if (!s.rush?.free) this.bumped = 0;
      p.kick("long", -5);
    }
    else if (e.type === "splash") { this.wet = 1; }
    else if (e.type === "restart") { this.shaking = 1; this.started = this.ashore = false; this.perch = null; }
    else if (e.type === "catch") p.kick("long", -4);
    else if (e.type === "arrive") { this.ashore = true; const { x, z } = s.level.goal; this.landing.set(x, this.kit.height(x, z), -z); }
  }

  frame({ state: s, dt, time }: Frame, queenSeat: (out: Vector3) => Vector3): void {
    const { monkey: k, phase, rush } = s, goes = !!rush?.free, f = this.figure, p = rest(this.goal), { pace, firm } = this.manner, duck = goes && rush.hero?.id === "baby" && rush.move === "swing", onVine = !duck && k.vine !== null && phase !== "fly" && phase !== "caught" && phase !== "splash", calm = this.kit.reducedMotion;
    fwd.set(Math.sin(k.heading), 0, -Math.cos(k.heading)); left.crossVectors(UP, fwd);
    this.sinceGrab += dt; this.bumped += dt; this.grip.to(onVine ? 1 : 0, 60, 1, dt);
    let turnUp = UP, height = 0, long = 0, hangs = false;

    const riding = goes && mount(s.level.course?.gadgets, rush);
    if ((riding && riding !== "storm") || (duck && !riding)) {
      this.holdAhead = 0;
      if (riding === "whale") act.swim(p, time, 2);
      else ride(p, time, clamp(rush.slip / 10, -1, 1), rush.move === "slide");
      if (k.eating > 0) act.eat(p, time, k.eating, 1);
    } else if (onVine) {
      const vine = s.level.vines.find((x) => x.id === k.vine)!; toView(k.pos, v); toView(vine.anchor, w); f.holdL.at.copy(v); f.holdL.up.copy(w).sub(v).normalize();
      // The body hangs in line with the vine, but later than the vine.
      up.copy(f.holdL.up).negate(); if (!this.started || !this.hung) { if (!this.started) this.hang.set(up); else { this.hang.x.copy(this.body).sub(v).normalize(); this.hang.v.set(0, 0, 0).addScaledVector(toView(k.vel as Vec3, w), 0.5); } }
      const quick = phase === "swing" ? 17 : phase === "pull" ? 13 : 8.5 * firm; this.hang.to(up, quick, phase === "hang" || phase === "ready" ? 0.32 : 0.62, dt); this.hang.x.normalize();
      const back = this.hang.x; f.under(v, back, left, this.follow.now.long, w);
      turnUp = up.copy(back).negate().multiplyScalar(0.75).addScaledVector(UP, 0.25).addScaledVector(left, -0.15).normalize();
      const forward = clamp(-(this.hang.v.dot(fwd)) * 0.5, -1, 1), aside = clamp(this.hang.v.dot(left) * 0.4, -1, 1);
      if (goes && rush.move === "slide") act.slide(p, time); else if (phase === "swing") act.swing(p, time, clamp(k.swing / (goes ? 0.42 : 0.8), -1.2, 1)); else act.hang(p, time, forward, aside);
      if (k.eating > 0) act.eat(p, time, k.eating, 1); else act.idleHand(p, time, forward);
      if (phase === "bossWon" || phase === "won") act.cheer(p, time);
    } else if (phase === "caught") {
      const t = s.phaseTime; queenSeat(w); act.carried(p, time, t); const blend = act.smooth(0.30, 0.52, t); toView(k.pos, v); w.lerpVectors(v, w, blend); if (t < 0.38) act.tumble(p, time, 0);
      turnUp = up.set(0, 1, 0);
    } else if (phase === "splash") {
      const t = s.phaseTime, dip = Math.exp(-t * 4.5) * Math.cos(t * 9); toView(k.pos, w); w.y = 0.02 - 0.75 * Math.max(0, dip) + 0.07 * Math.sin(t * 5); act.swim(p, time, t); this.wet = 1;
    } else if (phase === "won" && !this.ashore) {
      // The boss is beaten, and the rules have stopped him between two vines: he flies on to the next one, hangs there and cheers.
      if (!this.perch) { this.perched = 0; this.perch = this.perchAt(s); } this.perched += dt; const a = act.smooth(0, 0.5, this.perched); toView(k.pos, w);
      f.under(this.perch, up.set(0, -1, 0), left, this.follow.now.long, v); w.lerp(v, a); w.y += Math.sin(Math.PI * a) * 0.35; f.holdL.at.copy(this.perch); f.holdL.up.set(0, 1, 0); hangs = a > 0.7; if (hangs) this.grip.to(1, 60, 1, dt);
      if (a < 1) act.fly(p, time, 0.5 - a, a); else act.hang(p, time, 0, 0); act.cheer(p, time);
    } else if (phase === "arrive" || phase === "won" || phase === "bossWon") {
      // A hop down to his friends, and then the banana dance.
      const t = phase === "arrive" ? s.phaseTime : 9, a = act.smooth(0, 0.55, t), ground = this.landing; toView(k.pos, v); w.lerpVectors(v, ground, a); w.y += Math.sin(Math.PI * a) * 0.5 + f.middle * a;
      if (a < 1) act.fly(p, time, 0.4 - a * 1.4, 0); else height = act.dance(p, time, 0, this.manner.jump); if (a >= 1) p.long = Math.min(p.long, 0.9 + (t - 0.55) * 1.2);
      // Turn through an arc. Blending opposite vectors snapped halfway through.
      const turn = k.heading + (Math.PI - k.heading) * act.smooth(0.55, 1.1, t);
      fwd.set(Math.sin(turn), 0, -Math.cos(turn));
    } else {
      toView(k.pos, w); const rise = clamp(k.vel.y / 5, -1.2, 1.2), next = this.nextVine(s), hit = goes ? false : this.bumped < 1.4;
      // Most obstacles sit halfway between vines. Keep the tuck visible
      // through that gap, with the free hand low and the knees pulled up.
      if (goes && rush.move === "slide") act.slide(p, time);
      else long = act.fly(p, time, rise, next.near);
      if (k.eating > 0) act.eat(p, time, k.eating, 1);
      act.flyHand(p, k.eating > 0);
      turnUp = up.copy(UP).multiplyScalar(0.86).addScaledVector(fwd, 0.16 + 0.22 * long).addScaledVector(left, 0.52 * long).normalize();
      if (!goes && (hit || (s.aim.targetVine === null && k.vel.y < -4.5 && !next.near))) act.tumble(p, time, 1);
      if (next.near > 0 && !hit) { f.holdL.at.copy(next.at).addScaledVector(left, 0.30 * (1 - next.near));      // beside his head, so that the arm shows from behind
        f.holdL.up.set(0, 1, 0); }
    }

    if (goes && rush.high?.on === "wave" && rush.z < rush.high.to + 0.6) { surf(p, time, clamp(rush.slip / 10, -1, 1), rush.move === "leap" ? Math.sin(Math.min(1, rush.since / 0.74) * Math.PI) : 0); turnUp = UP; }
    if (goes) {
      // In the rush his body is where the rules have it, in every picture, and never a spring behind: so he answers the thumb at once. The weight is in his pose and in how he leans.
      const z = -rush.z, x = rush.side + bendOf(rush.z) + 0.2; w.set(x, heightAt(rush.z) + rush.up, z); turnUp = up.copy(turnUp === UP ? UP : up).addScaledVector(left, clamp(-rush.slip * 0.045, -0.55, 0.55)).normalize();
    }
    // Nothing jumps when the rules change from hand to body: the old place slides into the new one, a little too far, and back.
    if (!this.started || w.distanceToSquared(this.body) > 12) { this.slip.set(v.set(0, 0, 0)); this.lean.set(turnUp); this.alive.cut(); }
    else if (goes) { if (!this.went) { this.slip.x.copy(this.body).sub(w).clampLength(0, 1.6); this.slip.v.set(0, 0, 0); } }
    else if (onVine !== this.hung) { v.copy(this.body).addScaledVector(this.speed, dt).sub(w).clampLength(0, 1.3); this.slip.x.copy(v); if (onVine) this.slip.v.copy(this.speed).multiplyScalar(0.55); else if (phase === "fly") this.slip.v.copy(this.speed).sub(toView(k.vel as Vec3, v)); }      // the rules change his speed at once, his body does not
    this.slip.to(v.set(0, 0, 0), 13 * pace, goes ? 1 : onVine ? 0.42 : 0.9, dt); this.hung = onVine; this.went = goes; const first = !this.started; this.started = true;
    this.body.copy(w).add(this.slip.x); if (dt > 0) { this.speed.copy(this.body).sub(this.last).divideScalar(dt).clampLength(0, 12); this.last.copy(this.body); } this.body.y += height;

    this.wetness(dt, p, time, s); this.idle(p, dt, time, s, onVine);
    this.alive.face(p, dt, time); if (first) this.follow.jump(p); this.follow.to(p, dt, phase === "fly" ? pace * 1.6 : phase === "swing" ? pace * 1.25 : pace); f.legStretch = 1.12 + 0.22 * long;
    this.lean.to(turnUp, phase === "fly" ? 18 : 14, 0.6, dt); up.copy(this.lean.x).normalize();
    v.copy(fwd).addScaledVector(up, -fwd.dot(up)).normalize(); left.crossVectors(up, v); m.makeBasis(left, up, v); q.setFromRotationMatrix(m); const root = f.root;
    root.position.copy(this.body);
    // Smooth only the base pose. Feeding a somersault back into the next
    // frame multiplies the number of turns by the frame rate.
    this.facing.slerp(q, first || dt === 0 ? 1 : 1 - Math.exp(-26 * dt));
    root.quaternion.copy(this.facing);
    // Over the trees he turns two somersaults.
    const flight = rush?.free ? Math.max(rush.fling, thrownAt(rush.high, rush.z)) : -1; if (flight > 0.2 && !calm) root.quaternion.multiply(q.setFromAxisAngle(v.set(1, 0, 0), act.smooth(0.2, 0.78, flight) * Math.PI * 4));
    if (this.bumped < 0.56 && !onVine && !calm && !goes) {
      const spin = act.smooth(0, 0.56, this.bumped) * Math.PI * 2;
      root.quaternion.multiply(q.setFromAxisAngle(v.set(1, 0, 0), -spin));
    }
    f.holdL.power = clamp(onVine || hangs ? Math.max(this.grip.x, 0.55 + this.sinceGrab * 8) : goes ? this.holdAhead : 0, 0, 1); f.wet.value = this.wet; f.squeeze = this.squeeze.to(0.45 * f.holdL.power, 22, 0.35, dt);
    this.food(k.eating, dt);
    this.gaze(s, onVine, time); this.alive.frame(f, dt); f.apply(this.follow.now);
  }

  /** Where his hand ends up when a boss is beaten between two vines: on the next one ahead, best on his own path. In renderer axes. */
  private perchAt(s: GameState): Vector3 {
    const { pos } = s.monkey; let best = 9, to: Vec3 = { x: pos.x, y: pos.y + 0.75, z: pos.z };
    for (const x of s.level.vines) { const dx = Math.abs(x.anchor.x - pos.x), dz = x.anchor.z - pos.z, far = dz + dx * 1.5; if (dz < 0.3 || far > best || x.way === "sky" || s.down?.[x.id]) continue; best = far; to = { x: x.anchor.x, y: x.anchor.y - x.length, z: x.anchor.z }; }
    return toView(to, new Vector3());
  }
  private holdAhead = 0; private near = { near: 0, at: new Vector3() };
  /** The vine that he is about to reach. The hand goes to it before he hangs. */
  private nextVine(s: GameState): { near: number; at: Vector3 } {
    const { pos, vel } = s.monkey; let best = 1.9; this.near.near = this.holdAhead = 0; if (s.rush && (s.rush.up - s.rush.lift > 0.4 || s.rush.high?.on === "wave")) return this.near;
    for (const x of s.level.vines) {
      const dx = x.anchor.x - pos.x, dz = x.anchor.z - pos.z, d = Math.hypot(dx, dz); if (d > best || dx * vel.x + dz * vel.z < 0) continue; const low = x.anchor.y - x.length - 0.35; if (pos.y + 1.1 < low) continue;
      best = d; toView({ x: x.anchor.x, y: clamp(pos.y + 1.0, low + 0.1, x.anchor.y - 0.8), z: x.anchor.z }, this.near.at); this.near.near = clamp((1.9 - d) / 0.9, 0, 1); this.holdAhead = clamp((1.15 - d) / 0.6, 0, 0.8);
    }
    return this.near;
  }

  private wetness(dt: number, p: typeof this.goal, time: number, s: GameState): void {
    if (s.phase !== "splash" && this.wet > 0) this.wet = Math.max(0, this.wet - dt / 4.5);
    if (this.shaking > 0) { this.shaking = Math.max(0, this.shaking - dt / 1.1); if (this.wet > 0) { act.shakeOff(p, time, act.smooth(0, 0.35, this.shaking) * (this.kit.reducedMotion ? 0.35 : 1)); this.drops -= dt; if (this.drops <= 0) { this.drops = 0.12; this.kit.burst("drop", { x: this.body.x, y: this.body.y, z: -this.body.z }, 5); } } }
  }

  /** Small personal acts while nothing happens: he looks back at the player, or swings his legs. */
  private idle(p: typeof this.goal, dt: number, time: number, s: GameState, onVine: boolean): void {
    const quiet = onVine && (s.phase === "hang" || s.phase === "ready") && this.sinceGrab > 2 && s.monkey.eating <= 0;
    if (!quiet) { this.peekIn = Math.max(this.peekIn, 3); this.peeking = Math.max(0, this.peeking - dt * 4); } else { this.peekIn -= dt; if (this.peekIn < 0) { this.peekIn = 8 + 4 * Math.abs(Math.sin(time * 3.7)); this.glance = 1.9; } }
    this.glance -= dt; const want = quiet && this.glance > 0 ? 1 : 0; this.peeking += (want - this.peeking) * Math.min(1, dt * 6); if (this.peeking > 0.01) act.peek(p, this.peeking);
    this.alive.most = this.peeking > 0.3 ? 1.5 : 1.0;
  }

  private gaze(s: GameState, onVine: boolean, time: number): void {
    const look = this.alive;
    if (s.phase === "caught") { toView(s.queen.pos, v); v.y += 0.8; look.look(v); return; }
    if (s.phase === "splash" || s.phase === "arrive" || s.phase === "won") { look.look(null); return; }
    if (this.peeking > 0.3) { v.copy(this.eye); look.look(v); return; }
    // A danger that shows its sign close by comes first. Else his next vine, and between two looks the queen.
    let best = 7, seen = false; for (const h of s.hazards) if (h.phase === "sign" || h.phase === "active") { const d = Math.hypot(h.pos.x - s.monkey.pos.x, h.pos.z - s.monkey.pos.z); if (d < best) { best = d; toView(h.pos, v); v.y += 0.5; seen = true; } }
    if (seen) { look.look(v); return; }
    const on = s.level.vines.find((x) => x.id === s.monkey.vine), id = s.hint ?? on?.next[0] ?? null, to = s.level.vines.find((x) => x.id === id);
    if (onVine && !s.rush && Math.sin(time * 0.62) > 0.86) { toView(s.queen.pos, v); look.look(v); return; }
    if (to) { toView(to.anchor, v); v.y -= to.length * 0.85; look.look(v); } else look.look(null);
  }
  /** Where the player's eye is. The scene tells it in every frame. */
  readonly eye = new Vector3();

  /** Banana in the free hand while he eats, in three bites. */
  private food(eating: number, dt: number): void {
    this.figure.fist += ((eating > 0 ? 1 : 0) - this.figure.fist) * (1 - Math.exp(-13 * dt)); const f = this.figure, eaten = (1 - eating) * 3; const show = (n: string, on: boolean, size = 1) => f.bones.get(n)?.scale.setScalar(on ? size : 0.001);
    show("food", eating > 0, BANANA); for (let i = 0; i < 3; i++) show(`bite${i}`, eating > 0 && eaten < 2 - i + 0.42);
  }
}
