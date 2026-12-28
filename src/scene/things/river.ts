/**
 * What only the rivers have, in one draw call: bridges, the mill wheel, the rails and ropes on which drifting vines slide, and the swim rings and baskets
 * of the jeeps. The mill stands where the rules put two houses in a row: the first one is the mill, the second its barn.
 */
import { anchorAt } from "../../sim/index.ts";
import type { Vec3, Vine } from "../../sim/types.ts";
import { throwsShade, turn, type Kit, type Model } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { bend, deckOf } from "./deck.ts";
import { createDrivers } from "./drivers.ts";
import { isMill, onRope } from "./hosts.ts";
import { createToybox, type Rig, type Toybox } from "./rig.ts";
import { movingSkin } from "./skin.ts";

/** art/world/river.py: middle of the wheel in the mill, and the lengths of rail and rope. */
const WHEEL = { x: -0.42, y: 1.72, z: 2.68, r: 1.3 }, RAIL = 2, ROPE = 8;
/** The rail lies so far over the end of the branch. The rope of a ferry hangs between two masts, which stand so far to the left. */
const OVER = 0.3, MAST = 2.4, ARM = 7.7;
const SEEN = { low: 38, middle: 48, high: 60 }, FINE = { low: 11, middle: 15, high: 22 };
/** What the water carries under a vine is small, so it goes sooner. */
const NEAR = { low: 17, middle: 24, high: 32 };

type Slider = { vine: Vine; pulley: Rig; loop: Rig | null; floats: { rig: Rig; x: number; z: number; phase: number }[]; still: Rig[] };

