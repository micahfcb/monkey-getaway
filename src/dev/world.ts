/**
 * Test page of the picture: /src/dev/world.html?level=pond1&tier=low|middle|high&w=1280&h=800
 * It plays the real rules with a scripted player, and steps the clock itself, so it also works in a hidden tab.
 * In the console: await world.ready, then world.run(seconds), world.to(row), world.jpeg(), world.numbers().
 */
import { bench, createScene } from "../scene/index.ts";
import { copyInto, copyOf, createGame, step } from "../sim/index.ts";
import { LEVELS_BY_NAME } from "../sim/rush/levels/index.ts";
import { person } from "../sim/rush/players.ts";
import type { Run } from "../sim/rush/run.ts";
import { PATHS } from "../sim/rush/tuning.ts";
import type { GameEvent, Quality } from "../sim/types.ts";

const ask = new URLSearchParams(location.search), w = Number(ask.get("w") ?? 1280), h = Number(ask.get("h") ?? 800), DT = 1 / 60;
const canvas = document.querySelector("canvas")!; canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
const scene = createScene(canvas, (ask.get("tier") ?? "high") as Quality); scene.resize(w, h, Number(ask.get("ratio") ?? 1));
const level = LEVELS_BY_NAME[ask.get("level") ?? "pond1"], player = person(0.2, 0, 1, { shaky: 0.03, knows: true }), now = createGame(level), before = copyOf(now), events: GameEvent[] = [];
const draw = (dt = DT) => scene.render(before, now, 1, dt);
function tick(paint = true): void { copyInto(before, now); for (const e of step(now, player(now as Run, DT))) { events.push(e); scene.event(e, now); } if (paint) draw(); }
const world = {
  scene, bench, events, state: () => now, draw,
  run(seconds: number) { for (let i = 0; i < seconds * 60; i++) tick(); },
  /** Plays on without a picture until this row, and then lets the camera arrive. */
  to(row: number) { while (now.rush!.z < row * PATHS.row - 6 && now.phase !== "won") tick(false); scene.event({ type: "restart", vine: 0 }, now); world.run(1); },
  jpeg: (quality = 0.93) => { draw(0); return canvas.toDataURL("image/jpeg", quality); },
  numbers: () => ({ ...scene.stats(), programs: bench.picture!.renderer.info.programs!.length, geometries: bench.picture!.renderer.info.memory.geometries, bytes: Math.round(bench.bytes!() / 1e6) }),
  ready: scene.load(level, "yaya", () => {}).then(() => { now.time = 0.001; draw(0); return true; }),
};
Object.assign(window, { world });
