/**
 * Remembers the shot of each hop. Finding one takes some milliseconds on a weak tablet, so the next hops are worked out one by one
 * while he hangs, and a grab never waits for them.
 */
import { Vector3 } from "three";
import { queenAt } from "../../sim/sight.ts";
import type { GameState, Level, Vec3, Vine } from "../../sim/types.ts";
import { bothBanks, dangersOf } from "./dangers.ts";
import { findSeat } from "./seat.ts";
import { RIG, findShot, type Danger, type Scene, type Shot } from "./shot.ts";

const DEG = Math.PI / 180;
/** Share of the turn toward the next vine. To the left it turns more, because there the hero would stand before the vine. */
const TURN = { right: 0.5, left: 0.92, most: 42 };
/** Hand to middle of the body, and how far walls count. */
const HAND = 0.75, NEAR = 26;

/** `queen`: how far she is drawn from her path on this vine. `banks`: a shot for each place of the trucks. */
export type Plan = { base: Shot; queen: Vector3; banks: Map<number, Shot> };

export function createShots(level: Level) {
  const plans = new Map<number, Plan>(), queen: Vec3 = { x: 0, y: 0, z: 0 }, seat: Vec3 = { x: 0, y: 0, z: 0 }, dangers: Danger[] = [], find = (id: number) => level.vines.find((v) => v.id === id)!;
  const scene: Scene = { hero: { x: 0, y: 0, z: 0 }, toward: 0, ring: { x: 0, y: 0, z: 0 }, others: [], queen: null, dangers, walls: [], want: 0, aspect: 1.6, wide: RIG.fov };
  const keyOf = (from: Vine, to: Vine | null) => from.id * 1000 + (to?.id ?? 999);

  function look(from: Vine, to: Vine | null): void {
    const { x, y, z } = to?.anchor ?? level.goal, { hero, ring } = scene, { anchor } = from; hero.x = anchor.x; hero.y = anchor.y - from.length - HAND; hero.z = anchor.z; ring.x = x; ring.y = to ? y - to.length : y + 1; ring.z = z;
    scene.toward = Math.atan2(x - hero.x, z - hero.z); const way = Math.max(-75 * DEG, Math.min(75 * DEG, scene.toward)); scene.want = Math.max(-TURN.most * DEG, Math.min(TURN.most * DEG, way * (way < 0 ? TURN.left : TURN.right)));
    scene.others = from.next.filter((n) => n !== to?.id && !find(n).small).map((n) => find(n).anchor); scene.walls = level.blockers.filter((b) => Math.hypot(b.pos.x - hero.x, b.pos.z - hero.z) < NEAR); scene.queen = from.seen ? queenAt(level.queenPath, anchor.z, queen) : null;
  }
  function plan(from: Vine, to: Vine | null): Plan {
    const k = keyOf(from, to), old = plans.get(k); if (old) return old; look(from, to);
    const made: Plan = { base: { yaw: 0, side: 0, room: 0 }, queen: new Vector3(), banks: new Map() }; scene.dangers = bothBanks(level, from, scene.ring); findShot(scene, null, made.base);
    findSeat(scene, made.base, level.queenPath, from, seat); queenAt(level.queenPath, from.anchor.z, queen); made.queen.set(seat.x - queen.x, seat.y - queen.y, seat.z - queen.z); plans.set(k, made); return made;
  }
  return {
    plan,
    /** The shot for the trucks as they are now: a small step from the one that suits both banks, so the view never swings to and fro. */
    now(s: GameState, from: Vine, to: Vine | null, p: Plan): Shot {
      const k = dangersOf(s, from, to?.anchor ?? level.goal, dangers); if (!dangers.length) return p.base; let shot = p.banks.get(k);
      if (!shot) { look(from, to); scene.dangers = dangers; p.banks.set(k, (shot = findShot(scene, p.base, { yaw: 0, side: 0, room: 0 }))); } return shot;
    },
    /** Works out one of the hops that can come next. Call it in each frame while he hangs. */
    ahead(from: Vine, to: Vine | null): void {
      const wanted = (a: Vine) => { for (const n of a.next) { const b = find(n); if (!b.small && b.base === undefined && !plans.has(keyOf(a, b))) { plan(a, b); return true; } } if (!a.next.length && !plans.has(keyOf(a, null))) { plan(a, null); return true; } return false; };
      if (!wanted(from) && to && to.base === undefined) wanted(to);
    },
    /** Another screen needs other shots. */
    lens(aspect: number, wide: number): void { if (aspect === scene.aspect && wide === scene.wide) return; scene.aspect = aspect; scene.wide = wide; plans.clear(); },
  };
}
