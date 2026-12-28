/**
 * Test page of the cast: /src/dev/cast.html?tier=low|middle|high
 * It draws the toys alone with the renderer and the light of the game. In the console:
 *   await sheet(["yaya"], "color" | "gray", 420)       front, side, back, three-quarter of each toy
 *   await poses("yaya", ["hang", "fly"], 320, 180)     key poses, seen from behind (180) or another side
 * Both give back the address of a JPEG.
 */
import { Color, DataTexture, PerspectiveCamera, Scene, Vector3, type MeshLambertMaterial, type SkinnedMesh } from "three";
import * as act from "../scene/cast/acts.ts";
import { Figure } from "../scene/cast/figure.ts";
import { loadPattern } from "../scene/cast/files.ts";
import { PILE } from "../scene/cast/index.ts";
import { newPose, rest, type Pose } from "../scene/cast/pose.ts";
import { createFibre } from "../scene/fibre.ts";
import { look } from "../scene/kit.ts";
import { createPicture } from "../scene/picture.ts";
import { LIGHT, setLight } from "../scene/places/light.ts";
import type { PlaceId, Quality } from "../sim/types.ts";

const ask = new URLSearchParams(location.search), tier = (ask.get("tier") ?? "high") as Quality, canvas = document.querySelector("canvas")!, picture = createPicture(canvas, tier), scene = new Scene(), camera = new PerspectiveCamera(24, 1, 0.1, 100);
picture.setQuality(tier, true); setLight(LIGHT[(ask.get("place") ?? "pond") as PlaceId]); look.uFibre.value = createFibre(tier); look.uHaze.value.z = 0; look.uGrade.value.w = 0.72; scene.background = new Color(0.36, 0.55, 0.8);
const WHITE = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); WHITE.needsUpdate = true;
const figures = new Map<string, Figure>();
async function toy(name: string): Promise<Figure> { let f = figures.get(name); if (!f) { f = new Figure(await loadPattern(name, tier), name === "yaya" ? 1.3 : 1, Number(ask.get("fibre") ?? (tier === "low" ? 0 : PILE))); figures.set(name, f); scene.add(f.root); } return f; }
/** The toy as it was sewn: arms out. */
const sewn = (p: Pose): Pose => Object.assign(rest(p), { handLx: 0.478, handLy: -0.032, handLz: 0.006, handRx: -0.478, handRy: -0.032, handRz: 0.006, footLy: -0.348, footRy: -0.348, curlL: 0.1, curlR: 0.1, tailAside: 0, tailDown: 0 });
const POSES: Record<string, (p: Pose, t: number) => void> = {
  sewn: (p) => { sewn(p); }, stand: (p, t) => { act.wave(p, t, 0.3, 0); }, hang: (p, t) => { act.hang(p, t, 0, 0); act.idleHand(p, t, false, 0, 1); }, eat: (p, t) => { act.hang(p, t, 0, 0); act.eat(p, t, 0.6, 1); }, bite: (p, t) => { act.hang(p, t, 0, 0); act.eat(p, t, 0.87, 1); },
  pull: (p, t) => { act.pull(p, t, 1, true); act.eat(p, t, 0.6, 1); }, swing: (p, t) => { act.swing(p, t, 0.6); act.eat(p, t, 0.6, 1); }, rise: (p, t) => { act.fly(p, t, 1, 0); act.eat(p, t, 0.6, 1); }, fall: (p, t) => { act.fly(p, t, -0.8, 1); act.idleHand(p, t, true, 0, 1); },
  throwBack: (p, t) => { act.hang(p, t, 0, 0); act.throwPeel(p, 0.2); }, throwOut: (p, t) => { act.hang(p, t, 0, 0); act.throwPeel(p, 0.48); }, bump: (p, t) => { act.tumble(p, t, 1); }, carried: (p, t) => { act.carried(p, t, 1.2); }, swim: (p, t) => { act.swim(p, t, 0.6); }, dance: (p, t) => { act.dance(p, t, 0, 1); }, dance2: (p, t) => { act.dance(p, t + 0.24, 0, 1); },
};
const HELD = new Set(["hang", "eat", "bite", "pull", "swing", "throwBack", "throwOut"]);

