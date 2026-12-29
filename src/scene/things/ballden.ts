/**
 * The place of the soccer ball in the rush: his goals with their nets, the crab who keeps one of them shut, the ring on the water that shows where he will come down, the small balls that
 * jump out from under him, the stands with their fans on both sides, and the raft with the cage. Everything follows from the state, see src/sim/rush/levels/ball.ts.
 * The models are the beach stadium of art/world/soccer.py in one draw call, and the small balls in another one.
 */
import { BatchedMesh, Color, Group, Object3D } from "three";
import { goalsOf, type Goal } from "../../sim/rush/levels/ball.ts";
import { bendAt } from "../../sim/rush/foe.ts";
import type { Run } from "../../sim/rush/run.ts";
import { bendOf, midOf, xOf } from "../../sim/rush/shape.ts";
import { THROWN } from "../../sim/rush/tuning.ts";
import type { GameState, Vec3 } from "../../sim/types.ts";
import { throwsShade, type Kit, type Model } from "../kit.ts";
import type { Part, Setup } from "../parts.ts";
import { clamp, mix, smooth } from "../random.ts";
import { createConfetti } from "./confetti.ts";
import { freed, raftAt, RAFT } from "./raft.ts";
import { createToybox, type Rig } from "./rig.ts";
import { movingSkin } from "./skin.ts";

/** A goal is this much bigger than its model. Its mouth is so far before its foot, and the net reaches back so far. He is stopped `INSIDE` metres behind the mouth. */
const GOAL = 1.5, MOUTH = 0.7, DEEP = 1.42, INSIDE = 1.6;
/** At most so many goals in one bend, small balls at once, and stands before the lens. Metres between two stands. */
const GOALS = 3, MOST = 14, STANDS = { low: 4, middle: 6, high: 7 }, EVERY = 12;
/** Seats of a stand: to the side, up, to the front. */
const SEATS = [[-1.3, 0.58, 0.45], [-0.45, 0.58, 0.45], [0.45, 0.58, 0.45], [1.3, 0.58, 0.45], [-0.95, 1.08, -0.38], [0.1, 1.08, -0.38], [1.05, 1.08, -0.38]] as const;
/** The cage: Heavy needs more room than the others. The hinge of its door. */
const CAGE = 1.72, HINGE = [-0.33, 0, 0.58] as const, FINE = { low: 9, middle: 12, high: 18 };
/** Small balls that the friend throws at most, and the seconds that one flies. */
const SHOTS = 3, SHOT = 0.8;
const SMALL = 0.62, RED = new Color("#ff9d86"), FANS = ["#ffffff", "#ffe2a0", "#ffc8d8", "#d8f0c8"].map((c) => new Color(c));
type Spring = { at: number; speed: number };
const spring = (): Spring => ({ at: 0, speed: 0 }), swing = (s: Spring, to: number, dt: number, firm: number, calm: number): number => { for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 0.016) { const h = Math.min(left, 0.016); s.speed += ((to - s.at) * firm * firm - s.speed * calm * firm) * h; s.at += s.speed * h; } return s.at; };

