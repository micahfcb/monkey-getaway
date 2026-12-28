/**
 * What a peel does to a vehicle, as the player sees it: it squashes like a cushion, skids and spins on its own banana for a good second while stars
 * circle over it, and goes out with a pop of stuffing. The rules only know that it is gone. This changes the copy of the state that the scene draws.
 */
import { Vector3, type PerspectiveCamera } from "three";
import type { GameState, HazardState, Vec3 } from "../../sim/types.ts";
import { toView } from "../kit.ts";
import type { BurstKind } from "../burst.ts";

type Tools = { burst(kind: BurstKind, pos: Vec3, amount: number): void; ripple(x: number, z: number, power: number): void; water(p: Vec3): boolean; crown(p: Vec3, size: number): void; watch(at: Vec3 | null): void; kick(power: number): void };
/** Seconds: flat, spinning, gone. `skid`: metres. `hop`: speed upward. */
const SHOW = { flat: 0.2, spin: 1.35, pop: 0.3, skid: 2.3, hop: 3.4, fall: 13 };
/** Moments of the phase `slipped` as movers.ts draws it: from here on it shrinks, and here it is gone. */
const SHRINK = 0.95, GONE = 1.4;
type Show = { id: number; age: number; at: Vec3; from: Vec3; way: Vec3; up: number; stars: number };

export function createHits(tools: Tools) {
  const shows: Show[] = [], spare: Show[] = [], v = new Vector3(), star: Vec3 = { x: 0, y: 0, z: 0 };
  const across = (x: number, y: number, z: number, camera: PerspectiveCamera) => { star.x = x; star.y = y; star.z = z; return toView(star, v).project(camera).x; };
  return {
    /** A peel has hit it. `h` is the state of the rules. */
    start(h: HazardState, camera: PerspectiveCamera, calm: boolean): void {
      const { x, y, z } = h.pos, top = star, eye = camera.position, near = 1.3 / Math.max(3, Math.hypot(eye.x - x, -eye.z - z)); // before it, so that the stars do not start inside of it
      top.x = x + (eye.x - x) * near; top.y = y + 0.9; top.z = z + (-eye.z - z) * near;
      tools.burst("star", top, 16); tools.burst("banana", top, 9); tools.burst("cotton", top, 12); if (!calm) tools.kick(0.5);
      // Balls keep the path of the rules, and jeeps on a bridge fall into the river there.
      if (h.kind === "ball" || h.kind === "rock" || h.kind === "jeep") return;
      const speed = Math.hypot(h.vel.x, h.vel.z) || 1, w = spare.pop() ?? { id: 0, age: 0, at: { x: 0, y: 0, z: 0 }, from: { x: 0, y: 0, z: 0 }, way: { x: 0, y: 0, z: 0 }, up: 0, stars: 0 };
      w.id = h.id; w.age = w.stars = 0; w.up = SHOW.hop; w.from.x = w.at.x = x; w.from.y = w.at.y = y; w.from.z = w.at.z = z; w.way.x = (h.vel.x / speed) * SHOW.skid; w.way.z = (h.vel.z / speed) * SHOW.skid;
      // It must not leave the picture before the fun is over: then it skids toward the middle.
      const then = across(x + w.way.x, y, z + w.way.z, camera); if (Math.abs(then) > 0.5) { const [rx, , rz] = camera.matrixWorld.elements, to = then > 0 ? -SHOW.skid : SHOW.skid; w.way.x = rx * to; w.way.z = -rz * to; }
      shows.push(w);
    },
    frame(dt: number, s: GameState): void {
      for (let i = shows.length - 1; i >= 0; i--) {
        const w = shows[i], h = s.hazards[w.id], { flat, spin, pop } = SHOW; if (!h || h.phase !== "slipped" || h.kind === "ball") { shows.splice(i, 1); spare.push(w); if (!shows.length) tools.watch(null); continue; }
        const was = w.age, t = (w.age += dt) - flat, all = spin + pop, { at } = w;
        if (t > all) { h.phaseTime = Math.max(h.phaseTime, GONE + 0.01); h.pos.x = at.x; h.pos.y = at.y; h.pos.z = at.z; if (was - flat <= all && shows[shows.length - 1] === w) tools.watch(null); continue; }
        if (t < 0) { h.phase = "away"; h.phaseTime = 0.24 * (w.age / flat) ** 2; }
        else {
          const k = Math.min(1, t / spin), slide = 1 - (1 - k) * (1 - k); at.x = w.from.x + w.way.x * slide; at.z = w.from.z + w.way.z * slide;
          const high = at.y > 0; w.up -= SHOW.fall * dt; at.y += w.up * dt; if (at.y < 0) { at.y = 0; if (high && w.up < -2) { if (tools.water(at)) { tools.burst("drop", at, 14); tools.ripple(at.x, at.z, 1); if (s.phase !== "splash") tools.crown(at, 1.5); } else tools.burst("cotton", at, 5); } w.up = w.up < -2 ? -w.up * 0.36 : 0; }
          h.phaseTime = t < spin ? k * SHRINK : SHRINK + ((t - spin) / pop) * (GONE - SHRINK);
          if (was - flat < spin && t >= spin) { star.x = at.x; star.y = at.y + 0.7; star.z = at.z; tools.burst("cotton", star, 16); tools.burst("star", star, 6); if (tools.water(at)) tools.ripple(at.x, at.z, 0.8); }
          // Dizzy: small stars run around over its roof.
          if (t < spin && t > w.stars) { w.stars = t + 0.07; const a = t * 8; star.x = at.x + Math.cos(a) * 0.95; star.y = at.y + 2.1; star.z = at.z + Math.sin(a) * 0.95; tools.burst("dizzy", star, 1); }
        }
        h.pos.x = at.x; h.pos.y = at.y; h.pos.z = at.z; tools.watch(at);
      }
    },
    clear(): void { while (shows.length) spare.push(shows.pop()!); tools.watch(null); },
  };
}
