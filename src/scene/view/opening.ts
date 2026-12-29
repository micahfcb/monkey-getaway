/**
 * How a level opens: the friends swing off laughing, and the view settles behind the monkey who has to catch up. The first time in a visit it is
 * seen from the front, later only its end. Any touch or key ends it. The rules stand still meanwhile: `src/game/loop.ts` asks `SceneApi.opening`.
 * One friend stays a few vines ahead for the whole level and waves. It only moves toys of `cast/` after they were drawn at the goal.
 */
import { Matrix4, Quaternion, Vector3, type PerspectiveCamera } from "three";
import { anchorAt } from "../../sim/index.ts";
import type { GameState, Level, Vec3, Vine } from "../../sim/types.ts";
import { CREW } from "../../sim/rush/monkeys.ts";
import { CLOUDS } from "../../sim/rush/ocean.ts";
import { rivalAt, ride } from "../cast/riding.ts";
import { REACH, slopeOf, bendOf, xOf, zOf } from "../../sim/rush/shape.ts";
import { FRIEND, PATHS } from "../../sim/rush/tuning.ts";
import * as act from "../cast/acts.ts";
import { Alive } from "../cast/alive.ts";
import type { Figure } from "../cast/figure.ts";
import { Follower, newPose, rest } from "../cast/pose.ts";
import type { Follow, Still } from "../camera.ts";
import { toView, type Kit } from "../kit.ts";
import type { Cast } from "../parts.ts";

/** Seconds. `front`: how long the first opening looks from the front, `glide`: how long the camera needs to come behind him. `late`: friends whose files are not here yet may take so long. `skip`: the glide after a touch. */
const FULL = { front: 1.25, glide: 1.35 }, SHORT = { front: 0, glide: 1 }, LATE = 0.4, SKIP = 0.3;
/** One hop of a friend in seconds, the share of it on the vine, the swing in radians, and how high he flies. */
/** In the rush he swings so much higher, over the dangers, where the player sees him. */
const OVER = 1.5, /** So much bigger he is drawn there. */ BIG = 1.55, /** The share of a row on which he holds a vine. */ SWING = (2 * REACH) / PATHS.row, HOP = 0.52, HOLD = 0.42, LEAN = 0.62, HIGH = 1.1;
/** The friend who waves waits so many vines ahead, and waves for the first part of every few seconds. He climbs so many metres up there, away from the trucks. Farther than `GONE` metres nobody sees the others go home. */
const AHEAD = 2, WAVE = 2.6, EVERY = 7, CLIMB = 1.5, GONE = 42;
/** Where each friend begins: his place on the way in vines, and how long he waits and laughs before he goes. Below 1 he comes flying past the hero. `LATER`: where they are in the short opening. */
const FIRST = [[1, 0.6], [0.2, 0.2], [0, 0.55], [0, 0.95]], LATER = [1.4, 2.3, 0.75, 0.3];
const UP = new Vector3(0, 1, 0);
/** After a lily pad there are rows without vines. He flies over them too, from the last vine to the next. */
const AIR = -1;

type Runner = { figure: Figure | null; at: number; wait: number; goal: ReturnType<typeof newPose>; follow: Follower; alive: Alive; aside: number; home: boolean; stay: number; lift: number; /** Metres that he is up in the clouds of an ocean. */ sky: number; leads: boolean; mine: Vector3; bank: Vector3 };
type Friends = NonNullable<Cast["friends"]>;

