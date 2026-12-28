/**
 * Help for the eye. A good aim: a tight row of round dots along the first third of the flight, and a bright ring on the vine that he would grab.
 * No vine there: loose, sagging drops along the whole way, and a mark at the place where he would drop into the water or against a wall.
 * Both differ in shape and in lightness, not only in colour, and each has an edge of the other lightness, so they read before sky, water and white walls.
 */
import { Color, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, type PerspectiveCamera } from "three";
import { anchorAt } from "../sim/index.ts";
import type { GameState, Vec3 } from "../sim/types.ts";
import { finish, look } from "./shade.ts";
import { toView } from "./kit.ts";

const DOTS = 7, DROPS = 15;
/** Dots are cream with a dark edge, drops are navy with a pale edge. */
const DOT = new Color(0xfff3d0), DROP = new Color(0x24489c), FLAT = new Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2);
/** Glow of the thing itself, and its edge: `graze` is 1 where the eye looks along the surface. */
const DOT_LIGHT = "outgoingLight += albedo * 1.1; { float pale = step(.5, albedo.r), hem = smoothstep(.36, .5, graze); outgoingLight = mix(outgoingLight, mix(vec3(1.05, 1.25, 1.4), vec3(.06, .02, .01), pale), hem); }";
const RING_LIGHT = "outgoingLight += albedo * (1.25 + .3 * sin(uTime * 6.)); outgoingLight = mix(outgoingLight, vec3(.045, .012, 0.), smoothstep(.4, .6, graze));";
export type Aim = { root: Group; /** Middle of the landing ring, or null. */ goal(): Vector3 | null; frame(dt: number, time: number, state: GameState, camera: PerspectiveCamera, calm: boolean): void; dispose(): void };
/** `soft`: strength of the glow around the ring. Without a last pass the light adds up on the screen, so it needs less. */
export function createAim(soft: number): Aim {
  const root = new Group(), ball = new SphereGeometry(1, 12, 9), torus = new TorusGeometry(0.58, 0.075, 8, 40), card = new PlaneGeometry(1, 1);
  const lit = (name: string, color: number, light: string) => finish(new MeshLambertMaterial({ color }), { kind: "felt", extra: { name, change(s) { s.fragmentShader = s.fragmentShader.replace("//@done", light); } } });
  const dotSkin = lit("dot", 0xffffff, DOT_LIGHT), ringSkin = lit("ring", 0xffdf57, RING_LIGHT), uMiss = { value: 0 };
  const dots = new InstancedMesh(ball, dotSkin, DROPS), ring = new Mesh(torus, ringSkin), halo = new Mesh(card, new ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true, side: 2, uniforms: { uTime: look.uTime, uSoft: { value: soft }, uMiss },
    vertexShader: "varying vec2 vP; void main() { vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 vP; uniform float uTime, uSoft, uMiss; void main() { float d = length(vP);
      if (uMiss > .5) { // a splash with nine points, and a ring that runs out from it
        float a = atan(vP.y, vP.x), edge = .52 + .13 * sin(a * 9. + .6 * sin(a * 4.)) + .05 * sin(a * 5. + 1.), run = fract(uTime * .9), wave = 1. - smoothstep(.035, .06, abs(d - mix(.55, .93, run)));
        float body = 1. - smoothstep(edge - .03, edge, d), hole = 1. - smoothstep(.2, .23, d), rim = body * smoothstep(edge - .15, edge - .11, d), k = max(body * .94, wave * (1. - run) * .9);
        gl_FragColor = vec4(mix(vec3(.95, 1.15, 1.3), vec3(.03, .09, .32), max(rim, hole * .85)) * k, k); }
      else { float off = (d - .553) * 7.4, e = 1. - smoothstep(.8, 1., d), k = exp(-off * off * .46) + .3 * max(1. - d, 0.), shade = (1. - smoothstep(.84, 1., abs(off))) * .92; // a dark hem lets the ring stand out before white walls too
        gl_FragColor = vec4(vec3(1., .74, .26) * k * uSoft * (.42 + .1 * sin(uTime * 6.)) * e * (1. - shade) + vec3(.045, .012, 0.) * (uSoft < 1. ? 3.5 : 1.) * shade, shade * e); }
      }`,
  }));
  // The colours are there from the start, because a mesh that gets its first one later needs another shader.
  for (let i = 0; i < DROPS; i++) dots.setColorAt(i, DOT);
  dots.frustumCulled = false; halo.renderOrder = 3; root.add(dots, ring, halo);
  const m = new Matrix4(), v = new Vector3(), size = new Vector3(), goal = new Vector3(), spot: Vec3 = { x: 0, y: 0, z: 0 }, still = new Quaternion(); let shown = 0, last: number | string | null = null, lost = 0;
  const on = (path: Vec3[], t: number): Vector3 => { const k = Math.min(path.length - 2, Math.floor(t)), a = path[k], b = path[k + 1], f = t - k; v.x = a.x + (b.x - a.x) * f; v.y = a.y + (b.y - a.y) * f; v.z = -(a.z + (b.z - a.z) * f); return v; };
  return {
    root, goal: () => (ring.visible ? ring.position : null),
    frame(dt, time, state, camera, calm) {
      const { aim, phase, level } = state, flight = aim.targetVine === null && aim.landing ? -1 : null, target = aim.targetVine ?? flight ?? (phase === "hang" || phase === "ready" || (phase === "pull" && !aim.ready) ? aim.picked ?? state.hint : null), vine = target === null ? undefined : level.vines.find((x) => x.id === target), mark = aim.throws ? aim.mark : null, some = !!mark || target === -1 || !!vine, key = mark ? `${mark.x} ${mark.z}` : target;
      if (some) {
        // The last flight ends beside the friends: there the ring stands over the grass.
        // A vine that drifts has its ring where it will be when he gets there.
        if (mark) { toView(mark, goal); goal.y += 0.5; } else if (target === -1 && !aim.landing) { toView(level.goal, goal); goal.y += 0.9; } else if (aim.landing) { toView(aim.landing, goal); if (!vine) goal.y += 0.9; } else if (vine) { toView(anchorAt(vine, state.time, spot), goal); goal.y -= vine.length; }
        if (last !== key) { ring.position.copy(goal); shown = 0; } else ring.position.lerp(goal, 1 - Math.exp(-14 * dt));
      }
      last = key; shown += ((some ? 1 : 0) - shown) * (1 - Math.exp(-(some ? 12 : 24) * dt)); ring.visible = shown > 0.02;
      const s = shown * (1 + (calm ? 0 : 0.05 * Math.sin(time * 6))) * (1.35 - 0.35 * shown); ring.scale.setScalar(s); ring.quaternion.copy(camera.quaternion);
      const n = aim.path.length, line = n > 2 && (phase === "pull" || (phase === "hang" && aim.pull > 0.1)); dots.visible = line;
      // While a turn passes a gap between two vines, the drops do not flash up.
      lost = line && aim.ready && !some ? Math.min(1, lost + dt / 0.22) : 0; const miss = lost > 0.4; uMiss.value = miss ? 1 : 0;
      halo.visible = miss || ring.visible;
      if (miss) {
        const end = aim.path[n - 1], wet = end.y < 0.6, k = Math.min(1, (lost - 0.4) / 0.6); toView(end, halo.position); if (wet) { halo.position.y = 0.12; halo.quaternion.copy(FLAT); } else { halo.quaternion.copy(camera.quaternion); halo.position.lerp(camera.position, 0.06); }
        halo.scale.setScalar((wet ? 3.3 : 1.8) * k * (1 + (calm ? 0 : 0.05 * Math.sin(time * 5))));
      } else { halo.position.copy(ring.position); halo.quaternion.copy(camera.quaternion); halo.scale.setScalar(s * 2.1); }
      if (!line) return;
      const count = (dots.count = miss ? DROPS : DOTS);
      for (let i = 0; i < count; i++) {
        if (miss) {
          // They sag below the true line, more toward its end, and hang loose.
          const u = (i + 0.7) / DROPS, r = 0.12 + 0.05 * u, sway = calm ? 0 : Math.sin(time * 5 + i * 1.9); on(aim.path, u * (n - 1)); v.y = Math.max(0.15, v.y - 0.32 * Math.sin(u * Math.PI) - 0.07 * (1 + sway)); v.x += 0.05 * Math.sin(i * 2.4); size.set(r * 0.8, r * (1.55 + 0.2 * sway), r * 0.8);
        } else { const t = ((i + 0.6 + (calm ? 0 : (time * 1.1) % 1)) / DOTS / 3) * (n - 1), r = 0.115 * (1 - (i / DOTS) * 0.5) * (aim.ready ? 1 : 0.55); on(aim.path, t); size.setScalar(r); }
        dots.setMatrixAt(i, m.compose(v, still, size)); dots.setColorAt(i, miss ? DROP : DOT);
      }
      dots.instanceMatrix.needsUpdate = dots.instanceColor!.needsUpdate = true;
    },
    dispose() { for (const x of [ball, torus, card, dotSkin, ringSkin, halo.material as ShaderMaterial]) x.dispose(); dots.dispose(); root.clear(); },
  };
}
