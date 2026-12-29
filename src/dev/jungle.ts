/**
 * Test page of the jungle: /src/dev/jungle.html?tier=low|middle|high&w=1280&h=800&avenue=1&world=river|ocean|volcano&amount=0.6
 * A careful scripted player runs the way. go(z) plays until he is there. It steps the clock itself, so it also works in a hidden tab.
 */
import { LEVELS_BY_NAME } from "../sim/rush/levels/index.ts";
import { createScene, bench } from "../scene/index.ts";
import { copyInto, copyOf, createGame, step } from "../sim/index.ts";
import { person, small } from "../sim/rush/players.ts";
import type { Run } from "../sim/rush/run.ts";
import type { Quality } from "../sim/types.ts";
import * as ways from "./ways.ts";

const ask = new URLSearchParams(location.search), w = Number(ask.get("w") ?? 1280), h = Number(ask.get("h") ?? 800), tier = (ask.get("tier") ?? "middle") as Quality;
const canvas = document.querySelector("canvas")!; canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
const scene = createScene(canvas, tier); scene.resize(w, h, Number(ask.get("ratio") ?? 1));
/** `play=river1`: a real level. */ const real = ask.get("play"), way = real ? LEVELS_BY_NAME[real] : ways[(ask.get("world") ?? "v4") as keyof typeof ways] ?? ways.v4, level = ask.has("avenue") ? { ...way, sections: undefined } : ask.has("amount") ? { ...way, sections: way.sections!.map((s) => ({ ...s, amount: Number(ask.get("amount")) })) } : way;
/** `bot=small&seed=4`: a small child plays. `dodges=1`: at a boss nobody knows the key. */ /** `bot=none`: nobody plays. */ const player = () => (ask.get("bot") === "none" ? () => [] : ask.get("bot") === "small" ? small(Number(ask.get("seed") ?? 4), !ask.has("dodges") && !!level.boss) : person(0.15, 0, Number(ask.get("seed") ?? 3), { shaky: 0, knows: !ask.has("dodges") && !!level.boss }));
/** `lost=3`: after three lost tries, so with five queens. `flag=0`: from the first flag. */
const begin = () => createGame(level, "yaya", { help: { lost: Number(ask.get("lost") ?? 0), falls: [] }, from: ask.has("flag") ? { flag: Number(ask.get("flag")), bananas: 0, caught: 0, misses: 0, hearts: 3 } : null });
let shown = false, now = begin(), before = copyOf(now), hand = player(), worst = { calls: 0, triangles: 0, at: 0, atCalls: 0 };
const draw = (dt = 1 / 60) => scene.render(before, now, 1, dt);
function tick(paint: boolean | number = true): void { copyInto(before, now); for (const e of step(now, api.idle ? [] : hand(now as Run, 1 / 60))) scene.event(e, now); if (paint) draw(paint === true ? 1 / 60 : paint); }
const api = {
  /** Hands off: he runs into the next danger, and a queen has to come. */ idle: false,
  scene, bench, state: () => now, tick, draw, level,
  start() { now = begin(); before = copyOf(now); hand = player(); if (!shown) scene.screen?.("play"); shown = true; scene.event({ type: "restart", vine: 0 }, now); },
  /** Runs until he is at this place. The last part is drawn, so that camera and vines have settled. */
  go(z: number) { if (now.monkey.pos.z > z) api.start(); for (let i = 0; i < 9000 && now.monkey.pos.z < z && now.phase !== "won"; i++) tick(now.monkey.pos.z > z - 14 || now.phase === "ready"); for (let i = 0; i < 2; i++) draw(0); return now.monkey.pos.z; },
  /** The whole way, every few frames drawn. The dearest picture. */
  table(every = 6) { api.start(); worst = { calls: 0, triangles: 0, at: 0, atCalls: 0 }; let sum = 0, n = 0; for (let i = 0; i < 9000 && now.phase !== "won"; i++) { tick(i % every === 0 && every / 60); if (i % every) continue; const s = scene.stats(); sum += s.triangles; n++; if (s.triangles > worst.triangles) { worst.triangles = s.triangles; worst.at = now.monkey.pos.z; } if (s.calls > worst.calls) { worst.calls = s.calls; worst.atCalls = now.monkey.pos.z; } } return { ...worst, mean: Math.round(sum / n) }; },
  /** Plays on for so many seconds and keeps a picture every so often. `api.shots` then holds them. */
  film(seconds: number, every: number, from = 0) { while (now.time < from && now.phase !== "won") tick(now.time > from - 1); api.shots = []; const falls: number[] = []; let next = 0; for (let t = 0; t < seconds && now.phase !== "won"; t += 1 / 60) { const n = now.stats.misses; tick(); if (now.stats.misses > n) falls.push(+now.time.toFixed(1)); if (t >= next) { next += every; api.shots.push(canvas.toDataURL("image/jpeg", 0.85)); } } return { n: api.shots.length, time: now.time, z: now.rush!.z, falls, hearts: now.rush!.foe?.hearts }; },
  shots: [] as string[],
  jpeg: (q = 0.92) => { draw(0); return canvas.toDataURL("image/jpeg", q); },
  numbers: () => ({ ...scene.stats(), programs: bench.picture!.renderer.info.programs!.length, geometries: bench.picture!.renderer.info.memory.geometries, bytes: Math.round(bench.bytes!() / 1e6) }),
};
Object.assign(window, { world: api, ready: false });
const began = performance.now(); await scene.load(level, "yaya", () => {}).catch((e: Error) => { document.title = String(e.stack); throw e; }); const loaded = Math.round(performance.now() - began); api.start(); draw(0); Object.assign(window, { ready: true, took: [loaded, Math.round(performance.now() - began)] });