export function createOpening(level: Level, kit: Kit, follow: Follow, friends: Friends) {
  /** The open way up to the goal or to the ring of a boss. */
  const way: Vine[] = [], find = (id: number | undefined) => level.vines.find((v) => v.id === id); for (let v = level.vines[0] as Vine | undefined; v && v.base === undefined && !way.includes(v); v = v.next.map(find).find((n) => n?.way === "main") ?? find(v.next[0])) way.push(v);
  // In the rush he takes the path beside the good one, where there is a vine: so he never hides behind the vine of the player, and never hides what comes.
  const { course } = level; if (course) way.splice(1, way.length, ...course.good.slice(1).map((good, i): Vine => find([good + 1, good - 1, good, 0, 1, 2, 3, 4].map((path) => course.vine[i + 1][path]).find((id) => id !== null && id !== undefined) ?? undefined) ?? { ...level.vines[0], id: AIR, anchor: { x: xOf(good) + bendOf(zOf(i + 1)), y: PATHS.top, z: zOf(i + 1) }, next: [] }));
  const run: Runner[] = FIRST.map((_, i) => ({ figure: null, at: 0, wait: 0, goal: newPose(), follow: new Follower(), alive: new Alive(i * 0.27 + 0.1), aside: [0, 0.3, 1.5, -1.3][i], home: true, stay: 0, lift: 0, sky: 0, leads: false, mine: new Vector3(), bank: new Vector3() }));
  const spot: Vec3 = { x: 0, y: 0, z: 0 }, hand = new Vector3(), body = new Vector3(), from = new Vector3(), to = new Vector3(), dir = new Vector3(), down = new Vector3(), left = new Vector3(), turn = new Matrix4(), q = new Quaternion(), look = new Vector3(), hero = new Vector3();
  let clock = -1, plan = SHORT, late = 0, glint = 0, armed = false, on = false, leaving = false;

  /** Hand and body of a friend on vine `i`, `lean` radians past the vertical, going toward the next one. */
  function hang(i: number, lean: number, time: number, f: Figure, lift = 0): void {
    const v = way[i], n = way[Math.min(way.length - 1, i + 1)], p = way[Math.max(0, i - 1)], last = i >= way.length - 1; dir.set((last ? v : n).anchor.x - (last ? p : v).anchor.x, 0, -((last ? v : n).anchor.z - (last ? p : v).anchor.z)).normalize();
    toView(anchorAt(v, time, spot), hand); down.copy(dir).multiplyScalar(Math.sin(lean)).addScaledVector(UP, -Math.cos(lean)); hand.addScaledVector(down, v.length); hand.y += lift; left.crossVectors(UP, dir); f.under(hand, down, left, 1, body);
  }
  function draw(r: Runner, f: Figure, s: GameState, time: number, dt: number, camera: PerspectiveCamera, wave: boolean, laugh: boolean): void {
    let i = Math.min(way.length - 1, Math.floor(r.at)), n = i + 1; while (i > 0 && way[i].id === AIR) i--; while (n < way.length - 1 && way[n].id === AIR) n++;
    const k = r.at - i, holds = i >= 1 && k < HOLD, last = i === way.length - 1, p = rest(r.goal); let flip = 0, power = 1, faces = 0, greeting = false;
    if (r.leads && course?.gadgets?.chapter === "turbo") {
      const rival = rivalAt(s.rush!);
      toView(rival, body);
      dir.set(slopeOf(rival.z), 0, -1).normalize();
      hand.copy(body); down.set(0, -1, 0); power = 0;
      ride(p, time, dir.x, false);
    } else if (holds) {
      const u = k / HOLD, lean = k === 0 ? 0 : LEAN * (2 * act.smooth(0, 1, u) - 1); hang(i, lean, s.time, f, r.lift);
      if (k === 0) { act.hang(p, time, 0, 0); if (laugh) { act.cheer(p, time + i); p.headX = -0.12 + Math.sin(time * 17 + i) * 0.07; p.mouth = 0.65; p.frown = -0.2; p.brow = 1; } if (wave) { const a = time * 7; p.handRx = -0.32 - Math.sin(a) * 0.12; p.handRy = 0.52; p.handRz = 0.12; p.curlR = 0; p.shrugR = 0.4; p.footLz = 0.05 + Math.sin(time * 3) * 0.1; } faces = 1; } else act.swing(p, time, lean / LEAN);
    } else {
      // From one swing into the next. Before the first vine he comes down from the trees behind the hero.
      const u = i < 1 ? k : (k - HOLD) / (n - i - HOLD); if (i < 1) { toView(anchorAt(way[0], s.time, spot), from); dir.set(way[1].anchor.x - way[0].anchor.x, 0, way[0].anchor.z - way[1].anchor.z).normalize(); left.crossVectors(UP, dir); from.y -= way[0].length - 4.2; from.addScaledVector(dir, -4.5).addScaledVector(left, r.aside); } else { hang(i, LEAN, s.time, f, r.lift); from.copy(body); }
      if (last) to.copy(r.bank); else { hang(n, -LEAN, s.time, f); to.copy(body); } body.lerpVectors(from, to, u); body.y += Math.sin(Math.PI * u) * (i < 1 ? 0.2 : Math.max(HIGH, from.distanceTo(to) * 0.2)); body.addScaledVector(left, (i < 1 || last ? 0 : r.aside * 0.5) * Math.sin(Math.PI * u)); dir.copy(to).sub(from).setY(0).normalize();
      act.fly(p, time, 1 - 2 * u, act.smooth(0.65, 1, u)); power = act.smooth(0.82, 1, u); p.mouth = 0.8; if (r.aside > 1 && !kit.reducedMotion) flip = act.smooth(0.1, 0.8, u) * Math.PI * 2;
    }
    // As the gap closes, look back over the shoulder and reach out.
    // Keep the left hand on its vine and leave the next obstacle clear.
    if (r.leads && course?.gadgets?.chapter !== "turbo") {
      const gap = s.rush!.friend - s.rush!.z / PATHS.row;
      const joy = act.smooth(FRIEND.touch + 1.2, FRIEND.touch, gap) * act.smooth(0, FRIEND.touch, gap);
      act.greet(p, time, joy);
      greeting = joy > 0.35;
      if (joy > 0) dir.applyAxisAngle(UP, -joy * 1.95);
    }
    body.y += r.sky; hand.y += r.sky; f.distance(camera.position.distanceToSquared(body) > 90); f.shade(false); f.holdL.at.copy(hand); f.holdL.up.copy(down).negate(); f.holdL.power = power; f.root.position.copy(body); r.mine.copy(body);
    // Whoever waits and laughs looks back at the monkey, so the child sees the face.
    if (faces) dir.copy(front() ? camera.position : hero).sub(body).setY(0).normalize(); left.crossVectors(UP, dir); f.root.quaternion.setFromRotationMatrix(turn.makeBasis(left, UP, dir)); if (flip) f.root.quaternion.multiply(q.setFromAxisAngle(look.set(1, 0, 0), flip));
    r.alive.face(p, dt, time); r.follow.to(p, dt, 1.7); r.alive.look(faces ? (on ? camera.position : hero) : greeting ? hero : null); r.alive.frame(f, dt); f.apply(r.follow.now);
  }
  /** A still view beside the first two vines. Metres along the way, to its right, and over the hand of the hero. */
  function still(eye: [number, number, number], at: [number, number, number], fov: number): Still {
    const a = way[0].anchor, b = way[1].anchor, long = Math.hypot(b.x - a.x, b.z - a.z) || 1, x = (b.x - a.x) / long, z = (b.z - a.z) / long, place = ([along, aside, up]: [number, number, number]): Vec3 => ({ x: a.x + x * along + z * aside, y: a.y - way[0].length + up, z: a.z + z * along - x * aside });
    return { eye: place(eye), at: place(at), fov };
  }
  /** First from the front, half from the side, so that all the faces are seen and the friends fly past the lens. Then from a step farther back and up than the place where the game is played. */
  const face = () => still([5.6, 4.3, -0.55], [2.75, 0, -0.2], 50), back = () => still([-8.4, 0.6, 1.9], [9, 0, -0.4], 50);
  /** Everybody stands at the goal again, where `cast` draws them. */
  const home = () => { clock = -1; on = armed = false; for (const r of run) { r.home = true; if (r.figure) r.figure.holdL.power = 0; r.figure = null; } };
  const front = () => on && !leaving && plan === FULL;
  const stop = () => { on = false; if (!leaving) { leaving = true; follow.rest(null, SKIP); } };
  return {
    /** True while the rules have to wait. */
    running: () => on,
    /** True while the view comes from the front. */
    front,
    /** A level begins. It opens as soon as the page of the game is there. */
    arm(s: GameState): void { if (s.time > 0) return; home(); armed = !s.boss && way.length > 4; },
    start(first: boolean, calm: boolean): void {
      if (!armed) return; armed = false; clock = 0; late = 0; leaving = false; plan = first ? FULL : SHORT; on = !calm;
      run.forEach((r, i) => { [r.at, r.wait] = first ? FIRST[i] : [LATER[i], 0]; if (calm) { r.at = AHEAD; r.wait = 0; r.home = i > 0; } else r.home = false; r.lift = r.sky = 0; r.follow.jump(rest(r.goal)); r.alive.cut(); });
      if (on) { follow.cut(); follow.rest(first ? face() : back()); }
    },
    stop, home,
    /** Where the friend was who has just been caught, in the axes of the rules. */
    leader(): Vec3 | null { const r = run.find((x) => !x.home && x.leads); return r ? { x: r.mine.x, y: r.mine.y, z: -r.mine.z } : null; },
    /** Before the camera moves. */
    begin(dt: number): void {
      if (!on) return; const { here, due } = friends(); if (here.length < due && late < LATE) { late += dt; return; }
      clock += dt; if (!leaving && clock >= plan.front) { leaving = true; if (plan === FULL) follow.rest(back()); follow.rest(null, plan.glide); } if (clock >= plan.front + plan.glide) on = false;
    },
    /** After `cast` has drawn the friends at the goal. */
    frame(dt: number, time: number, s: GameState, middle: Vector3, camera: PerspectiveCamera): void {
      if (clock < 0) return; const { here } = friends(); hero.copy(middle); if (on && clock === 0) dt = 0;
      let near = 0; for (let i = 1; i < way.length; i++) if (way[i].anchor.z <= s.monkey.pos.z + 2) near = i;
      for (let i = 0; i < here.length && i < run.length; i++) {
        // In the rush he catches one after the other, always in the same order. The next one comes back from the bank and flies past.
        const chase = s.rush && !on && s.phase !== "ready" ? s.rush : null, leads = !!chase && i === chase.caught && s.phase !== "arrive" && s.phase !== "won";
        const r = run[i], f = (s.rush ? here.find((x) => x.name === CREW[s.monkey.id][i]) : here[here.length - 1 - i])?.figure; if (!f) continue; if (leads && r.home) { r.home = false; r.lift = OVER; r.follow.jump(rest(r.goal)); r.alive.cut(); } r.leads = leads; if (r.home) continue; if (r.figure !== f || !f.root.position.equals(r.mine)) r.bank.copy(f.root.position); r.figure = f; const most = i === 0 && !chase && near < way.length - 2 ? near + AHEAD : 1e9, waits = r.wait > 0 || (r.at >= most && r.at === Math.floor(r.at)); r.stay = waits ? r.stay + dt : 0; if (!leads) r.lift += ((waits && r.wait <= 0 ? CLIMB : 0) - r.lift) * (1 - Math.exp(-5 * dt));
        // In the rush the rules say how far the friend is ahead.
        if (chase && leads) { const to = chase.friend + SWING / 2, row = Math.floor(to), k = to - row; r.stay = 0; r.lift += (OVER - r.lift) * (1 - Math.exp(-2 * dt)); const { high } = chase; r.sky += ((high?.on === "sky" && chase.z < high.to ? CLOUDS.high : 0) - r.sky) * (1 - Math.exp(-2.5 * dt)); r.at = row + (k < SWING ? Math.max(0.001, (k / SWING) * HOLD) : HOLD + ((k - SWING) / (1 - SWING)) * (1 - HOLD)); }
        else if (r.wait > 0) r.wait -= dt;
        // In front of the hero stands only the one who waves. He stops on a vine, and goes on when the hero comes nearer.
        else if (!waits) { const was = Math.floor(r.at), leaves = r.at >= way.length - 1 + HOLD, far = leaves ? Math.max(1, Math.hypot(way[way.length - 1].anchor.x - r.bank.x, way[way.length - 1].anchor.z + r.bank.z) / 6) : 1; r.at += dt / HOP / far; if (Math.floor(r.at) > was && Math.floor(r.at) >= 1) { if (i === 0 && r.at >= most) r.at = Math.floor(r.at); toView(anchorAt(way[Math.min(way.length - 1, Math.floor(r.at))], s.time, spot), look); kit.burst("leaf", { x: look.x, y: 3.4, z: -look.z }, 3); } }
        draw(r, f, s, time, dt, camera, i === 0 && r.stay % EVERY < WAVE, i > 0 || r.stay % EVERY < WAVE);
        // The bank hides uncaught friends near the finish. This friend
        // is still on the course and must remain visible until the tag.
        if (leads) { f.root.visible = true; f.root.scale.multiplyScalar(BIG); f.root.updateMatrixWorld(true); if ((glint -= dt) <= 0) { glint = 0.16; kit.burst("gold", { x: f.root.position.x, y: f.root.position.y, z: -f.root.position.z }, 1); } }
        if ((!leads && r.at >= way.length) || (!leads && (i > 0 || !!chase) && camera.position.distanceTo(f.root.position) > GONE)) { r.home = true; f.holdL.power = 0; }
      }
    },
  };
}
export type Opening = ReturnType<typeof createOpening>;
