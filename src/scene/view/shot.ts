/**
 * Chooses where the camera stands on a vine. It tries a few hundred places behind the hero and keeps the one that shows the most of what
 * the player has to decide about: the next vine, the truck that can hit him on the way there, and the queen while she watches.
 * A house or a cliff may never fill the picture. `camera.ts` asks once per vine and per side of the truck, and glides to the answer.
 */
import type { Blocker, Vec3 } from "../../sim/types.ts";
import { at, covers, farFrom, see, setLens, walled } from "./lens.ts";

const DEG = Math.PI / 180;
/** Units are monkeys and degrees. The hero is 1 / (2 back tan(fov / 2)) of the picture high. */
export const RIG = {
  fov: 50, back: 5.2, up: 0.95, side: 1.35, pitch: -5.5,
  /** At full pull the camera glides back and up with him, so that he never covers the way. */
  pullBack: 2.7, pullUp: 1.0,
  /** With a truck on the way it steps back and looks down a little more, so that both banks and the water between them are in the picture. */
  roomBack: 3.4, roomUp: 1.5, roomPitch: -4.5, roomFov: 7,
  /** Around a boss it stands farther back and higher. */
  bossBack: 1.2, bossUp: 0.7,
};
/** Turn of the view, step to the right of the hero, and 0 to 1 how far the camera steps back. */
export type Shot = { yaw: number; side: number; room: number };
export type Rig = { back: number; up: number; pitch: number; fov: number };
/** The only place that knows what `pull` and `room` do to the camera. Angles in radians. `wide`: the angle for this screen, in degrees. */
export function rigOf(pull: number, room: number, wide: number, out: Rig): Rig {
  out.back = RIG.back + RIG.pullBack * pull + RIG.roomBack * room; out.up = RIG.up + RIG.pullUp * pull + RIG.roomUp * room;
  out.pitch = (RIG.pitch + RIG.roomPitch * room) * DEG; out.fov = (wide + RIG.roomFov * room * (wide / RIG.fov)) * DEG; return out;
}

/** A truck that waits, or lands, at `at`. The nearest in time counts most. */
export type Danger = { at: Vec3; size: number; weight: number };
export type Scene = {
  /** Middle of his body while he hangs still, and the way that a full pull goes: away from the next vine. */
  hero: Vec3; toward: number;
  /** Where he will take the next vine. */
  ring: Vec3;
  /** The other vines that he can choose here. */
  others: Vec3[];
  /** Null while she cannot see him. */
  queen: Vec3 | null;
  dangers: Danger[]; /** Houses and cliffs that can be in the picture. */ walls: Blocker[];
  /** The turn that shows the way best when nothing else counts. */
  want: number; aspect: number; wide: number;
};

/** Dangers stay inside this share of the half width. The aim is 0.7, and the search gives a little away everywhere. */
const MIDDLE = 0.6;
/** Half the length of a vehicle, and its height. */
const LONG = 1.25, HIGH = 2.2;
/** How far a full pull takes the middle of his body back and up. */
const BACK = 3.9, RISE = 1.9;
const over = (x: number, most: number): number => (x > most ? x - most : 0);

