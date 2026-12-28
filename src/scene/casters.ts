/**
 * What the shade of moving things is drawn with. A shade is soft and lies five centimetres to a pixel, so nobody sees the difference
 * between the fine models and their light forms. `lend` swaps the light forms in for this one pass, and `back` returns the fine ones.
 * It finds the forms by itself: two skins on one skeleton, a full and a ".light" toy in the batch, and the vines.
 */
import { BatchedMesh, BufferAttribute, BufferGeometry, InstancedMesh, Matrix4, SkinnedMesh, Vector3, type Object3D } from "three";
import { SHADE_MOVING, type Model } from "./kit.ts";

/** Toys that belong to the batch, in its order. The vine has a mesh of its own. */
const NOT_IN_BATCH = /^(cord|leaf|flower|bud)\b/;
const throws = (o: Object3D) => (o.layers.mask & (1 << SHADE_MOVING)) !== 0, size = (g: BufferGeometry) => g.index?.count ?? g.attributes.position.count;

/** Cord and leaves of the light vine, and a small plate for each open flower. */
function vineShape(light: BufferGeometry): BufferGeometry | null {
  const role = light.attributes.aRole, from = light.attributes.position, old = light.index; if (!role || !old) return null;
  const p: number[] = [], index: number[] = [], flowers = new Set<string>(), moved = new Map<number, number>();
  const point = (i: number) => { let k = moved.get(i); if (k === undefined) { k = p.length / 3; p.push(from.getX(i), from.getY(i), from.getZ(i)); moved.set(i, k); } return k; };
  for (let t = 0; t < old.count; t += 3) {
    const a = old.getX(t); if (role.getW(a) < 0.5) { index.push(point(a), point(old.getX(t + 1)), point(old.getX(t + 2))); continue; }
    if (role.getW(a) > 1.5) continue; const x = role.getX(a), y = role.getY(a), z = role.getZ(a), key = `${x} ${y} ${z}`; if (flowers.has(key)) continue; flowers.add(key);
    const o = p.length / 3; for (let i = 0; i < 6; i++) p.push(x + Math.sin(i * 1.047) * 0.27, y + 0.03, z + 0.1 + Math.cos(i * 1.047) * 0.27); for (let i = 1; i < 5; i++) index.push(o, o + i, o + i + 1);
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(index); return g;
}

export type Casters = { lend(x: number, z: number, reach: number): void; back(): void; dispose(): void };
export function createCasters(root: Object3D, toys: Model): Casters {
  const skins: { full: SkinnedMesh; light: SkinnedMesh; was: boolean; wasLight: boolean }[] = [], vines: { mesh: InstancedMesh; full: BufferGeometry; light: BufferGeometry }[] = [], boxes: { mesh: BatchedMesh; light: Int32Array; copies: number[]; full: number[] }[] = [];
  const at = new Vector3(), m = new Matrix4(), bySkeleton = new Map<unknown, SkinnedMesh>();
  root.traverse((o) => {
    if (!throws(o)) return;
    if (o instanceof SkinnedMesh) { const twin = bySkeleton.get(o.skeleton); if (!twin) bySkeleton.set(o.skeleton, o); else { const [light, full] = size(twin.geometry) < size(o.geometry) ? [twin, o] : [o, twin]; skins.push({ full, light, was: false, wasLight: false }); } }
    else if (o instanceof InstancedMesh) {
      const twin = o.parent?.children.find((c): c is InstancedMesh => c instanceof InstancedMesh && c !== o && size(c.geometry) < size(o.geometry)), light = twin && vineShape(twin.geometry); if (light) vines.push({ mesh: o, full: o.geometry, light });
    } else if (o instanceof BatchedMesh) {
      const names = [...toys.meshes.keys()].filter((n) => !NOT_IN_BATCH.test(n)), light = new Int32Array(names.length);
      // The order is a guess about another file, so it is checked. If it does not fit, the fine forms throw the shade as before.
      try { names.forEach((n, i) => { if (o.getGeometryRangeAt(i)!.indexCount !== size(toys.geometry(n))) throw new Error(n); const k = names.indexOf(`${n}.light`); light[i] = k < 0 ? i : k; }); boxes.push({ mesh: o, light, copies: [], full: [] }); } catch { /* the fine forms stay */ }
    }
  });
  return {
    lend(x, z, reach) {
      // Whoever stands outside the picture of the shade throws none.
      for (const s of skins) { s.was = s.full.visible; s.wasLight = s.light.visible; at.setFromMatrixPosition(s.full.matrixWorld); const near = Math.max(Math.abs(at.x - x), Math.abs(at.z - z)) < reach + at.y * 1.2; s.light.visible = near && (s.was || s.wasLight); s.full.visible = false; }
      for (const v of vines) v.mesh.geometry = v.light;
      for (const b of boxes) {
        b.copies.length = b.full.length = 0; const n = b.mesh.instanceCount;
        for (let i = 0; i < n; i++) { if (!b.mesh.getVisibleAt(i)) continue; b.mesh.getMatrixAt(i, m); if (Math.abs(m.elements[12] - x) > reach + 9 || Math.abs(m.elements[14] - z) > reach + 9) continue; const id = b.mesh.getGeometryIdAt(i), k = b.light[id]; if (k !== id) { b.copies.push(i); b.full.push(id); b.mesh.setGeometryIdAt(i, k); } }
      }
    },
    back() {
      for (const s of skins) { s.full.visible = s.was; s.light.visible = s.wasLight; }
      for (const v of vines) v.mesh.geometry = v.full;
      for (const b of boxes) b.copies.forEach((i, k) => b.mesh.setGeometryIdAt(i, b.full[k]));
    },
    dispose() { for (const v of vines) v.light.dispose(); },
  };
}
