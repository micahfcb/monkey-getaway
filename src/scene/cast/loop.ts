/**
 * Lu the loop, his prisoner, and the small things that belong to him: the butterfly, the stars and the stitched ghost. He draws every `mode` of
 * src/sim/bosses/loop.ts and of src/sim/rush/levels/loop.ts, and he is also the guest who rolls over a bridge of the rivers. Cage, marks and peels belong to `things`.
 *
 * root: his place and heading
 *   body: leans and sways over his lowest point
 *     wheel: turns. The twelve bones of the ring, the face, the arms and the curtain ride on it
 *   free: butterfly, stars and ghost, which do not lean with him
 */
import { Bone, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type MeshLambertMaterial } from "three";
import type { GameEvent, GameState, Vec3 } from "../../sim/types.ts";
import { cageOfLu, LU, luAt, type LuPose } from "../../sim/rush/levels/loop.ts";
import type { Run } from "../../sim/rush/run.ts";
import { throwsShade, toView, turn, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { CAGE_LU } from "../things/cages.ts";
import { RAFT } from "../things/raft.ts";
import * as act from "./acts.ts";
import { Alive } from "./alive.ts";
import { sewn, type Figure } from "./figure.ts";
import type { Pattern } from "./files.ts";
import type { Manner } from "./hero.ts";
import { ACTS, FEEL, newShape } from "./loop-acts.ts";
import { Follower, newPose, rest } from "./pose.ts";
import { Spring, Springs } from "./spring.ts";

/** He is sewn this much smaller, like art/cast/loop.py says. OUT: his outside in the rules. */
const SIZE = 5, OUT = 3.2;
/** In the rush he is farther away, so his face is so much bigger: it must be read on a small tablet. */
const HEAD = 1.4;
/** Height of the middle of the toy over its lowest point, and how many bones the ring has. */
const MIDDLE = 0.64, RINGS = 12;
/** The curtain: how far from the middle its four rings are as they were sewn, and where they are when it is hidden inside the stuffing and when it is shut. */
const SEWN = [0.465, 0.395, 0.315, 0.225], HIDDEN = [0.525, 0.535, 0.54, 0.545], SHUT = [0.41, 0.28, 0.145, 0.008];
/** Modes in which he turns as the rules say. In all others he comes to rest with his face up. */
const TURNS = new Set(["turn", "slip", "roll", "ride"]);
/** The bow: when the friend jumps out of the cage, when he lands on the curtain, and when he is down. */
const JUMP = 0.4, LAND = 0.85, DOWN = 1.55;
/** Farther away nobody sees him or the friend in his cage. */
const SEEN = 60;
const v = new Vector3(), w = new Vector3();
const near = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** What he does now, no matter who asks for it: the boss fight or the road over the bridge. */
type Role = { mode: string; t: number; pos: Vec3; yaw: number; open: number; dizzy: number; stage: number; size: number; spin: number; /** Only in the rush. */ rush: LuPose | null };

export class Loop {
  readonly root = new Group(); readonly captive: Figure; private body = new Group(); private free = new Group(); private kit: Kit; private material: MeshLambertMaterial; private skeleton: Skeleton; private bones = new Map<string, Bone>(); private home = new Map<string, Vector3>();
  private near: SkinnedMesh; private far: SkinnedMesh;
  private goal = newShape(); private shape = new Springs(FEEL); private ring = Array.from({ length: RINGS }, () => new Spring()); private hem = Array.from({ length: 4 }, () => new Spring()); private push = Array.from({ length: 4 }, () => new Spring()); private yaw = new Spring();
  /** How far the wheel has turned, its speed, and to which side it rolls. */
  private size = 1; private angle = 0; private speed = 0; private side = 1; private spin = 0; private place = new Vector3(); private here = false; private mode = ""; private since = 9; private splash = 0; /** The rush: how high he is over the place that the rules give him. After a hop he falls, he does not jump there. */ private high = 0;
  private blink = 2; private gazeX = new Spring(); private gazeY = new Spring(); private nod = new Spring(); private shake = new Spring();
  private wing = 0; private dazed = 9; private star = [new Spring(), new Spring()]; private hint = new Spring(); private flown = new Vector3();
  private manner: Manner; private small = newPose(); private smallFollow = new Follower(); private smallAlive = new Alive(0.2); private out = 0; private role: Role = { mode: "", t: 0, pos: { x: 0, y: 0, z: 0 }, yaw: 0, open: 1, dizzy: 0, stage: 1, size: 1, spin: 0, rush: null };

  constructor(pattern: Pattern, captive: Figure, manner: Manner, kit: Kit, fibre: number) {
    this.captive = captive; this.manner = manner; this.kit = kit; captive.bones.get("food")?.scale.setScalar(0.001);
    const list = pattern.joints.map((j) => { const b = new Bone(), p = j.parent < 0 ? [0, 0, 0] : pattern.joints[j.parent].pos; b.name = j.name; b.position.set(j.pos[0] - p[0], j.pos[1] - p[1], j.pos[2] - p[2]); this.bones.set(j.name, b); this.home.set(j.name, b.position.clone()); return b; });
    pattern.joints.forEach((j, i) => (j.parent >= 0 ? list[j.parent] : j.name === "wheel" ? this.body : this.free).add(list[i]));
    this.skeleton = new Skeleton(list, pattern.joints.map((j) => new Matrix4().makeTranslation(-j.pos[0], -j.pos[1], -j.pos[2]))); this.material = sewn(pattern, 1.1, fibre);
    const mesh = (g: Pattern["near"]) => { const x = new SkinnedMesh(g, this.material); x.bind(this.skeleton, new Matrix4()); x.frustumCulled = false; this.root.add(x); return x; };
    this.root.add(this.body, this.free); this.near = mesh(pattern.near); this.far = mesh(pattern.far); this.far.visible = false; throwsShade(this.root, true); this.show(false);
  }
  dispose(): void { this.material.dispose(); this.skeleton.dispose(); }
  private show(on: boolean): void { this.here = this.root.visible = on; }
  private bone(name: string): Bone { return this.bones.get(name)!; }

  /** Whoever flies against the curtain makes it swing. */
  event(e: GameEvent, s: GameState): void {
    if (!this.here || e.type !== "bossNo") return;
    toView(s.monkey.pos, v); this.root.worldToLocal(v); this.bump(v.z > 0 ? -1 : 1); this.shape.kick("mouth", 9);
  }
  private bump(way: number): void { this.push.forEach((p, i) => { p.v += way * (3 + i * 3.2); }); this.shape.kick("lean", way * 1.6); }

  frame(f: Frame): void {
    const { state: s, dt, time, camera } = f, r = this.roleOf(s);
    if (!r) { if (this.here) this.show(false); this.keep(f, false); return; }
    const first = !this.here || r.size !== this.size, goal = Object.assign(this.goal, REST), calm = this.kit.reducedMotion ? 0.45 : 1; if (first) this.show(true); if (r.mode !== this.mode) { this.since = 0; this.begin(r); } this.since += dt; this.mode = r.mode;
    (ACTS[r.mode] ?? ACTS.still)(goal, r.t, time, r.stage, r.dizzy); goal.lean *= r.mode === "bow" ? 1 : calm; goal.sway *= calm; goal.twist *= calm; goal.shut = Math.max(goal.shut, 1 - r.open);
    if (r.rush) this.perform(r, r.rush, goal);
    // In the middle of the ring the cage hangs right above him: he keeps his arms before him while he turns.
    if (s.boss && !r.rush && TURNS.has(r.mode) && this.nearCage(s, r)) goal.frontL = goal.frontR = 0.8;
    // Awake eyes: he blinks now and then.
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + ((Math.sin(time * 77) + 1) / 2) * 3; if (this.blink < 0.13) goal.lid = 1;
    if (first) { this.shape.jump(goal); for (const h of this.hem) h.set(goal.shut); } const x = this.shape.to(goal, dt);

    this.size = r.size; this.root.scale.setScalar(SIZE * r.size); toView(r.pos, v); if (r.rush) v.y += first || r.mode === "still" ? (this.high = r.rush.hop) : (this.high += (r.rush.hop - this.high) * (1 - Math.exp(-14 * dt))); this.roll(r, v, first, dt); this.root.position.copy(v); this.place.copy(v);
    const want = r.mode === "bow" && (!r.rush || r.t < DOWN) ? this.fromCage(s, r) : turn(r.yaw); if (first) this.yaw.set(want); this.root.rotation.y = this.yaw.to(this.yaw.x + near(want - this.yaw.x), r.mode === "bow" ? 13 : 8, 0.75, dt) + x.twist; this.body.rotation.set(x.lean, 0, x.sway);
    const away = camera.position.distanceTo(v); this.near.visible = away < 30; this.far.visible = !this.near.visible && away < SEEN;
    this.bend(x, dt); this.curtain(x.shut, x.grow, dt); this.face(x, r, s, dt, time); this.arms(x); this.root.updateMatrixWorld(true);
    this.wet(r, dt); this.extras(s, r, dt, time); this.keep(f, r.size === 1 || !!r.rush);
  }

  /** The boss himself, or the guest on a bridge. While he waits at home on his bank, he looks at whoever comes. */
  private roleOf(s: GameState): Role | null {
    const b = s.boss, r = this.role;
    // In the rush he looks at the player, and to the middle of the river while he rolls along beside it. After a hit he spins like a coin.
    if (b?.id === "loop" && s.rush) { const rush = luAt(s as Run), { side, struck } = s.rush.foe!; return Object.assign(r, { mode: b.mode, t: b.modeTime, pos: b.pos, yaw: b.mode === "roll" ? (side < 0 ? 1 : -1) * Math.PI / 2 : b.yaw + (struck >= 0 ? 4 * Math.PI * act.smooth(0.45, 1.3, struck) : 0), open: b.open ?? 1, dizzy: b.dizzy, stage: 1, size: LU.out / OUT, spin: b.spin ?? 0, rush }); }
    r.rush = null; if (b?.id === "loop") return Object.assign(r, { mode: b.mode, t: b.modeTime, pos: b.pos, yaw: b.yaw, open: b.open ?? 1, dizzy: b.dizzy, stage: b.stage, size: 1, spin: b.spin ?? 0 });
    if (b || s.phase === "bossWon") return null;
    const spec = s.level.hazards.find((h) => h.guest === "loop"), h = spec && s.hazards.find((q) => q.id === spec.id); if (!spec || !h) return null;
    const size = spec.radius / OUT, along = Math.atan2(spec.to.x - spec.from.x, spec.to.z - spec.from.z), left = along - Math.PI / 2, right = along + Math.PI / 2, me = Math.atan2(s.monkey.pos.x - h.pos.x, s.monkey.pos.z - h.pos.z), dizzy = h.dizzy ?? 0;
    const step = this.here && this.size === size ? Math.hypot(h.pos.x - this.place.x, -h.pos.z - this.place.z) : 0;
    return Object.assign(r, { mode: h.phase === "slipped" ? "slip" : dizzy > 0.25 ? "dizzy" : h.phase === "active" ? "roll" : h.phase === "sign" ? "wind" : "still", t: h.phaseTime, pos: h.pos, yaw: Math.cos(me - left) > Math.cos(me - right) ? left : right, open: 1, dizzy, stage: 1, size, spin: r.spin + (step < 2 ? step / spec.radius : 0) });
  }

  /** The rush: he jumps, or sits in the water like in a bath, and in both he shows how much he likes it. */
  private perform(r: Role, { hop }: LuPose, x: Record<keyof typeof FEEL, number>): void {
    // Open is quite open, and shut is quite shut, so that nobody has to guess.
    if (r.mode !== "bow") x.shut = 1 - r.open;
    if (r.mode === "bow") { x.frown = -0.8; x.lid = 0.05; x.mouth = 0.6; return; }
    // What the butterfly does to him must be seen from far away.
    if (r.mode === "wobble") { x.sway *= 1.7; x.lean *= 1.3; x.mouth = 0.8; x.round = 0.9; x.swirl = 1; return; }
    if (r.mode !== "still") return; const up = clamp(hop / LU.hop, 0, 1), low = clamp(-hop / LU.sink, 0, 1);
    if (low > 0.02) { x.upL = x.upR = act.mix(x.upL, 0.9, low); x.frontL = x.frontR = act.mix(0.35, 0.2, low); x.lid = act.mix(0.16, 0.5, low); x.frown = act.mix(0.35, -0.8, low); x.brow = 0.8 * low; x.mouth = 0.35 * low; x.cheeks = 0.4 * low; x.sway *= 1 - 0.6 * low; }
    else if (up > 0.02) { x.tall = act.mix(-0.055, 0.05, act.smooth(0, 0.5, up)); x.upL = x.upR = act.mix(-0.6, 0.9, up); x.frown = -0.1; x.brow = 0.6; x.mouth = 0.5 * up; x.lid = 0.05; }
  }

  private begin(r: Role): void {
    const at = { x: r.pos.x, y: r.pos.y + OUT * r.size, z: r.pos.z };
    if (r.mode === "turn" || r.mode === "slip") { this.kit.burst("spark", at, 10); this.shape.kick("tall", 1.2); } else if (r.mode === "dizzy") this.kit.burst("petal", at, 16); else if (r.mode === "wobble" && r.rush) { this.kit.burst("petal", at, 12); this.kit.burst("cotton", at, 8); this.shape.kick("sway", 3); }
  }

  /** Turns the wheel. On its way it turns to the side to which it rolls. At rest it swings to the nearest full turn, so that his face is up. */
  private roll(r: Role, to: Vector3, first: boolean, dt: number): void {
    const step = first ? 0 : Math.max(0, r.spin - this.spin); this.spin = r.spin; const h = this.root.rotation.y, aside = (to.x - this.place.x) * Math.cos(h) - (to.z - this.place.z) * Math.sin(h); if (first) { this.angle = this.speed = 0; }
    // Only a real way counts, not the little sway on the spot.
    if ((r.mode === "roll" || r.mode === "ride" || (r.mode === "turn" && r.rush) || (r.mode === "dizzy" && step > 0.001)) && Math.abs(aside) > 0.01) this.side = aside > 0 ? -1 : 1;
    if (TURNS.has(r.mode) || (r.mode === "dizzy" && (r.dizzy > 0.86 || (r.size !== 1 && !r.rush)))) { this.angle += step * this.side; if (dt > 0) this.speed = (step * this.side) / dt; return; }
    const rest = Math.round(this.angle / (2 * Math.PI)) * 2 * Math.PI - this.side * 0.32 * this.shape.now.wound, n = Math.max(1, Math.ceil(dt * 60)), d = dt / n;
    for (let i = 0; i < n; i++) { this.speed += (46 * (rest - this.angle) - 6.2 * this.speed) * d; this.angle += this.speed * d; }
  }

  /** The stuffing: flat where he stands, wide beside it, and every push runs through the ring as a soft wave. */
  private bend(x: Record<keyof typeof FEEL, number>, dt: number): void {
    const wheel = this.bone("wheel"); wheel.rotation.z = this.angle;
    for (let i = 0; i < RINGS; i++) {
      const a = (i / RINGS) * 2 * Math.PI, at = a - this.angle, down = Math.max(0, -Math.cos(at)), up = Math.max(0, Math.cos(at)), wide = Math.sin(at) ** 2;
      const press = 0.030 + Math.max(0, -x.tall) * 0.3, goal = x.grow + x.tall * Math.cos(2 * at) - press * down ** 7 + press * 0.3 * wide - x.droop * up ** 3 + x.droop * 0.35 * wide, d = this.ring[i].to(goal, 24, 0.4, dt);
      const b = this.bone(`ring${i}`), h = this.home.get(b.name)!; b.position.set(h.x + Math.sin(a) * d, h.y + Math.cos(a) * d, 0); b.scale.setScalar(1 - x.grow * 1.5 + (i === 1 || i === RINGS - 1 ? 0.10 * Math.max(0, x.cheeks) : 0));
    }
    // He stands on the water, however he is squeezed.
    wheel.position.y = MIDDLE + x.tall + x.grow - 0.024; const d = this.ring[0].x, head = this.bone("head"), h = this.home.get("head")!; head.position.set(h.x, h.y + d, h.z);
  }

  /** Pulls the curtain over the hole. The inner rings come first, and the cloth turns a little, like the neck of a sack. */
  private curtain(shut: number, grow: number, dt: number): void {
    for (let i = 0; i < 4; i++) {
      const k = this.hem[i].to(shut, 34 + i * 6, 0.5, dt), b = this.bone(`purse${i}`), r = Math.max(0.006, act.mix(HIDDEN[i] + grow, SHUT[i], k)), out = this.push[i].to(0, 17 - i, 0.16, dt);
      b.scale.set(r / SEWN[i], r / SEWN[i], act.mix(1.5, 1.1, k)); b.rotation.z = 0.16 * (i + 1) * k; b.position.z = clamp(out, -0.2, 0.2) * k + 0.012 * (i + 1) * k;
    }
  }

  private face(x: Record<keyof typeof FEEL, number>, r: Role, s: GameState, dt: number, time: number): void {
    // The eyes go first, and the cushion of the head comes a little later.
    const sees = !TURNS.has(r.mode) && r.mode !== "dizzy" && r.mode !== "laugh", away = r.mode === "still" && r.stage === 3; let ex = 0, ey = 0;
    if (away) { ex = Math.sin(time * 0.9) > 0 ? 0.42 : -0.42; ey = 0.26; } else if (sees) { toView(s.monkey.pos, v); this.root.worldToLocal(v); v.y -= MIDDLE + 0.63; ex = clamp(Math.atan2(v.x, Math.max(0.1, v.z)), -0.45, 0.45); ey = clamp(Math.atan2(v.y, Math.hypot(v.x, v.z)) + 0.1, -0.36, 0.3); }
    const gx = this.gazeX.to(ex, 42, 1, dt), gy = this.gazeY.to(ey, 42, 1, dt), head = this.bone("head"); head.rotation.set(-this.shake.to(ey * 0.35, 9, 0.6, dt) - x.lean * 0.2, this.nod.to(ex * 0.4, 9, 0.6, dt), 0);
    const puff = Math.max(-0.2, x.cheeks), swirl = x.swirl > 0.8; head.scale.set(1 + 0.05 * puff, 1 - 0.02 * puff, 1 + 0.04 * puff); if (r.rush) head.scale.multiplyScalar(HEAD);
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const pupil = this.bone(`pupil${t}`); pupil.rotation.set(-gy, gx, 0); pupil.scale.setScalar(swirl ? 0.9 : 1); this.bone(`lid${t}`).rotation.x = clamp(x.lid, -0.12, 1) * 1.95; this.bone(`cheek${t}`).scale.setScalar(1 + 0.75 * puff);
      const b = this.bone(`brow${t}`), h = this.home.get(b.name)!; b.position.set(h.x, h.y + x.brow * 0.013 - Math.max(0, x.frown) * 0.012, h.z); b.rotation.z = k * x.frown * 0.55;
      const e = this.bone(`swirl${t}`); e.scale.setScalar(swirl ? clamp(x.swirl, 1, 1.06) : 0.001); e.quaternion.setFromAxisAngle(w.set(k * 0.098, -0.196, 0.976).normalize(), -k * time * 9);
    }
    const mouth = this.bone("mouth"), open = Math.max(0, x.mouth); mouth.scale.set((0.4 + 0.6 * Math.min(1, open * 1.5)) * act.mix(1, 0.5, clamp(x.round, 0, 1)), Math.max(0.02, open * act.mix(1, 0.8, x.round)), 1); mouth.position.copy(this.home.get("mouth")!); if (open < 0.08) mouth.position.z -= 0.05;
  }

  /** The faster he turns, the longer the arms fly out, and they trail behind the turn. */
  private arms(x: Record<keyof typeof FEEL, number>): void {
    const fling = clamp(Math.abs(this.speed) / 9, 0, 1.2), trail = clamp(this.speed * 0.05, -0.5, 0.5);
    for (const [t, k] of [["L", 1], ["R", -1]] as const) {
      const up = x[`up${t}`], front = x[`front${t}`], bend = x[`bend${t}`], across = act.smooth(0.8, 1.3, front), arm = this.bone(`arm${t}`), fore = this.bone(`fore${t}`);
      arm.rotation.set(0, -k * front, k * up - trail, "YZX"); fore.rotation.set(0, -k * bend * across, k * bend * clamp(up * 3, -1, 1) * (1 - across) - trail * 0.8); arm.scale.set(1 + 0.22 * fling, 1, 1); this.bone(`hand${t}`).rotation.z = -trail * 0.9;
    }
  }

  /** He rolls on the water: rings, and drops that he throws up. */
  private wet(r: Role, dt: number): void {
    const { x, y, z } = r.pos; this.kit.shadeUnder({ x, y, z }, 1.5 * r.size, 0.9); if (y > 0.4 || (r.size !== 1 && !r.rush) || (r.rush && r.rush.hop > 0.3)) return; this.splash -= dt * (r.mode === "slip" ? 2 : TURNS.has(r.mode) ? 1.2 : 0.35);
    if (this.splash < 0) { this.splash = 0.3; this.kit.ripple(x, z, TURNS.has(r.mode) ? 0.55 : 0.2); if (TURNS.has(r.mode)) this.kit.burst("drop", { x, y: 0.15, z }, 3); }
  }

  /** Butterfly, stars and ghost. Their places come from the rules, in the world. */
  private extras(s: GameState, r: Role, dt: number, time: number): void {
    const parts = r.size === 1 ? s.boss!.parts : null, fly = this.bone("fly"), b = r.rush ? { on: !!r.rush.fly, pos: r.rush.fly ?? r.pos } : parts?.[6]; this.dazed += dt; this.wing += dt * (this.dazed < 0.5 ? 9 : 17);
    if (b?.on) {
      toView(b.pos, v); this.root.worldToLocal(v); if (r.mode === "snap" && this.since <= dt * 1.5) { this.dazed = 0; this.bump(-0.5); } const back = r.mode === "snap" ? 1 : 0, hit = clamp(1 - this.dazed / 0.6, 0, 1);
      if (fly.scale.x < 0.01) this.flown.copy(v); this.flown.lerp(v, 1 - Math.exp(-22 * dt)); fly.position.copy(this.flown); fly.position.x += Math.sin(time * 3.1) * 0.02; fly.scale.setScalar(r.rush ? 5.5 : 1.9);
      // She flies away from the player, into his middle: her back is to us, and her wings stand up behind her.
      fly.rotation.set(0.75 - hit * 0.6, Math.PI + Math.sin(time * 3.1) * 0.3, back * hit * 9, "YXZ"); const flap = 0.35 + 0.75 * Math.sin(this.wing); this.bone("wingL").rotation.z = flap; this.bone("wingR").rotation.z = -flap;
    } else fly.scale.setScalar(0.001);
    for (let i = 0; i < 2; i++) {
      const p = r.rush ? null : parts?.[2 + i], on = p ? p.on : r.dizzy > 0.1 || r.mode === "wobble", k = this.star[i].to(on ? 1 : 0, 15, 0.4, dt), o = this.bone(`star${i}`); o.scale.setScalar(k < 0.02 ? 0.001 : k * 1.25);
      if (p) { toView(p.pos, v); this.root.worldToLocal(v); o.position.copy(v); } else { const a = time * 4 + i * Math.PI; o.position.set(Math.sin(a) * 0.3, 1.42, Math.cos(a) * 0.3); } o.rotation.set(0, Math.sin(time * 2.4 + i) * 0.6, time * 1.6 * (i ? 1 : -1));
    }
    const on = r.rush ? r.rush.glow : !!parts?.[5]?.on && (r.mode === "turn" || r.mode === "slip"), k = this.hint.to(on ? 1 : 0, 16, 0.6, dt), g = this.bone("ghost"), go = (time * 1.1) % 1; g.scale.setScalar(k < 0.02 ? 0.001 : k * act.mix(1.25, 0.9, go) * act.smooth(0, 0.15, go) * (1 - act.smooth(0.85, 1, go)) + 0.001); g.position.set(0, MIDDLE, act.mix(0.35, -0.25, go));
  }

  /** The floor of the cage, axes of the rules. */
  private cage: Vec3 = { x: 0, y: 0, z: 0 };
  private nearCage(s: GameState, r: Role): boolean { const c = s.level.arena!.center; return Math.hypot(r.pos.x - c.x, r.pos.z - c.z) < 1.2; }
  /** In the bow he turns so that he lies back toward the cage. */
  private fromCage(s: GameState, r: Role): number { if (r.rush) return Math.atan2(r.pos.x - this.cage.x, this.cage.z - r.pos.z); const c = s.level.arena!.center; return Math.atan2(r.pos.x - c.x, -(r.pos.z - c.z)); }

  /** Long arms calls from the cage. Then he jumps onto the curtain, slides down, and rides along inside the ring. */
  private keep({ state: s, dt, time, camera }: Frame, boss: boolean): void {
    const f = this.captive, c = this.cage; if (s.rush && s.boss) cageOfLu(s as Run, c); else { const { center } = s.level.arena!; c.x = center.x + CAGE_LU.x; c.y = center.y + CAGE_LU.y; c.z = center.z + CAGE_LU.z; } const away = Math.hypot(camera.position.x - c.x, camera.position.z + c.z); f.root.visible = (!s.boss || s.boss.id === "loop") && away < SEEN; f.distance(away > 16); if (!f.root.visible) return; const b = s.boss, p = rest(this.small), t = !boss ? 0 : b!.mode === "bow" ? b!.modeTime : b!.mode === "ride" ? 9 : 0; let up = 0;
    toView(c, v); toView(s.monkey.pos, w); let heading = Math.atan2(w.x - v.x, w.z - v.z);
    if (t < JUMP) { act.caged(p, time); this.out = 0; }
    else {
      // Inside the ring he stands on its lowest place. On the curtain he slides from above its middle down to there.
      this.out = Math.min(1, this.out + dt / 0.35); const slide = act.smooth(LAND, DOWN, t), inside = act.smooth(DOWN - 0.15, DOWN + 0.2, t); w.set(0, act.mix(MIDDLE + 0.33, 0.145, slide), act.mix(0.05, 0, inside)); this.body.localToWorld(w); heading = this.root.rotation.y;
      if (t < LAND) { const k = (t - JUMP) / (LAND - JUMP); act.fly(p, time, 0.6 - k * 1.2, 0); v.lerp(w, act.smooth(0, 1, k)); v.y += Math.sin(Math.PI * k) * 0.5; } else { v.copy(w); if (t < DOWN) { act.fly(p, time, 0.3, 1); p.mouth = 0.9; p.hipsX = -0.7; } else up = act.dance(p, time, 0, this.manner.jump * 0.5); }
    }
    const grown = s.rush ? RAFT.size : 1; f.root.position.copy(v); f.root.position.y += (f.middle + up) * grown; f.root.rotation.set(t >= LAND && t < DOWN ? this.body.rotation.x * 0.7 : 0, heading, t >= DOWN ? this.body.rotation.z : 0);
    this.smallAlive.look(t < JUMP ? toView(s.monkey.pos, w) : camera.position); this.smallAlive.face(p, dt, time); this.smallFollow.to(p, dt, this.manner.pace); this.smallAlive.frame(f, dt); f.apply(this.smallFollow.now); if (grown !== 1) { f.root.scale.multiplyScalar(grown); f.root.updateMatrixWorld(true); }
  }
}
const REST = newShape();
