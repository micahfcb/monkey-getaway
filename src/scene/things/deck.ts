/** The hump of a bridge as it is drawn. The rules bend it between two points at height 0. Here both ends lie on the bank, and the middle is the same. */
import type { BufferGeometry } from "three";
import type { Bridge } from "../../sim/types.ts";
import { smooth } from "../random.ts";

/** Length of the flat model in art/world/river.py. */
const SPAN = 7;
export type Deck = { bridge: Bridge; long: number; /** Rotation of the model, whose +x runs from `from` to `to`. */ yaw: number; ends: [number, number]; /** Height of the boards at a share of the way. */ top(u: number): number; /** The same at a place, or null beside the bridge. */ at(x: number, z: number): number | null };

export function deckOf(bridge: Bridge, height: (x: number, z: number) => number): Deck {
  const { from, to } = bridge, dx = to.x - from.x, dz = to.z - from.z, long = Math.hypot(dx, dz), ends: Deck["ends"] = [Math.max(0, height(from.x, from.z)) + 0.05, Math.max(0, height(to.x, to.z)) + 0.05];
  const top = (u: number) => bridge.height * (1 - Math.abs(2 * u - 1) ** (bridge.flat ?? 2)) + ends[0] * (1 - smooth(0, 0.4, u)) + ends[1] * smooth(0.6, 1, u);
  return { bridge, long, yaw: Math.atan2(dz, dx), ends, top, at(x, z) { const u = ((x - from.x) * dx + (z - from.z) * dz) / (long * long); return u < 0 || u > 1 ? null : top(u); } };
}
/** The flat model, bent over this bridge and fitted to its length. Its middle is at 0. */
export function bend(flat: BufferGeometry, deck: Deck): BufferGeometry {
  const g = flat.clone(), { position: p, normal: n } = g.attributes, wide = deck.bridge.width / 2;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) / SPAN + 0.5, slope = ((deck.top(Math.min(1, u + 0.01)) - deck.top(Math.max(0, u - 0.01))) / (0.02 * deck.long)), l = Math.hypot(1, slope), nx = n.getX(i), ny = n.getY(i);
    p.setXYZ(i, (u - 0.5) * deck.long, p.getY(i) + deck.top(u), p.getZ(i) * wide); n.setXYZ(i, (nx - ny * slope) / l, (ny + nx * slope) / l, n.getZ(i));
  }
  g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
