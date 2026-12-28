/**
 * Where the queen is drawn. The rules let her glide along her path, and say whether she sees him. This file moves her a little from there,
 * so that the picture always tells the same: while she sees him she is in the picture, and while she cannot, she is not.
 */
import { queenAt } from "../../sim/sight.ts";
import type { Vec3, Vine } from "../../sim/types.ts";
import { at, cuts, see, walled } from "./lens.ts";
import { stand, type Scene, type Shot } from "./shot.ts";

/** The farthest that she leaves her path, in metres, and the steps in which places are tried. */
const MOST = 12, STEP = 1.2;
/** Her swing with the blossom above it: half its width, and how far it reaches over her place. */
const WIDE = 0.8, TALL = 1.5;

/** 0 when the picture is right. More when she is lost, or shown although she cannot see him. */
function wrong(s: Scene, shot: Shot, seen: boolean, x: number, y: number, z: number, pull: number): number {
  stand(s.hero, shot.yaw, shot.side, shot.room, pull, s.wide, s.aspect); see(x, y + 0.4, z); const px = Math.abs(at.x), w = WIDE * at.across, top = at.y + (TALL - 0.4) * at.up, wall = s.walls.some((b) => walled(b, x, y + 0.4, z, seen ? 0.5 : -0.3));
  if (!seen) return at.deep < 0 || px - w > 1.02 || wall ? 0 : 1.2 - Math.min(1, px * 0.5);
  if (at.deep < 4) return 4; let sum = Math.max(0, px + w - 0.92) * 6 + Math.max(0, top - 0.9) * 5 + (wall ? 3 : 0); const qx = at.x, qw = w;
  // Not before the crown and the pause button, and never before the next vine.
  if (top > 0.62 && px + w > 0.72) sum += 0.6; see(s.ring.x, s.ring.y, s.ring.z); if (Math.abs(at.x - qx) < qw + 0.09) sum += 0.8; return sum;
}

/** Looks for the place nearest to her path. `out` is a place in the axes of the rules. */
export function findSeat(s: Scene, shot: Shot, path: Vec3[], from: Vine, out: Vec3): Vec3 {
  queenAt(path, from.anchor.z, out); const { x, y, z } = out, seen = from.seen, rx = Math.cos(shot.yaw), rz = -Math.sin(shot.yaw); let best = 1e9;
  const n = Math.round(MOST / STEP); for (let i = -n; i <= n; i++) for (let j = -2; j <= 2; j++) for (let k = 0; k < 3; k++) {
    // Aside, ahead, and lower.
    const a = i * STEP, b = j * 1.8, c = k * 0.6, qx = x + rx * a - rz * b, qz = z + rz * a + rx * b, qy = y - c; let sum = Math.hypot(a, b) * 0.09 + c * 0.25; if (sum >= best) continue;
    // From where she sees him, no wall may stand between them.
    if (seen && s.walls.some((w) => cuts(w, qx, qy, qz, s.hero.x, s.hero.y, s.hero.z, 0.1))) sum += 2;
    sum += wrong(s, shot, seen, qx, qy, qz, 0) * 3; if (sum < best) sum += wrong(s, shot, seen, qx, qy, qz, 0.95) * 3; if (sum < best) { best = sum; out.x = qx; out.y = qy; out.z = qz; }
  }
  return out;
}
