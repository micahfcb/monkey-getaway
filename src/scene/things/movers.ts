/** How the toys that jump behave: a clear sign first, then the leap, then the landing, or a silly slide on a peel. */
import type { Object3D } from "three";
import type { HazardSpec, HazardState, Vec3 } from "../../sim/types.ts";
import { turn, type Kit } from "../kit.ts";
import type { Frame, Setup } from "../parts.ts";
import { clamp, mix, smooth } from "../random.ts";
import type { Rig, Toybox } from "./rig.ts";

/** Seconds of the slide on a peel, as in the rules. */
const SLIDE = 1.4;
/** Farther away in the haze they are not drawn. */
const SEEN = 48;
/** Half the distance between the wheels. */
const AXLE = 0.95;
/** Shortest way from one angle to another. */
const nearest = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** The eyes follow the monkey, as far as sewn eyes can. */
export function gaze(rig: Rig, to: Vec3, high: number): void {
  const eyes = rig.parts.eye; if (!eyes) return;
  const { position: p, rotation } = rig.root, dx = to.x - p.x, dz = -to.z - p.z, yaw = clamp(nearest(Math.atan2(dx, dz) - rotation.y), -0.75, 0.75), up = clamp(Math.atan2(to.y - p.y - high, Math.hypot(dx, dz)), -0.5, 0.6);
  for (const e of eyes) e.rotation.set(-up, yaw, 0);
}
/** Legs swing in pairs: front left with back right. */
function legs(list: Object3D[] | undefined, swing: number, spread: number): void { list?.forEach((l, i) => { l.rotation.x = swing * (i === 0 || i === 3 ? 1 : -1) + spread * (i < 2 || list.length === 2 ? -1 : 1); }); }

/** Wheels at the right side are turned around, so they roll the other way in their own axes. In the air they hang lower by `drop`. */
export function rollWheels(rig: Rig, angle: number, drop: number): void {
  for (const w of rig.parts.wheel ?? []) { const r = w.userData.home ??= { y: w.position.y, turned: w.quaternion.y > 0.9, spare: Math.abs(w.quaternion.y - 0.5) < 0.4, s: w.scale.x }; if (r.spare) continue; w.rotation.set(0, r.turned ? Math.PI : 0, 0); w.rotateX(r.turned ? -angle : angle); w.position.y = r.y - drop * r.s; }
}

type Jumper = { rig: Rig; spec: HazardSpec; index: number; thrower: Rig | null; yaw: number; wheel: number; last: HazardState["phase"]; puff: number; seen: boolean };

