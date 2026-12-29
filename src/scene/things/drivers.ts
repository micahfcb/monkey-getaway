/**
 * Jeeps that drive over a bridge. They wait and rev, roll over the hump, and drive on. A peel sends one over the edge: it splashes into the river, a swim
 * ring pops up around it, and it swims beside him like a boat until it dives. Some carry bananas on the roof, and the first peel makes them fly to him.
 */
import { Matrix4, Object3D, Vector3 } from "three";
import type { HazardSpec, HazardState } from "../../sim/types.ts";
import { toView, turn, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { clamp, mix, random, smooth } from "../random.ts";
import { deckOf, type Deck } from "./deck.ts";
import { gaze, rollWheels } from "./movers.ts";
import type { Rig, Toybox } from "./rig.ts";

/** Farther away in the haze they are not drawn. */
const SEEN = 42, AXLE = 0.95, WHEEL = 0.37;
/** Roof of the jeep, where the basket stands, and how deep it lies in the water: the ring is at the surface. */
const ROOF = new Matrix4().makeTranslation(0, 2.07, -0.36), DEEP = 0.7, RING = 0.72;
/** Seconds that a banana needs from the roof into his arms, and the pause between two. */
/** Seconds after a slip: it spins, swims, dives under, and is gone. */
const BOAT = { spin: 1.4, dive: 7.8, away: 9 };
const FLY = 0.75, NEXT = 0.09;
const nearest = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

type Fruit = { rig: Rig; home: Matrix4; from: Vector3 };
type Driver = { index: number; spec: HazardSpec; deck: Deck; rig: Rig; ring: Rig; basket: Rig | null; fruit: Fruit[]; /** Seconds since the bananas flew off, below 0 when they are still on the roof. */ given: number;
  yaw: number; y: number; wheel: number; pitch: number; seen: boolean; last: HazardState["phase"]; /** Seconds in the water, 0 on land. */ swims: number; wake: number };

export function createDrivers(kit: Kit, box: Toybox, extras: Toybox, setup: Setup) {
  const { level } = setup, rnd = random(level.seed + 11), spot = new Vector3(), him = new Vector3(), helper = new Object3D(); let clock = 0;
  const all: Driver[] = level.hazards.flatMap((spec, index): Driver[] => {
    if (spec.bridge === undefined || spec.guest) return [];
    const loose = (r: Rig) => { r.root.matrixAutoUpdate = false; r.show(false); return r; }, many = spec.cargo ?? 0;
    const fruit = Array.from({ length: many }, (_, i): Fruit => { helper.position.set((((i + 0.5) / many) - 0.5) * 0.62, 0.17 + 0.07 * (i % 2), (rnd() - 0.5) * 0.2); helper.rotation.set(0.2, 1.2 + rnd() * 0.7 + (i % 2) * 3.1, 1.45, "YXZ"); helper.scale.setScalar(1.75); helper.updateMatrix(); return { rig: loose(box.make("banana")), home: ROOF.clone().multiply(helper.matrix), from: new Vector3() }; });
    const ring = extras.make("ring"); ring.show(false);
    return [{ index, spec, deck: deckOf(level.bridges![spec.bridge], kit.height), rig: box.make("jeep"), ring, basket: many ? loose(extras.make("basket")) : null, fruit, given: -1, yaw: 0, y: 0, wheel: 0, pitch: 0, seen: false, last: "away", swims: 0, wake: 0 }];
  });

  /** The road: the hill, and the boards of the bridge between its ends. */
  function road(d: Driver, x: number, z: number): number { const on = d.deck.at(x, z); return on ?? Math.max(0, kit.height(x, z)); }

  function drive(d: Driver, h: HazardState, f: Frame): void {
    const { rig, spec } = d, { root, body } = rig, { dt } = f, t = h.phaseTime, calm = kit.reducedMotion ? 0.25 : 1, speed = Math.hypot(h.vel.x, h.vel.z), rolls = h.phase === "active" || (spec.oneWay && h.phase === "away");
    // Where it looks: along its way. One that comes back turns around on the bank.
    const there = Math.hypot(h.pos.x - spec.to.x, h.pos.z - spec.to.z) < Math.hypot(h.pos.x - spec.from.x, h.pos.z - spec.from.z), goal = there && !spec.oneWay ? spec.from : spec.to, start = goal === spec.to ? spec.from : spec.to;
    const want = turn(rolls && speed > 1 ? Math.atan2(h.vel.x, h.vel.z) : Math.atan2(goal.x - start.x, goal.z - start.z)); if (!d.seen || (h.phase === "active" && t < 0.1)) { d.yaw = want; d.seen = true; }
    const turning = nearest(want - d.yaw); d.yaw += turning * (1 - Math.exp(-(h.phase === "sign" ? 10 : t > 0.35 ? 4.5 : 0) * dt));
    const sin = Math.sin(d.yaw), cos = Math.cos(d.yaw), front = road(d, h.pos.x + sin * AXLE, h.pos.z - cos * AXLE), rear = road(d, h.pos.x - sin * AXLE, h.pos.z + cos * AXLE);
    let squash = 0.012 * Math.sin(f.time * 3.1 + d.index), pitch = 0, roll = 0, spins = rolls ? speed / WHEEL : 3 * Math.min(1, Math.abs(turning)), size = 1, back = 0;
    if (h.phase === "sign") {
      // The sign: it revs, shakes and hops on the spot, and the wheels spin. Then it ducks like a cat.
      const k = smooth(0, 0.25, t / spec.sign), low = smooth(0.45, 0.95, t / spec.sign); squash = 0.24 * low + 0.03 * Math.sin(t * 46) * k * calm; roll = 0.04 * Math.sin(t * 31) * k * calm; spins = 26 * k; pitch = -0.08 * low; back = 0.45 * low;
      if (k > 0.5 && Math.floor(t * 7) !== Math.floor((t - dt) * 7)) kit.burst("cotton", { x: h.pos.x - sin * 1.5, y: rear + 0.25, z: h.pos.z + cos * 1.5 }, 2);
    } else if (h.phase === "active") { const k = t / spec.active; squash = -0.12 * (1 - smooth(0.05, 0.3, k)) + 0.10 * Math.sin(k * Math.PI * 2) * calm; pitch = -0.10 * (1 - smooth(0.02, 0.2, k)); roll = 0.03 * Math.sin(t * 9) * calm; }
    else if (spec.oneWay) { const left = spec.away - t, half = spec.away / 2; size = t < half ? 1 - smooth(half - 0.3, half - 0.02, t) : smooth(half + 0.02, half + 0.35, t); squash += 0.2 * (1 - smooth(0, 0.3, left)); }
    else squash += 0.18 * Math.exp(-4.6 * t) * Math.cos(13 * t);
    if (h.phase === "away" && d.last === "slipped") d.y = 0;
    d.pitch = Math.atan2(front - rear, AXLE * 2); d.y = (front + rear) / 2; d.wheel += spins * dt; d.swims = 0;
    root.position.set(h.pos.x - sin * back, d.y, -h.pos.z - cos * back); root.rotation.set(pitch - d.pitch, d.yaw, roll, "YXZ"); pose(d, size, squash, 0); body.position.y = -0.1 * squash; rig.show(size > 0.02); d.ring.show(false);
  }
  function pose(d: Driver, size: number, squash: number, drop: number): void { const k = Math.max(0.001, size), wide = 1 / Math.sqrt(1 - squash * 0.8); d.rig.root.scale.setScalar(k); d.rig.body.scale.set(wide, 1 - squash, wide); rollWheels(d.rig, d.wheel, drop); }

  /** Off the bridge, into the water, and away as a boat. */
  function slide(d: Driver, h: HazardState, f: Frame): void {
    const { rig, ring } = d, { root, body } = rig, { dt } = f, t = h.phaseTime, calm = kit.reducedMotion ? 0.3 : 1;
    if (h.afloat && !d.swims) {
      const at = { x: h.pos.x, y: 0.3, z: h.pos.z }; kit.ripple(at.x, at.z, 1.4); kit.burst("drop", at, 26); kit.burst("cotton", at, 6); d.yaw = nearest(root.rotation.y);
    }
    if (!h.afloat) {
      // It spins on the peel, once around and a half. Still on land when it ends: it goes out like a cushion.
      const ground = Math.max(0, kit.height(h.pos.x, h.pos.z)), dry = h.pos.y < 0.05 ? ground : 0, y = Math.max(h.pos.y + dry, d.y - 9 * dt); d.y = y; d.wheel += 30 * dt;
      root.position.set(h.pos.x, y, -h.pos.z); root.rotation.set(0.22 * Math.sin(t * 9) * calm - d.pitch * (1 - smooth(0, 0.3, t)), d.yaw + t * 11 * (1 - 0.3 * t), 0.3 * Math.sin(t * 11) * calm, "YXZ"); pose(d, 1 - smooth(0.95, BOAT.spin, t), 0.14 * Math.sin(t * 16) * calm, 0.12); rig.show(t < BOAT.spin); ring.show(false); return;
    }
    const s = (d.swims += dt), dives = clamp((t - BOAT.dive) / (BOAT.away - BOAT.dive)), settled = 1 - Math.exp(-3 * s);
    // First it goes under, then it comes up and bobs. Then the nose turns down the river.
    const deep = DEEP + 0.75 * Math.exp(-2.6 * s) * Math.cos(s * 6.5) * -1 * smooth(0, 0.12, s) + 0.55 * Math.exp(-5 * s), sway = f.time * 2.1 + d.index; d.yaw += nearest(turn(0) + 0.3 * Math.sin(f.time * 0.9 + d.index) * calm - d.yaw) * (1 - Math.exp(-1.6 * dt)) * settled; d.wheel += mix(26, 5, settled) * dt;
    root.position.set(h.pos.x, Math.min(0, h.pos.y) - deep + 0.05 * Math.sin(sway) * calm, -h.pos.z); root.rotation.set((-0.10 + 0.05 * Math.sin(sway * 0.8)) * settled * calm + 0.75 * smooth(0, 0.5, dives), d.yaw, (0.07 * Math.sin(sway * 1.3) + 0.35 * Math.exp(-3 * s) * Math.sin(s * 9)) * calm, "YXZ");
    pose(d, 1, 0.16 * Math.exp(-4 * s) * Math.sin(s * 15), 0.04); body.position.y = 0; rig.show(dives < 0.98); gaze(rig, f.state.monkey.pos, 1.2); d.pitch = 0;
    // The ring pops up, a little too large at first.
    const pop = smooth(0.18, 0.42, s) * (1 + 0.35 * Math.exp(-7 * Math.max(0, s - 0.3)) * Math.sin(Math.max(0, s - 0.3) * 20)); ring.show(pop > 0.02 && dives < 0.98); ring.root.position.copy(root.position); ring.root.rotation.copy(root.rotation); ring.root.scale.setScalar(Math.max(0.001, pop)); ring.body.position.y = RING;
    d.wake -= dt; if (d.wake <= 0 && s > 0.6) { d.wake = 0.75; const x = root.position.x - Math.sin(d.yaw) * 1.2, z = -(root.position.z - Math.cos(d.yaw) * 1.2); kit.ripple(x, z, dives > 0 ? 0.9 : 0.42); kit.burst("drop", { x, y: 0.15, z }, dives > 0 ? 7 : 3); }
    kit.shadeUnder({ x: h.pos.x, y: 0.05, z: h.pos.z }, 1.5, 0.9 * (1 - dives));
  }

  /** The bananas lie in the basket, or fly to him one after the other. */
  function load(d: Driver, f: Frame, shown: boolean): void {
    if (!d.basket) return; const { rig, basket, fruit } = d; if (shown) rig.root.updateMatrixWorld(); basket.show(shown); if (shown) hang(basket, rig.body.matrixWorld, ROOF);
    if (d.given >= 0) d.given += f.dt; toView(f.state.monkey.pos, him); him.y -= f.state.monkey.vine === null ? 0 : 0.45;
    fruit.forEach((o, i) => {
      const t = d.given - i * NEXT; if (d.given < 0 || t < 0) { o.rig.show(shown); if (shown) { hang(o.rig, rig.body.matrixWorld, o.home); o.from.copy(o.rig.root.position); } return; }
      const k = t / FLY, was = (t - f.dt) / FLY; o.rig.show(k < 1); if (k >= 1) { if (was < 1) kit.burst("spark", { x: him.x, y: him.y, z: -him.z }, 5); return; }
      spot.lerpVectors(o.from, him, k); spot.y += Math.sin(k * Math.PI) * 1.9; helper.position.copy(spot); helper.rotation.set(t * 9, i + t * 13, 0.6); helper.scale.setScalar(1.75 * mix(1.35, 0.8, k)); helper.updateMatrix(); o.rig.root.matrix.copy(helper.matrix); o.rig.root.position.copy(spot);
    });
  }
  function hang(r: Rig, on: Matrix4, at: Matrix4): void { r.root.matrix.multiplyMatrices(on, at); r.root.position.setFromMatrixPosition(r.root.matrix); }

  return {
    frame(f: Frame): void {
      // A new round begins: the bananas are back.
      if (f.state.time < clock) for (const d of all) d.given = -1; clock = f.state.time;
      for (const d of all) {
        const h = f.state.hazards[d.index], far = f.camera.position.z + h.pos.z, near = d.index !== f.state.rush?.hero?.converted && far < SEEN && far > -9;
        if (h.phase === "slipped" && d.last !== "slipped" && d.basket && d.given < 0) d.given = 0;
        if (!near) { d.rig.show(false); d.ring.show(false); d.seen = false; } else { if (h.phase === "slipped") slide(d, h, f); else drive(d, h, f); if (h.phase !== "slipped") gaze(d.rig, f.state.monkey.pos, 1.5); }
        load(d, f, near && d.rig.shown); d.last = h.phase;
      }
    },
  };
}
