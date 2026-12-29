/**
 * Somebody big peeps out from behind the goal, long before the player meets him. A joke, not a scene: up he comes, he sees the player, gasps and ducks.
 * He comes up on the other side and laughs, and once more behind the friends while they dance. He never comes nearer, and he does nothing that belongs to his riddle.
 * He is drawn in his light form only, with the acts of poop-acts.ts.
 */
import { Bone, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type MeshLambertMaterial } from "three";
import { throwsShade, toView, type Kit } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { sewn } from "./figure.ts";
import type { Pattern } from "./files.ts";
import { ACTS, FEEL, newShape, type Now, type Shape } from "./poop-acts.ts";
import { SIZE } from "./poop.ts";
import { Spring, Springs } from "./spring.ts";

/** Metres before the goal where it begins, and metres behind the goal where he stands, on the hill. He is drawn bigger than he is: from so far he would be a dot. */
const FROM = 36, BEHIND = 19, BIG = SIZE * 1.9;
/** So deep he sinks that nothing of him looks out. */
const DEEP = BIG * 1.25;
/** Seconds after the beginning: he is up from, until, how far beside the goal, and his act at each time. */
const SHOW: { from: number; to: number; x: number; acts: [number, string][] }[] = [
  { from: 0, to: 1.8, x: 7.5, acts: [[0, "show"], [1, "gasp"]] },
  { from: 2.3, to: 4.2, x: -6, acts: [[0, "laugh"]] },
];
/** From the last flight on, `from` metres before the goal, he laughs behind the friends for as long as they dance. */
const LAST = { from: 6, x: 6 };
/** From here somebody on the way looks at him, metres before the goal and above it. */
const EYE = { before: 22, high: 5 };
const SIDES = [["L", 1], ["R", -1]] as const, REST = newShape(), v = new Vector3();

export class Peek {
  readonly root = new Group(); private body = new Group(); private kit: Kit; private bones = new Map<string, Bone>(); private home = new Map<string, Vector3>(); private material: MeshLambertMaterial; private skeleton: Skeleton;
  private goal = newShape(); private shape = new Springs(FEEL); private up = new Spring(-DEEP); private begun = -1; private act = ""; private x: number = SHOW[0].x; private ground = NaN; private now: Now = { t: 0, time: 0, look: 0, dizzy: 0 };

  constructor(pattern: Pattern, kit: Kit, fibre: number) {
    this.kit = kit; this.material = sewn(pattern, 1.1, fibre);
    const list = pattern.joints.map((j) => { const b = new Bone(), p = j.parent < 0 ? [0, 0, 0] : pattern.joints[j.parent].pos; b.name = j.name; b.position.set(j.pos[0] - p[0], j.pos[1] - p[1], j.pos[2] - p[2]); this.bones.set(j.name, b); this.home.set(j.name, b.position.clone()); if (/^(star|swirl)/.test(j.name)) b.scale.setScalar(0.001); return b; });
    pattern.joints.forEach((j, i) => (j.parent >= 0 ? list[j.parent] : this.body).add(list[i]));
    this.skeleton = new Skeleton(list, pattern.joints.map((j) => new Matrix4().makeTranslation(-j.pos[0], -j.pos[1], -j.pos[2])));
    const mesh = new SkinnedMesh(pattern.far, this.material); mesh.bind(this.skeleton, new Matrix4()); mesh.frustumCulled = false; this.root.add(this.body, mesh); this.root.scale.setScalar(BIG); this.root.name = "peek"; throwsShade(this.root, true);
  }
  dispose(): void { this.material.dispose(); this.skeleton.dispose(); }

  frame({ state: s, dt, time, camera }: Frame): void {
    const { goal } = s.level;
    if (Number.isNaN(this.ground)) this.ground = this.floor(goal);
    // Before the first look he lies in the ground and is drawn there once, so that his pictures are on the chip when he comes.
    if (this.begun < 0) { if (goal.z - s.monkey.pos.z < FROM && s.phase !== "ready") this.begun = s.time; else { this.place(goal, camera.position); this.root.visible = s.phase === "ready"; return; } }
    const since = s.time - this.begun, last = goal.z - s.monkey.pos.z < LAST.from, turn = last ? undefined : SHOW.find((q) => since >= q.from && since < q.to);
    const low = this.up.x < -DEEP * 0.94; if (low && (last || turn)) { const x = last ? LAST.x : turn!.x; if (x !== this.x) { this.x = x; this.ground = this.floor(goal); } }
    const here = (last && this.x === LAST.x) || turn?.x === this.x; this.up.to(here ? 0 : -DEEP, here ? 12 : 17, here ? 0.55 : 1, dt); this.root.visible = !low || here;
    if (!this.root.visible) return;
    const act = last ? "laugh" : turn ? turn.acts.filter(([t]) => since - turn.from >= t).pop()![1] : this.act || "show"; if (act !== this.act) { this.act = act; this.now.t = 0; }
    this.now.t += dt; this.now.time = time; ACTS[act](Object.assign(this.goal, REST), this.now); this.sew(this.shape.to(this.goal, dt)); this.place(goal, camera.position);
  }
  /** Where his feet are: on the ground, but so high that no hill before him hides him from the way. */
  private floor(goal: Frame["state"]["level"]["goal"]): number {
    const far = EYE.before + BEHIND; let y = this.kit.height(goal.x + this.x, goal.z + BEHIND); if (this.x === LAST.x) return y;
    for (let k = EYE.before; k < far; k += 1.5) { const ground = this.kit.height(goal.x + (this.x * k) / far, goal.z - EYE.before + k); y = Math.max(y, EYE.high + ((ground - EYE.high) * far) / k); }
    return y;
  }
  private place(goal: Frame["state"]["level"]["goal"], eye: Vector3): void { toView(goal, v); this.root.position.set(v.x + this.x, this.ground + Math.min(0.4, this.up.x), v.z - BEHIND); this.root.rotation.y = Math.atan2(eye.x - this.root.position.x, eye.z - this.root.position.z); this.root.updateMatrixWorld(true); }

  /** The numbers of the act become cloth. His eyes stay on whoever looks. */
  private sew(x: Shape): void {
    const calm = this.kit.reducedMotion ? 0.5 : 1, tall = Math.min(1.35, Math.max(0.6, 1 + x.tall)), wide = 1 / Math.sqrt(tall), get = (n: string) => this.bones.get(n)!;
    this.body.scale.set(wide, tall, wide); this.body.rotation.set(x.lean, 0, x.sway * calm);
    ["mid", "top", "tip"].forEach((n, i) => get(n).rotation.set(x.lean * 0.12 * (i + 1), 0, x.sway * (0.3 + 0.3 * i) * calm));
    for (const [t, k] of SIDES) {
      get(`lid${t}`).rotation.x = Math.min(1, Math.max(-0.12, x.lid)) * 1.95;
      const brow = get(`brow${t}`), h = this.home.get(brow.name)!; brow.position.set(h.x, h.y + x.brow * 0.018, h.z); brow.rotation.z = k * x.frown * 0.5;
      get(`arm${t}`).rotation.set(0, -k * x[`front${t}`], k * x[`up${t}`], "YZX"); get(`fore${t}`).rotation.set(0, -k * x[`bend${t}`], 0);
    }
    const mouth = get("mouth"), open = Math.max(0, x.mouth); mouth.scale.set((0.45 + 0.55 * Math.min(1, open * 1.5)) * (1 - 0.45 * Math.min(1, Math.max(0, x.round))), Math.max(0.02, open), 1);
    get("tongue").scale.setScalar(Math.max(0.001, x.tongue * Math.min(1, open * 3)));
  }
}
