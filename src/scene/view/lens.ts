/**
 * A camera made of plain numbers, to ask where things would be in the picture without drawing it. Axes of the rules.
 * One lens for all: `setLens` places it, and `see` leaves its answer in `at`. So a few hundred questions make no garbage.
 */
import type { Blocker } from "../../sim/types.ts";

let ex = 0, ey = 0, ez = 0, sn = 0, cs = 1, sp = 0, cp = 1, tx = 1, ty = 1;
/** Angles in radians, `fov` from top to bottom. */
export function setLens(x: number, y: number, z: number, yaw: number, pitch: number, fov: number, aspect: number): void {
  ex = x; ey = y; ez = z; sn = Math.sin(yaw); cs = Math.cos(yaw); sp = Math.sin(pitch); cp = Math.cos(pitch); ty = Math.tan(fov / 2); tx = ty * aspect;
}
/** The last point that `see` looked at: place in the picture from -1 to 1, distance along the view, and the size of one metre there, as a share of the half width and half height. */
export const at = { x: 0, y: 0, deep: 0, across: 0, up: 0 };
export function see(x: number, y: number, z: number): void {
  const dx = x - ex, dy = y - ey, dz = z - ez, flat = dx * sn + dz * cs; at.deep = flat * cp + dy * sp;
  const d = Math.max(at.deep, 0.05); at.across = 1 / (Math.max(at.deep, 0.5) * tx); at.up = 1 / (Math.max(at.deep, 0.5) * ty); at.x = (dx * cs - dz * sn) / (d * tx); at.y = (dy * cp - flat * sp) / (d * ty);
}
export const farFrom = (x: number, z: number): number => Math.hypot(x - ex, z - ez);
/** Does a wall stand between the camera and this point? `room` makes the wall thicker. */
export const walled = (b: Blocker, x: number, y: number, z: number, room: number): boolean => cuts(b, ex, ey, ez, x, y, z, room);
/** Does the line between two points pass through a wall? */
export function cuts(b: Blocker, ax: number, ay: number, az: number, x: number, y: number, z: number, room: number): boolean {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw); let enter = 0, leave = 1;
  for (let i = 0; i < 3; i++) {
    const half = (i === 0 ? b.size.x : i === 1 ? b.size.y : b.size.z) / 2 + room;
    const from = i === 0 ? (ax - b.pos.x) * c - (az - b.pos.z) * s : i === 1 ? ay - b.pos.y - b.size.y / 2 : (ax - b.pos.x) * s + (az - b.pos.z) * c;
    const to = i === 0 ? (x - b.pos.x) * c - (z - b.pos.z) * s : i === 1 ? y - b.pos.y - b.size.y / 2 : (x - b.pos.x) * s + (z - b.pos.z) * c, d = to - from;
    if (Math.abs(d) < 1e-6) { if (Math.abs(from) > half) return false; continue }
    const p = (-half - from) / d, q = (half - from) / d; enter = Math.max(enter, Math.min(p, q)); leave = Math.min(leave, Math.max(p, q)); if (enter > leave) return false;
  }
  return true;
}
/** Share of the picture that a wall covers. */
export function covers(b: Blocker): number {
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  for (let i = 0; i < 8; i++) {
    const u = (i & 1 ? 0.5 : -0.5) * b.size.x, w = (i & 2 ? 0.5 : -0.5) * b.size.z; see(b.pos.x + u * c + w * s, i & 4 ? b.pos.y + b.size.y : b.pos.y, b.pos.z - u * s + w * c); if (at.deep < 0.3) continue;
    x0 = Math.min(x0, at.x); x1 = Math.max(x1, at.x); y0 = Math.min(y0, at.y); y1 = Math.max(y1, at.y);
  }
  // A roof is not a box: about a sixth of the frame around a house is sky.
  return (Math.max(0, Math.min(1, x1) - Math.max(-1, x0)) * Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) * 0.85) / 4;
}
