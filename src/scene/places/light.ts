/** The light of one day, as data. One entry per place. The ponds are finished, the later ones are a first draft for their own workers. */
import { Color, Vector3 } from "three";
import type { PlaceId } from "../../sim/types.ts";
import { look } from "../shade.ts";

type Rgb = [number, number, number];
export type Light = {
  /** Where the sun stands: degrees to the right of the way, and above the horizon. */
  sun: { side: number; up: number };
  key: Rgb; fillUp: Rgb; fillDown: Rgb; front: Rgb; rim: Rgb;
  queen: Rgb;
  haze: Rgb; hazeKey: Rgb; /** density, start, most */ air: Rgb; skyHigh: Rgb;
  shadeTint: Rgb; lightTint: Rgb; /** saturation, contrast, vignette, brightness */ grade: [number, number, number, number];
  /** Fabric of the land: grass colours of the patches, sand hem, and the satin from shallow to deep. */
  greens: Rgb[]; sand: Rgb; shallow: Rgb; deep: Rgb;
  /** The sun as a toy in the sky: degrees to the right, above the horizon, size in degrees. */
  toy: { side: number; up: number; size: number };
  glow: number;
};

const pond: Light = {
  sun: { side: 52, up: 43 },
  key: [2.3, 1.94, 1.36], fillUp: [0.24, 0.38, 0.68], fillDown: [0.2, 0.24, 0.13], front: [0.36, 0.33, 0.29], rim: [2.3, 1.95, 1.35],
  queen: [1.1, 0.62, 0.42],
  haze: [0.32, 0.6, 0.92], hazeKey: [0.8, 0.78, 0.7], air: [0.0082, 17, 0.92], skyHigh: [0.03, 0.24, 0.8],
  shadeTint: [0.94, 0.99, 1.09], lightTint: [1.03, 1, 0.95], grade: [1.16, 1.12, 0.2, 1],
  greens: [[0.085, 0.2, 0.026], [0.125, 0.235, 0.03], [0.055, 0.16, 0.03], [0.175, 0.265, 0.036], [0.07, 0.19, 0.055]], sand: [0.42, 0.27, 0.125],
  shallow: [0.05, 0.3, 0.42], deep: [0.012, 0.095, 0.36],
  toy: { side: 27, up: 13.5, size: 6.5 }, glow: 0.1,
};

export const LIGHT: Record<PlaceId, Light> = {
  pond,
  river: { ...pond, sun: { side: 58, up: 17 }, key: [3.1, 1.95, 0.95], fillUp: [0.46, 0.55, 0.9], front: [0.46, 0.38, 0.34], rim: [2.4, 1.6, 0.8], haze: [0.62, 0.66, 0.8], hazeKey: [1.25, 0.86, 0.5], skyHigh: [0.13, 0.28, 0.66], toy: { side: 26, up: 8, size: 8 }, glow: 0.12 },
  ocean: { ...pond, sun: { side: 40, up: 9 }, key: [2.9, 1.4, 0.75], fillUp: [0.5, 0.42, 0.85], fillDown: [0.3, 0.24, 0.34], rim: [2.6, 1.35, 0.8], haze: [0.95, 0.55, 0.5], hazeKey: [1.5, 0.8, 0.42], skyHigh: [0.2, 0.18, 0.55], toy: { side: 22, up: 5, size: 10 }, glow: 0.14 },
  volcano: { ...pond, sun: { side: -40, up: 38 }, key: [0.7, 0.72, 1.35], fillUp: [0.42, 0.34, 0.95], fillDown: [0.6, 0.24, 0.12], rim: [1.0, 0.9, 1.7], haze: [0.3, 0.2, 0.62], hazeKey: [0.5, 0.36, 0.8], skyHigh: [0.07, 0.05, 0.32], toy: { side: -24, up: 13, size: 7 }, glow: 0.2 },
};

/** A direction from degrees to the right of the way and above the horizon, in renderer axes. */
export function toward(side: number, up: number, out: Vector3): Vector3 {
  const s = (side * Math.PI) / 180, u = (up * Math.PI) / 180; return out.set(Math.sin(s) * Math.cos(u), Math.sin(u), -Math.cos(s) * Math.cos(u));
}
/** The hour between two places. Only what `setLight` reads is mixed. The colours of the cloth stay. */
export function between(a: Light, b: Light, t: number): Light {
  const mix = (x: unknown, y: unknown): unknown => (typeof x === "number" ? x + ((y as number) - x) * t : Array.isArray(x) ? x.map((v, i) => mix(v, (y as unknown[])[i])) : Object.fromEntries(Object.entries(x as object).map(([k, v]) => [k, mix(v, (y as Record<string, unknown>)[k])])));
  return mix(a, b) as Light;
}
/** Writes the light of a place into `look`, for every material at once. */
export function setLight(l: Light): void {
  toward(l.sun.side, l.sun.up, look.uKey.value);
  const put = (to: { value: Color }, c: Rgb) => to.value.setRGB(...c);
  put(look.uKeyColor, l.key); put(look.uFillUp, l.fillUp); put(look.uFillDown, l.fillDown); put(look.uFront, l.front); put(look.uRimColor, l.rim);
  put(look.uHazeColor, l.haze); put(look.uHazeKey, l.hazeKey); put(look.uSkyHigh, l.skyHigh); put(look.uShadeTint, l.shadeTint); put(look.uLightTint, l.lightTint);
  look.uHaze.value.set(...l.air); look.uGrade.value.set(...l.grade); look.uQueenColor.value.set(...l.queen, 0);
}
