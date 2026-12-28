/**
 * The camera behind the monkey. It follows the way, never the swing: while he hangs and pulls, it holds on to the place where the vine
 * hangs still. The hero stands left of the middle, so the next vine is free to see at the right of him. This file is the only owner of the view.
 */
import { PerspectiveCamera, Vector3 } from "three";
import type { GameState, Vec3, Vine } from "../sim/types.ts";
import { toView } from "./kit.ts";
import { clamp } from "./random.ts";

const DEG = Math.PI / 180;
/** Units are monkeys and degrees. The hero is 1 / (2 back tan(fov / 2)) of the picture high. */
export const VIEW = {
  fov: 50, back: 5.2, up: 0.95, side: 1.35, pitch: -5.5,
  /** At full pull the camera glides back and up with him, so that he never covers the way. */
  pullBack: 2.5, pullUp: 1.0, pullSide: 0.45,
  /** Share of the turn toward the next vine. To the left it turns more, because there the hero would stand before the vine. */
  turnRight: 0.5, turnLeft: 0.92, turnMost: 42, turnSpeed: 48,
  /** How fast it closes a gap, per second: along the way, up and down, turning. */
  move: 4.6, rise: 2.4, turn: 2.6,
  /** Share of the lag in flight that the camera makes up for, so that he does not shrink while he flies. */
  lead: 0.9,
  /** Around a boss the camera stands farther back and higher. */
  bossBack: 1.2, bossUp: 0.7,
  /** The queen stays inside this share of the half width, as long as the camera turns no more than `queenMost` degrees for her. */
  queen: 0.8, queenMost: 7,
  /** The hero stays inside this share of the half width. Beyond it, the camera slides after him. */
  edge: 0.62,
};
/** Hand to middle of the body. */
const HAND = 0.75;