export function createRiver(kit: Kit, model: Model, toys: Toybox, setup: Setup) {
  const { level } = setup, skin = movingSkin(kit, model), decks = (level.bridges ?? []).map((b) => deckOf(b, kit.height)), bent = new Map(decks.flatMap((d, i) => ["", ".light"].map((form) => [`bridge${i}${form}`, bend(model.geometry(`bridge${form}`), d)] as const)));
  const drifts = level.vines.filter((v) => v.drift), many = decks.length * 3 + 2 + level.hazards.length * 2 + drifts.reduce((n, v) => n + 11 + Math.ceil(v.drift!.amplitude * 5), 0);
  // The bridge is there twice: flat in the file, which nobody shows, and bent.
  const box = createToybox(model, skin, many, FINE[kit.quality], { still: true, extra: bent }), seen = SEEN[kit.quality], near = NEAR[kit.quality], all: Rig[] = [];
  for (const g of bent.values()) g.dispose();
  const stand = (name: string, x: number, y: number, z: number, yaw = 0, size: [number, number, number] = [1, 1, 1]): Rig => { const r = box.make(name); r.root.position.set(x, y, -z); r.root.rotation.y = yaw; r.root.scale.set(...size); return r; }, still = (...a: Parameters<typeof stand>): Rig => { const r = stand(...a); all.push(r); return r; };

  decks.forEach((d, i) => {
    const { from, to } = d.bridge; still(`bridge${i}`, (from.x + to.x) / 2, 0, (from.z + to.z) / 2, d.yaw);
    [from, to].forEach((p, k) => { const o = k ? to : from, q = k ? from : to, away = 0.32 / d.long; still("pier", p.x + (o.x - q.x) * away, d.ends[k] - 0.03, p.z + (o.z - q.z) * away, d.yaw, [1, 1, d.bridge.width / 2]); });
  });

  const wheels = level.blockers.filter((b) => isMill(level, b)).map((b) => {
    const house = still("mill", b.pos.x, kit.height(b.pos.x, b.pos.z) - 0.08, b.pos.z, turn(b.yaw + Math.PI), [b.size.x / 1.7, b.size.y / 5, b.size.z / 6]).root; house.updateMatrix();
    const rig = box.make("wheel"); rig.root.position.set(WHEEL.x, WHEEL.y, WHEEL.z).applyMatrix4(house.matrix); rig.root.rotation.y = house.rotation.y; all.push(rig); return { rig, foot: { x: rig.root.position.x - 1.2, y: 0.7, z: -rig.root.position.z } };
  });

  const sliders = drifts.map((vine): Slider => {
    const { axis, amplitude: far } = vine.drift!, { x, y, z } = vine.anchor, along = axis === "x" ? 0 : Math.PI / 2, ferry = onRope(vine), at = (k: number): [number, number] => (axis === "x" ? [x + k, z] : [x, z + k]), high = y + OVER, bits: Rig[] = [], end = far + (ferry ? 0.9 : 0.32);
    bits.push(still(ferry ? "line" : "rail", x, high, z, along, [(end * 2) / (ferry ? ROPE : RAIL), 1, 1]));
    for (const side of [-1, 1]) {
      const [ex, ez] = at(end * side); if (!ferry) { bits.push(still("knob", ex, high, ez, along)); continue; }
      const k = high / ARM; bits.push(still("mast", ex - MAST, 0, ez, 0, [1, k, 1]));
    }
    // A line of corks on the water below, with a buoy at each end: so far it swims, and then it comes back.
    const floats: Slider["floats"] = [], float = (name: string, k: number) => { const [fx, fz] = at(k); if (kit.height(fx, fz) > -0.05) return; floats.push({ rig: still(name, fx, 0, fz, along), x: fx, z: fz, phase: k * 1.3 }); };
    float("buoy", far + 0.8); float("buoy", -far - 0.8); const corks = Math.round((far * 2) / (ferry ? 0.8 : 0.42)); for (let i = 0; i < corks; i++) float("cork", ((i + 0.5) / corks - 0.5) * 2 * far);
    // A golden ring slides along the corks, always right below the vine.
    const loop = floats.length > 2 ? still("ring", x, 0.1, z, 0, [0.44, 0.7, 0.32]) : null;
    const pulley = still("pulley", x, high, z, along, ferry ? [1.5, 1.5, 1.5] : [1, 1, 1]); return { vine, pulley, loop, floats, still: bits };
  });

  const drivers = createDrivers(kit, toys, box, setup), hang: Vec3 = { x: 0, y: 0, z: 0 }; let drip = 0;
  function pose(time: number, picture: number): void {
    for (const s of sliders) { anchorAt(s.vine, time, hang); s.pulley.root.position.x = hang.x; s.pulley.root.position.z = -hang.z; if (s.loop) { s.loop.root.position.set(hang.x, 0.08 + 0.03 * Math.sin(picture * 1.6), -hang.z); s.loop.root.rotation.y = picture * 0.5; } for (const f of s.floats) { const { root } = f.rig; root.position.y = 0.02 + 0.03 * Math.sin(picture * 1.6 + f.phase); root.rotation.z = 0.12 * Math.sin(picture * 1.3 + f.phase * 2); } }
    for (const w of wheels) w.rig.root.rotation.z = picture * 0.8;
  }
  // The shade of what stands is painted once, before the first frame.
  pose(0, 0); throwsShade(box.mesh); box.flush(box.mesh.position);
  const small = new Set(sliders.flatMap((s) => [...s.floats.map((f) => f.rig), ...(s.loop ? [s.loop] : [])]));
  return {
    root: box.mesh,
    frame(f: Frame): void {
      pose(f.state.time, f.time); const eye = f.camera.position;
      for (const r of all) { const far = eye.z - r.root.position.z; r.show(far > -5 && far < (small.has(r) ? near : seen)); }
      drip -= f.dt; if (drip <= 0) { drip = 0.22; for (const w of wheels) if (w.rig.shown && eye.distanceTo(w.rig.root.position) < 26) kit.burst("drop", w.foot, 2); }
      drivers.frame(f); box.flush(eye);
    },
    clear(): void { box.clear(); skin.dispose(); },
  };
}
export type River = ReturnType<typeof createRiver>;
