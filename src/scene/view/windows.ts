/**
 * Keeps the view open without see-through layers: what stands before something important dissolves into a fine pattern (`uShow` in shade.ts).
 * Three lines are free while there is no boss, whose own file fills them. They go to trucks that he has passed, which would cross the lens,
 * to the truck that can hit him next, and to the queen.
 */
import { Vector3, type Vector4 } from "three";
import type { GameState, Vec3, Vine } from "../../sim/types.ts";
import { toView } from "../kit.ts";
import { crosses } from "./dangers.ts";

/** The way that he is on, or was on last. */
export type Way = { from: Vine | null; to: Vec3 };
type Line = { on: number; wide: number; rest: number; low: Vector3; high: Vector3; id: number };

export function createWindows() {
  const a = new Vector3(), hero = new Vector3(), lines: Line[] = Array.from({ length: 3 }, () => ({ on: 0, wide: 1, rest: 1, low: new Vector3(), high: new Vector3(), id: -1 })), wanted: { id: number; pos: Vec3; up: number; wide: number; rest: number }[] = []; let count = 0;
  const want = (id: number, pos: Vec3, up: number, wide: number, rest: number) => { const w = (wanted[count++] ??= { id, pos, up, wide, rest }); w.id = id; w.pos = pos; w.up = up; w.wide = wide; w.rest = rest; };
  return {
    /** `body`: the hero as he is drawn, in renderer axes, like `eye`. */
    frame(dt: number, s: GameState, way: Way, body: Vector3, eye: Vector3, show: Vector4[]): void {
      count = 0; const { from, to } = way, far = hero.copy(body).sub(eye).length(); hero.divideScalar(far || 1);
      if (from) for (const h of s.hazards) {
        if (h.phase === "slipped") continue; const spec = s.level.hazards[h.id], mine = crosses(spec, from.anchor, to); toView(h.pos, a).sub(eye); const deep = a.dot(hero);
        // Passed, and between him and the lens: it dissolves as a whole. What lies 2 m behind it stays.
        if (!mine) { if (deep > -2 && deep < far - 0.6) want(h.id, h.pos, 1.1, 2.3, -2.2); } else if (deep > 2) want(100 + h.id, h.pos, 1.6, 1.25, 1.7);
      }
      if (s.queen.sees && !s.queen.catching) want(99, s.queen.pos, 0.9, 0.8, 1.2);
      // A line stays with its thing, so that nothing flickers. A free line takes the next one.
      for (const l of lines) { let has = false; for (let i = 0; i < count; i++) if (wanted[i].id === l.id) has = true; l.on += ((has ? 1 : 0) - l.on) * (1 - Math.exp(-(has ? 11 : 7) * dt)); if (!has && l.on < 0.03) { l.id = -1; l.on = 0; } }
      for (let i = 0; i < count; i++) {
        const w = wanted[i], l = lines.find((x) => x.id === w.id) ?? lines.find((x) => x.id === -1); if (!l) continue;
        l.id = w.id; l.wide = w.wide; l.rest = w.rest; toView(w.pos, l.low); l.high.copy(l.low); if (w.rest < 0) { l.low.y += w.up; l.high.y += w.up; } else { l.low.y += 0.4; l.high.y += w.up; }
      }
      // shade.ts looks at the first line to see whether there is any.
      let n = 0; for (const l of lines) if (l.id !== -1 && l.on > 0.01) { a.copy(l.low).sub(eye); show[n * 2].set(a.x, a.y, a.z, l.wide * l.on); a.copy(l.high).sub(eye); show[n * 2 + 1].set(a.x, a.y, a.z, l.rest); n++; }
      for (; n < 3; n++) show[n * 2].w = 0;
    },
  };
}
