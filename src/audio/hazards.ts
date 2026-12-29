/** Trucks, balls and animals: when they are heard, how loud, and that a warning ends exactly when the danger begins. */
import type { GameState, HazardKind, HazardSpec, HazardState, Vec3 } from "../sim/types.ts";
import { badVine, HIGH, LOW } from "../sim/rush/course.ts";
import { opened } from "../sim/rush/gadgets.ts";
import { GIFTS } from "../sim/rush/monkeys.ts";
import { signFor, wayAt } from "../sim/rush/ocean.ts";
import { midOf, zOf } from "../sim/rush/shape.ts";
import { PATHS } from "../sim/rush/tuning.ts";
import type { Desk } from "./desk.ts";
import { CUES } from "./sounds/dangers.ts";
import type { Voice } from "./voices.ts";

/** What moves, and what comes down. */
export const KINDS: Record<HazardKind, { go: string; land: string }> = {
  truck: { go: "truck.jump", land: "truck.land" }, jeep: { go: "jeep.pass", land: "soft.land" }, ball: { go: "ball.fly", land: "ball.land" }, horse: { go: "horse.kick", land: "soft.land" },
  trex: { go: "trex.throw", land: "ball.land" }, pig: { go: "pig.mud", land: "soft.land" }, cow: { go: "cow.step", land: "soft.land" }, rock: { go: "rock.rise", land: "soft.land" }, thrown: { go: "ball.fly", land: "soft.land" },
};
/** From here on a danger concerns him, and everything else steps back for it. */
const CLOSE = 0.6;
const VEHICLES: readonly HazardKind[] = ["truck", "jeep"];
type Both = { state: HazardState; spec: HazardSpec | undefined };

export class Hazards {
  private readonly cues = new Map<number, Voice>();
  private readonly desk: Desk;
  private warned = -1;
  private nextCue = 0;
  private pathCue: Voice | null = null;
  constructor(desk: Desk) { this.desk = desk; }

  private find(s: GameState, id: number): Both | null {
    const state = s.hazards.find((h) => h.id === id);
    return state ? { state, spec: s.level.hazards.find((h) => h.id === id) } : null;
  }
  /** The place that he has to cross: the middle of its way, not where it hides now. */
  private spot({ state, spec }: Both): Vec3 { return spec ? { x: (spec.from.x + spec.to.x) / 2, y: 0, z: (spec.from.z + spec.to.z) / 2 } : state.pos; }

  /**
   * A crossing truck starts signalling while it is still on the far bank.
   * Stationary gates, rocks and gaps never send a sign event. Read the same
   * row as the collision check, using travel time instead of sound distance.
   * Leave boss signals to the boss, and the choice of a free lane to the player.
   */
  ahead(s: GameState) {
    const r = s.rush, course = s.level.course, d = this.desk;
    if (!r?.free || !course || r.foe || r.fling >= 0 || r.lesson?.waiting ||
        (s.phase !== "swing" && s.phase !== "fly") || d.now < this.nextCue) return;
    const far = r.z + r.speed * 2.15;
    for (let row = Math.floor(r.z / PATHS.row); row < course.rows.length && zOf(row) <= far; row++) {
      const sign = signFor(course.rows[row], r.path, wayAt(course.ocean, r.high, row));
      if (!sign || sign === "." || sign === "#" || opened(r, row, r.path) || GIFTS[s.monkey.id].soft.includes(sign)) continue;
      const gap = badVine(sign), distance = (gap ? zOf(row) : midOf(row)) - r.z;
      if (distance < 0) continue;
      // Wait for this one to pass before drawing attention to the next.
      if (distance < r.speed * Math.max(0.48, s.monkey.safe) || distance + r.z > far) return;
      const over = (LOW.has(sign) || gap || sign === "g") && (s.level.moves?.includes("up") ?? true);
      const under = HIGH.has(sign) && (s.level.moves?.includes("down") ?? true);
      const guided = r.lesson?.wants ?? r.glow;
      const name = guided === "left" || guided === "right" ? "path.across"
        : over ? "path.over" : under ? "path.under" : "path.across";
      // A swipe can change the required move within the same row.
      if (row === this.warned && this.pathCue?.name === name) return;
      this.pathCue = d.voices.play(name, { group: "danger", take: 0, gain: 0.85 });
      if (this.pathCue) {
        this.warned = row;
        this.nextCue = d.now + 1.1;
        d.hush(6, 0.35);
      }
      return;
    }
  }

