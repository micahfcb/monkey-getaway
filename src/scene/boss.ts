/**
 * What the scene itself does around a boss: it keeps him, his last log and the next vine free of leaves and trunks,
 * and it finds the part of him that a finger means. The boss is drawn in `cast/`, his place in `things/`.
 */
import type { Camera, Vector4 } from "three";
import { Vector3 } from "three";
import { BOSS_PART } from "../sim/tuning.ts";
import type { GameState, Vec3 } from "../sim/types.ts";
import { toView } from "./kit.ts";

/** Both ends of a log from the middle of the ring, and its upper side. The rules lay it there: src/sim/bosses/beaver.ts. */
const LOG = { root: 6.4, dam: 1.4, top: 0.55 };
/** Lu is a wheel: his outside, and a little more than half of it. src/sim/bosses/loop.ts. */
const WHEEL = { out: 3.2, core: 2.3 };
const isWheel = (s: GameState) => s.boss!.parts[0]?.id === "middle";
const isLog = (id: string) => id.startsWith("log");

/** The ends of a log. `part` lies somewhere on it. */
function endsOf(s: GameState, part: Vec3, root: Vec3, dam: Vec3): void {
  const c = s.level.arena!.center, x = part.x - c.x, z = part.z - c.z, far = Math.hypot(x, z) || 1;
  root.x = c.x + (x / far) * LOG.root; root.z = c.z + (z / far) * LOG.root; dam.x = c.x + (x / far) * LOG.dam; dam.z = c.z + (z / far) * LOG.dam; root.y = dam.y = LOG.top;
}

export function createBossView() {
  const a = new Vector3(), b = new Vector3(), p: Vec3 = { x: 0, y: 0, z: 0 }, q: Vec3 = { x: 0, y: 0, z: 0 }, was: boolean[] = []; let last = -1;
  /** One line that must stay in sight. `wide`: free on both sides of it. `rest`: so much before it is never cut, or he would lose his own nose. */
  const line = (show: Vector4[], i: number, from: Vec3, to: Vec3, eye: Vector3, wide: number, rest: number) => {
    toView(from, a).sub(eye); toView(to, b).sub(eye); show[i * 2].set(a.x, a.y, a.z, wide); show[i * 2 + 1].set(b.x, b.y, b.z, rest);
  };
  const spot = (at: Vec3, camera: Camera, width: number, height: number): boolean => { toView(at, a).project(camera); a.x = ((a.x + 1) / 2) * width; a.y = ((1 - a.y) / 2) * height; return a.z <= 1; };
  return {
    /** Fills `uShow` of shade.ts. `s` null: no page of the game is open. */
    frame(s: GameState | null, eye: Vector3, show: Vector4[]): void {
      const boss = s?.boss; if (!s || !boss) { for (const v of show) v.w = 0; last = -1; was.length = 0; return; }
      const { parts, pos } = boss; let on = -1; parts.forEach((x, i) => { if (!isLog(x.id)) return; if (x.on) { on = i; if (!was[i]) last = i; } was[i] = x.on; }); if (last < 0 || !parts[last].on) last = on;
      p.x = q.x = pos.x; p.z = q.z = pos.z; if (isWheel(s)) { p.y = pos.y + 2; q.y = pos.y + 4.6; line(show, 0, p, q, eye, WHEEL.core, WHEEL.out + 0.4); } else { p.y = pos.y + 0.7; q.y = pos.y + 1.7; line(show, 0, p, q, eye, 1.15, 1.7); }
      if (last >= 0) { endsOf(s, parts[last].pos, p, q); line(show, 1, p, q, eye, 0.6, 1); } else show[2].w = 0;
      const at = s.level.vines.find((v) => v.id === s.monkey.vine), next = s.level.vines.find((v) => v.id === (s.aim.targetVine ?? at?.next[0]));
      if (next && !s.down?.[next.id]) { const { x, y, z } = next.anchor; p.x = q.x = x; p.z = q.z = z; p.y = y - next.length * 0.55; q.y = y - next.length - 0.7; line(show, 2, p, q, eye, 0.5, 1); } else show[4].w = 0;
    },
    /** BOSS_PART and the place of the part near a point of the canvas, or null. A log counts along its whole length, and it wins over the boss. `least`: how far a finger may miss, in pixels. */
    pick(s: GameState, x: number, y: number, camera: Camera, width: number, height: number, least: number): number | null {
      if (isWheel(s)) {
        // Lu: every place on the wheel means the wheel, also his open middle.
        const part = s.boss!.parts[0]; if (!part.on || !spot(part.pos, camera, width, height)) return null; const sx = a.x, sy = a.y; p.x = part.pos.x; p.y = part.pos.y + WHEEL.out; p.z = part.pos.z; spot(p, camera, width, height);
        return Math.hypot(x - sx, y - sy) - Math.hypot(a.x - sx, a.y - sy) < least * 0.5 ? BOSS_PART : null;
      }
      const { parts } = s.boss!; let best: number | null = null, near = least;
      parts.forEach((part, i) => {
        if (!part.on || part.id !== "belly" || !spot(part.pos, camera, width, height)) return; const sx = a.x, sy = a.y; p.x = part.pos.x; p.y = part.pos.y + 1; p.z = part.pos.z; spot(p, camera, width, height);
        // Right on him the log must be close to the finger too. Elsewhere it may be a full miss away.
        if (Math.hypot(x - sx, y - sy) - Math.hypot(a.x - sx, a.y - sy) * 1.2 < least) { best = BOSS_PART + i; near = least * 0.65; }
      });
      parts.forEach((part, i) => {
        if (!part.on || !isLog(part.id)) return; endsOf(s, part.pos, p, q);
        // The end beside the camera can lie behind it. Then only the part before it counts.
        let seen = spot(q, camera, width, height); const ex = a.x, ey = a.y; if (!seen) return;
        for (let k = 0; k < 6 && !(seen = spot(p, camera, width, height)); k++) { p.x = (p.x * 3 + q.x) / 4; p.z = (p.z * 3 + q.z) / 4; } if (!seen) return;
        const dx = a.x - ex, dy = a.y - ey, t = Math.max(0, Math.min(1, ((x - ex) * dx + (y - ey) * dy) / (dx * dx + dy * dy || 1))), far = Math.hypot(x - ex - dx * t, y - ey - dy * t);
        if (far < near) { near = far; best = BOSS_PART + i; }
      });
      return best;
    },
  };
}
