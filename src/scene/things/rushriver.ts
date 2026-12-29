/**
 * The ropes of the rivers in the rush, in one draw call: those on which a vine slides from path to path, with a golden ring on the water that shows where it
 * is, and the zip lines. With them comes the foam of foam.ts. The rules are in sim/rush/river.ts, and the vines themselves in vines.ts.
 */
import { slideAt, zipAt } from "../../sim/rush/river.ts";
import { bendOf, midOf, xOf, zOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import type { Kit, Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { createFoam } from "./foam.ts";
import { createToybox, type Rig } from "./rig.ts";
import { movingSkin } from "./skin.ts";

/** art/world/river.py: length of the rope. It lies so far over the end of the vine, and is so thick. */
const ROPE = 8, OVER = 0.25, THICK = 2.6, ZIP = 3.4;
const SEEN = { low: 34, middle: 40, high: 46 };
type Part = { rig: Rig; z: number };

export function createRushRiver(kit: Kit, model: Model, setup: Setup) {
  const { level } = setup, { slides, zips, falls, rapids } = level.course!.river, foam = falls.length || rapids.length ? createFoam(kit, setup) : null, skin = movingSkin(kit, model), box = createToybox(model, skin, slides.length * 14 + zips.reduce((n, z) => n + z.paths.length * 3 + 6, 0) + 1, 14, { still: true }), all: Part[] = [], high = PATHS.top + OVER;
  const stand = (name: string, x: number, y: number, z: number, yaw = 0, size: [number, number, number] = [1, 1, 1]): Rig => { const rig = box.make(name); rig.root.position.set(x, y, -z); rig.root.rotation.y = yaw; rig.root.scale.set(...size); all.push({ rig, z }); return rig; };
  /** A rope from one place to another. */
  const rope = (ax: number, az: number, bx: number, bz: number, thick: number) => stand("line", (ax + bx) / 2, high, (az + bz) / 2, Math.atan2(bz - az, bx - ax), [Math.hypot(bx - ax, bz - az) / ROPE, thick, thick]);
  const sliders = slides.map((s) => {
    const z = zOf(s.row), a = xOf(Math.min(s.path, s.was)) + bendOf(z), b = a + PATHS.wide; rope(a - 0.7, z, b + 0.7, z, THICK); for (const x of [a - 0.7, b + 0.7]) stand("knob", x, high, z, 0, [2.2, 2.2, 2.2]);
    for (const x of [a - 0.9, b + 0.9]) stand("buoy", x, 0, z); for (let i = 0; i < 6; i++) stand("cork", a + ((i + 0.5) / 6) * PATHS.wide, 0.02, z);
    return { s, z, x: xOf(s.path) + bendOf(z), pulley: stand("pulley", a, high, z, 0, [2.4, 2.4, 2.4]), ring: stand("ring", a, 0.1, z, 0, [0.6, 0.9, 0.45]) };
  });
  const lines = zips.map((zip) => {
    const { row, paths } = zip, from = zOf(row) - 0.8, to = midOf(row + paths.length - 1) + 1.6, spot = (z: number): [number, number] => [(zipAt(zip, z) ?? xOf(paths[paths.length - 1])) + bendOf(z), z], stops = [from, ...paths.map((_, i) => midOf(row + i)), to];
    for (let i = 1; i < stops.length; i++) rope(...spot(stops[i - 1]), ...spot(stops[i]), ZIP); for (const z of [from, to]) { const [x] = spot(z); stand("knob", x, high, z, 0, [3.4, 3.4, 3.4]); }
    return { zip, home: spot(zOf(row)), pulley: stand("pulley", 0, high, zOf(row), 0, [3, 3, 3]) };
  });
  return {
    roots: [box.mesh, ...(foam ? [foam.root] : [])],
    frame(f: Frame): void {
      const { state, time, camera } = f; foam?.frame(f);
      const r = state.rush!, eye = -camera.position.z, seen = SEEN[kit.quality];
      for (const { s, z, x, pulley, ring } of sliders) { const now = x + slideAt(s, (r.z - z) / r.speed); pulley.root.position.x = now; ring.root.position.set(now, 0.1 + 0.03 * Math.sin(time * 1.6), -z); ring.root.rotation.y = time * 0.5; }
      for (const { zip, home, pulley } of lines) {
        const on = r.zip >= 0 && zips[r.zip] === zip, z = on ? r.z + 0.7 : home[1]; pulley.root.position.set(on ? (zipAt(zip, z) ?? r.side) + bendOf(z) : home[0], high, -z); pulley.root.rotation.y = Math.atan2(PATHS.row, (zip.paths[1] - zip.paths[0]) * PATHS.wide);
      }
      for (const p of all) p.rig.show(p.z - eye > -5 && p.z - eye < seen); for (const { pulley } of lines) pulley.show(-pulley.root.position.z - eye > 0 && -pulley.root.position.z - eye < seen);
      box.flush(camera.position);
    },
    clear(): void { foam?.clear(); box.clear(); skin.dispose(); },
  };
}
