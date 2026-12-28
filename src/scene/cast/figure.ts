/** A sewn toy on its bones. It turns a pose into joint angles: hands and feet reach their places by themselves (two-bone reach), and cloth stretches a little when the arm is too short. */
import { Bone, Group, Matrix4, MeshLambertMaterial, Quaternion, Skeleton, SkinnedMesh, Vector2, Vector3 } from "three";
import { finish, throwsShade } from "../kit.ts";
import type { Pattern } from "./files.ts";
import type { Pose } from "./pose.ts";

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3(), e = new Vector3(), q = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), w = new Vector3(), m = new Matrix4();
type Side = "L" | "R";
const SIDES: Side[] = ["L", "R"];

/** What a hand holds on to: its place in the world, which way is up along it, and how thick it is. `power` 0 lets go, 1 holds. */
export type Hold = { power: number; at: Vector3; up: Vector3; thick: number };

/** The body hangs closer under the hand than in the rules, so the arm need not stretch so far, and beside the vine, so that its flowers do not hide him. */
const REACH = 0.60, SIDE = 0.27;
/** Where the joints of the hero are, over the middle of his body. Poses are written for them. */
const HERO = { shoulder: new Vector3(0.105, 0.08, -0.002), arm: 0.398, hip: new Vector3(0.088, -0.178, 0.002), leg: 0.177 };

/** `carry`: bones that never turn. They sit at the ends of the two halves and pull the sleeve along when the arm stretches. */
type Limb = { root: Bone; mid: Bone; end: Bone; carry: Bone[]; one: Vector3; two: Vector3; l1: number; l2: number };

/** Wet cloth is darker and has a soft shine. With `pile`, the tips of the hairs catch the sky along the outline: a soft bright edge that shows single hairs. */
const cloth = (wet: { value: number }, pile: boolean) => ({
  name: `cast ${pile}`, change(s: { uniforms: Record<string, { value: unknown }>; fragmentShader: string }) {
    s.uniforms.uWet = wet;
    s.fragmentShader = s.fragmentShader.replace("void main() {", "uniform float uWet;\nvoid main() {").replace("//@surface", "albedo *= 1. - uWet * .5 * (1. - vFlag.z);")
      .replace("//@lit", "if (vFlag.w < .06) light += uKeyColor * .16;      // light that has wandered through the wool: no deep or green shade on a soft toy")
      .replace("//@done", (pile ? "if (vFlag.w < .06) outgoingLight += pale * (uFillUp * .5 + uKeyColor * lamp * .35) * (smoothstep(.40, .95, graze) * (.15 + pile.b) * (1. - uWet) * clamp(wN.y * .7 + .45, 0., 1.));\n" : "") + "outgoingLight += uKeyColor * (uWet * .16 * pow(max(dot(wN, normalize(uKey + view)), 0.), 14.) * lamp);");
  },
});

/** The one material of all sewn toys, so that they share one program. */
export const sewn = (p: Pattern, rim: number, fibre: number, wet = { value: 0 }): MeshLambertMaterial => finish(new MeshLambertMaterial({ map: p.color, normalMap: p.relief, normalScale: new Vector2(1, 1) }), { kind: "vertex", rim, fibre, extra: cloth(wet, fibre > 0) });

/** Where the fingers of a hand point, and where its back looks, in the space of the toy. `power` 0: the hand goes on in line with the arm. */
export type Palm = { power: number; fingers: Vector3; back: Vector3 };