export function createBallDen(kit: Kit): Part {
  const root = new Group(); let build: ReturnType<typeof make> | null = null;
  function make({ level }: Setup, soccer: Model, toys: Model) {
    const skin = movingSkin(kit, soccer), box = createToybox(soccer, skin, 120, FINE[kit.quality]);
    const goals = Array.from({ length: GOALS }, () => ({ frame: box.make("goal"), net: box.make("net"), press: spring(), flat: 0, id: -1 })), crab = box.make("crab"), float = box.make("float"), mark = box.make("mark", RED);
    const cage = box.make("coop"), door = box.make("coopdoor"), ring = box.make("float"); cage.root.scale.setScalar(CAGE); cage.root.add(door.root); door.root.position.set(...HINGE); ring.root.scale.setScalar(2.5);
    const stands = Array.from({ length: STANDS[kit.quality] }, (_, k) => ({ rig: box.make("stand"), fans: SEATS.filter((_, i) => kit.quality === "high" || i % 2 === k % 2).map((at, i) => ({ at, rig: box.make((i + k) % 3 === 1 ? "octo" : "fan", FANS[(i * 3 + k) % 4]), phase: (i * 0.37 + k * 0.21) % 1 })) }));
    // The small balls come from the same stuff as the big one.
    const form = toys.geometry("ball"); form.computeBoundingSphere(); const size = SMALL / form.boundingSphere!.radius, felt = movingSkin(kit, toys), small = new BatchedMesh(MOST + SHOTS, form.attributes.position.count, form.index!.count, felt), shape = form.clone(); shape.deleteAttribute("skinIndex"); shape.deleteAttribute("skinWeight");
    const id = small.addGeometry(shape), pile = (n: number) => Array.from({ length: n }, () => ({ id: small.addInstance(id), o: new Object3D() })), balls = pile(MOST), shots = pile(SHOTS); shape.dispose(); for (const b of [...balls, ...shots]) { small.setVisibleAt(b.id, false); } small.sortObjects = false; small.frustumCulled = false; throwsShade(small, true);
    const paper = createConfetti(kit); root.add(box.mesh, small, paper.mesh); return { level, paper, box, skin, felt, small, balls, shots, size, goals, crab, float, mark, cage, door, ring, stands, mood: 0, open: 0, arms: 0, shown: 0, point: 0, wet: new Set<number>() };
  }
  type Den = ReturnType<typeof make>;
  const at: Vec3 = { x: 0, y: 0, z: 0 }, spot: Vec3 = { x: 0, y: 0, z: 0 }, side = (row: number, path: number) => xOf(path) + bendOf(midOf(row));

  function frameOf(b: Den, s: GameState, dt: number, time: number): Goal | null {
    const here = bendAt(s as Run), foe = s.rush!.foe!, boss = s.boss!, all = goalsOf(s).filter((g) => g.row >= here.from && g.row < here.to), calm = kit.reducedMotion ? 0.4 : 1; let next: Goal | null = null;
    b.goals.forEach((o, i) => {
      const g = all[i], on = !!g && (midOf(g.row) > s.rush!.z - 6 || (foe.struck >= 0 && g.sign === "*" && !g.shut)) && s.phase !== "bossWon" && s.phase !== "won"; if (!on) { o.frame.show(false); o.net.show(false); o.id = -1; return; }
      if (o.id !== g.i) { o.id = g.i; o.press.at = o.press.speed = o.flat = 0; }
      // He sits in this net: by accident only for a moment, and there it stays. After a real goal he takes it along until the leaves close.
      const open = g.sign === "*" && !g.shut, his = open && foe.struck >= 0 && foe.ready[g.i], stuck = g.sign === "~" && foe.ready[g.i] && boss.mode === "wobble", x = side(g.row, g.path), z = midOf(g.row) + INSIDE - MOUTH * GOAL, bob = 0.05 * Math.sin(time * 2 + i) * calm;
      if (open && foe.struck < 0 && midOf(g.row) > s.rush!.z) next = g;
      // Whoever swings into it tips it over.
      if (g.sign === "*" && foe.struck < 0 && s.rush!.path === g.path && s.rush!.z > midOf(g.row) - 2.9 && s.phase !== "caught") o.flat = Math.min(1, o.flat + dt / 0.28);
      const down = -1.42 * o.flat * o.flat, lit = foe.hint >= 2 && next === g ? 0.05 * Math.sin(time * 9) : 0;
      o.frame.show(true); o.frame.root.position.set(x, 0.02 + bob, -z); o.frame.root.rotation.set(down + 0.02 * Math.sin(time * 1.6 + i) * calm, Math.PI, 0.02 * Math.sin(time * 1.3 + i) * calm, "YXZ"); o.frame.root.scale.setScalar(GOAL * (1 + lit));
      o.net.show(true); const n = o.net.root;
      if (his) {
        // It hangs around him like a bag, stretched over his face, and pulls tight again and again.
        if (o.press.at < 0.2) { o.press.at = 1.1; o.press.speed = 5; } const pull = swing(o.press, 0.25, dt, 15, 0.22), kick = 0.05 * Math.sin(time * 23) * calm, up = Math.max(0, boss.pos.y) + heightNow(s);
        n.position.set(boss.pos.x, up + 0.4, -boss.pos.z - 0.5); n.rotation.set(kick, Math.PI + kick, 0.12 * Math.sin(time * 9) * calm); n.scale.set(1.5 + kick, 1.62 - 0.06 * pull, 1.6 + 0.3 * pull);
      } else {
        // When he bounces off it, it shakes.
        const hit = boss.mode === "laugh" && boss.modeTime < 0.1 && Math.abs(midOf(g.row) - s.rush!.z) < 6 && Math.abs(foe.side - xOf(g.path)) < 1; if (hit) o.press.speed = 9; if (stuck && o.press.at < 0.3 && boss.modeTime < 0.2) { o.press.at = 0.5; o.press.speed = 6; } swing(o.press, stuck ? 0.5 + 0.08 * Math.sin(time * 19) : 0, dt, 13, 0.3); const ease = 0.03 * Math.sin(time * 1.5 + i) * calm;
        n.position.set(0, 0.03, MOUTH).multiplyScalar(GOAL).applyEuler(o.frame.root.rotation).add(o.frame.root.position); n.rotation.copy(o.frame.root.rotation); n.scale.set(GOAL * (1 + lit), GOAL * (1 + lit), GOAL * (1 + o.press.at + ease + lit));
      }
    });
    keeper(b, s, all.find((g) => g.shut && midOf(g.row) > s.rush!.z - 5) ?? null, dt, time, calm); return next;
  }
  /** How high the net hangs: he hops with it. */
  const heightNow = (s: GameState) => { const { struck } = s.rush!.foe!; return struck < 0 ? 0.15 : struck < 0.9 ? 1.5 * Math.max(0, 1 - (struck / 0.9 - 0.2) ** 2 * 1.56) : 0; };

  /** The crab stands before the net that it keeps, and waves both arms: here is nobody going in. */
  function keeper(b: Den, s: GameState, g: Goal | null, dt: number, time: number, calm: number): void {
    b.crab.show(!!g); b.float.show(!!g); if (!g) return; const foe = s.rush!.foe!, held = foe.ride > 0.75 || (s.boss!.mode === "laugh" && s.boss!.modeTime < 0.5), beat = time * 7, x = side(g.row, g.path), z = midOf(g.row) - 0.75, hop = Math.abs(Math.sin(beat)) * 0.2 * calm, { root: r, parts } = b.crab;
    r.position.set(x, 0.16 + hop, -z); r.rotation.set(0, 0.2 * Math.sin(time * 2.2), 0.12 * Math.sin(beat) * calm, "YXZ"); r.scale.setScalar(1.75); b.arms += ((held ? 1.2 : 0.8) - b.arms) * (1 - Math.exp(-14 * dt));
    parts["crab.arm"].forEach((arm, i) => arm.rotation.set(0, i ? Math.PI + 0.1 : -0.1, b.arms + Math.sin(beat + i * Math.PI) * 0.5 * calm, "YXZ")); parts["crab.leg"].forEach((leg, i) => leg.rotation.set(0, (i % 2 ? Math.PI : 0) + (i % 2 ? 1 : -1) * (0.32 - (i >> 1) * 0.35), 0.18 * Math.max(0, Math.sin(beat + i * Math.PI)), "YXZ"));
    parts.eye.forEach((eye) => eye.rotation.set(0.1, clamp((s.monkey.pos.x - x) * 0.12, -0.6, 0.6), 0)); b.float.root.position.set(x, 0.08, -z); b.float.root.rotation.set(0.05 * Math.sin(time * 2), time * 0.3, 0); b.float.root.scale.setScalar(1.7);
  }

  /** The ring on the water goes along with him who is looked at. When it stands still, he is in the air and cannot turn any more. */
  function aim(b: Den, s: GameState, goal: Goal | null, dt: number, time: number): void {
    const { foe } = s.rush!, { mode, modeTime } = s.boss!, on = !!goal && (mode === "aim" || foe!.ride >= 0); b.shown += ((on ? 1 : 0) - b.shown) * (1 - Math.exp(-14 * dt)); b.mark.show(b.shown > 0.02); if (b.shown <= 0.02) return;
    if (goal && on) { spot.z = midOf(goal.row) - 1.6; spot.x = foe!.side + bendOf(spot.z); } const fast = foe!.ride >= 0 ? 26 : 8 + 6 * modeTime; b.mark.root.position.set(spot.x, 0.16, -spot.z); b.mark.root.rotation.y = foe!.ride >= 0 ? 0 : time * 2; b.mark.root.scale.setScalar(Math.max(0.001, b.shown * (foe!.ride >= 0 ? 1.75 : 1.45) * (1 + 0.1 * Math.sin(time * fast))));
  }

  function fling(b: Den, s: GameState): void {
    let n = 0; for (const h of s.hazards) {
      if (h.phase !== "active" || s.level.hazards[h.id].kind !== "thrown") { b.wet.delete(h.id); continue; } if (n >= MOST) break; const { id, o } = b.balls[n++], low = s.level.course!.dangers[h.id].sign === "l", k = smooth(0, 0.2, h.phaseTime);
      o.position.set(h.pos.x, h.pos.y + 0.1, -h.pos.z); o.rotation.set(h.phaseTime * (low ? 9 : 12), 0.4 * h.id, 0); o.scale.setScalar(b.size * (0.2 + 0.8 * k)); o.updateMatrix(); b.small.setMatrixAt(id, o.matrix); b.small.setVisibleAt(id, true);
      if (low && !b.wet.has(h.id) && h.phaseTime > THROWN.time * 0.45) { b.wet.add(h.id); at.x = h.pos.x; at.y = 0.2; at.z = h.pos.z; kit.burst("drop", at, 6); kit.ripple(h.pos.x, h.pos.z, 0.7); }
    }
    for (; n < MOST; n++) b.small.setVisibleAt(b.balls[n].id, false);
  }

  /** The stands swim along both banks. All fans hop in one wave, hold their breath when he aims, and go wild when a ball is in a net. */
  function crowd(b: Den, s: GameState, dt: number, time: number): void {
    const { mode } = s.boss!, calm = kit.reducedMotion ? 0.3 : 1, glad = mode === "slip" || mode === "dizzy" || mode === "wobble" || mode === "bow" ? 1 : mode === "aim" || mode === "gnaw" ? 0.06 : mode === "laugh" ? 0.12 : 0.3; b.mood += (glad - b.mood) * (1 - Math.exp(-(glad > b.mood ? 14 : 5) * dt));
    const { shore } = s.level, half = shore.length / 2, n = b.stands.length, first = Math.floor((s.rush!.z - 2) / EVERY);
    b.stands.forEach((stand, k) => {
      // Each stand has its own place on the way, and takes a new one ahead when it is behind the lens.
      const slot = first + ((((k - first) % n) + n) % n), way = slot % 2 ? 1 : -1, z = slot * EVERY + 4, i = clamp(Math.round((z + 7) / 2.2), 0, half - 1), x = (way > 0 ? shore[i] : shore[shore.length - 1 - i]).x + way * 0.5, a = -way * (Math.PI / 2 - 0.62), y = 0.06 * Math.sin(time * 1.2 + k * 1.7) * calm, { root: r } = stand.rig;
      r.position.set(x, y, -z); r.rotation.set(0, a, 0.02 * Math.sin(time + k) * calm); r.scale.setScalar(1.25); const sin = Math.sin(a), cos = Math.cos(a);
      for (const f of stand.fans) { const [u, h, v] = f.at, wave = Math.max(0, Math.sin(time * (3.2 + 5 * b.mood) - slot * 1.3 - f.phase * 2)), jump = wave * mix(0.03, 0.6, b.mood) * calm; f.rig.root.position.set(x + (cos * u + sin * v) * 1.25, y + h * 1.25 + jump, -z + (-sin * u + cos * v) * 1.25); f.rig.root.rotation.set(0, a + 0.25 * Math.sin(time * 1.7 + f.phase * 9) * calm, 0.22 * Math.sin(time * 6 + f.phase * 6) * b.mood * calm, "YXZ"); f.rig.root.scale.set(1.6 - 0.12 * wave * b.mood, 1.6 + 0.2 * wave * b.mood, 1.6); }
    });
    b.paper.frame(bendOf(s.rush!.z), -s.rush!.z, dt);
  }

  function tow(b: Den, s: GameState, dt: number, time: number): void {
    raftAt(s, at); const { root: r } = b.cage; r.position.set(at.x, at.y, -at.z); r.rotation.set(0.03 * Math.sin(time * 2.1), 0, 0.04 * Math.sin(time * 1.7 + 1)); b.open += ((freed(s) ? 1 : 0) - b.open) * (1 - Math.exp(-6 * dt)); b.door.root.rotation.y = -2.2 * b.open; b.ring.root.position.set(at.x, at.y - 0.28, -at.z); b.ring.root.rotation.y = time * 0.2; kit.shadeUnder({ x: at.x, y: 0.1, z: at.z }, 1.4, 0.9);
  }
  /** Who gets nowhere sees the friend throw a small ball from the cage into the goal, and later one after the other. */
  function point(b: Den, s: GameState, goal: Goal | null, dt: number): void {
    const foe = s.rush!.foe!, on = !!goal && foe.hint >= 1 && foe.key >= 0; b.point = on ? b.point + dt : 0; raftAt(s, at);
    b.shots.forEach(({ id, o }, i) => {
      const t = (b.point - i * 0.5) / SHOT, seen = on && (i === 0 || foe.hint >= 2) && t > 0; b.small.setVisibleAt(id, seen); if (!seen) return;
      const k = Math.min(1, t), sunk = smooth(1, 1.5, t); o.position.set(mix(at.x, side(goal.row, goal.path), k), mix(at.y + 1.3, 1.5, k) + 9 * k * (1 - k) - 1.1 * sunk, -mix(at.z, midOf(goal.row) + 0.5, k)); o.rotation.set(t * 9, i, 0); o.scale.setScalar(b.size * 1.15 * smooth(0, 0.15, t)); o.updateMatrix(); b.small.setMatrixAt(id, o.matrix);
      if (t >= 1 && t - dt / SHOT < 1) { const o = b.goals.find((x) => x.id === goal.i); if (o) o.press.speed = 7; kit.burst("gold", { x: side(goal.row, goal.path), y: 1.8, z: midOf(goal.row) }, 8); }
    });
  }
  return {
    root,
    async prepare(setup) { const [soccer, toys] = await Promise.all(["soccer", "toys"].map((name) => kit.loadModel(`models/world/${name}`))); build = make(setup, soccer, toys); },
    frame({ state: s, dt, time, camera }) { const b = build; if (!b || !s.boss || !s.rush?.foe) return; const goal = frameOf(b, s, dt, time); aim(b, s, goal, dt, time); fling(b, s); crowd(b, s, dt, time); tow(b, s, dt, time); point(b, s, goal, dt); b.box.flush(camera.position); },
    event(e) { const b = build; if (!b) return; if (e.type === "bossHit") b.paper.shoot(e.stage === 3 ? 1 : 0.6); else if (e.type === "bossWon") b.paper.shoot(1); else if (e.type === "tear") b.paper.shoot(0.3); else if (e.type === "restart" || e.type === "bend") b.paper.stop(); },
    clear() { const b = build; if (!b) return; build = null; b.box.clear(); b.small.dispose(); b.paper.dispose(); b.skin.dispose(); b.felt.dispose(); root.clear(); },
  };
}