type Shot = { name: string; pose: string; turn: number; high: number; wet?: number };
async function draw(shots: Shot[], size: number, columns: number, gray: boolean, span?: number): Promise<string> {
  const rows = Math.ceil(shots.length / columns), out = document.createElement("canvas"); out.width = columns * size; out.height = rows * size; const g = out.getContext("2d")!, pose = newPose(), eye = new Vector3();
  canvas.style.width = canvas.style.height = `${size}px`; picture.resize(size, size, 1); camera.aspect = 1; look.uPixel.value.set(1 / size, 1 / size);
  for (const [i, s] of shots.entries()) {
    const f = await toy(s.name); for (const x of figures.values()) x.root.visible = x === f;
    POSES[s.pose](rest(pose), 0.4); f.wet.value = s.wet ?? 0; f.root.position.set(0, 0, 0); const held = HELD.has(s.pose); f.holdL.power = held ? 1 : 0; f.holdL.at.set(0.21 + 0.1, 0.60 * (0.72 + 0.28 * f.armSize), 0); f.root.rotation.z = held ? 0.15 : 0; f.holdL.up.set(0, 1, 0);
    const food = f.bones.get("food"); food?.scale.setScalar(/eat|bite|pull|swing|rise|fall/.test(s.pose) ? 1 : 0.001); for (let b = 0; b < 3; b++) f.bones.get(`bite${b}`)?.scale.setScalar(s.pose === "fall" || (b === 2 && s.pose !== "bite") ? 0.001 : 1);
    f.fist = food && food.scale.x > 0.5 ? 1 : 0; f.apply(pose); f.root.traverse((o) => { const m = (o as SkinnedMesh).material as MeshLambertMaterial | undefined; if (m && gray !== (m.map === WHITE)) { m.userData.map ??= m.map; m.map = gray ? WHITE : m.userData.map; m.color.set(gray ? 0x9a948c : 0xffffff); } });
    const a = (s.turn * Math.PI) / 180, h = (s.high * Math.PI) / 180, wide = span ?? (s.name === "queen" ? 1.95 : held || /long|heavy/.test(s.name) ? 1.75 : 1.35), far = wide / 2 / Math.tan((12 * Math.PI) / 180), mid = s.name === "queen" ? 0.3 : held || /long|heavy/.test(s.name) ? 0.2 : 0.09; camera.position.copy(eye.set(Math.sin(a) * Math.cos(h) * far, mid + Math.sin(h) * far, Math.cos(a) * Math.cos(h) * far)); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    // The sun stands behind him in play. Here the light comes from the front right of the camera, except from behind.
    look.uKey.value.set(0.6, 0.62, s.turn > 90 && s.turn < 270 ? -0.35 : 0.5).applyAxisAngle(new Vector3(0, 1, 0), s.turn > 90 && s.turn < 270 ? 0 : a).normalize();
    picture.renderer.info.reset(); picture.draw(scene, camera); g.drawImage(canvas, (i % columns) * size, Math.floor(i / columns) * size, size, size); f.wet.value = 0;
  }
  return out.toDataURL("image/jpeg", 0.92);
}
Object.assign(window, {
  sheet: (names: string[], kind: "color" | "gray" = "color", size = 420) => draw(names.flatMap((name) => [0, 90, 180, 215].map((turn) => ({ name, pose: name === "queen" ? "carried" : "stand", turn, high: turn === 180 ? 14 : 6 }))), size, 4, kind === "gray"),
  poses: (name: string, list: string[], size = 320, turn = 180, high = 10, columns = 4) => draw(list.map((pose) => ({ name, pose, turn, high })), size, columns, false),
  numbers: () => ({ ...picture.renderer.info.render, programs: picture.renderer.info.programs?.length }), figures, look, ready: true,
});
