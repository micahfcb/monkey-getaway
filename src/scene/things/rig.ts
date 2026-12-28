/** Toys made of loose parts (wheels, heads, legs, eyes), all drawn in one call. A rig is a small tree of nodes, and each node moves one copy in the batch. */
import { BatchedMesh, Color, Group, Object3D, type BufferGeometry, type MeshLambertMaterial, type Vector3 } from "three";
import { throwsShade, type Model } from "../kit.ts";

type Node = Object3D & { copyId: number; full: number; light: number };
export type Rig = {
  /** Stands on the ground. */
  root: Object3D;
  /** The big form, with head, eyes and arms on it. Wheels and legs hang from the root, so the body can sink between them. */
  body: Object3D;
  /** Loose parts by name without the number: "wheel", "eye", "pig.leg", "trex.jaw". */
  parts: Record<string, Object3D[]>;
  nodes: Node[];
  /** True while it shows its light form, far from the camera. */
  light: boolean;
  show(on: boolean): void;
  shown: boolean;
};
/** They belong to the vine, which has a mesh of its own. */
const NOT_HERE = /^(cord|leaf|flower|bud)\b/;

/** `most`: number of parts of all toys. `fine`: distance from the camera where the light forms begin. `still`: the things stand, so their shade is painted once.
 *  `extra`: forms that are not in the file. */
export function createToybox(model: Model, skin: MeshLambertMaterial, most: number, fine: number, { still = false, extra = new Map() }: { still?: boolean; extra?: Map<string, BufferGeometry> } = {}) {
  const moulds = [...[...model.meshes].filter(([name]) => !NOT_HERE.test(name)).map(([name, m]) => [name, m.geometry] as const), ...extra], sum = (f: (g: BufferGeometry) => number) => moulds.reduce((s, [, g]) => s + f(g), 0);
  const mesh = new BatchedMesh(most, sum((g) => g.attributes.position.count), sum((g) => g.index!.count), skin), ids = new Map<string, number>(), white = new Color(1, 1, 1), stage = new Group(), rigs: Rig[] = [];
  for (const [name, geometry] of moulds) { const g = geometry.clone(); g.deleteAttribute("skinIndex"); g.deleteAttribute("skinWeight"); ids.set(name, mesh.addGeometry(g)); g.dispose(); }
  mesh.sortObjects = false; mesh.frustumCulled = false; throwsShade(mesh, !still);
  const node = (name: string, dye: Color, nodes: Node[]): Node => {
    const full = ids.get(name)!, copy = mesh.addInstance(full), o = Object.assign(new Object3D(), { copyId: copy, full, light: ids.get(`${name}.light`) ?? full }); mesh.setColorAt(copy, dye); nodes.push(o); return o;
  };
  return {
    mesh,
    make(name: string, dye = white): Rig {
      const root = new Group(), nodes: Node[] = [], parts: Rig["parts"] = {}, body = node(name, dye, nodes); root.add(body); stage.add(root);
      const hang = (of: string) => {
        for (const b of model.meshes.get(of)?.bones.slice(1) ?? []) {
          const [part, rest] = b.name.split("@"), [, size] = rest.split("*"), o = node(part, dye, nodes); o.position.set(b.pos[0], b.pos[1], b.pos[2]); o.quaternion.set(b.rot[1], b.rot[2], b.rot[3], b.rot[0]); if (size) o.scale.setScalar(Number(size));
          (parts[part] ??= []).push(o); (/wheel|axle|leg/.test(part) ? root : body).add(o);
        }
      };
      hang(name);
      const jaw = parts["trex.jaw"]?.[0], head = parts["trex.head"]?.[0]; if (jaw && head) { jaw.position.sub(head.position); head.add(jaw); }
      const rig: Rig = { root, body, parts, nodes, light: false, shown: true, show(on) { if (rig.shown !== on) { rig.shown = on; for (const n of nodes) mesh.setVisibleAt(n.copyId, on); } } };
      rigs.push(rig); return rig;
    },
    /** After all rigs have moved. */
    flush(eye: Vector3): void {
      for (const r of rigs) {
        if (!r.shown) continue; r.root.updateMatrixWorld(); for (const n of r.nodes) mesh.setMatrixAt(n.copyId, n.matrixWorld);
        // A little slack between the two distances, so that it does not flicker between the forms.
        const light = r.root.position.distanceTo(eye) > fine * (r.light ? 0.92 : 1); if (light !== r.light) { r.light = light; for (const n of r.nodes) mesh.setGeometryIdAt(n.copyId, light ? n.light : n.full); }
      }
    },
    clear(): void { mesh.dispose(); },
  };
}
export type Toybox = ReturnType<typeof createToybox>;
