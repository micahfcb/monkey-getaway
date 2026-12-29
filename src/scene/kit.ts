/**
 * What the parts of the picture share. `cast/` and `things/` import from here and from `parts.ts`, and from no other file of the scene.
 *
 * Axes: the rules use x right, y up, z forward. The renderer looks along -z. `toView` is the only place that turns one into the other,
 * and `turn` gives the rotation of a model whose front looks along +z in its own file.
 *
 * Add no THREE light. Create no material, texture or geometry after `prepare`: the scene compiles and uploads everything
 * below your `root` once behind the loading picture, also hidden things.
 *
 * Order of see-through things (renderOrder): 1 contact shade, 2 marks on ground and water, 3 to 9 effects in the air, 10 signs.
 */
import { LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, Texture, type BufferGeometry, type Object3D, type Vector3 } from "three";
import { asset, get } from "../asset.ts";
import type { Quality, Vec3 } from "../sim/types.ts";
import { readMeshes, type Mould } from "./moulds.ts";

export { KINDS, SHADE, TONE, finish, look, type Finish, type Kind } from "./shade.ts";
export type { Bone, Mould } from "./moulds.ts";

/** What a tier may draw. `edge`: longest side in pixels. `amount`: share of decoration and particles. */
export const TIERS: Record<Quality, { edge: number; ratio: number; amount: number; calls: number; triangles: number }> = {
  low: { edge: 1280, ratio: 1, amount: 0.45, calls: 60, triangles: 110_000 },
  middle: { edge: 1600, ratio: 1.5, amount: 0.75, calls: 85, triangles: 180_000 },
  high: { edge: 2560, ratio: 2, amount: 1, calls: 110, triangles: 260_000 },
};

/** Rule axes to renderer axes. */
export const toView = (v: Vec3, out: Vector3): Vector3 => out.set(v.x, v.y, -v.z);
/** `rotation.y` of a model with its front along +z, for a heading of the rules (0 forward, positive to the right). */
export const turn = (heading: number): number => Math.PI - heading;

/** Layers beside the normal one. The scene draws the shade of things in STILL once per level, and of things in MOVING in every frame (not on low). */
export const SHADE_STILL = 1, SHADE_MOVING = 2;
/** Lets a thing throw shade on ground and water. Call it once, after its meshes exist. */
export function throwsShade(o: Object3D, moving = false): void { o.traverse((c) => c.layers.enable(moving ? SHADE_MOVING : SHADE_STILL)); }

export type Model = {
  /** All meshes of the file by name. */
  meshes: Map<string, Mould>;
  geometry(name: string): BufferGeometry;
  /** `<path>-color.webp`: colour with baked soft shade. Its alpha is data. Null when the file does not exist. */
  color: Texture | null;
  /** `<path>-relief.webp`: normal map. Null when the file does not exist. */
  relief: Texture | null;
};

/** What the scene lends to its two other folders. All places here are in the axes of the rules. */
export type Kit = {
  readonly quality: Quality;
  /** Share of decoration for this tier, 0 to 1. */
  readonly amount: number;
  readonly reducedMotion: boolean;
  /** `path` below public/ without an ending: "models/cast/yaya". Loads `.bin` and the two pictures. Cached. The scene frees it. */
  loadModel(path: string): Promise<Model>;
  /** Height of the ground at a place. Below 0 inside the water. */
  height(x: number, z: number): number;
  /** Soft round shade on ground or water below a thing, for this frame. `r`: half its width. The scene already does it for the monkey, the queen, hazards and peels. */
  shadeUnder(pos: Vec3, r: number, power?: number): void;
  /** Ring on the satin water. power: 0.3 a drop, 1 a truck. */
  ripple(x: number, z: number, power: number): void;
  /** Bits that burst from a place. */
  burst(kind: "cotton" | "petal" | "drop" | "leaf" | "spark" | "gold" | "goo", pos: Vec3, amount: number): void;
};

export async function loadModel(path: string, quality: Quality): Promise<Model & { dispose(): void }> {
  const half = quality === "low";
  const [meshes, color, relief] = await Promise.all([
    get(asset(`${path}.bin`)).then(readMeshes),
    loadPicture(`${path}-color.webp`, quality, true, half).catch(missing),
    loadPicture(`${path}-relief.webp`, quality, false, half).catch(missing),
  ]);
  return {
    meshes, color, relief,
    geometry(name) { const m = meshes.get(name); if (!m) throw new Error(`${path} has no mesh ${name}: ${[...meshes.keys()].join(", ")}`); return m.geometry; },
    dispose() { for (const m of meshes.values()) m.geometry.dispose(); meshes.clear(); color?.dispose(); relief?.dispose(); },
  };
}
/** A model may have only one picture or none. The test server answers with a page instead of 404, which is no picture either. */
const missing = (e: unknown): null => { if (/ 404$/.test((e as Error).message) || (e as Error).name === "InvalidStateError") return null; throw e; };

/** A picture below public/. Its alpha is data, never transparency. The caller disposes it. `half`: for the weakest tablets, when it is larger than 512. */
export async function loadPicture(path: string, quality: Quality, color: boolean, half = false): Promise<Texture> {
  const blob = await (await get(asset(path))).blob(), plain = { premultiplyAlpha: "none", colorSpaceConversion: "none" } as const;
  let image = await createImageBitmap(blob, plain);
  if (half && image.width > 512) {
    const size = { resizeWidth: image.width >> 1, resizeHeight: image.height >> 1, resizeQuality: "high" } as const;
    image.close(); image = await createImageBitmap(blob, { ...plain, ...size });
  }
  const t = new Texture(image);
  t.flipY = false; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true;
  t.anisotropy = quality === "high" ? 8 : quality === "middle" ? 4 : 2; if (color) t.colorSpace = SRGBColorSpace; t.needsUpdate = true;
  return t;
}
