/** Toys that only live here: parked vehicles in pale colours, small and far from the water, so that nobody takes them for a danger, and the animals of the farm. They greet him when he passes. */
import { Color } from "three";
import type { BlockerKind } from "../../sim/types.ts";
import { turn, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { random, smooth } from "../random.ts";
import { gaze } from "./movers.ts";
import type { Rig, Toybox } from "./rig.ts";

const PAINT = ["#a9c3cc", "#e0cfa6", "#b7c9a2", "#d9bcc4", "#c0b8d0", "#e6e2d6"].map((c) => new Color(c)), VEHICLES = ["van", "tractor", "jeep"];
/** 2 above the colour: the skin of the toys repaints the red of a jeep (skin.ts). */
const PALE = new Color("#d8cbb0").addScalar(2);
const HERD: Partial<Record<BlockerKind, string[]>> = { farmhouse: ["pig", "cow"], barn: ["horse", "pig"] };
/** At the rivers red jeeps are a danger, so none is parked there. And the mill has a small yard. */
const AT_RIVER = { vehicles: ["van", "tractor"], herd: { farmhouse: ["cow"], barn: ["pig"] } as typeof HERD };
type Toy = { rig: Rig; kind: string; animal: boolean; size: number; y: number; phase: number; /** Seconds since it began to greet. */ hello: number };

export function createYard(kit: Kit, box: Toybox, setup: Setup) {
  const { level } = setup, vehicles = level.place === "river" ? AT_RIVER.vehicles : VEHICLES, herd = level.place === "river" ? AT_RIVER.herd : HERD, rnd = random(level.seed * 7 + 3), all: Toy[] = [];
  const put = (kind: string, x: number, z: number, yaw: number, size: number, animal: boolean, dye?: Color) => { const rig = box.make(kind, dye), y = kit.height(x, z) - 0.02; rig.root.position.set(x, y, -z); rig.root.rotation.y = turn(yaw); rig.root.scale.setScalar(size); all.push({ rig, kind, animal, size, y, phase: rnd() * 9, hello: 9 }); };
  let car = 0; for (const p of setup.placements) if (p.kind === "vehicle") { const kind = vehicles[car % vehicles.length]; put(kind, p.x, p.z, p.yaw, p.size * 0.75, false, kind === "jeep" ? PALE : PAINT[Math.floor(p.mix * 5.99)]); car++; }
  // Animals stand on the land beside their house, where he can see them, and not below a vine.
  const taken: { x: number; z: number }[] = [];
  for (const b of level.blockers) for (const kind of herd[b.kind] ?? []) {
    let best: { x: number; z: number; cost: number } | null = null; const inside = (x: number, z: number) => level.blockers.some((o) => Math.abs(x - o.pos.x) < o.size.x / 2 + 0.9 && Math.abs(z - o.pos.z) < o.size.z / 2 + 0.9);
    for (let i = 0; i < 90; i++) {
      const a = rnd() * 6.283, r = Math.max(b.size.x, b.size.z) / 2 + 0.8 + rnd() * 2.6, x = b.pos.x + Math.sin(a) * r, z = b.pos.z + Math.cos(a) * r; if (kit.height(x, z) < 0.12 || inside(x, z) || taken.some((t) => Math.hypot(t.x - x, t.z - z) < 1.9)) continue;
      const cost = r + Math.cos(a) * 2.5 + (level.vines.some((v) => Math.hypot(v.anchor.x - x, v.anchor.z - z) < 1.6) ? 6 : 0); if (!best || cost < best.cost) best = { x, z, cost };
    }
    if (best) { taken.push(best); const v = level.vines.reduce((m, o) => (Math.hypot(o.anchor.x - best.x, o.anchor.z - best.z) < Math.hypot(m.anchor.x - best.x, m.anchor.z - best.z) ? o : m)); put(kind, best.x, best.z, Math.atan2(v.anchor.x - best.x, v.anchor.z - 3 - best.z), 1, true); }
  }
  return {
    frame({ state, time, dt, camera }: Frame): void {
      const him = state.monkey.pos;
      for (const o of all) {
        const { rig, kind } = o, { root, body, parts } = rig, far = camera.position.z - root.position.z; rig.show(far > -3 && far < 40); if (!rig.shown) continue;
        const gap = Math.hypot(him.x - root.position.x, him.z + root.position.z); if (gap < 7.5 && o.hello > 4) o.hello = 0; o.hello += dt; gaze(rig, him, 1);
        // A greeting: it ducks, then hops with joy. Between greetings it grazes and breathes.
        const t = o.hello, duck = smooth(0, 0.22, t) * (1 - smooth(0.22, 0.32, t)), hop = !kit.reducedMotion && t > 0.28 && t < 1.18 ? Math.abs(Math.sin(((t - 0.28) / 0.45) * Math.PI)) : 0, breathe = 0.014 * Math.sin(time * 2 + o.phase);
        root.position.y = o.y + hop * (o.animal ? 0.42 : 0.16); body.scale.set(1 + duck * 0.12, 1 - duck * 0.2 + hop * 0.08 + breathe, 1 + duck * 0.12);
        const head = parts[`${kind}.head`]?.[0]; if (head) { const graze = smooth(0.35, 0.8, Math.sin(time * 0.45 + o.phase)) * (t > 2 ? 1 : 0); head.rotation.set(graze * (0.75 + 0.06 * Math.sin(time * 9)) - hop * 0.3, 0.3 * Math.sin(time * 0.6 + o.phase) * (1 - graze), 0.05 * Math.sin(time * 1.3 + o.phase)); }
        parts[`${kind}.leg`]?.forEach((l, i) => { l.rotation.x = hop * (i < 2 ? -0.55 : 0.55); });
      }
    },
  };
}
