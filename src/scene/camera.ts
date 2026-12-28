/**
 * The camera behind the monkey. It follows the way, never the swing: while he hangs and pulls, it holds on to the place where the vine
 * hangs still. `view/shot.ts` chooses the place behind each vine, and this file glides there. It is the only owner of the view.
 */
import { PerspectiveCamera, Vector3 } from "three";
import { anchorAt } from "../sim/index.ts";
import type { GameState, Level, Vec3, Vine } from "../sim/types.ts";
import { toView } from "./kit.ts";
import { clamp } from "./random.ts";
import { createShots } from "./view/plan.ts";
import { createRingShots } from "./view/ring.ts";
import type { Way } from "./view/windows.ts";
import { RIG, rigOf, type Rig, type Shot } from "./view/shot.ts";

const DEG = Math.PI / 180;
export const VIEW = {
  /** Degrees per second. */
  turnSpeed: 48,
  /** Most of the turn toward an aim that meets no vine, in degrees. */
  aimMost: 13,
  /** How fast it closes a gap, per second: along the way, up and down, turning, stepping aside or back. */
  move: 4.6, rise: 2.4, turn: 2.6, step: 2.2,
  /** Share of the lag in flight that the camera makes up for, so that he does not shrink while he flies. */
  lead: 0.9,
  /** A boss, or a truck that has just been hit, stays inside this share of the half width, as long as that takes no more than so many degrees. */
  watch: 0.66, bossMost: 18, hitMost: 11,
  /** The hero stays inside this share of the half width. Beyond it, the camera slides after him. */
  edge: 0.74,
};
/** Hand to middle of the body. */
const HAND = 0.75;

