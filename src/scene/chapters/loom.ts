/** Models for the two sides of the track. Sew all the pieces into one mesh, in
 * order along the route, so the GPU only sees a short stretch at any time.
 * Local +z faces the player. At the root of each set piece x points right. */
import { BufferAttribute, BufferGeometry, Color, Euler, Matrix4, Quaternion, Vector3, type PerspectiveCamera } from "three";
import type { Chapter } from "../../sim/rush/chapters.ts";

type Point = [number, number, number];
type Row = [height: number, radius: number, dye?: number];
const origin: Point = [0, 0, 0], tau = 2 * Math.PI;
export type Build = (loom: Loom, side: number, feature: number) => void;
export class Loom {
  readonly stage: number;
  readonly random: () => number;
  readonly fine: boolean;
  readonly chapter: Chapter;
  private frame = new Matrix4();
  private positions: number[] = [];
  private colors: number[] = [];
  private pivots: number[] = [];
  private faces: number[] = [];
  private starts: number[] = [];
  private depths: number[] = [];
  private pivot = new Vector3();
  private motion = 0;
  private rgb = new Color();
  private p = new Vector3();

  constructor(chapter: Chapter, stage: number, fine: boolean, random: () => number) {
    this.stage = stage; this.fine = fine; this.random = random; this.chapter = chapter;
  }

  /** Start a new group of props at this distance down the track. */
  row(z: number) {
    this.starts.push(this.faces.length);
    this.depths.push(z);
  }

  local(at: Point, turn: Point, sew: () => void, scale: Point = [1, 1, 1]) {
    const before = this.frame;
    const transform = new Matrix4().compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(...turn, "YXZ")), new Vector3(...scale));
    this.frame = before.clone().multiply(transform);
    sew();
    this.frame = before;
  }

  /** Store an axle for a turning wheel or a hanging lamp. */
  move(speed: number, sew: () => void) {
    this.pivot.setFromMatrixPosition(this.frame);
    this.motion = speed;
    sew();
    this.motion = 0;
  }

  private point(x: number, y: number, z: number, dye: number, light: number) {
    const point = this.p.set(x, y, z).applyMatrix4(this.frame);
    this.positions.push(point.x, point.y, point.z);
    const { r, g, b } = this.rgb.setHex(dye);
    this.colors.push(Math.round(r * light * 255), Math.round(g * light * 255), Math.round(b * light * 255), dye > 0xffffff ? 255 : 0);
    this.pivots.push(this.pivot.x, this.pivot.y, this.pivot.z, this.motion);
  }

  /** Sew rings bottom to top. A custom outline sculpts lobes, points and corners. */
  vessel(dye: number, at: Point, rows: Row[], count = 10, outline?: (a: number, r: number, y: number, i: number) => Point) {
    const base = this.positions.length / 3;
    for (const [j, [y, r, color = dye]] of rows.entries()) {
      const tint = 0.54 + 0.46 * Math.min(1, 1.8 * j / (rows.length - 1));
      for (let i = 0; i < count; ++i) {
        const a = i * tau / count;
        const [x, h, z] = outline ? outline(a, r, y, i) : [r * Math.cos(a), y, r * Math.sin(a)];
        this.point(at[0] + x, at[1] + h, at[2] + z, color, tint);
        if (!j) continue;
        const b = base + (j - 1) * count, p = b + i, q = b + (i + 1) % count;
        this.faces.push(p, p + count, q, q, p + count, q + count);
      }
    }
  }

  pillow(dye: number, at: Point, [x, y, z]: Point, tip = 0, curl = 0) {
    const rows: Row[] = this.fine ? [[-1, 0], [-.82, .6], [-.41, .92], [.02, 1], [.45, .91], [.83, .56], [1, 0]]
      : [[-1, 0], [-.64, .81], [.04, 1], [.7, .75], [1, 0]];
    this.vessel(dye, at, rows, this.fine ? 13 : (y > 1.15 || x > 1.15 ? 11 : 8), (a, r, h) =>
      [x * r * Math.cos(a) * (1 + h * tip), y * h, z * (r * Math.sin(a) + curl * h * h)]);
  }

  /** A thick piece with a soft rolled edge. */
  pad(dye: number, at: Point, r: number, height: number, count = 12) {
    const h = height / 2;
    this.vessel(dye, at, [[-h, 0], [-h, r * .88], [-h * .68, r], [h * .68, r], [h, r * .88], [h, 0]], count);
  }

  block(dye: number, at: Point, [w, h, d]: Point, round = .15) {
    const x = w / 2, y = h / 2, z = d / 2, b = Math.min(x * .7, y * .65, z * .7, round);
    this.vessel(dye, at, [[-y, 0], [-y, .15], [-y + b, 1], [y - b, 1], [y, .15], [y, 0]], 8,
      (_, r, h, i) => {
        const dx = i === 0 || i === 3 || i === 4 || i === 7;
        return [!r ? 0 : (i < 2 || i > 5 ? 1 : -1) * (x - b + (dx ? b * r : 0)), h,
          !r ? 0 : (i < 4 ? 1 : -1) * (z - b + (dx ? 0 : b * r))];
      });
  }

  /** Tubes without end caps for axles and threads that end inside something else. */
  rod(dye: number, a: Point, b: Point, r: number, end = r, count = 6) {
    const p = new Vector3(...a), axis = new Vector3(...b).sub(p);
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), axis.clone().normalize());
    const before = this.frame;
    this.frame = before.clone().multiply(new Matrix4().makeRotationFromQuaternion(q).setPosition(p));
    this.vessel(dye, origin, [[0, r], [axis.length(), end]], count);
    this.frame = before;
  }

  /** A hoop facing the camera. */
  ring(dye: number, at: Point, r: number, thick: number, segments = 20) {
    const rows: Row[] = [];
    for (let i = 0; i <= 5; i++) rows.push([thick * Math.sin(i * tau / 5), r + thick * Math.cos(i * tau / 5)]);
    this.local(at, [Math.PI / 2, 0, 0], () => this.vessel(dye, origin, rows, segments));
  }

  finish() {
    const geometry = new BufferGeometry(), starts = this.starts, depths = this.depths;
    geometry.setAttribute("position", new BufferAttribute(Float32Array.from(this.positions), 3));
    geometry.setAttribute("color", new BufferAttribute(Uint8Array.from(this.colors), 4, true));
    geometry.setAttribute("aPivot", new BufferAttribute(Float32Array.from(this.pivots), 4));
    geometry.setIndex(this.faces);
    geometry.computeVertexNormals();
    starts.push(this.faces.length);
    const frame = (camera: PerspectiveCamera) => {
      const z = -camera.position.z, facing = camera.matrixWorld.elements[10], span = Math.abs(facing) < .7 ? 34 : 69;
      const near = z - (facing > .7 ? 11 : span), far = z + (facing < -.7 ? 11 : span);
      let first = 0, last = depths.length;
      while (first < last && depths[first] < near) ++first;
      while (last > first && depths[last - 1] > far) --last;
      geometry.setDrawRange(starts[first], starts[last] - starts[first]);
    };
    return { geometry, frame };
  }
}

/** One extra bit on a swatch marks light coming from within the cloth. */
export const lamplit = (dye: number) => dye + 0x1000000;
