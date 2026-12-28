/**
 * Test page of the picture: /src/dev/world.html?tier=low|middle|high&w=1280&h=800&level=1&plain=1
 * It plays the real rules with a scripted hand, and steps the clock itself, so it also works in a hidden tab.
 * In the console: hero(), at(vine, moment), run(seconds), jpeg(), numbers().
 */
import { createScene, bench } from "../scene/index.ts";
import { ALL_LEVELS as LEVELS, copyInto, copyOf, createGame, step } from "../sim/index.ts";
import type { Command, GameEvent, GameState, Quality } from "../sim/types.ts";

const ask = new URLSearchParams(location.search), w = Number(ask.get("w") ?? 1280), h = Number(ask.get("h") ?? 800), tier = (ask.get("tier") ?? "high") as Quality;
const canvas = document.querySelector("canvas")!; canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
const scene = createScene(canvas, tier); scene.resize(w, h, Number(ask.get("ratio") ?? 1));
const level = LEVELS[Number(ask.get("level") ?? 1) - 1];
let now = createGame(level), before = copyOf(now);
const events: GameEvent[] = [];
const draw = (dt = 1 / 60) => scene.render(before, now, 1, dt);
function tick(commands: Command[] = [], paint = true): GameEvent[] { copyInto(before, now); const e = step(now, commands); events.push(...e); for (const x of e) scene.event(x, now); if (paint) draw(); return e; }

/** A steady hand: pulls toward a vine, waits, lets go. Returns when he hangs on it. `stop` ends early. */
function hop(to: number, stop?: (s: GameState) => boolean): boolean {
  const from = level.vines.find((v) => v.id === now.monkey.vine)!, goal = level.vines.find((v) => v.id === to)!, yaw = Math.atan2(goal.anchor.x - from.anchor.x, goal.anchor.z - from.anchor.z), far = Math.hypot(goal.anchor.x - from.anchor.x, goal.anchor.z - from.anchor.z), pull = Math.min(1, far / 6.6);
  for (let i = 0; i < 60; i++) { tick([{ type: "aim", pull: pull * Math.min(1, i / 25), yaw }]); if (stop?.(now)) return true; }
  tick([{ type: "release" }]);
  for (let i = 0; i < 240; i++) { if (stop?.(now)) return true; tick(); if (now.monkey.vine === to && now.phase === "hang") return false; if (now.phase === "ready" && i > 30) return false; }
  return false;
}
const api = {
  scene, bench, state: () => now, tick, hop, draw,
  /** Puts him on a vine, and lets the camera arrive. */
  at(vine: number, wait = 1.2) { now = createGame(level); now.monkey.vine = vine; const v = level.vines.find((x) => x.id === vine)!; now.monkey.pos = { x: v.anchor.x, y: v.anchor.y - v.length, z: v.anchor.z }; now.queen.sees = v.seen; before = copyOf(now); scene.event({ type: "restart", vine }, now); api.run(wait); },
  /** Right at the boss of this level. `until`: runs until this is true, at most `most` seconds. */
  boss(stage: 1 | 2 | 3 = 1, until?: (s: GameState) => boolean, most = 60) { now = createGame(level, "yaya", 0, stage); before = copyOf(now); scene.event({ type: "restart", vine: now.monkey.vine ?? 0 }, now); for (let i = 0; i < most * 60 && !until?.(now); i++) tick([], false); before = copyOf(now); for (let i = 0; i < 90; i++) draw(); return now.boss?.mode; },
  run(seconds: number) { for (let i = 0; i < seconds * 60; i++) tick(); },
  /** The picture as a file on the test server is not needed: the address goes back to the caller. */
  jpeg: (quality = 0.93) => { draw(0); return canvas.toDataURL("image/jpeg", quality); },
  numbers: () => ({ ...scene.stats(), programs: bench.picture!.renderer.info.programs!.length, geometries: bench.picture!.renderer.info.memory.geometries, bytes: Math.round(bench.bytes!() / 1e6) }),
  events,
};
export type World = typeof api;
Object.assign(window, { world: api, ready: false });
await scene.load(level, "yaya", (k) => { (window as { done?: number }).done = k; }).catch((e: Error) => { document.title = String(e.stack); throw e; }); draw(0); Object.assign(window, { ready: true });
if (ask.has("live")) { let last = performance.now(); const loop = (t: number) => { const dt = Math.min(0.05, (t - last) / 1000); last = t; tick([], false); draw(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