export function createMovers(kit: Kit, box: Toybox, setup: Setup) {
  const all: (Jumper | null)[] = setup.level.hazards.map((spec, index) => {
    // Jeeps on a bridge belong to drivers.ts, what a boss throws to his den, hay rolls to rushtoys.ts, and a boss who rolls by to cast/.
    if (spec.giant && setup.level.place === "ocean") return null; // there it is a whale: rushocean.ts
    if (spec.bridge !== undefined || spec.guest || spec.kind === "thrown" || spec.rolls) return null;
    const thrown = spec.kind === "ball" || spec.kind === "rock", rig = box.make(spec.kind); let thrower: Rig | null = null;
    if (spec.kind === "ball" && !spec.still) {
      thrower = box.make("trex"); const a = Math.atan2(spec.to.x - spec.from.x, spec.to.z - spec.from.z), others = setup.level.hazards.filter((h) => h !== spec).flatMap((h) => [h.from, h.to]);
      // Behind the start of the throw. When a truck waits there too, it steps aside.
      const spots = [0, 0.6, -0.6, 1.2, -1.2, 1.7, -1.7].map((side) => { const x = spec.from.x - Math.sin(a + side) * 1.9, z = spec.from.z - Math.cos(a + side) * 1.9; return { x, z, room: Math.min(3.2, ...others.map((o) => Math.hypot(o.x - x, o.z - z))) }; }), { x, z } = spots.reduce((m, s) => (s.room > m.room + 0.1 ? s : m));
      thrower.root.position.set(x, Math.max(kit.height(x, z), 0) - 0.03, -z); thrower.root.rotation.y = turn(a); thrower.root.scale.setScalar(1.15);
    }
    if (thrown) rig.root.scale.setScalar(spec.radius * 1.8);
    return { rig, spec, index, thrower, yaw: 0, wheel: 0, last: "away", puff: 0, seen: false };
  });

  function ball(j: Jumper, h: HazardState, f: Frame): void {
    const { rig, spec, thrower } = j, { root, body } = rig, t = h.phaseTime, up = spec.radius * 0.8;
    let back = 0, arms = 0, jaw = 0.05 + 0.05 * Math.sin(f.time * 2.1), hold = 0;
    if (h.phase === "away") hold = 1; else if (h.phase === "sign") { const k = smooth(0.1, 0.85, t / spec.sign); hold = 1; back = -0.42 * k + (kit.reducedMotion ? 0 : 0.03 * k * Math.sin(t * 38)); arms = k; jaw = 0.1 + 0.4 * k; } else if (h.phase === "active") { const k = smooth(0, 0.14, t) * (1 - smooth(0.35, 0.9, t)); back = 0.5 * k; arms = 1 - smooth(0.05, 0.3, t); jaw = 0.65 * (1 - smooth(0.4, 1, t)); }
    if (thrower) {
      thrower.body.rotation.x = back; thrower.body.position.y = 0.03 * Math.sin(f.time * 2.4); const { "trex.head": head, "trex.jaw": mouth, "trex.arm": arm } = thrower.parts; head[0].rotation.x = -back * 0.5 + 0.06 * Math.sin(f.time * 1.6); mouth[0].rotation.x = jaw; for (const a of arm) a.rotation.x = -0.35 - arms * 1.5;
    }
    const born = h.phase === "away" ? smooth(0.15, 0.6, t) : 1, fly = h.phase === "active" ? smooth(0, 0.16, t) : h.phase === "slipped" ? 1 : 0;
    // Before the throw it lies in the arms of the thrower, then the rules move it.
    let x = h.pos.x, y = h.pos.y + up, z = -h.pos.z;
    if (thrower && fly < 1) { const a = thrower.root.rotation.y, reach = mix(1.35, 0.7, arms), p = thrower.root.position; x = mix(p.x + Math.sin(a) * reach, x, fly); y = mix(p.y + mix(1.25, 3.05, arms) + hold * 0.03 * Math.sin(f.time * 2.4), y, fly); z = mix(p.z + Math.cos(a) * reach, z, fly); }
    root.position.set(x, y, z); root.scale.setScalar(Math.max(0.001, born * spec.radius * 1.8 * (h.phase === "slipped" ? 1 - smooth(1.05, SLIDE, t) : 1)));
    if (h.phase === "active" || h.phase === "slipped") { body.rotation.x += h.vel.z * -f.dt * 0.9; body.rotation.z -= h.vel.x * f.dt * 0.9; }
    rig.show(!(h.phase === "slipped" && t > SLIDE));
  }

  function jumper(j: Jumper, h: HazardState, f: Frame): void {
    const { rig, spec } = j, { root, body, parts } = rig, t = h.phaseTime, calm = kit.reducedMotion ? 0.25 : 1, wheels = parts.wheel, leg = parts[`${spec.kind}.leg`], head = parts[`${spec.kind}.head`]?.[0];
    // It looks at the far end of its jump. After a landing it turns around.
    if (h.phase === "away" || h.phase === "sign") {
      const there = Math.hypot(h.pos.x - spec.to.x, h.pos.z - spec.to.z) < Math.hypot(h.pos.x - spec.from.x, h.pos.z - spec.from.z), goal = there ? spec.from : spec.to, want = turn(Math.atan2(goal.x - h.pos.x, goal.z - h.pos.z));
      if (!j.seen) { j.yaw = want; j.seen = true; } j.yaw += nearest(want - j.yaw) * (1 - Math.exp(-(h.phase === "sign" ? 14 : t > 0.45 ? 5 : 0) * f.dt));
    }
    const moving = nearest(turn(Math.atan2(h.vel.x, h.vel.z)) - j.yaw); if (h.phase === "active" && Math.hypot(h.vel.x, h.vel.z) > 1) j.yaw += moving * (1 - Math.exp(-18 * f.dt));
    let squash = 0, pitch = 0, roll = 0, spin = 0, size = 1,  drop = 0, speed = 0, away = 0, swing = 0, spread = 0, nod = 0;
    if (h.phase === "away") {
      // The landing swings out like a cushion on springs. After a slide it pops up again.
      squash = 0.34 * Math.exp(-4.6 * t) * Math.cos(13 * t); if (j.last === "slipped") j.puff = 1; if (j.puff > 0) { size = t < 0.5 ? smooth(0, 0.28, t) * (1 + 0.16 * Math.sin(Math.min(1, t / 0.5) * Math.PI)) : 1; squash = 0; }
      const turning = t > 0.45 ? Math.abs(Math.sin(clamp((t - 0.45) / 0.8) * Math.PI)) : 0; drop = -0.10 * turning; speed = 5 * turning; swing = 0.5 * turning * Math.sin(t * 16); squash += 0.015 * Math.sin(f.time * 3.1 + j.index); nod = 0.12 * Math.sin(f.time * 1.7 + j.index);
    } else if (h.phase === "sign") {
      j.puff = 0; const k = smooth(0, 0.3, t / spec.sign), low = smooth(0.35, 0.95, t / spec.sign), rev = Math.sin(t * 46) * k * calm;
      // First it revs and shakes, then it ducks and pulls back like a cat.
      squash = 0.30 * low + 0.03 * rev; pitch = -0.10 * low + 0.03 * rev; roll = 0.035 * Math.sin(t * 31) * k * calm; speed = 26 * k; away = 0.55 * low; nod = 0.45 * low; spread = 0.25 * low; swing = 0.5 * Math.max(0, Math.sin(t * 13)) * k * (1 - low);
      if (wheels && Math.floor(t * 7) !== Math.floor((t - f.dt) * 7) && k > 0.5) { const a = j.yaw, x = root.position.x - Math.sin(a) * 1.5, z = root.position.z - Math.cos(a) * 1.5; kit.burst("cotton", { x, y: h.pos.y + 0.25, z: -z }, 2); }
    } else if (h.phase === "active") {
      const k = t / spec.active; squash = -0.24 * (1 - smooth(0.12, 0.5, k)) * smooth(0, 0.04, k) - 0.10 * smooth(0.7, 1, k); pitch = -Math.atan2(h.vel.y, Math.max(3, Math.hypot(h.vel.x, h.vel.z))) * 0.62; roll = 0.10 * Math.sin(k * Math.PI * 2) * calm; drop = 0.16; speed = 15; spread = 0.85 * Math.sin(k * Math.PI); nod = -0.25;
    } else { spin = t * 13 * (1 - 0.3 * t); roll = 0.35 * Math.sin(t * 11); pitch = 0.3 * Math.sin(t * 9); size = 1 - smooth(0.95, SLIDE, t); speed = 30; spread = 0.7; swing = 0.6 * Math.sin(t * 30); }
    // The rules know a flat bank. The picture has a hill there, so wheels and feet stand on it while the jump is near the ground.
    const land = h.phase === "active" ? 1 - smooth(0, 0.3, t / spec.active) + smooth(0.7, 1, t / spec.active) : 1, front = Math.max(0, kit.height(h.pos.x + Math.sin(j.yaw) * AXLE, h.pos.z - Math.cos(j.yaw) * AXLE)), rear = Math.max(0, kit.height(h.pos.x - Math.sin(j.yaw) * AXLE, h.pos.z + Math.cos(j.yaw) * AXLE));
    pitch -= Math.atan2(front - rear, AXLE * 2) * land;
    size *= spec.giant ?? 1;
    rig.show(h.phase !== "slipped" || t < SLIDE); j.wheel += speed * f.dt;
    root.position.set(h.pos.x - Math.sin(j.yaw) * away, h.pos.y + ((front + rear) / 2) * land, -h.pos.z - Math.cos(j.yaw) * away); root.rotation.set(pitch, j.yaw + spin, roll, "YXZ"); const wide = 1 / Math.sqrt(1 - squash * 0.8);
    root.scale.set(Math.max(0.001, size), Math.max(0.001, size), Math.max(0.001, size)); body.scale.set(wide, 1 - squash, wide); body.position.y = wheels ? squash * -0.1 : 0;
    rollWheels(rig, j.wheel, drop);
    if (leg) { legs(leg, swing, spread); for (const l of leg) l.scale.y = 1 - Math.max(0, squash) * 0.9; }
    if (head) head.rotation.x = nod;
    gaze(rig, f.state.monkey.pos, 1.5);
  }

  return {
    frame(f: Frame): void { f.state.hazards.forEach((h, i) => {
      const j = all[i]; if (!j) return; const far = f.camera.position.z + h.pos.z; if (i === f.state.rush?.hero?.converted || far > SEEN || far < -9) { j.rig.show(false); j.thrower?.show(false); return; } j.thrower?.show(true); (h.kind === "ball" || h.kind === "rock" ? ball : jumper)(j, h, f); j.last = h.phase;
    }); },
  };
}
