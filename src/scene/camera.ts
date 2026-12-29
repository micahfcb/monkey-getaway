/**
 * The camera behind the monkey: always straight behind him, high enough that what comes next stands above him in the picture.
 * On the pages of the menu it rests at a still place, and it glides between the two. It is the only owner of the view.
 */
import { PerspectiveCamera, Vector3 } from "three";
import { bendOf } from "../sim/rush/shape.ts";
import type { GameState, Vec3 } from "../sim/types.ts";
import { toView } from "./kit.ts";
import { clamp } from "./random.ts";

const DEG = Math.PI / 180;
/** The angle of the picture from top to bottom, in degrees, where the screen is not too wide for it. */
const FOV = 50;
/**
 * `back`, `high`: behind him and over the water. `aside`: the share of his way to the side. `side`: how fast it follows him there: later than he goes,
 * so that one sees him go, and soon enough that he stays in the middle third. `bank`: it leans into the turn. `fast`, `wider`: what clean play adds.
 */
export const CHASE = { back: 5.8, high: 5.55, pitch: -13, look: 16, turn: 2.6, aside: 0.8, side: 6.5, bank: 0.022, fov: 54, fast: 0.6, wider: 5 };

/** A calm view for the pages of the menu. Places in the axes of the rules. */
export type Still = { eye: Vec3; at: Vec3; fov: number };
export type Follow = {
  camera: PerspectiveCamera;
  /** Glides to a still view, or back behind the hero with null, in so many seconds. After a cut the still view is there at once. */
  rest(view: Still | null, seconds?: number): void;
  frame(dt: number, s: GameState, calm: boolean): void; cut(): void; kick(power: number): void; resize(w: number, h: number): void;
};
export function createFollow(): Follow {
  const camera = new PerspectiveCamera(FOV, 1.6, 0.15, 420), focus = { x: 0, y: 0, z: 0 }, there = new PerspectiveCamera(), spot = new Vector3(), ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
  let yaw = 0, fresh = true, bump = 0, clock = 0, still: Still | null = null, resting = 0, leaving = false, glide = 1.3, wide = 180, slide = 0, rise = 0, lead = 0, lean = 0, wider = 0;

  /** It keeps his speed exactly, so he never swims to and fro. The answer is the angle of the picture. */
  function chase(dt: number, s: GameState, calm: boolean): number {
    const { pos } = s.monkey, r = s.rush!, own = r.free, z = own ? r.z : pos.z, x = own ? r.side + bendOf(z) : pos.x, first = fresh;
    const mid = bendOf(z), wantX = mid + (x - mid) * CHASE.aside, turn = Math.atan((bendOf(z + CHASE.look) - bendOf(z - 2)) / (CHASE.look + 2)); yaw += (turn - yaw) * (first ? 1 : ease(CHASE.turn, dt));
    // The way bends under the camera too: it goes along with the bend at once, and only his own way to the side is late.
    if (first) { focus.x = wantX - mid; slide = z; lead = 0; } fresh = false; focus.x += (wantX - mid - focus.x) * ease(CHASE.side, dt);
    // When she carries him, the place jumps from his way to his body and back. The step melts away.
    const step = z - slide - (own && s.phase !== "ready" ? r.speed * dt : 0); if (Math.abs(step) > 0.3) lead -= step; slide = z; lead *= Math.exp(-5 * dt); focus.z = z + lead; rise = r.fling >= 0 || r.high || rise > 0.01 ? rise + (Math.max(0, r.fling >= 0 ? r.up - 1 : r.high?.on === "sky" ? r.lift - 0.6 : r.high ? r.lift * 0.6 : 0) * (r.high?.on === "sky" ? 0.94 : 0.82) - rise) * (first ? 1 : ease(9, dt)) : 0; focus.y = CHASE.high + rise;
    // Frame the kart's rear wheels and the passing driver in the outer lane.
    const race = s.level.course?.gadgets?.chapter === "turbo";
    // Cap the final angle, including the speed boost. On wide screens
    // move back enough to keep the same room for a slide or a landing.
    wider += ((calm ? 0 : r.clean) - wider) * ease(1.5, dt);
    const desired = CHASE.fov + CHASE.wider * wider, fov = Math.min(wide, desired);
    const back = (CHASE.back + CHASE.fast * wider + (race ? 1.65 : 0)) * Math.tan(desired * DEG / 2) / Math.tan(fov * DEG / 2);
    camera.position.set(mid + focus.x - Math.sin(yaw) * back, focus.y, -(focus.z - Math.cos(yaw) * back));
    clock += dt;
    // A short angular kick keeps foreground objects from sliding across the monkey.
    bump = calm ? 0 : Math.max(0, bump - 3 * dt);
    const kick = bump * bump;
    lean = calm ? 0 : lean + (clamp((focus.x - (wantX - mid)) * CHASE.bank, -0.05, 0.05) - lean) * ease(12, dt);
    camera.rotation.set((CHASE.pitch - (race ? 3 : 0)) * DEG + Math.sin(clock * 38) * kick * 0.012, -yaw + Math.sin(clock * 29) * kick * 0.008, lean, "YXZ");
    return fov;
  }
  return {
    camera,
    cut() { fresh = true; bump = lean = rise = wider = 0; },
    rest(view, seconds = 1.3) { glide = seconds; if (view) { if (fresh || resting === 0) resting = fresh ? 1 : 0.001; still = view; } else if (still && resting > 0.999) resting = 0.999; leaving = !view; },
    kick(power) { bump = Math.min(1, bump + power); },
    resize(w, h) {
      // Very wide phones get a lower angle, so that the picture never passes 92 degrees across.
      camera.aspect = w / h; wide = (2 * Math.atan(Math.tan(46 * DEG) / camera.aspect)) / DEG; camera.fov = Math.min(wide, FOV); camera.updateProjectionMatrix();
    },
    frame(dt, s, calm) {
      let fov = chase(dt, s, calm);
      if (still) {
        resting = clamp(resting + (leaving ? -dt : dt) / (calm ? 0.01 : glide)); const k = resting * resting * (3 - 2 * resting);
        toView(still.eye, there.position); there.position.y += calm ? 0 : Math.sin(clock * 0.5) * 0.06; there.lookAt(toView(still.at, spot)); camera.position.lerp(there.position, k); camera.quaternion.slerp(there.quaternion, k); fov += (Math.min(still.fov, wide) - fov) * k;
        if (leaving && resting === 0) still = null;
      }
      if (Math.abs(fov - camera.fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
    },
  };
}
