/** The light of one day. Each place is a file beside this one: `light` for its hour and the colours of its cloth, `lay` for the shape of its land and water. */
import { Color, Vector3 } from "three";
import type { PlaceId } from "../../sim/types.ts";
import { look } from "../shade.ts";
import * as ocean from "./ocean.ts";
import * as pond from "./pond.ts";
import * as river from "./river.ts";
import * as volcano from "./volcano.ts";

type Rgb = [number, number, number];
export type Light = {
  /** Where the sun stands: degrees to the right of the way, and above the horizon. */
  sun: { side: number; up: number };
  key: Rgb; fillUp: Rgb; fillDown: Rgb; front: Rgb; rim: Rgb;
  queen: Rgb;
  haze: Rgb; hazeKey: Rgb; /** density, start, most */ air: Rgb; skyHigh: Rgb;
  shadeTint: Rgb; lightTint: Rgb; /** saturation, contrast, vignette, brightness */ grade: [number, number, number, number];
  /** Fabric of the land: grass colours of the patches, sand hem, and the satin from shallow to deep. */
  greens: Rgb[]; /** Times the colour of the leaves on trees. */ leaf: Rgb; sand: Rgb; shallow: Rgb; deep: Rgb;
  /** The sun as a toy in the sky: degrees to the right, above the horizon, size in degrees. */
  toy: { side: number; up: number; size: number };
  glow: number;
  /** The same place in the dark stretch of a level, and there with the lamp of the lighthouse on. See dusk.ts. */ dusk?: Night; lamp?: Night;
};
/** Only what changes with the hour. Sun, land and cloth stay. */
export type Night = Pick<Light, "key" | "fillUp" | "fillDown" | "front" | "rim" | "haze" | "hazeKey" | "skyHigh" | "shallow" | "deep">;

export const LIGHT: Record<PlaceId, Light> = { pond: pond.light, river: river.light, ocean: ocean.light, volcano: volcano.light };

/** A direction from degrees to the right of the way and above the horizon, in renderer axes. */
export function toward(side: number, up: number, out: Vector3): Vector3 {
  const s = (side * Math.PI) / 180, u = (up * Math.PI) / 180; return out.set(Math.sin(s) * Math.cos(u), Math.sin(u), -Math.cos(s) * Math.cos(u));
}
/** The hour between two places. The map uses it: each stop shows its own light and its own colours of cloth. */
export function between(a: Light, b: Light, t: number): Light {
  const mix = (x: unknown, y: unknown): unknown => (typeof x === "number" ? x + ((y as number) - x) * t : Array.isArray(x) ? x.map((v, i) => mix(v, (y as unknown[])[i])) : Object.fromEntries(Object.entries(x as object).filter(([k]) => k in (y as object)).map(([k, v]) => [k, mix(v, (y as Record<string, unknown>)[k])])));
  return mix(a, b) as Light;
}
/** Writes the light of a place into `look`, for every material at once. */
export function setLight(l: Light): void {
  toward(l.sun.side, l.sun.up, look.uKey.value);
  const put = (to: { value: Color }, c: Rgb) => to.value.setRGB(...c);
  put(look.uKeyColor, l.key); put(look.uFillUp, l.fillUp); put(look.uFillDown, l.fillDown); put(look.uFront, l.front); put(look.uRimColor, l.rim);
  put(look.uLeaf, l.leaf); put(look.uHazeColor, l.haze); put(look.uHazeKey, l.hazeKey); put(look.uSkyHigh, l.skyHigh); put(look.uShadeTint, l.shadeTint); put(look.uLightTint, l.lightTint);
  l.greens.forEach((c, i) => look.uGreen.value[i].set(...c)); look.uSand.value.set(...l.sand); look.uShallow.value.set(...l.shallow); look.uDeep.value.set(...l.deep);
  look.uHaze.value.set(...l.air); look.uGrade.value.set(...l.grade); look.uQueenColor.value.set(...l.queen, 0);
}
/** Goes a part of the way from the light that is on now to another one. For every frame: it allocates nothing. */
export function blendLight(to: Night, t: number): void {
  if (t <= 0) return; near_(look.uKeyColor.value, to.key, t); near_(look.uFillUp.value, to.fillUp, t); near_(look.uFillDown.value, to.fillDown, t); near_(look.uFront.value, to.front, t); near_(look.uRimColor.value, to.rim, t);
  near_(look.uHazeColor.value, to.haze, t); near_(look.uHazeKey.value, to.hazeKey, t); near_(look.uSkyHigh.value, to.skyHigh, t);
  const { value: a } = look.uShallow, { value: b } = look.uDeep; a.set(a.x + (to.shallow[0] - a.x) * t, a.y + (to.shallow[1] - a.y) * t, a.z + (to.shallow[2] - a.z) * t); b.set(b.x + (to.deep[0] - b.x) * t, b.y + (to.deep[1] - b.y) * t, b.z + (to.deep[2] - b.z) * t);
}
function near_(v: Color, c: Rgb, t: number): void { v.r += (c[0] - v.r) * t; v.g += (c[1] - v.g) * t; v.b += (c[2] - v.b) * t; }
