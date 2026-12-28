/**
 * Test page of the cast: /src/dev/cast.html?tier=low|middle|high
 * It draws the toys alone with the renderer and the light of the game. In the console:
 *   await sheet(["yaya"], "color" | "gray", 420)       front, side, back, three-quarter of each toy
 *   await poses("yaya", ["hang", "fly"], 320, 180)     key poses, seen from behind (180) or another side
 *   close(3, 6)   the next pictures of `modes` show 3 m around a height of 6 m. close(0) goes back
 *   await modes("beaver", [["proud", 1.2], ["run", 1]], 320, 30)   a boss, so many seconds into a mode, or after a "bounce". "loop" is Lu, and a third number in the list is his stage.
 *                                                      The last number is the side. "gray" or "black" (outline only), columns, height of the camera and a mode before can follow
 * All give back the address of a JPEG.
 */
import { Color, DataTexture, PerspectiveCamera, Scene, Vector3, type MeshLambertMaterial, type SkinnedMesh } from "three";
import * as act from "../scene/cast/acts.ts";
import { Beaver } from "../scene/cast/beaver.ts";
import { Figure } from "../scene/cast/figure.ts";
import { loadPattern } from "../scene/cast/files.ts";
import { MANNERS, PILE } from "../scene/cast/index.ts";
import { Loop } from "../scene/cast/loop.ts";
import { newPose, rest, type Pose } from "../scene/cast/pose.ts";
import { createFibre } from "../scene/fibre.ts";
import { look, type Kit } from "../scene/kit.ts";
import { createPicture } from "../scene/picture.ts";
import { LIGHT, setLight } from "../scene/places/light.ts";
import type { GameState, PlaceId, Quality } from "../sim/types.ts";

