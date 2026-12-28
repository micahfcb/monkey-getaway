/** Help for the eye: dots along the first third of the flight, and a bright ring on the vine that he would grab. */
import { Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, type PerspectiveCamera } from "three";
import type { GameState, Vec3 } from "../sim/types.ts";
import { finish, look } from "./shade.ts";
import { toView } from "./kit.ts";

const DOTS = 7;
export type Aim = { root: Group; /** Middle of the landing ring, or null. */ goal(): Vector3 | null; frame(dt: number, time: number, state: GameState, camera: PerspectiveCamera, calm: boolean): void; dispose(): void };
/** `soft`: strength of the glow around the ring. Without a last pass the light adds up on the screen, so it needs less. */
export function createAim(soft: number): Aim {
  const root = new Group(), ball = new SphereGeometry(1, 10, 7), torus = new TorusGeometry(0.58, 0.062, 8, 40), card = new PlaneGeometry(1, 1);
  const lit = (name: string, color: number, glow: string) => finish(new MeshLambertMaterial({ color }), { kind: "felt", extra: { name, change(s) { s.fragmentShader = s.fragmentShader.replace("//@done", `outgoingLight += albedo * ${glow};`); } } });
  const dotSkin = lit("dot", 0xfff3d0, "1.1"), ringSkin = lit("ring", 0xffdf57, "(1.25 + .3 * sin(uTime * 6.))");
  const dots = new InstancedMesh(ball, dotSkin, DOTS), ring = new Mesh(torus, ringSkin), halo = new Mesh(card, new ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { uTime: look.uTime, uSoft: { value: soft } },
    vertexShader: "varying vec2 vP; void main() { vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 vP; uniform float uTime, uSoft; void main() { float d = length(vP), e = 1. - smoothstep(.8, 1., d), k = exp(-pow((d - .56) * 5., 2.)) + .3 * max(1. - d, 0.), shade = exp(-pow(abs(d - .553) * 9., 4.)) * .72; // a dark hem lets the ring stand out before white walls too
      gl_FragColor = vec4(vec3(1., .74, .26) * k * uSoft * (.42 + .1 * sin(uTime * 6.)) * e * (1. - shade) + vec3(.2, .06, .0) * shade, shade * e); }`,
  }));
  dots.frustumCulled = false; halo.renderOrder = 3; root.add(dots, ring, halo);
  const m = new Matrix4(), v = new Vector3(), goal = new Vector3(); let shown = 0, last: number | null = null;
  return {
    root, goal: () => (ring.visible ? ring.position : null),
    frame(dt, time, state, camera, calm) {
      const { aim, phase, level } = state, target = aim.targetVine ?? (phase === "hang" || phase === "ready" ? state.hint : null), vine = target === null ? undefined : level.vines.find((x) => x.id === target);
      if (vine) {
        const p: Vec3 = aim.targetVine !== null && aim.landing ? aim.landing : { x: vine.anchor.x, y: vine.anchor.y - vine.length, z: vine.anchor.z }; toView(p, goal);
        goal.x = vine.anchor.x; goal.z = -vine.anchor.z; if (last !== target) { ring.position.copy(goal); shown = 0; } else ring.position.lerp(goal, 1 - Math.exp(-14 * dt));
      }
      last = target; shown += ((vine ? 1 : 0) - shown) * (1 - Math.exp(-12 * dt)); ring.visible = halo.visible = shown > 0.02;
      const s = shown * (1 + (calm ? 0 : 0.05 * Math.sin(time * 6))) * (1.35 - 0.35 * shown); ring.scale.setScalar(s); ring.quaternion.copy(camera.quaternion); halo.quaternion.copy(camera.quaternion); halo.position.copy(ring.position); halo.scale.setScalar(s * 2.1);
      const n = aim.path.length, some = n > 2 && (phase === "pull" || (phase === "hang" && aim.pull > 0.1)); dots.visible = some;
      if (!some) return;
      for (let i = 0; i < DOTS; i++) {
        const t = ((i + 0.6 + (calm ? 0 : (time * 1.1) % 1)) / DOTS / 3) * (n - 1), k = Math.min(n - 2, Math.floor(t)), a = aim.path[k], b = aim.path[k + 1], f = t - k, r = 0.105 * (1 - (i / DOTS) * 0.5) * (aim.ready ? 1 : 0.55);
        toView({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f }, v); m.makeScale(r, r, r).setPosition(v); dots.setMatrixAt(i, m);
      }
      dots.instanceMatrix.needsUpdate = true;
    },
    dispose() { for (const x of [ball, torus, card, dotSkin, ringSkin, halo.material as ShaderMaterial]) x.dispose(); dots.dispose(); root.clear(); },
  };
}
