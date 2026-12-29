/** One state between the two latest steps of the rules. The same object is filled again in every frame, so playing makes no garbage. */
import type { GameState, Vec3 } from "../sim/types.ts";

const JUMP = 2.2;
const between = (a: Vec3, b: Vec3, t: number, out: Vec3) => {
  // A long way in one step is a restart, not a motion.
  const far = Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) > JUMP, k = far ? 1 : t;
  out.x = a.x + (b.x - a.x) * k; out.y = a.y + (b.y - a.y) * k; out.z = a.z + (b.z - a.z) * k;
};
const spot = (): Vec3 => ({ x: 0, y: 0, z: 0 });

export function createBlend(): (before: GameState, now: GameState, t: number) => GameState {
  const monkey = { pos: spot(), vel: spot() } as GameState["monkey"], queen = { pos: spot() } as GameState["queen"], hazards: GameState["hazards"] = [], flying: GameState["flying"] = [], bossPos = spot(); const rush = { queens: [] } as unknown as NonNullable<GameState["rush"]>, queens: NonNullable<GameState["rush"]>["queens"] = []; let boss: GameState["boss"] = null, out: GameState | null = null;
  return (before, now, t) => {
    const s = (out = Object.assign(out ?? ({} as GameState), now)), { pos, vel } = monkey;
    const same = before.monkey.vine === now.monkey.vine && before.phase === now.phase;
    Object.assign(monkey, now.monkey); monkey.pos = pos; monkey.vel = vel; between(before.monkey.pos, now.monkey.pos, same ? t : 1, pos); between(before.monkey.vel, now.monkey.vel, t, vel);
    if (same) { monkey.swing = before.monkey.swing + (now.monkey.swing - before.monkey.swing) * t; if (Math.abs(now.monkey.heading - before.monkey.heading) < 1) monkey.heading = before.monkey.heading + (now.monkey.heading - before.monkey.heading) * t; }
    s.monkey = monkey;
    const q = queen.pos; Object.assign(queen, now.queen); queen.pos = q; between(before.queen.pos, now.queen.pos, t, q); s.queen = queen;
    // His place on the way moves in every picture, also on a screen that is faster than the rules.
    if (now.rush && before.rush) {
      const a = before.rush, b = now.rush, k = Math.abs(b.z - a.z) > 1 ? 1 : t; Object.assign(rush, b); rush.queens = queens; s.rush = rush; rush.z = a.z + (b.z - a.z) * k; rush.up = a.up + (b.up - a.up) * k; rush.lift = a.lift + (b.lift - a.lift) * k; rush.side = Math.abs(b.side - a.side) > 1.5 ? b.side : a.side + (b.side - a.side) * k; rush.friend = Math.abs(b.friend - a.friend) > 1 ? b.friend : a.friend + (b.friend - a.friend) * k;
      b.queens.forEach((o, i) => { const mine = (queens[i] ??= { here: true, pos: spot() }); mine.here = o.here; between(a.queens[i].pos, o.pos, t, mine.pos); });
    }
    hazards.length = now.hazards.length;
    now.hazards.forEach((h, i) => { const o = hazards[i] ?? (hazards[i] = { pos: spot() } as GameState["hazards"][0]), p = o.pos, a = before.hazards[i]; Object.assign(o, h); o.pos = p; if (a && a.id === h.id) between(a.pos, h.pos, t, p); else between(h.pos, h.pos, 1, p); }); s.hazards = hazards;
    flying.length = now.flying.length;
    now.flying.forEach((f, i) => { const o = flying[i] ?? (flying[i] = { pos: spot() } as GameState["flying"][0]), p = o.pos, a = before.flying.find((x) => x.id === f.id); Object.assign(o, f); o.pos = p; between(a?.pos ?? f.pos, f.pos, t, p); }); s.flying = flying;
    if (now.boss) { boss = Object.assign(boss ?? ({} as NonNullable<GameState["boss"]>), now.boss); between(before.boss?.pos ?? now.boss.pos, now.boss.pos, t, bossPos); boss.pos = bossPos; s.boss = boss; }
    return s;
  };
}