  sign(s: GameState, id: number) {
    // Keep a vehicle's own revs or horn behind the lane cue. A vehicle
    // crossing another lane must never take over the warning channel.
    const course = s.rush && !s.rush.foe;
    if (course) this.ahead(s);
    const h = this.find(s, id); if (!h) return;
    const d = this.desk, w = d.where(this.spot(h)), name = `${h.state.kind}.warn` as const, cue = name in CUES ? CUES[name as keyof typeof CUES] : 1.3;
    if (w.near < 0.25) return;
    const rate = Math.max(0.75, Math.min(1.4, cue / (h.spec?.sign ?? cue))), close = !course && w.near >= CLOSE;
    // Two rhythms at once would say nothing. The nearer one speaks, and the other one only when nobody did.
    if (!close && !d.seldom("far sign", 3)) return;
    if (close) { d.hush(7, cue / rate); for (const g of ["voice", "others", "reward"] as const) d.mixer.duck(g, 5, cue / rate); d.mixer.update(); }
    // The only sound without chance: he learns it by heart.
    const voice = d.voices.play(name, { group: close ? "danger" : "others", take: 0, rate, gain: close ? 0.75 + 0.25 * w.near : course ? 0.28 : 0.2 + 0.5 * w.near, pan: w.pan, cut: close ? undefined : w.cut });
    if (voice) this.cues.set(id, voice);
  }
  active(s: GameState, id: number) { const h = this.find(s, id); this.cues.delete(id); if (h) this.desk.say(KINDS[h.state.kind].go, "others", { from: this.spot(h) }); }
  land(s: GameState, id: number) { const h = this.find(s, id); if (h) this.desk.say(KINDS[h.state.kind].land, "others", { from: h.state.pos }); }
  /** All warnings end: a pause, or another level. */
  calm() {
    for (const v of this.cues.values()) this.desk.voices.stop(v, 0.06);
    this.cues.clear();
    this.desk.voices.stop(this.pathCue, 0.04);
    this.pathCue = null;
    this.warned = -1;
    this.nextCue = 0;
  }

  /** How much danger is close, 0 to 1. */
  threat(s: GameState): number { let t = 0; for (const state of s.hazards) if (state.phase === "sign" || state.phase === "active") t = Math.max(t, this.desk.where(this.spot({ state, spec: s.level.hazards.find((h) => h.id === state.id) })).near); return t; }
  /** The engine of the nearest vehicle. It waits, it howls in the air, and with a peel under its wheels it dies away. */
  engine(s: GameState) {
    let best: HazardState | null = null, near = 0.12;
    for (const h of s.hazards) if (VEHICLES.includes(h.kind)) { const n = this.desk.where(h.pos).near; if (n > near) { near = n; best = h; } }
    if (!best) { this.desk.voices.bed("motor", "world", 0, 1, 2600, "motor", 0); return; }
    const w = this.desk.where(best.pos), rate = { away: 0.85, sign: 0.95 + 0.25 * Math.min(1, best.phaseTime / 1.5), active: 1.5, slipped: Math.max(0.5, 0.9 - best.phaseTime * 0.4) }[best.phase];
    const load = { away: 0.6, sign: 0.35, active: 1, slipped: Math.max(0, 0.7 - best.phaseTime) }[best.phase]; // the warning does its own revving
    this.desk.voices.bed("motor", "world", near * load, rate * (best.kind === "jeep" ? 1.3 : 1), w.cut ?? 5200, "motor", w.pan);
  }
}
