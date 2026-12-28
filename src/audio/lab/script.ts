/** States and events of a pretended level. It follows the numbers of the rules, so the sound can be measured without them. */
import type { BossId, GameEvent, GameState, HazardKind, Level, MonkeyId, PlaceId, Vine } from "../../sim/types.ts";

const zero = () => ({ x: 0, y: 0, z: 0 });
const STEP_Z = 4.6;
export function level(place: PlaceId = "pond", kinds: HazardKind[] = ["truck", "truck"], count = 14, boss?: BossId): Level {
  const vines: Vine[] = Array.from({ length: count }, (_, id) => ({ id, anchor: { x: id % 2 ? 1.2 : -1.2, y: 7, z: id * STEP_Z }, length: 5, way: id > 4 && id < 9 ? "hidden" : "main", seen: !(id > 4 && id < 9), flag: id === 0 || id === 9, banana: id % 2 === 1 || (id > 4 && id < 9), next: [id + 1] }));
  const at = [3.5, 10.5, 12.5, 6.5];
  return {
    id: `${place}-1`, number: 1, place, seed: 1, vines, blockers: [], shore: [], queenPath: [], goal: { x: 0, y: 0, z: count * STEP_Z }, bananaGoal: 6, boss,
    hazards: kinds.map((kind, id) => ({ id, kind, from: { x: -3, y: 0, z: at[id % 4] * STEP_Z }, to: { x: 3, y: 0, z: at[id % 4] * STEP_Z }, height: 4, sign: 1.5, active: 1.2, away: 1.5, offset: id * 2.1, radius: 1 })),
  };
}
export function still(l: Level = level(), monkey: MonkeyId = "yaya"): GameState {
  return {
    level: l, time: 0, phase: "hang", phaseTime: 0, monkey: { id: monkey, pos: { ...l.vines[0].anchor, y: 2 }, vel: zero(), vine: 0, swing: 0, heading: 0, eating: 0, safe: 0, bounces: 0 },
    aim: { pull: 0, yaw: 0, pumps: 0, ready: false, targetVine: null, landing: null, path: [] }, bananas: 0, peels: 0, taken: l.vines.map(() => false),
    hazards: l.hazards.map((h) => ({ id: h.id, kind: h.kind, phase: "away", phaseTime: 0, pos: { ...h.from }, vel: zero() })), flying: [], queen: { pos: zero(), sees: true, catching: false }, lastFlag: 0, hint: null, hiddenFalls: 0,
    stats: { hops: 0, misses: 0, bumps: 0, catches: 0, resets: 0 }, boss: l.boss ? { id: l.boss, stage: 1, mode: "wait", modeTime: 0, pos: { x: 0, y: 0, z: 6 }, yaw: 0, dizzy: 0, parts: [] } : null, goals: { friends: false, bananas: false, hiddenWay: false },
  };
}
/** One hop: 0.6 s to look, 1.4 s to pull, 0.35 s to swing, 0.8 s in the air. */
const HOP = [0.6, 2, 2.35, 3.15] as const;
export class Walk {
  readonly state: GameState;
  private hop = 0; private t = 0;
  done = false;
  constructor(l: Level = level(), monkey: MonkeyId = "yaya") { this.state = still(l, monkey); }
  /** What goes wrong on which hop: a bump, a fall in her sight, a fall out of it, a rough grab. */
  private readonly trouble: Record<number, "bump" | "seen" | "wet" | "rough"> = { 2: "rough", 4: "seen", 7: "wet", 11: "bump" };
  private readonly had = new Set<number>();

