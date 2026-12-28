/** Sews many copies of the models into one mesh, with a colour and a life for each point. */
import { BufferAttribute, BufferGeometry, Matrix3, Matrix4, Vector3 } from "three";
import type { Model } from "../kit.ts";
import { clamp } from "../random.ts";
import { BRIGHT } from "./skin.ts";

export type Dye = [number, number, number];
export type Copy = {
  name: string; matrix: Matrix4;
  /** Colour factor at a height inside the model, 0 bottom to 1 top. */
  dye?: (height: number) => Dye;
  /** How much a point moves in the wind, by its place in the model. */
  sway?: (x: number, y: number) => number;
  flutter?: (x: number) => number;
  /** Leaves of a light twin: few triangles, so the light should run over them as over one round ball. */
  round?: boolean;
};
const PLAIN: Dye = [1, 1, 1];

export function sew(model: Model, copies: Copy[]): BufferGeometry {
  let points = 0, corners = 0; for (const c of copies) { const g = model.geometry(c.name); points += g.attributes.position.count; corners += g.index!.count; }
  const position = new Float32Array(points * 3), normal = new Int8Array(points * 4), uv = new Uint16Array(points * 2), flag = new Uint8Array(points * 4), color = new Uint8Array(points * 4), life = new Uint8Array(points * 4);
  const index = points > 65535 ? new Uint32Array(corners) : new Uint16Array(corners), p = new Vector3(), n = new Vector3(), turned = new Matrix3(), middle = new Vector3(), away = new Vector3(); let at = 0, end = 0;
  for (const c of copies) {
    const g = model.geometry(c.name), a = g.attributes, box = g.boundingBox!, tall = box.max.y - box.min.y || 1, many = a.position.count, all = g.index!.count;
    turned.getNormalMatrix(c.matrix);
    for (let i = 0; i < many; i++) {
      p.fromBufferAttribute(a.position, i); const k = at + i, dye = c.dye?.((p.y - box.min.y) / tall) ?? PLAIN;
      life[k * 4] = clamp(c.sway?.(p.x, p.y) ?? 0) * 255; life[k * 4 + 1] = clamp(c.flutter?.(p.x) ?? 0) * 255;
      for (let j = 0; j < 3; j++) color[k * 4 + j] = clamp(dye[j] / BRIGHT) * 255; color[k * 4 + 3] = 255;
      p.applyMatrix4(c.matrix).toArray(position, k * 3); n.fromBufferAttribute(a.normal, i); if (c.round) { box.getCenter(middle); n.addScaledVector(away.fromBufferAttribute(a.position, i).sub(middle).normalize(), 1.4); } n.applyMatrix3(turned).normalize(); life[k * 4 + 2] = c.round ? 60 : 255; normal[k * 4] = n.x * 127; normal[k * 4 + 1] = n.y * 127; normal[k * 4 + 2] = n.z * 127;
      uv[k * 2] = a.uv.getX(i) * 65535; uv[k * 2 + 1] = a.uv.getY(i) * 65535; for (let j = 0; j < 4; j++) flag[k * 4 + j] = a.aFlag.getComponent(i, j) * 255 + 0.5;
    }
    for (let i = 0; i < all; i++) index[end++] = g.index!.getX(i) + at;
    at += many;
  }
  const out = new BufferGeometry();
  out.setAttribute("position", new BufferAttribute(position, 3)); out.setAttribute("normal", new BufferAttribute(normal, 4, true)); out.setAttribute("uv", new BufferAttribute(uv, 2, true));
  out.setAttribute("aFlag", new BufferAttribute(flag, 4, true)); out.setAttribute("color", new BufferAttribute(color, 4, true)); out.setAttribute("aLife", new BufferAttribute(life, 4, true));
  out.setIndex(new BufferAttribute(index, 1)); out.computeBoundingSphere(); return out;
}