const ask = new URLSearchParams(location.search), tier = (ask.get("tier") ?? "high") as Quality, canvas = document.querySelector("canvas")!, picture = createPicture(canvas, tier), scene = new Scene(), camera = new PerspectiveCamera(24, 1, 0.1, 100);
picture.setQuality(tier, true); setLight(LIGHT[(ask.get("place") ?? "pond") as PlaceId]); look.uFibre.value = createFibre(tier); look.uHaze.value.z = 0; look.uGrade.value.w = 0.72; scene.background = new Color(0.36, 0.55, 0.8);
const WHITE = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); WHITE.needsUpdate = true;
const figures = new Map<string, Figure>();
async function toy(name: string): Promise<Figure> { let f = figures.get(name); if (!f) { f = new Figure(await loadPattern(name, tier), name === "yaya" ? 1.3 : 1, Number(ask.get("fibre") ?? (tier === "low" ? 0 : PILE))); figures.set(name, f); scene.add(f.root); } return f; }
/** The toy as it was sewn: arms out. */
const sewn = (p: Pose): Pose => Object.assign(rest(p), { handLx: 0.478, handLy: -0.032, handLz: 0.006, handRx: -0.478, handRy: -0.032, handRz: 0.006, footLy: -0.348, footRy: -0.348, curlL: 0.1, curlR: 0.1, tailAside: 0, tailDown: 0 });
const POSES: Record<string, (p: Pose, t: number) => void> = {
  sewn: (p) => { sewn(p); }, stand: (p, t) => { act.wave(p, t, 0.3, 0); }, hang: (p, t) => { act.hang(p, t, 0, 0); act.idleHand(p, t, false, 0, 1); }, eat: (p, t) => { act.hang(p, t, 0, 0); act.eat(p, t, 0.6, 1); }, bite: (p, t) => { act.hang(p, t, 0, 0); act.eat(p, t, 0.87, 1); },
  pull: (p, t) => { act.pull(p, t, 1, true); act.eat(p, t, 0.6, 1); }, swing: (p, t) => { act.swing(p, t, 0.6); act.eat(p, t, 0.6, 1); }, rise: (p, t) => { act.fly(p, t, 1, 0); act.eat(p, t, 0.6, 1); act.flyHand(p, true); }, tuck: (p, t) => { act.fly(p, t, -0.05, 0); act.flyHand(p, true); }, fall: (p, t) => { act.fly(p, t, -0.8, 0.5); act.flyHand(p, true); },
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
    const a = (s.turn * Math.PI) / 180, h = (s.high * Math.PI) / 180, wide = span ?? (s.name === "queen" ? 1.95 : held || /long|heavy|beaver/.test(s.name) ? 1.75 : 1.35), far = wide / 2 / Math.tan((12 * Math.PI) / 180), mid = s.name === "queen" ? 0.3 : held || /long|heavy/.test(s.name) ? 0.2 : 0.09; camera.position.copy(eye.set(Math.sin(a) * Math.cos(h) * far, mid + Math.sin(h) * far, Math.cos(a) * Math.cos(h) * far)); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    // The sun stands behind him in play. Here the light comes from the front right of the camera, except from behind.
    look.uKey.value.set(0.6, 0.62, s.turn > 90 && s.turn < 270 ? -0.35 : 0.5).applyAxisAngle(new Vector3(0, 1, 0), s.turn > 90 && s.turn < 270 ? 0 : a).normalize();
    picture.renderer.info.reset(); picture.draw(scene, camera); g.drawImage(canvas, (i % columns) * size, Math.floor(i / columns) * size, size, size); f.wet.value = 0;
  }
  return out.toDataURL("image/jpeg", 0.92);
}
/** The bosses run on the real springs: a small stand-in for the state of the rules is enough. They look to the front, and the beaver walks when he runs. */
type Who = "beaver" | "loop"; const bosses = new Map<Who, Beaver | Loop>();
/** How wide the picture is, and the height that the camera looks at. */
let zoom: [span: number, mid: number] | null = null;
const FRAME: Record<Who, [span: number, mid: number]> = { beaver: [3.4, 1.25], loop: [9.6, 3.4] };
async function bossOf(who: Who, small: Figure): Promise<Beaver | Loop> {
  const silent = { quality: tier, reducedMotion: false, burst() {}, ripple() {}, shadeUnder() {} } as unknown as Kit; let b = bosses.get(who);
  if (!b) { b = who === "beaver" ? new Beaver(await toy("beaver"), small, MANNERS.tiny, silent) : new Loop(await loadPattern("loop", tier), small, MANNERS.long, silent, tier === "low" ? 0 : PILE * 1.8); bosses.set(who, b); scene.add(b.root); }
  return b;
}
/** What the rules do to Lu besides his mode. */
const spinAt = (mode: string, t: number) => (mode === "turn" ? 7 * t : mode === "slip" ? 12 * t : mode === "roll" || mode === "ride" ? 2.3 * t : 0), openAt = (mode: string, t: number) => (mode === "snap" ? Math.max(0, 1 - t / 0.14) : mode === "laugh" ? act.smooth(0.2, 0.7, t) : 1);
async function modes(who: Who, list: [string, number, number?][], size = 320, turn = 30, kind = "color", columns = 5, high = 8, before = ""): Promise<string> {
  const small = await toy(who === "beaver" ? "tiny" : "long"), big = await bossOf(who, small), [span, mid] = zoom ?? FRAME[who], out = document.createElement("canvas"), g = out.getContext("2d")!; out.width = columns * size; out.height = Math.ceil(list.length / columns) * size; canvas.style.width = canvas.style.height = `${size}px`; picture.resize(size, size, 1); camera.aspect = 1; look.uPixel.value.set(1 / size, 1 / size);
  const parts = ["tiny", "friend", "star0", "star1", "goal", "hint", "butterfly", "peel"].map((id) => ({ id, pos: { x: 0, y: 3.3, z: 0 }, on: id === "tiny" || id === "friend" })), boss = { id: who, stage: 1, mode: "", modeTime: 0, pos: { x: 0, y: who === "loop" ? 0.1 : 0, z: 0 }, yaw: Math.PI, dizzy: 1, open: 1, spin: 0, parts };
  const state = { boss, phase: "hang", hazards: [], monkey: { pos: { x: who === "loop" ? 1.5 : 3, y: 2, z: who === "loop" ? -9 : -5 } }, level: { boss: who, hazards: [], arena: { center: { x: 0, y: 0, z: 0 }, first: 0, count: 1 }, vines: [{ id: 0, anchor: { x: -1.6, y: 7, z: -0.6 }, length: 4 }] } } as unknown as GameState;
  const ink = (x: number | null) => big.root.traverse((o) => { const m = (o as SkinnedMesh).material as MeshLambertMaterial | undefined; if (m) { m.userData.map ??= m.map; m.map = x === null ? m.userData.map : WHITE; m.color.set(x ?? 0xffffff); } });
  for (const x of figures.values()) x.root.visible = who === "beaver" && x === (big as Beaver).figure; for (const [k, b] of bosses) b.root.visible = k === who; ink(kind === "gray" ? 0x9a948c : kind === "black" ? 0x000000 : null);
  const play = (mode: string, from: number, until: number) => { for (let t = from; t <= until; t += 1 / 60) {
    boss.modeTime = Math.max(0, t); if (t < 0) continue; boss.mode = mode; boss.dizzy = 1 - t / (who === "loop" ? 1.5 : 2.8); boss.open = openAt(mode, t); boss.spin = spinAt(mode, t); boss.pos.z = mode === "run" ? -t * 1.9 : mode === "bow" ? -4.8 : 0; big.frame({ state, dt: 1 / 60, time: 3 + t, camera, planet: boss.pos });
  } };
  for (const [i, [mode, until, stage]] of list.entries()) {
    boss.stage = stage ?? 1; parts[2].on = mode === "dizzy"; parts[2].pos.y = 7.2; if (before) play(before, 0, 1); if (mode === "bounce") { play("show", 0, 1); big.event({ type: "peelBounce", pos: boss.pos }, state); play("show", 1, 1 + until); } else play(mode, 0, until); small.root.visible = who === "loop" && (mode === "bow" || mode === "ride");
    const a = (turn * Math.PI) / 180, h = (high * Math.PI) / 180, far = span / 2 / Math.tan((12 * Math.PI) / 180), at = big.root.position; camera.position.set(at.x + Math.sin(a) * Math.cos(h) * far, at.y + mid + Math.sin(h) * far, at.z + Math.cos(a) * Math.cos(h) * far); camera.lookAt(at.x, at.y + mid, at.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    look.uKey.value.set(0.6, 0.62, 0.5).applyAxisAngle(new Vector3(0, 1, 0), a).normalize(); picture.draw(scene, camera); g.drawImage(canvas, (i % columns) * size, Math.floor(i / columns) * size, size, size); g.fillStyle = "#fff"; g.font = "14px sans-serif"; g.fillText(`${mode} ${until}`, (i % columns) * size + 6, Math.floor(i / columns) * size + 18);
  }
  ink(null); return out.toDataURL("image/jpeg", 0.92);
}
Object.assign(window, {
  modes, close: (span: number, mid: number) => { zoom = span ? [span, mid] : null; },
  sheet: (names: string[], kind: "color" | "gray" = "color", size = 420) => draw(names.flatMap((name) => [0, 90, 180, 215].map((turn) => ({ name, pose: name === "queen" ? "carried" : name === "beaver" ? "sewn" : "stand", turn, high: turn === 180 ? 14 : 6 }))), size, 4, kind === "gray"),
  poses: (name: string, list: string[], size = 320, turn = 180, high = 10, columns = 4) => draw(list.map((pose) => ({ name, pose, turn, high })), size, columns, false),
  numbers: () => ({ ...picture.renderer.info.render, programs: picture.renderer.info.programs?.length }), figures, look, ready: true,
});