export class Figure {
  readonly root = new Group(); readonly bones = new Map<string, Bone>(); readonly holdL: Hold = { power: 0, at: new Vector3(), up: new Vector3(0, 1, 0), thick: 0.06 };
  /** 1 turns the right fist upright, so that the banana in it can be seen. */
  fist = 0; readonly wet = { value: 0 };
  /** 1 presses the left hand flat against what it holds. */
  squeeze = 0;
  readonly palms: Record<Side, Palm> = { L: { power: 0, fingers: new Vector3(-1, 0, 0), back: new Vector3(0, 0, 1) }, R: { power: 0, fingers: new Vector3(1, 0, 0), back: new Vector3(0, 0, 1) } };
  /** 0: the elbows hang behind him. 1: they stand out at the sides. */
  elbows = 0;
  /** How far the short legs may stretch. */
  legStretch = 1.12;
  /** Height of the middle of the body over the soles, and of the head over the middle. */
  readonly middle: number; readonly tall: number;
  /** Extra turn of head and eyes toward what he looks at. */
  readonly gaze = { yaw: 0, pitch: 0, eyeX: 0, eyeY: 0 };
  /** Swing of tail, ears and tuft behind the motion: x aside, y along the body, z to the front. */
  readonly drag = Array.from({ length: 8 }, () => new Vector3());
  /** Length of the arm and leg against the hero. */
  readonly armSize: number; readonly legSize: number;
  private shoulder: Vector3; private hip: Vector3;
  private inner = new Group(); private near: SkinnedMesh; private far: SkinnedMesh; private material: MeshLambertMaterial; private home = new Map<string, Vector3>();
  private arms: Record<Side, Limb>; private legs: Record<Side, Limb>; private palm: Record<Side, { f: Vector3; b: Vector3; turn: Vector3; back: Matrix4; size: number }>; private skeleton: Skeleton; private tail: Bone[];

  constructor(pattern: Pattern, rim: number, fibre = 0) {
    const list = pattern.joints.map((j) => { const x = new Bone(); x.name = j.name; const p = j.parent < 0 ? [0, 0, 0] : pattern.joints[j.parent].pos; x.position.set(j.pos[0] - p[0], j.pos[1] - p[1], j.pos[2] - p[2]); this.home.set(j.name, x.position.clone()); this.bones.set(j.name, x); return x; });
    pattern.joints.forEach((j, i) => (j.parent < 0 ? this.inner : list[j.parent]).add(list[i]));
    const place = (n: string) => new Vector3(...pattern.joints.find((j) => j.name === n)!.pos), shoulder = place("armL"), hip = place("legL");
    this.middle = hip.y + (shoulder.y - hip.y) * 0.69; this.shoulder = shoulder.setY(shoulder.y - this.middle); this.hip = hip.setY(hip.y - this.middle); this.tall = place("head").y - this.middle; this.inner.position.y = -this.middle; this.root.add(this.inner);
    this.material = sewn(pattern, rim, fibre, this.wet);
    this.skeleton = new Skeleton(list, pattern.joints.map((j) => new Matrix4().makeTranslation(-j.pos[0], -j.pos[1], -j.pos[2])));
    const mesh = (g: Pattern["near"]) => { const x = new SkinnedMesh(g, this.material); x.bind(this.skeleton, new Matrix4()); x.frustumCulled = false; this.inner.add(x); return x; };
    this.near = mesh(pattern.near); this.far = mesh(pattern.far); this.far.visible = false; throwsShade(this.root, true);
    const limb = (r: string, k: string, t: string, ...carry: string[]): Limb => { const one = this.home.get(k)!.clone(), two = this.home.get(t)!.clone(); return { root: this.bones.get(r)!, mid: this.bones.get(k)!, end: this.bones.get(t)!, carry: carry.map((n) => this.bones.get(n)!), one, two, l1: one.length(), l2: two.length() }; };
    this.arms = { L: limb("armL", "foreL", "handL", "bendL", "cuffL"), R: limb("armR", "foreR", "handR", "bendR", "cuffR") }; this.legs = { L: limb("legL", "shinL", "footL"), R: limb("legR", "shinR", "footR") };
    this.armSize = (this.arms.L.l1 + this.arms.L.l2) / HERO.arm; this.legSize = (this.legs.L.l1 + this.legs.L.l2) / HERO.leg;
    const palm = (t: Side) => { const f = this.home.get(`hand${t}`)!.clone().normalize(), up = new Vector3().crossVectors(t === "L" ? Z : Z.clone().negate(), f).normalize(), turn = new Vector3().crossVectors(f, up); return { f, b: up, turn, back: new Matrix4().makeBasis(f, up, turn).transpose(), size: this.home.get(`grip${t}`)!.length() / 0.068 }; };
    this.palm = { L: palm("L"), R: palm("R") }; this.tail = list.filter((x) => /^tail\d/.test(x.name));
  }

