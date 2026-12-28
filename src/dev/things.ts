/**
 * Picture sheet of all things: /src/dev/things.html?tier=low|middle|high
 * The renderer, the light and the materials of the game, without a level. In the console:
 *   await sheet(["truck", "treeRound"], 420)          each thing close and at play distance, beside a gray bar as high as the monkey
 *   await sheet(["truck"], 420, true)                 the same without colour, for the three values
 *   names                                             all things on the list
 * It gives back the address of a JPEG.
 */
import { Box3, BoxGeometry, Color, Group, Matrix4, Mesh, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Scene, Vector3, type Object3D } from "three";
import { createFibre } from "../scene/fibre.ts";
import { TIERS, finish, loadModel, look, type Kit } from "../scene/kit.ts";
import type { Frame, Placement, Setup } from "../scene/parts.ts";
import { createPicture } from "../scene/picture.ts";
import { LIGHT, setLight } from "../scene/places/light.ts";
import { createLand } from "../scene/things/land.ts";
import { createToybox } from "../scene/things/rig.ts";
import { sew } from "../scene/things/sew.ts";
import { movingSkin, standingSkin, vineSkin } from "../scene/things/skin.ts";
import { GRIP, createVines } from "../scene/things/vines.ts";
import type { GameState, Level, Quality, Vine } from "../sim/types.ts";

const ask = new URLSearchParams(location.search), tier = (ask.get("tier") ?? "high") as Quality, canvas = document.querySelector("canvas")!, picture = createPicture(canvas, tier), space = new Scene(), camera = new PerspectiveCamera(50, 1, 0.1, 200);
picture.setQuality(tier, true); setLight(LIGHT.pond); look.uFibre.value = createFibre(tier); space.background = new Color(0.36, 0.55, 0.8);
const kit = { quality: tier, amount: TIERS[tier].amount, reducedMotion: false, height: () => 0, shadeUnder() {}, ripple() {}, burst() {}, loadModel: (p: string) => loadModel(p, tier) } as Kit;
const scenery = await kit.loadModel("models/world/scenery"), toys = await kit.loadModel("models/world/toys"), standing = standingSkin(kit, scenery), moving = movingSkin(kit, toys), cord = vineSkin(kit, toys, GRIP);

const plain = (color: number) => finish(new MeshLambertMaterial({ color }), { kind: "felt", fibre: 0 });
const floor = new Mesh(new PlaneGeometry(200, 200).rotateX(-Math.PI / 2), plain(0x3f7a34)), bar = new Mesh(new BoxGeometry(0.16, 1, 0.16).translate(0, 0.5, 0), plain(0x8c8c8c)); space.add(floor, bar);

