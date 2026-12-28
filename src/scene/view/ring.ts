/**
 * The shot in the ring around a boss. His secret is only there for a child who sees it: so he, the log that he will run along, his dam, and
 * the next vine are in the picture from every vine, and no trunk stands large at its edge or before one of them. While he pulls, the next vine
 * counts most. While he only hangs and the boss is on his log, the log does.
 */
import type { GameState, Vec3, Vine } from "../../sim/types.ts";
import { at, see } from "./lens.ts";
import { stand, type Shot } from "./shot.ts";

const DEG = Math.PI / 180, isLog = (id: string) => id.startsWith("log"), isTree = (id: string) => id.startsWith("tree");
/** Metres: the outer end and the middle of a log, from the middle of the ring (the rules lay it there), and half of a trunk. Radians: how far the view may turn from the heading that the finger means. */
const LOG = { root: 6.4, middle: 3.9 }, TRUNK = 0.5, TURN = 24 * DEG;
/** Modes in which he is on the log that he felled last, or falls from it. */
const ON_LOG = /^(crack|proud|look|run|wobble|slip)$/;
const over = (x: number, most: number): number => (x > most ? x - most : 0);

export function createRingShots() {
  const hero: Vec3 = { x: 0, y: 0, z: 0 }, next: Vec3 = { x: 0, y: 0, z: 0 }, foe: Vec3 = { x: 0, y: 0, z: 0 }, mid: Vec3 = { x: 0, y: 0, z: 0 }, dam: Vec3 = { x: 0, y: 0, z: 0 }, trees: Vec3[] = [], body: Vec3 = { x: 0, y: 0, z: 0 }, was: boolean[] = [], shot: Shot = { yaw: 0, side: 0, room: 0 };
  /** Place in the picture and distance of what must stay free, and how bad it is when a trunk stands before it. */
  const marks = Array.from({ length: 6 }, () => ({ x: 0, deep: 0, wide: 0, cost: 0 })); let count = 0, trunks = 0, last = -1, key = -1, proud = false, toward = 0, wide = 50, aspect = 1.6;
  /** One thing that must be in the picture. `half`: half of its width, `low`: how far it reaches below this point. */
  function must(p: Vec3, half: number, low: number, edge: number, cost: number): number {
    see(p.x, p.y, p.z); const w = half * at.across, m = marks[count++]; m.x = at.x; m.deep = at.deep; m.wide = w; m.cost = cost * 0.8;
    if (at.deep < 1.5) return 4 * cost; return cost * (over(Math.abs(at.x) + w, edge) * 6 + over(low * at.up - at.y, 0.86) * 5 + over(at.y, 0.7) * 3);
  }
  function faults(yaw: number, side: number, room: number, pull: number): number {
    stand(hero, yaw, side, room, pull, wide, aspect, 1); count = 0;
    body.x = hero.x - Math.sin(toward) * 3.9 * pull; body.y = hero.y + 1.9 * pull; body.z = hero.z - Math.cos(toward) * 3.9 * pull;
    let sum = must(body, 0.5, 0.8, 0.9, 1.6);
    sum += must(next, 0.6, 0.6, pull > 0 ? 0.76 : 0.9, pull > 0 || !proud ? 1.6 : 0.5) + must(foe, 0.8, 0.9, 0.9, pull > 0 ? 0.7 : 1.4); if (last >= 0) sum += must(mid, 0.8, 0.3, 0.9, pull > 0 ? 0.6 : 1.4); sum += must(dam, 1.2, 0.5, 0.94, pull > 0 ? 0.5 : 1);
    // He never hides the dam or the boss, and the vine that he goes for stands beside him.
    const a = marks[0]; for (let i = 1; i < count; i++) { const b = marks[i]; if (b.deep > a.deep) sum += b.cost * over((a.wide + b.wide) * 0.8, Math.abs(a.x - b.x)) * 1.6; }
    // Nor does the boss hide his log: it is the thing to hit.
    const f = marks[2]; for (let i = 3; i < count; i++) { const b = marks[i]; if (b.deep > f.deep) sum += b.cost * over((f.wide + b.wide) * 0.75, Math.abs(f.x - b.x)) * 5; }
    for (let i = 0; i < trunks; i++) {
      const t = trees[i]; see(t.x, 3, t.z); if (at.deep < 0.4) continue; const w = TRUNK * at.across, seen = Math.min(1, at.x + w) - Math.max(-1, at.x - w); if (seen <= 0) continue;
      sum += over(seen / 2, 0.045) * 26; for (let j = 0; j < count; j++) { const m = marks[j]; if (m.deep > at.deep + 0.6) sum += Math.min(1, over(w + m.wide * 0.7, Math.abs(at.x - m.x)) / (m.wide + 0.02)) * m.cost * 2.2; }
    }
    return sum;
  }
  return {
    lens(a: number, w: number): void { aspect = a; wide = w; key = -1; },
    leave(): void { key = last = -1; was.length = 0; },
    /** The shot for this vine and for what the boss does now. It changes only when he goes to another place. */
    now(s: GameState, on: Vine, to: Vine): Shot {
      const boss = s.boss!, { center } = s.level.arena!, fresh = key === -1; let standing = 0;
      boss.parts.forEach((p, i) => { if (isLog(p.id)) { if (p.on && !was[i]) last = i; was[i] = p.on; if (!p.on && last === i) last = -1; } else if (isTree(p.id) && p.on) standing |= 1 << i; });
      const turn = Math.atan2(boss.pos.x - center.x, boss.pos.z - center.z), far = Math.hypot(boss.pos.x - center.x, boss.pos.z - center.z), lies = last >= 0, log = lies && ON_LOG.test(boss.mode);
      // While he swims he is on his way. At a tree or on a log his place is known.
      const place = boss.mode === "swim" && !fresh ? (key >> 8) & 15 : far < 2 ? 0 : log ? 1 : 2 + Math.round((turn / Math.PI + 1) * 6), mine = (on.id << 20) | ((last + 1) << 12) | (place << 8), pull = s.phase === "pull", now = mine | (pull ? 128 : 0) | (standing % 127); if (now === key) return shot; const moved = !fresh && on.id === key >> 20; key = now; proud = log;
      hero.x = on.anchor.x; hero.y = on.anchor.y - on.length - 0.75; hero.z = on.anchor.z; next.x = to.anchor.x; next.y = to.anchor.y - to.length; next.z = to.anchor.z; toward = Math.atan2(next.x - hero.x, next.z - hero.z); dam.x = center.x; dam.y = 0.8; dam.z = center.z;
      if (lies) { const p = boss.parts[last].pos, a = Math.atan2(p.x - center.x, p.z - center.z); mid.x = center.x + Math.sin(a) * LOG.middle; mid.z = center.z + Math.cos(a) * LOG.middle; mid.y = 0.55; if (log) { foe.x = center.x + Math.sin(a) * LOG.root; foe.y = 1.4; foe.z = center.z + Math.cos(a) * LOG.root; } }
      if (!log) { foe.x = boss.pos.x; foe.y = 0.9; foe.z = boss.pos.z; }
      trunks = 0; for (const p of boss.parts) if (isTree(p.id) && p.on) trees[trunks++] = p.pos;
      const base = on.base ?? Math.atan2(center.x - hero.x, center.z - hero.z), near = shot.yaw, aside = shot.side; let best = 1e9;
      for (let i = -6; i <= 6; i++) for (let j = -5; j <= 5; j++) for (let k = 0; k < 4; k++) {
        const yaw = base + (i / 6) * TURN, side = j * 0.55, room = k / 3; let sum = Math.abs(i) * 0.05 + Math.abs(j) * 0.04 + room * 2 + (moved ? Math.abs(yaw - near) * 1.2 + Math.abs(side - aside) * 0.1 : 0); if (sum >= best) continue;
        sum += faults(yaw, side, room, pull ? 0.9 : 0); if (sum < best) { best = sum; shot.yaw = yaw; shot.side = side; shot.room = room; }
      }
      return shot;
    },
  };
}