  get triangles(): number { return ((this.near.visible ? this.near : this.far).geometry.index!.count) / 3; }
  /** Shows the light mesh from far away. */
  distance(far: boolean): void { this.near.visible = !far; this.far.visible = far; }
  /** Whether he throws a shade of the sun. Far away nobody sees it, and it costs a second draw call. */
  shade(on: boolean): void { this.near.castShadow = this.far.castShadow = on; }
  bone(name: string): Bone { return this.bones.get(name)!; }
  /** Place of a joint in the world, as it was drawn last. */
  at(name: string, out: Vector3): Vector3 { return out.setFromMatrixPosition(this.bone(name).matrixWorld); }

  /** Where the middle of the body is when he hangs from `hand`. `down`: direction of the vine, `long`: stretch of the body. */
  under(hand: Vector3, down: Vector3, left: Vector3, long: number, out: Vector3): Vector3 { return out.copy(hand).addScaledVector(down, REACH * (0.72 + 0.28 * this.armSize) * long).addScaledVector(left, -SIDE); }

  /** Writes a place of this very toy into a pose: x to its left, y over its soles, z to the front. For toys that are not built like the hero. */
  put(p: Pose, what: "hand" | "foot", t: Side, x: number, y: number, z: number): void {
    const hand = what === "hand", s = t === "L" ? 1 : -1, from = hand ? HERO.shoulder : HERO.hip, to = hand ? this.shoulder : this.hip, size = hand ? this.armSize : this.legSize;
    p[`${what}${t}x`] = from.x * s + (x - to.x * s) / size; p[`${what}${t}y`] = from.y + (y - this.middle - to.y) / size; p[`${what}${t}z`] = from.z + (z - to.z) / size;
  }

  apply(p: Pose): void {
    const { bones } = this, get = (n: string) => bones.get(n)!, wide = 1 / Math.sqrt(p.long);
    this.root.scale.set(wide, p.long, wide); this.root.updateMatrixWorld(false);
    get("hips").rotation.set(p.hipsX, p.hipsY, p.hipsZ); get("chest").rotation.set(p.chestX, p.chestY, p.chestZ);
    const g = this.gaze, head = get("head"); head.rotation.set(p.headX + g.pitch, p.headY + g.yaw, p.headZ, "YXZ"); head.scale.set(1 + p.cheeks * 0.07, 1 - p.cheeks * 0.02, 1 + p.cheeks * 0.03);
    this.face(p);
    for (const t of SIDES) {
      const s = t === "L" ? 1 : -1, clav = get(`clav${t}`); clav.rotation.set(0, 0, s * p[`shrug${t}`]); clav.updateWorldMatrix(true, false);
      const hold = t === "L" ? this.holdL : null; this.local(p[`hand${t}x`], p[`hand${t}y`], p[`hand${t}z`], s, HERO.shoulder, this.shoulder, this.armSize, a);
      if (t === "R" && p.bite > 0.001) { get("head").updateWorldMatrix(false, false); d.copy(this.home.get("mouth")!); d.x -= 0.050; d.y -= 0.105; d.z += 0.075; d.applyMatrix4(get("head").matrixWorld); a.lerp(d, Math.min(1, p.bite)); }
      if (hold && hold.power > 0) { this.grasp(t, hold, d, q2); a.lerp(d, hold.power); }
      this.reach(this.arms[t], a, c.set(s, -0.45 + 0.65 * this.elbows, -0.75 * (1 - this.elbows)), 1.42);
      const hand = this.arms[t].end; hand.quaternion.setFromAxisAngle(X, p[`wrist${t}x`]).premultiply(q.setFromAxisAngle(Z, s * p[`wrist${t}z`]));
      if (this.palms[t].power > 0.001) this.lay(t, hand);
      if (t === "R" && this.fist > 0) { hand.parent!.updateWorldMatrix(true, false); hand.parent!.matrixWorld.decompose(e, q, b); w.set(-0.30, 1, 0.05 - 0.55 * p.bite).transformDirection(this.inner.matrixWorld); q3.copy(q).invert(); this.turned(t, w, 0.15, q2); hand.quaternion.slerp(q3.multiply(q2), this.fist); }
      if (hold && hold.power > 0) { hand.parent!.updateWorldMatrix(true, false); hand.parent!.matrixWorld.decompose(e, q, b); hand.quaternion.slerp(q.invert().multiply(q2), hold.power); }
      if (t === "L" && hold!.power > 0) { const k = this.squeeze * hold!.power; hand.scale.set(1 + 0.05 * k, 1 - 0.24 * k, 1 + 0.20 * k); } else hand.scale.setScalar(1);
      const curl = Math.max(p[`curl${t}`], hold ? hold.power : 0), way = this.palm[t].turn; get(`grip${t}`).quaternion.setFromAxisAngle(way, -curl * 1.25); get(`tip${t}`).quaternion.setFromAxisAngle(way, -curl * 1.45); get(`thumb${t}`).quaternion.setFromAxisAngle(X, curl * 0.95);
      get("hips").updateWorldMatrix(false, false); this.local(p[`foot${t}x`], p[`foot${t}y`], p[`foot${t}z`], s, HERO.hip, this.hip, this.legSize, a);
      this.reach(this.legs[t], a, c.set(s * 0.35, 0.1, 1), this.legStretch);
      // The foot keeps its own direction, whatever the shin does.
      const foot = this.legs[t].end; q.copy(this.legs[t].root.quaternion).multiply(this.legs[t].mid.quaternion).invert(); foot.quaternion.setFromAxisAngle(X, p[`toe${t}`]).premultiply(q.slerp(q2.identity(), 0.45));
    }
    this.loose(p); this.inner.updateMatrixWorld(true);
  }

