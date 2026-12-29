/** Pretended states and one sample of every event, so that each sound can be heard and measured for itself. */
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
const p = { x: 1, y: 0, z: 4 };
/** Every event of the contract, some of them twice where they have two meanings. */
export const ALL: Record<string, GameEvent> = {
  toy: { type: "gadget", chapter: "bloom" },
  "grab, clean": { type: "grab", vine: 1, clean: true }, "grab, rough": { type: "grab", vine: 1, clean: false }, lane: { type: "lane", way: 1 }, leap: { type: "leap" }, slide: { type: "slide" }, fling: { type: "fling" }, zip: { type: "zip" }, dive: { type: "dive" }, rapids: { type: "rapids" }, lift: { type: "lift" }, "smash, great": { type: "smash", great: true, pos: p }, "smash, small": { type: "smash", great: false, pos: p }, bend: { type: "bend" }, edge: { type: "edge", way: 1 }, tear: { type: "tear", vine: 1 },
  snack: { type: "snack", bananas: 1 }, "snack, twelfth": { type: "snack", bananas: 12 }, string: { type: "string", path: 1, good: true }, near: { type: "near" }, tag: { type: "tag", friend: 0 }, "crown, one more": { type: "crown", back: false }, "crown, back": { type: "crown", back: true }, last: { type: "last" }, lost: { type: "lost" },
  sign: { type: "sign", hazard: 0 }, active: { type: "active", hazard: 0 }, land: { type: "land", hazard: 0 }, bump: { type: "bump", hazard: 0 }, wall: { type: "wall", pos: p },
  "fall, seen": { type: "fall", seen: true }, "fall, unseen": { type: "fall", seen: false }, catch: { type: "catch" }, splash: { type: "splash", pos: p, water: true }, plop: { type: "splash", pos: p, water: false }, restart: { type: "restart", vine: 0 }, arrive: { type: "arrive" }, won: { type: "won" },
  "bossMode, chew": { type: "bossMode", mode: "chew" }, "bossMode, warn": { type: "bossMode", mode: "warn" }, "bossMode, slide": { type: "bossMode", mode: "slide" }, bossHit: { type: "bossHit", stage: 1 }, bossNo: { type: "bossNo", pos: p }, bossWon: { type: "bossWon" },
  surf: { type: "surf", giant: false }, "surf, giant": { type: "surf", giant: true }, foam: { type: "foam" }, jelly: { type: "jelly", whale: false }, "jelly, whale": { type: "jelly", whale: true }, beam: { type: "beam" }, stomp: { type: "stomp", pos: p, power: 1 },
  "learned, once": { type: "learned", move: "up", got: 1, of: 3 }, "learned, all": { type: "learned", move: "up", got: 3, of: 3 }, nope: { type: "nope", move: "up" }, flag: { type: "flag", flag: 0 }, creak: { type: "creak", vine: 1 },
};
export const KINDS: HazardKind[] = ["truck", "jeep", "ball", "horse", "trex", "pig", "cow", "rock"];
/** Stands beside one hazard of a kind, so that all of it is close. */
export function beside(kind: HazardKind, boss?: BossId): GameState { const s = still(level("pond", [kind], 14, boss)); s.monkey.pos = { x: 0, y: 2, z: 3 * STEP_Z }; s.time = 1; return s; }