const things = new Map<string, () => Object3D>(), level = { seed: 1, vines: [], hazards: [], blockers: [], goal: { x: 90, y: 0, z: 90 }, shore: [] } as unknown as Level;
const setup = (over: Partial<Level>, placements: Placement[] = []): Setup => ({ level: { ...level, ...over }, monkey: "yaya", placements, lighthouse: { x: 0, y: 0, z: 0, size: 1 }, planet: { size: 1 } });
/** Trees change their form by distance, so each picture asks again. */
const land = (s: Setup): Object3D => { const l = createLand(kit, scenery, standing, s); l.root.userData.see = () => l.frame(camera); return l.root; };
for (const kind of ["treeRound", "treeWide", "treeTall"] as const) things.set(kind, () => land(setup({}, [{ kind, x: 0, y: 0, z: 0, yaw: 0.4, size: 1, mix: 0.45 }])));
for (const seen of [true, false]) things.set(seen ? "vineOpen" : "vineClosed", () => {
  const vine = { id: 0, anchor: { x: 0, y: 5.6, z: 0 }, length: GRIP, way: "main", seen, flag: false, banana: false, next: [] } as Vine, v = createVines(kit, toys, cord, setup({ vines: [vine] }));
  v.frame({ dt: 0.016, time: 0, camera, state: { monkey: { vine: null }, aim: { targetVine: null }, hint: null } as unknown as GameState, planet: { x: 0, y: 0, z: 0 } } as Frame); return v.root;
});
things.set("vineTree", () => land(setup({ vines: [{ id: 0, anchor: { x: 0, y: 7.5, z: 0 }, length: GRIP, next: [], flag: true } as unknown as Vine] })));
for (const name of ["farmhouse", "barn", "cliff", "gate", "lighthouse", "planet", "fence", "hay", "crate", "stone", "bush", "tuft", "reed", "sprig", "pad"]) things.set(name, () => { const g = new Mesh(sew(scenery, [{ name, matrix: new Matrix4() }, ...(name === "sprig" ? [{ name: "bloom", matrix: new Matrix4() }] : [])]), standing); if (name === "planet") g.position.y = 0.6; return g; });
for (const name of ["truck", "jeep", "van", "tractor", "pig", "cow", "horse", "trex", "ball", "rock", "banana", "peel"]) things.set(name, () => { const box = createToybox(toys, moving, 24, 99), rig = box.make(name, new Color(name === "van" ? "#58b8d8" : name === "tractor" ? "#ffb03a" : "#ffffff")); if (/ball|rock|banana/.test(name)) rig.root.position.y = 0.5; box.flush(camera.position); box.mesh.computeBoundingBox(); return box.mesh; });

async function sheet(list: string[], size = 420, gray = false, columns = 6): Promise<string> {
  const shots = list.flatMap((name) => [true, false].map((close) => ({ name, close }))), out = document.createElement("canvas"); columns = Math.min(columns, shots.length); out.width = columns * size; out.height = Math.ceil(shots.length / columns) * size;
  const g = out.getContext("2d")!, box = new Box3(), mid = new Vector3(), wide = new Vector3(), holder = new Group(); space.add(holder);
  canvas.style.width = canvas.style.height = `${size}px`; picture.resize(size, size, 1); look.uPixel.value.set(1 / size, 1 / size); look.uHero.value.w = 0;
  if (gray) g.filter = "grayscale(1)";
  for (const [i, { name, close }] of shots.entries()) {
    const thing = things.get(name)!(); holder.add(thing); thing.rotation.y = /vine|house|barn|cliff|gate/.test(name) ? 0.35 : 0.6; if (/vine/.test(name)) thing.rotation.y = 0; thing.updateMatrixWorld(true); box.setFromObject(thing); if (name.startsWith("vine") && name !== "vineTree") box.set(new Vector3(-0.6, 0.3, -0.4), new Vector3(0.6, 6, 0.4));
    box.getCenter(mid); box.getSize(wide); const r = Math.max(wide.y, Math.hypot(wide.x, wide.z) * 0.8, close ? 0.4 : 1.1) / 2;
    // Close: the thing fills the picture. Play distance: as far as the next vine, 10 m, or farther for big things.
    const far = close ? Math.max(3.4, (r / Math.tan((9 * Math.PI) / 180)) * 1.12) : Math.max(10, r * 3.4); camera.fov = close ? 18 : 50; camera.aspect = 1; camera.updateProjectionMatrix(); camera.position.set(mid.x, Math.max(0.6, mid.y + far * 0.16), mid.z + far); camera.lookAt(mid); camera.updateMatrixWorld(); thing.userData.see?.();
    bar.position.set(box.min.x - 0.25, 0, mid.z + 0.2); look.uKey.value.set(0.62, 0.62, close ? 0.5 : -0.48).normalize();
    picture.renderer.info.reset(); picture.draw(space, camera); g.drawImage(canvas, (i % columns) * size, Math.floor(i / columns) * size, size, size); holder.clear();
  }
  space.remove(holder); return out.toDataURL("image/jpeg", 0.92);
}
Object.assign(window, { sheet, names: [...things.keys()], picture, ready: true });