/** A calm view for the pages of the menu. Places in the axes of the rules. */
export type Still = { eye: Vec3; at: Vec3; fov: number };
export type Follow = { /** Glides to a still view, or back behind the hero with null. */ rest(view: Still | null): void;  camera: PerspectiveCamera; frame(dt: number, s: GameState, calm: boolean): void; cut(): void; kick(power: number): void; resize(w: number, h: number): void };
export function createFollow(): Follow {
  const camera = new PerspectiveCamera(VIEW.fov, 1.6, 0.15, 420), focus: Vec3 = { x: 0, y: 0, z: 0 }, goal: Vec3 = { x: 0, y: 0, z: 0 }, eye = new Vector3();
  let yaw = 0, pull = 0, fresh = true, bump = 0, clock = 0, still: Still | null = null, resting = 0, leaving = false, wide = VIEW.fov, slide = 0, free = VIEW.side, lead = 0, queenTurn = 0, ring: number | null = null, wider = 0;
  const there = new PerspectiveCamera(), spot = new Vector3();
  const find = (s: GameState, id: number | null): Vine | undefined => (id === null ? undefined : s.level.vines.find((v) => v.id === id));
  const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

  /** Where he will go: the aimed vine, or else the open way. */
  const ahead: Vec3 = { x: 0, y: 0, z: 0 };
  function heading(s: GameState, from: Vine | undefined): number {
    if ((s.phase === "swing" || s.phase === "fly") && !from) return s.monkey.heading;
    const aimed = find(s, s.aim.targetVine), next = aimed ?? find(s, from?.next.find((n) => find(s, n)?.way === "main") ?? from?.next[0] ?? null), at = from?.anchor ?? s.monkey.pos, to = next?.anchor ?? s.level.goal; ahead.x = to.x; ahead.z = to.z;
    const way = Math.atan2(to.x - at.x, to.z - at.z); return s.phase === "pull" && !aimed ? way * 0.4 + s.aim.yaw * 0.6 : way;
  }
  /** How far the camera may stand to the right of the hero, so that no house is before the lens, between them, or before the next vine. */
  function freeSide(s: GameState, wantSide: number, back: number, fx: number, fz: number): number {
    for (let side = wantSide; side > -VIEW.side; side -= 0.25) {
      let open = true; const ex = focus.x - fx * back + fz * side, ez = focus.z - fz * back - fx * side;
      for (let i = 1; i <= 4 && open; i++) {
        const k = i / 4, x = focus.x + (ex - focus.x) * k, z = focus.z + (ez - focus.z) * k, room = 0.3 + 0.6 * k, vx = ex + (ahead.x - ex) * k * 0.9, vz = ez + (ahead.z - ez) * k * 0.9;
        for (const b of s.level.blockers) if ((Math.abs(x - b.pos.x) < b.size.x / 2 + room && Math.abs(z - b.pos.z) < b.size.z / 2 + room) || (Math.abs(vx - b.pos.x) < b.size.x / 2 + 0.5 && Math.abs(vz - b.pos.z) < b.size.z / 2 + 0.5)) { open = false; break; }
      }
      if (open) return side;
    }
    return -VIEW.side;
  }
  return {
    camera,
    cut() { fresh = true; },
    rest(view) { if (view) { if (fresh || resting === 0) resting = fresh ? 1 : 0.001; still = view; } else if (still && resting > 0.999) resting = 0.999; leaving = !view; },
    kick(power) { bump = Math.min(1, bump + power); },
    resize(w, h) {
      // Very wide phones get a lower angle, so that the picture never passes 92 degrees across.
      camera.aspect = w / h; wide = camera.fov = Math.min(VIEW.fov, (2 * Math.atan(Math.tan(46 * DEG) / camera.aspect)) / DEG); camera.updateProjectionMatrix();
    },
    frame(dt, s, calm) {
      const on = find(s, s.monkey.vine), hanging = on && s.phase !== "swing", body = s.monkey.pos;
      if (hanging) { goal.x = on.anchor.x; goal.y = on.anchor.y - on.length - HAND; goal.z = on.anchor.z; }
      else if (s.phase === "swing" && on) {
        // He comes past the camera: it waits at the still vine, and goes along only once he is ahead.
        const c = Math.cos(s.monkey.heading), n = Math.sin(s.monkey.heading), ahead = Math.max(0, (body.x - on.anchor.x) * n + (body.z - on.anchor.z) * c); goal.x = on.anchor.x + n * ahead; goal.z = on.anchor.z + c * ahead; goal.y = on.anchor.y - on.length - HAND;
      } else { goal.x = body.x; goal.z = body.z; goal.y = Math.max(1.5, 2.4 + (body.y - 2.4) * 0.45); }
      lead += ((s.phase === "fly" ? VIEW.lead / VIEW.move : 0) - lead) * (fresh ? 1 : ease(5, dt)); goal.x += s.monkey.vel.x * lead; goal.z += s.monkey.vel.z * lead;
      const want = clamp(heading(s, on), -75 * DEG, 75 * DEG);
      // A small turn more keeps the queen in the picture, so the child sees whether she looks.
      const seen = Math.atan2(s.queen.pos.x - camera.position.x, s.queen.pos.z + camera.position.z), limit = Math.atan(Math.tan((wide * DEG) / 2) * camera.aspect * VIEW.queen), over = Math.abs(seen) < 1.2 ? seen - yaw : 0;
      const extra = Math.sign(over) * clamp(ring === null ? Math.abs(over) - limit : 0, 0, VIEW.queenMost * DEG) * (1 - pull); queenTurn += ((fresh ? 0 : extra) - queenTurn) * ease(2, dt);
      // Around a boss each vine has its own view, over the shoulder toward the middle of the ring.
      if (!s.boss) ring = null; else if (on?.base !== undefined) ring = on.base;
      const turned = s.phase === "splash" || s.phase === "caught" ? yaw : ring !== null ? yaw + Math.atan2(Math.sin(ring - yaw), Math.cos(ring - yaw)) : clamp(want * (want < 0 ? VIEW.turnLeft : VIEW.turnRight), -VIEW.turnMost * DEG, VIEW.turnMost * DEG), pulled = s.phase === "pull" ? s.aim.pull : 0;
      const cut = fresh; if (fresh) { fresh = false; slide = 0; Object.assign(focus, goal); yaw = turned; pull = pulled; }
      const m = ease(VIEW.move, dt), step = clamp((turned - yaw) * ease(VIEW.turn, dt), -VIEW.turnSpeed * DEG * dt, VIEW.turnSpeed * DEG * dt);
      focus.x += (goal.x - focus.x) * m; focus.z += (goal.z - focus.z) * m; focus.y += (goal.y - focus.y) * ease(VIEW.rise, dt); yaw += step; pull += (pulled - pull) * ease(pulled > pull ? 7 : 2.8, dt);
      wider += ((s.boss ? 1 : 0) - wider) * ease(1.5, dt);
      const back = VIEW.back + VIEW.pullBack * pull + VIEW.bossBack * wider, up = VIEW.up + VIEW.pullUp * pull + VIEW.bossUp * wider, fx = Math.sin(yaw), fz = Math.cos(yaw), clear = freeSide(s, VIEW.side + VIEW.pullSide * pull, back, fx, fz);
      free = cut ? clear : free + (clear - free) * ease(3, dt); const side = free - slide;
      const dx = body.x - (focus.x - fx * back + fz * side), dz = body.z - (focus.z - fz * back - fx * side), deep = Math.max(1, dx * fx + dz * fz), across = dx * fz - dz * fx, room = deep * Math.tan((wide * DEG) / 2) * camera.aspect * VIEW.edge;
      slide += (Math.max(0, slide - across - room) - slide) * ease(6, dt);
      toView({ x: focus.x - fx * back + fz * side, y: focus.y + up, z: focus.z - fz * back - fx * side }, eye); camera.position.copy(eye);
      clock += dt; bump *= Math.exp(-9 * dt); if (!calm && bump > 0.01) { camera.position.y += Math.sin(clock * 61) * bump * 0.09; camera.position.x += Math.sin(clock * 47) * bump * 0.06; }
      camera.rotation.set(VIEW.pitch * DEG, -yaw - queenTurn, 0, "YXZ");
      if (still) {
        resting = clamp(resting + (leaving ? -dt : dt) / (calm ? 0.01 : 1.3)); const k = resting * resting * (3 - 2 * resting);
        toView(still.eye, there.position); there.position.y += calm ? 0 : Math.sin(clock * 0.5) * 0.06; there.lookAt(toView(still.at, spot)); camera.position.lerp(there.position, k); camera.quaternion.slerp(there.quaternion, k);
        const fov = wide + (Math.min(still.fov, wide * 1.2) - wide) * k; if (Math.abs(fov - camera.fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
        if (leaving && resting === 0) still = null;
      }
      camera.updateMatrixWorld();
    },
  };
}