  step(dt: number): GameEvent[] {
    const s = this.state, e: GameEvent[] = [], before = this.t, m = s.monkey, i = this.hop, vines = s.level.vines;
    s.time += dt; s.phaseTime += dt;
    this.traffic(e, dt);
    if (this.done) return e;
    this.t += dt;
    const past = (x: number) => before < x && this.t >= x, phase = (p: GameState["phase"]) => { s.phase = p; s.phaseTime = 0; };
    const here = vines[i].anchor, there = vines[i + 1]?.anchor ?? s.level.goal;
    if (past(HOP[0])) { phase("pull"); e.push({ type: "pullStart" }); }
    if (s.phase === "pull") { s.aim.pull = Math.min(1, (this.t - HOP[0]) / 1.1); s.aim.ready = s.aim.pull > 0.35; s.aim.targetVine = s.aim.pull > 0.5 ? i + 1 : null; if (past(1.5) && i % 4 === 3) { s.aim.pumps = 1; e.push({ type: "pump", count: 1 }); } }
    if (past(1.2) && s.peels > 0 && (i === 3 || i === 10)) { s.peels--; e.push({ type: "throw" }); }
    if (past(1.7) && (i === 3 || i === 10)) { const h = s.hazards[i === 3 ? 0 : 1]; if (h) { h.phase = "slipped"; h.phaseTime = 0; e.push({ type: "slip", hazard: h.id }); } }
    if (past(HOP[1])) { phase("swing"); e.push({ type: "release", power: s.aim.pull }); }
    if (past(HOP[2])) { phase("fly"); m.vel = { x: 0, y: 3, z: 7 }; e.push({ type: "takeoff" }); }
    const k = s.phase === "fly" ? Math.min(1, (this.t - HOP[2]) / 0.8) : 0;
    m.pos = { x: here.x + (there.x - here.x) * k, y: 2, z: here.z + (there.z - here.z) * k };
    const bad = this.trouble[i], fresh = !this.had.has(i);
    if (past(HOP[3])) {
      if (fresh && (bad === "seen" || bad === "wet" || bad === "bump")) { this.had.add(i); if (bad === "bump") e.push({ type: "bump", hazard: 0 }); phase("fly"); e.push({ type: "fall", seen: bad !== "wet" }); return e; }
      m.vel = zero(); s.aim.pumps = 0; this.t = 0; this.hop++;
      if (this.hop >= vines.length) { phase("arrive"); e.push({ type: "arrive" }); s.goals.friends = true; this.done = true; return e; }
      this.arrive(e, bad !== "rough");
    } else if (this.t > HOP[3]) { // falling
      if (past(3.9)) { if (bad === "wet") { phase("splash"); e.push({ type: "splash", pos: m.pos, water: true }); } else { phase("caught"); s.stats.catches++; e.push({ type: "catch" }); } }
      if (past(5.4)) { m.vel = zero(); this.t = 0; if (bad === "wet") { this.hop = s.lastFlag; e.push({ type: "restart", vine: this.hop }); } phase("hang"); this.sight(e); }
    }
    return e;
  }
  private sight(e: GameEvent[]) { const s = this.state, sees = s.level.vines[this.hop].seen; if (sees !== s.queen.sees) { s.queen.sees = sees; e.push({ type: "sight", sees }); } }
  private arrive(e: GameEvent[], clean: boolean) {
    const s = this.state, v = s.level.vines[this.hop]; s.phase = "hang"; s.phaseTime = 0; s.monkey.vine = v.id; s.stats.hops++;
    e.push({ type: "grab", vine: v.id, clean }); this.sight(e);
    if (v.banana && !s.taken[v.id]) { s.taken[v.id] = true; s.bananas++; s.peels++; e.push({ type: "eat", bananas: s.bananas, peels: s.peels }); if (s.bananas >= s.level.bananaGoal) s.goals.bananas = true; }
    if (v.flag && v.id > s.lastFlag) { s.lastFlag = v.id; e.push({ type: "flag", vine: v.id }); }
  }
  private traffic(e: GameEvent[], dt: number) {
    this.state.hazards.forEach((h, i) => {
      const spec = this.state.level.hazards[i]; h.phaseTime += dt;
      if (this.state.time < spec.offset) return;
      const long = { away: spec.away, sign: spec.sign, active: spec.active, slipped: 6 }[h.phase];
      if (h.phaseTime < long) { if (h.phase === "active") h.pos = { x: spec.from.x + (spec.to.x - spec.from.x) * (h.phaseTime / long), y: 3, z: spec.from.z }; return; }
      h.phaseTime = 0;
      if (h.phase === "away") { h.phase = "sign"; e.push({ type: "sign", hazard: h.id }); } else if (h.phase === "sign") { h.phase = "active"; e.push({ type: "active", hazard: h.id }); }
      else { if (h.phase === "active") e.push({ type: "land", hazard: h.id }); h.phase = "away"; h.pos = { ...spec.from }; }
    });
  }
}
const p = { x: 1, y: 0, z: 4 };
/** Every event of the contract, some of them twice where they have two meanings. */
export const ALL: Record<string, GameEvent> = {
  pullStart: { type: "pullStart" }, pump: { type: "pump", count: 1 }, "release, weak": { type: "release", power: 0.35 }, "release, full": { type: "release", power: 1 }, takeoff: { type: "takeoff" }, "grab, clean": { type: "grab", vine: 1, clean: true }, "grab, rough": { type: "grab", vine: 1, clean: false },
  eat: { type: "eat", bananas: 1, peels: 1 }, throw: { type: "throw" }, noPeel: { type: "noPeel" }, slip: { type: "slip", hazard: 0 }, peelBounce: { type: "peelBounce", pos: p }, sign: { type: "sign", hazard: 0 }, active: { type: "active", hazard: 0 }, land: { type: "land", hazard: 0 }, bump: { type: "bump", hazard: 0 },
  "fall, seen": { type: "fall", seen: true }, "fall, unseen": { type: "fall", seen: false }, catch: { type: "catch" }, splash: { type: "splash", pos: p, water: true }, plop: { type: "splash", pos: p, water: false }, wall: { type: "wall", pos: p }, restart: { type: "restart", vine: 0 }, flag: { type: "flag", vine: 0 }, "sight, open": { type: "sight", sees: true }, "sight, shut": { type: "sight", sees: false }, hint: { type: "hint", vine: 1 }, arrive: { type: "arrive" }, won: { type: "won" },
  "bossMode, chew": { type: "bossMode", mode: "chew" }, "bossMode, warn": { type: "bossMode", mode: "warn" }, "bossMode, slide": { type: "bossMode", mode: "slide" }, bossHit: { type: "bossHit", stage: 1 }, bossNo: { type: "bossNo", pos: p }, bossWon: { type: "bossWon" },
};
export const KINDS: HazardKind[] = ["truck", "jeep", "ball", "horse", "trex", "pig", "cow", "rock"];
/** Stands beside one hazard of a kind, so that all of it is close. */
export function beside(kind: HazardKind, boss?: BossId): GameState { const s = still(level("pond", [kind], 14, boss)); s.monkey.pos = { x: 0, y: 2, z: 3 * STEP_Z }; s.time = 1; return s; }
