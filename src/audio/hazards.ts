/** Trucks, balls and animals: when they are heard, how loud, and that a warning ends exactly when the danger begins. */
import type { GameState, HazardKind, HazardSpec, HazardState, Vec3 } from "../sim/types.ts";
import type { Desk } from "./desk.ts";
import { CUES } from "./sounds/dangers.ts";
import type { Voice } from "./voices.ts";

/** What moves, and what comes down. */
export const KINDS: Record<HazardKind, { go: string; land: string }> = {
  truck: { go: "truck.jump", land: "truck.land" }, jeep: { go: "jeep.pass", land: "soft.land" }, ball: { go: "ball.fly", land: "ball.land" }, horse: { go: "horse.kick", land: "soft.land" },
  trex: { go: "trex.throw", land: "ball.land" }, pig: { go: "pig.mud", land: "soft.land" }, cow: { go: "cow.step", land: "soft.land" }, rock: { go: "rock.rise", land: "soft.land" },
};
/** From here on a danger concerns him, and everything else steps back for it. */
const CLOSE = 0.6;
const VEHICLES: readonly HazardKind[] = ["truck", "jeep"];
type Both = { state: HazardState; spec: HazardSpec | undefined };

export class Hazards {
  private readonly cues = new Map<number, Voice>();
  private readonly desk: Desk;
  constructor(desk: Desk) { this.desk = desk; }

  private find(s: GameState, id: number): Both | null {
    const state = s.hazards.find((h) => h.id === id);
    return state ? { state, spec: s.level.hazards.find((h) => h.id === id) } : null;
  }
  /** The place that he has to cross: the middle of its way, not where it hides now. */
  private spot({ state, spec }: Both): Vec3 { return spec ? { x: (spec.from.x + spec.to.x) / 2, y: 0, z: (spec.from.z + spec.to.z) / 2 } : state.pos; }

  sign(s: GameState, id: number) {
    const h = this.find(s, id); if (!h) return;
    const d = this.desk, w = d.where(this.spot(h)), name = `${h.state.kind}.warn` as const, cue = name in CUES ? CUES[name] : 1.3;
    if (w.near < 0.25) return;
    const rate = Math.max(0.75, Math.min(1.4, cue / (h.spec?.sign ?? cue))), close = w.near >= CLOSE;
    // Two rhythms at once would say nothing. The nearer one speaks, and the other one only when nobody did.
    if (!close && !d.seldom("far sign", 3)) return;
    if (close) { d.hush(7, cue / rate); for (const g of ["voice", "others", "reward"] as const) d.mixer.duck(g, 5, cue / rate); d.mixer.update(); }
    // The only sound without chance: he learns it by heart.
    const voice = d.voices.play(name, { group: close ? "danger" : "others", take: 0, rate, gain: close ? 0.75 + 0.25 * w.near : 0.2 + 0.5 * w.near, pan: w.pan, cut: close ? undefined : w.cut });
    if (voice) this.cues.set(id, voice);
  }
  active(s: GameState, id: number) { const h = this.find(s, id); this.cues.delete(id); if (h) this.desk.say(KINDS[h.state.kind].go, "others", { from: this.spot(h) }); }
  land(s: GameState, id: number) { const h = this.find(s, id); if (h) this.desk.say(KINDS[h.state.kind].land, "others", { from: h.state.pos }); }
  /** A danger that was stopped falls silent at once. That is a reward, and a warning that goes on would be a lie. */
  slip(s: GameState, id: number): Vec3 | undefined { this.desk.voices.stop(this.cues.get(id) ?? null, 0.06); this.cues.delete(id); return this.find(s, id)?.state.pos; }
  /** All warnings end: a pause, or another level. */
  calm() { for (const v of this.cues.values()) this.desk.voices.stop(v, 0.06); this.cues.clear(); }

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