/** A calm view for the pages of the menu. Places in the axes of the rules. */
export type Still = { eye: Vec3; at: Vec3; fov: number };
export type Follow = {
  camera: PerspectiveCamera;
  /** Glides to a still view, or back behind the hero with null, in so many seconds. After a cut the still view is there at once. */
  rest(view: Still | null, seconds?: number): void;
  /** Turns a little toward this place while something happens there. Null: no more. */
  watch(at: Vec3 | null): void;
  /** The way that he is on. In flight it stays until he holds the next vine. */
  readonly way: Way;
  /** Draws the queen where the picture needs her. Changes only the copy of the state that the scene draws. */
  escort(dt: number, s: GameState): void;
  frame(dt: number, s: GameState, calm: boolean): void; cut(): void; kick(power: number): void; resize(w: number, h: number): void;
};
export function createFollow(level: Level): Follow {
  const camera = new PerspectiveCamera(RIG.fov, 1.6, 0.15, 420), focus: Vec3 = { x: 0, y: 0, z: 0 }, hold: Vec3 = { x: 0, y: 0, z: 0 }, goal: Vec3 = { x: 0, y: 0, z: 0 }, eye = new Vector3();
  let yaw = 0, pull = 0, fresh = true, bump = 0, clock = 0, still: Still | null = null, resting = 0, leaving = false, glide = 1.3, wide = RIG.fov, slide = 0, free = RIG.side, room = 0, lead = 0, extraTurn = 0, aimTurn = 0, ring: Shot | null = null, wider = 0, watched: Vec3 | null = null;
  const there = new PerspectiveCamera(), spot = new Vector3(), rig: Rig = { back: 0, up: 0, pitch: 0, fov: 0 };
  const find = (id: number | null): Vine | undefined => (id === null ? undefined : level.vines.find((v) => v.id === id));
  const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

  /** Where he will go: the aimed vine, or else the open way. */
  const ahead: Vec3 = { x: 0, y: 0, z: 0 }, way: Way = { from: null, to: ahead };

  const shots = createShots(level), rounds = createRingShots(), beside = new Vector3(), besideGoal = new Vector3(); let shot: Shot = { yaw: 0, side: RIG.side, room: 0 }, hop: Vine | null = null;
  /** The shot for the vine that he holds and the way that he means. While he looks for a vine, the last one stays. */
  function choose(s: GameState, from: Vine, start: boolean): void {
    const to = find(s.aim.targetVine) ?? (hop && !start && s.phase === "pull" && from.next.includes(hop.id) ? hop : find(from.next.find((n) => find(n)?.way === "main") ?? from.next[0] ?? null)) ?? null;
    hop = to; way.from = from; const { x, z } = to?.anchor ?? level.goal; ahead.x = x; ahead.z = z; const plan = shots.plan(from, to); besideGoal.copy(plan.queen); if (start) beside.copy(besideGoal); shot = shots.now(s, from, to, plan);
  }
  /** How far the camera may stand to the side of the hero while it moves, so that no house is before the lens, between them, or before the next vine. */
  function freeSide(wantSide: number, back: number, fx: number, fz: number): number {
    for (let i = 0; i < 24; i++) {
      const side = wantSide + (i & 1 ? 1 : -1) * Math.ceil(i / 2) * 0.25; if (Math.abs(side) > 2.4) continue;
      let open = true; const ex = focus.x - fx * back + fz * side, ez = focus.z - fz * back - fx * side;
      for (let j = 1; j <= 4 && open; j++) {
        const k = j / 4, x = focus.x + (ex - focus.x) * k, z = focus.z + (ez - focus.z) * k, gap = 0.3 + 0.6 * k, vx = ex + (ahead.x - ex) * k * 0.9, vz = ez + (ahead.z - ez) * k * 0.9;
        for (const b of level.blockers) if ((Math.abs(x - b.pos.x) < b.size.x / 2 + gap && Math.abs(z - b.pos.z) < b.size.z / 2 + gap) || (Math.abs(vx - b.pos.x) < b.size.x / 2 + 0.5 && Math.abs(vz - b.pos.z) < b.size.z / 2 + 0.5)) { open = false; break; }
      }
      if (open) return side;
    }
    return wantSide;
  }
  return {
    camera, way,
    cut() { fresh = true; },
    rest(view, seconds = 1.3) { glide = seconds; if (view) { if (fresh || resting === 0) resting = fresh ? 1 : 0.001; still = view; } else if (still && resting > 0.999) resting = 0.999; leaving = !view; },
    watch(at) { watched = at; },
    escort(dt, { queen: q, boss }) {
      // She leaves her place at once when he falls, because the rules say where she catches him.
      if (q.catching) beside.multiplyScalar(1 - ease(16, dt)); else { if (boss) {
          // In the ring she floats behind the dam, or else the camera would stand right behind her.
          const c = level.arena?.center ?? q.pos; besideGoal.set(c.x + Math.sin(yaw + 0.5) * 9 - q.pos.x, 4.6 - q.pos.y, c.z + Math.cos(yaw + 0.5) * 9 - q.pos.z);
        } beside.lerp(besideGoal, ease(1.6, dt)); } q.pos.x += beside.x; q.pos.y += beside.y; q.pos.z += beside.z;
    },
    kick(power) { bump = Math.min(1, bump + power); },
    resize(w, h) {
      // Very wide phones get a lower angle, so that the picture never passes 92 degrees across.
      camera.aspect = w / h; wide = Math.min(RIG.fov, (2 * Math.atan(Math.tan(46 * DEG) / camera.aspect)) / DEG); shots.lens(camera.aspect, wide); rounds.lens(camera.aspect, wide); camera.fov = wide; camera.updateProjectionMatrix();
    },
    frame(dt, s, calm) {
      const on = find(s.monkey.vine), hanging = on && s.phase !== "swing", body = s.monkey.pos, top = on ? anchorAt(on, s.time, hold) : hold;
      if (hanging) { goal.x = top.x; goal.y = top.y - on.length - HAND; goal.z = top.z; }
      else if (s.phase === "swing" && on) {
        // He comes past the camera: it waits at the still vine, and goes along only once he is ahead.
        const c = Math.cos(s.monkey.heading), n = Math.sin(s.monkey.heading), ahead = Math.max(0, (body.x - top.x) * n + (body.z - top.z) * c); goal.x = top.x + n * ahead; goal.z = top.z + c * ahead; goal.y = top.y - on.length - HAND;
      } else { goal.x = body.x; goal.z = body.z; goal.y = Math.max(1.5, 2.4 + (body.y - 2.4) * 0.45); }
      lead += ((s.phase === "fly" ? VIEW.lead / VIEW.move : 0) - lead) * (fresh ? 1 : ease(5, dt)); goal.x += s.monkey.vel.x * lead; goal.z += s.monkey.vel.z * lead;
      // Around a boss each vine has its own view, over the shoulder toward the middle of the ring.
      if (!s.boss) { ring = null; rounds.leave(); } else if (hanging && on.base !== undefined) ring = rounds.now(s, on, find(s.aim.targetVine) ?? find(on.next[0]) ?? on);
      const cut = fresh, boss = ring !== null; if (s.boss) way.from = null; fresh = false; if (hanging && !boss) { choose(s, on, cut); shots.ahead(on, hop); }
      // Where no vine is, he still sees where he aims.
      const lost = s.phase === "pull" && s.aim.ready && s.aim.targetVine === null && !s.aim.landing && !boss && on ? s.aim.yaw - Math.atan2(ahead.x - on.anchor.x, ahead.z - on.anchor.z) : 0; aimTurn += (clamp(Math.atan2(Math.sin(lost), Math.cos(lost)) * 0.4, -VIEW.aimMost * DEG, VIEW.aimMost * DEG) - aimTurn) * ease(3, dt);
      const pulled = s.phase === "pull" ? s.aim.pull : 0, turned = s.phase === "splash" || s.phase === "caught" ? yaw : boss ? yaw + Math.atan2(Math.sin(ring!.yaw - yaw), Math.cos(ring!.yaw - yaw)) : shot.yaw + aimTurn, wantRoom = (ring ?? shot).room * (s.phase === "fly" || s.phase === "splash" ? 0.6 : 1);
      if (cut) { slide = 0; Object.assign(focus, goal); yaw = turned; pull = pulled; room = wantRoom; extraTurn = aimTurn = 0; wider = s.boss ? 1 : 0; }
      const m = ease(VIEW.move, dt); focus.x += (goal.x - focus.x) * m; focus.z += (goal.z - focus.z) * m; focus.y += (goal.y - focus.y) * ease(VIEW.rise, dt);
      yaw += clamp((turned - yaw) * ease(VIEW.turn, dt), -VIEW.turnSpeed * DEG * dt, VIEW.turnSpeed * DEG * dt); pull += (pulled - pull) * ease(pulled > pull ? 7 : 2.8, dt); room += (wantRoom - room) * ease(VIEW.step, dt); wider += ((s.boss ? 1 : 0) - wider) * ease(1.5, dt);
      rigOf(pull, room, wide, rig); const back = rig.back + RIG.bossBack * wider, up = rig.up + RIG.bossUp * wider, fx = Math.sin(yaw), fz = Math.cos(yaw), clear = ring ? ring.side : freeSide(shot.side, back, fx, fz);
      free = cut ? clear : free + (clear - free) * ease(VIEW.step, dt); const side = free - slide, across_ = Math.tan(rig.fov / 2) * camera.aspect;
      const x = focus.x - fx * back + fz * side, z = focus.z - fz * back - fx * side;
      // A small turn more, for a boss who walks around the whole ring, or for the fun of a hit.
      const look = s.boss?.pos ?? watched, seen = look ? Math.atan2(look.x - x, look.z - z) - yaw : 0, off = Math.atan2(Math.sin(seen), Math.cos(seen)), limit = Math.atan(across_ * VIEW.watch);
      const extra = look && Math.abs(off) < 1.3 ? Math.sign(off) * clamp(Math.abs(off) - limit, 0, (s.boss ? VIEW.bossMost : VIEW.hitMost) * DEG) * (1 - (s.boss ? pull : 0)) : 0; extraTurn += (extra - extraTurn) * ease(s.boss ? 2 : 4, dt);
      const vx = Math.sin(yaw + extraTurn), vz = Math.cos(yaw + extraTurn), dx = body.x - x, dz = body.z - z, deep = Math.max(1, dx * vx + dz * vz), across = dx * vz - dz * vx, most = deep * across_ * VIEW.edge;
      slide += (clamp(0, slide - across - most, slide - across + most) - slide) * ease(6, dt);
      toView({ x: focus.x - fx * back + fz * side, y: focus.y + up, z: focus.z - fz * back - fx * side }, eye); camera.position.copy(eye);
      clock += dt; bump *= Math.exp(-9 * dt); if (!calm && bump > 0.01) { camera.position.y += Math.sin(clock * 61) * bump * 0.09; camera.position.x += Math.sin(clock * 47) * bump * 0.06; }
      camera.rotation.set(rig.pitch, -yaw - extraTurn, 0, "YXZ"); let fov = rig.fov / DEG;
      if (still) {
        resting = clamp(resting + (leaving ? -dt : dt) / (calm ? 0.01 : glide)); const k = resting * resting * (3 - 2 * resting);
        toView(still.eye, there.position); there.position.y += calm ? 0 : Math.sin(clock * 0.5) * 0.06; there.lookAt(toView(still.at, spot)); camera.position.lerp(there.position, k); camera.quaternion.slerp(there.quaternion, k); fov += (Math.min(still.fov, wide * 1.2) - fov) * k;
        if (leaving && resting === 0) still = null;
      }
      if (Math.abs(fov - camera.fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
    },
  };
}