/** What it costs to turn away from the way, to step back, and to leave the shot for both banks. `near`: the most that one bank may turn it. */
const COST = { yaw: 0.7, room: 1.2, stay: 0.25 }, NEAR = 11 * DEG;
const rig: Rig = { back: 0, up: 0, pitch: 0, fov: 0 };
/** Puts the lens where the camera of this shot stands. `boss`: 1 around a boss. `hero`: the middle of his body while he hangs still. */
export function stand(hero: Vec3, yaw: number, side: number, room: number, pull: number, wide: number, aspect: number, boss = 0): void {
  rigOf(pull, room, wide, rig); rig.back += RIG.bossBack * boss; rig.up += RIG.bossUp * boss; const n = Math.sin(yaw), c = Math.cos(yaw); setLens(hero.x - n * rig.back + c * side, hero.y + rig.up, hero.z - c * rig.back - n * side, yaw, rig.pitch, rig.fov, aspect);
}
/** Everything that is wrong with this picture, as one number. */
function faults(s: Scene, yaw: number, side: number, room: number, pull: number): number {
  stand(s.hero, yaw, side, room, pull, s.wide, s.aspect); let sum = 0;
  const hx = s.hero.x - Math.sin(s.toward) * BACK * pull, hy = s.hero.y + RISE * pull, hz = s.hero.z - Math.cos(s.toward) * BACK * pull;
  see(hx, hy, hz); const heroX = at.x, heroWide = 0.5 * at.across; if (at.deep < 2) return 99; sum += over(Math.abs(heroX) + heroWide, 0.88) * 12 + Math.abs(heroX + 0.36) * 0.35;
  see(s.ring.x, s.ring.y, s.ring.z); const ringWide = 0.62 * at.across; sum += over(Math.abs(at.x) + ringWide, 0.74) * 14 + over(heroWide + ringWide + 0.02, Math.abs(at.x - heroX)) * 7;
  // At a fork both ways are in the picture while he chooses.
  if (pull === 0) for (const o of s.others) { see(o.x, s.ring.y, o.z); sum += over(Math.abs(at.x), 0.84) * 3; }
  for (const d of s.dangers) {
    const { x, y, z } = d.at; see(x, y + HIGH / 2, z); const w = LONG * d.size * at.across, mid = at.x, out = over(Math.abs(mid) + w, MIDDLE); if (at.deep < 1.5) { sum += 9 * d.weight; continue; }
    sum += d.weight * (out * 9 + (out > 0 ? 0.6 : 0) + over(heroWide * 0.8 + w * 0.6, Math.abs(mid - heroX)) * 2); const wheel = HIGH * 0.35 * at.up;
    // The near wheels are lower in the picture than the middle.
    see(x, y, z); const low = wheel - at.y; sum += d.weight * over(low, 0.84) * 8;
    if (mid > 0.5 && low > 0.7) sum += 0.3 * d.weight; // under the peel button
    for (const b of s.walls) if (walled(b, x, y + 1.6, z, 0)) sum += 1.6 * d.weight;
  }
  if (s.queen) { const { x, y, z } = s.queen; see(x, y + 0.3, z); sum += Math.min(1.2, over(Math.abs(at.x), 0.86) * 1.6) + Math.min(0.6, over(at.y, 0.8)); if (at.deep < 1) sum += 1; else for (const b of s.walls) if (walled(b, x, y + 0.3, z, 0)) sum += 0.8; }
  for (const b of s.walls) {
    if (farFrom(b.pos.x, b.pos.z) > 24) continue;
    if (walled(b, hx, hy, hz, 0.35)) sum += 6; if (walled(b, s.ring.x, s.ring.y, s.ring.z, 0.3)) sum += 5; sum += over(covers(b), 0.19) * 16;
  }
  return sum;
}

/** Looks for the best shot. `around`: one that must stay near, so that the view never swings from one bank to the other. */
export function findShot(s: Scene, around: Shot | null, out: Shot): Shot {
  const turn = around?.yaw ?? s.want, aside = around?.side ?? RIG.side, limit = around ? NEAR : 45 * DEG, wide = around ? 0.76 : 9; let best = 1e9, yaw = turn, side = aside, room = 0;
  const offer = (a: number, b: number, c: number) => {
    if (Math.abs(a - turn) > limit + 1e-6 || Math.abs(b - aside) > wide) return;
    let sum = Math.abs(a - s.want) * COST.yaw + Math.abs(b - RIG.side) * 0.12 + c * c * COST.room + (around ? Math.abs(a - turn) * COST.stay + Math.abs(b - aside) * 0.08 : 0); if (sum >= best) return;
    sum += faults(s, a, b, c, 0.95); if (sum >= best) return; sum += faults(s, a, b, c, 0) * 0.6; if (sum < best) { best = sum; yaw = a; side = b; room = c; }
  };
  const step = around ? limit / 3 : 5 * DEG, n = around ? 3 : 9; for (let i = -n; i <= n; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++) offer(turn + i * step, around ? aside + (j - 2) * 0.38 : RIG.side - j * 0.75, k / 3);
  const y = yaw, x = side, r = room; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) offer(y + (i * step) / 3, x + j * 0.25, Math.min(1, Math.max(0, r + k * 0.15)));
  out.yaw = yaw; out.side = side; out.room = room; return out;
}