  /** A place of a pose, moved from the hero's joint to the joint of this toy, in the world. */
  private local(x: number, y: number, z: number, s: number, from: Vector3, to: Vector3, size: number, out: Vector3): void {
    out.set(to.x * s + (x - from.x * s) * size, to.y + (y - from.y) * size + this.middle, to.z + (z - from.z) * size).applyMatrix4(this.inner.matrixWorld);
  }

  /** Where the wrist must be, and how the hand must turn, so that the vine lies in the palm. The thumb is up, and the back of the hand looks out and back. */
  private grasp(t: Side, hold: Hold, wrist: Vector3, turn: Quaternion): void {
    const { size } = this.palm[t], f = this.turned(t, hold.up, 0.75, turn); wrist.copy(hold.at).addScaledVector(f, -0.070 * size).addScaledVector(b, 0.030 * size + hold.thick);
  }
  /** Lays a hand flat on something. */
  private lay(t: Side, hand: Bone): void {
    const { power, fingers, back } = this.palms[t]; hand.parent!.updateWorldMatrix(true, false); hand.parent!.matrixWorld.decompose(e, q, b);
    const f = c.copy(fingers).transformDirection(this.inner.matrixWorld); b.copy(back).transformDirection(this.inner.matrixWorld); b.addScaledVector(f, -b.dot(f)).normalize(); e.crossVectors(f, b);
    q2.setFromRotationMatrix(m.makeBasis(f, b, e).multiply(this.palm[t].back)); hand.quaternion.slerp(q.invert().multiply(q2), power);
  }
  /** Turns a hand around something upright. Leaves the direction of the fingers in the answer and the back of the hand in `b`. `lift`: how much the fingers point up. */
  private turned(t: Side, up: Vector3, lift: number, turn: Quaternion): Vector3 {
    const s = t === "L" ? 1 : -1, { back } = this.palm[t];
    b.set(s * 0.45, 0, -1).transformDirection(this.inner.matrixWorld); b.addScaledVector(up, -b.dot(up)).normalize();     // back of the hand
    const f = c.crossVectors(b, up).multiplyScalar(s).normalize(); f.addScaledVector(up, lift).normalize(); // fingers
    e.crossVectors(f, b); m.makeBasis(f, b, e).multiply(back); turn.setFromRotationMatrix(m); return f;
  }

  /** Two-bone reach. `to` in the world, `pole` in the space of the toy: where the knee or elbow points. */
  private reach(l: Limb, to: Vector3, pole: Vector3, most: number): void {
    const parent = l.root.parent!; m.copy(parent.matrixWorld).invert(); a.copy(to).applyMatrix4(m).sub(l.root.position);
    pole.transformDirection(this.inner.matrixWorld).transformDirection(m);
    const far = a.length(), full = l.l1 + l.l2, stretch = Math.min(most, Math.max(1, far / (full * 0.985))), l1 = l.l1 * stretch, l2 = l.l2 * stretch, reach = Math.min(Math.max(far, Math.abs(l1 - l2) + 0.02), (l1 + l2) * 0.9995);
    b.copy(a).divideScalar(Math.max(far, 1e-5)); const x = (l1 * l1 - l2 * l2 + reach * reach) / (2 * reach), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    pole.addScaledVector(b, -pole.dot(b)).normalize(); d.copy(b).multiplyScalar(x).addScaledVector(pole, h);                 // the elbow
    l.root.quaternion.setFromUnitVectors(e.copy(l.one).divideScalar(l.l1), a.copy(d).normalize()); l.mid.position.copy(l.one).multiplyScalar(stretch);
    a.copy(b).multiplyScalar(reach).sub(d).applyQuaternion(q.copy(l.root.quaternion).invert()).normalize(); l.mid.quaternion.setFromUnitVectors(e.copy(l.two).divideScalar(l.l2), a); l.end.position.copy(l.two).multiplyScalar(stretch);
    if (l.carry.length) { l.carry[0].position.copy(l.mid.position); l.carry[1].position.copy(l.end.position); }
  }

  private face(p: Pose): void {
    const g = this.gaze, get = (n: string) => this.bones.get(n);
    for (const t of SIDES) {
      const s = t === "L" ? 1 : -1; get(`pupil${t}`)?.rotation.set(-g.eyeY, g.eyeX, 0); get(`lid${t}`)?.rotation.set(Math.min(1, Math.max(-0.12, p.lid)) * 1.95, 0, 0);
      const brow = get(`brow${t}`); if (brow) { brow.position.copy(this.home.get(`brow${t}`)!); brow.position.y += p.brow * 0.028; brow.position.z -= p.brow * 0.010; brow.rotation.z = s * p.frown * 0.5; }
      const ear = get(`ear${t}`)!, lag = this.drag[1]; ear.rotation.set(-lag.y * 0.25, s * (p.ears * 0.5) - lag.x * 0.45, s * lag.y * 0.55 + lag.x * 0.35);
    }
    const mouth = get("mouth"); if (mouth) { const k = Math.max(0, p.mouth); mouth.scale.set(0.35 + 0.65 * Math.min(1, k * 1.6), Math.max(0.02, k), 1); mouth.position.copy(this.home.get("mouth")!); if (k < 0.06) mouth.position.z -= 0.05; }
    const lag = this.drag[2]; get("tuft")!.rotation.set(lag.z * 0.5 - lag.y * 0.25, 0, lag.x * 0.7);
  }

  /** The tail hangs behind him, curls aside, and every joint comes a little later than the one before. */
  private loose(p: Pose): void {
    this.tail.forEach((x, i) => {
      const lag = this.drag[Math.min(7, i + 1)], k = 0.10 + i * 0.045;
      x.rotation.set((lag.y * 1.5 + Math.max(-0.5, Math.min(0.25, lag.z)) * 1.2) * k, lag.x * k * 1.6, 0);      // never far to the front, or it would lie on his back
      if (i === 0) x.rotateX(-p.tailDown * 1.05);
      // The turn to the side is shared by three joints, or the cloth would wring.
      if (i < 3) x.rotateOnAxis(a.copy(this.home.get(`tail${i + 1}`)!).normalize(), p.tailAside * 0.48);
      if (i > 1) x.rotateX((p.tailRoll * 0.75 - 0.06));
    });
  }
  dispose(): void { this.material.dispose(); this.skeleton.dispose(); }
}
export { Y as UP };
