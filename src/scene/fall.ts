/**
 * Shade that falls on ground and water, without shadow maps. Both lie nearly flat, so the shade of a thing is its outline, pushed along the sunlight.
 *  - Still things (trees, houses): drawn once per level into one picture, with a second channel for the soft dark below them.
 *  - Moving things (hero, trucks, vines, queen): drawn small around the hero in every frame. Not on low, which has the round shade of contact.ts only.
 * Only meshes that called `throwsShade` take part.
 */
import { AdditiveBlending, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, NoBlending, NormalBlending, NoToneMapping, type Object3D, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector4, WebGLRenderTarget, type Texture, type WebGLRenderer } from "three";
import type { Quality } from "../sim/types.ts";
import type { Casters } from "./casters.ts";
import { SHADE_MOVING, SHADE_STILL } from "./kit.ts";
import { look } from "./shade.ts";

/** Areas: xy is the corner in renderer x and z, zw is 1 / size. A place on the ground asks at its own x and z, moved by its height along the sun. */
export const fallen = { uStill: { value: null as Texture | null }, uStillArea: { value: new Vector4() }, uMoving: { value: null as Texture | null }, uMovingArea: { value: new Vector4() }, /** How much of the still shade shows, 0 to 1. It fades for a moment while the sun moves on. */ uStillPower: { value: 1 } };
export const FALLEN = /* glsl */ `
uniform sampler2D uStill, uMoving; uniform vec4 uStillArea, uMovingArea; uniform float uStillPower;
/** x: how much sun arrives, y: how much sky arrives. */
vec2 fallen(vec3 p) {
  vec2 at = p.xz - uKey.xz / uKey.y * p.y;
  vec2 still = 1. - texture2D(uStill, (at - uStillArea.xy) * uStillArea.zw).rg * vec2(uStillPower, 1.);
  #ifdef MOVING
  vec2 m = (at - uMovingArea.xy) * uMovingArea.zw, e = abs(m - .5);
  still.x *= 1. - texture2D(uMoving, m, 1.3).r * (1. - smoothstep(.42, .5, max(e.x, e.y)));
  #endif
  return still;
}`;

/** Side of the moving area in metres. */
const AREA = 26;
/** Triangles of the still shade in one picture, and the layer of what is drawn right now. */
const PIECE = 30000, NOW = 5;
/** Triangles of a big mesh in one go. The rocks of a whole river are one mesh. */
const SLICE = 10000;
/** So many calls and triangles may one picture have while the still shade is drawn again: what the game has drawn already counts. A step draws at least one thing, so it always ends. */
const ROOM: Record<Quality, [number, number]> = { low: [55, 95000], middle: [80, 160000], high: [104, 240000] };
/** `casters`: swaps light forms in for the moving pass. */
export function createFall(renderer: WebGLRenderer, quality: Quality) {
  let casters: Casters | null = null;
  const ink = new MeshBasicMaterial({ fog: false, toneMapped: false, side: 2 }), eye = new OrthographicCamera();
  eye.matrixAutoUpdate = false; eye.matrixWorldAutoUpdate = false;
  const target = (w: number, h: number, small: boolean) => new WebGLRenderTarget(w, h, { minFilter: small ? LinearMipmapLinearFilter : LinearFilter, magFilter: LinearFilter, generateMipmaps: small, depthBuffer: false });
  const long = quality === "low" ? 768 : 1024, edge = quality === "high" ? 512 : 384;
  const still = target(long / 2, long, true), moving = quality === "low" ? null : target(edge, edge, true), raw = moving && target(edge, edge, false);
  let empty = false;
  fallen.uStill.value = still.texture; fallen.uMoving.value = moving?.texture ?? still.texture;
  const quad = new Mesh(new PlaneGeometry(2, 2)), stage = new Scene(); stage.add(quad); quad.frustumCulled = false;
  const blur = new ShaderMaterial({
    depthTest: false, depthWrite: false, blending: NoBlending, toneMapped: false, uniforms: { uMap: { value: null as Texture | null }, uStep: { value: new Vector2() } },
    vertexShader: "varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: `varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uStep;
      void main() { vec2 sum = vec2(0.); float all = 0.;
        for (int i = -8; i <= 8; i++) { float f = float(i), w = exp(-f * f / 26.); sum += vec2(texture2D(uMap, vUv + uStep * f).r, texture2D(uMap, vUv + uStep * f * 3.4).g) * w; all += w; }
        gl_FragColor = vec4(sum / all, 0., 1.); }`,
  });

  // One round pass takes the steps out of the moving shade. It is drawn in every frame, so it reads only nine places.
  const round = new ShaderMaterial({
    depthTest: false, depthWrite: false, blending: NoBlending, toneMapped: false, uniforms: { uMap: { value: raw?.texture ?? null }, uStep: { value: 1 / edge } }, vertexShader: blur.vertexShader,
    fragmentShader: `varying vec2 vUv; uniform sampler2D uMap; uniform float uStep;
      float at(float x, float y) { return texture2D(uMap, vUv + vec2(x, y) * uStep).r; }
      void main() { gl_FragColor = vec4((at(0., 0.) * 2. + at(1.5, .6) + at(-1.5, -.6) + at(-.6, 1.5) + at(.6, -1.5) + (at(2.6, -2.) + at(-2.6, 2.) + at(2., 2.6) + at(-2., -2.6)) * .6) / 8.4, 0., 0., 1.); }`,
  });

  /** Looks straight down on the area. `lean` pushes high things along the sunlight. */
  function aim(x0: number, z0: number, w: number, d: number, lean: boolean): void {
    const k = lean ? 1 / look.uKey.value.y : 0, kx = look.uKey.value.x * k, kz = look.uKey.value.z * k, sx = 2 / w, sz = 2 / d;
    eye.projectionMatrix.set(sx, -kx * sx, 0, -x0 * sx - 1, 0, -kz * sz, sz, -z0 * sz - 1, 0, -0.01, 0, 0, 0, 0, 0, 1);
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
  }
  function paint(scene: Scene, to: WebGLRenderTarget, layer: number): void {
    const tone = renderer.toneMapping; renderer.toneMapping = NoToneMapping; scene.overrideMaterial = ink; eye.layers.set(layer);
    renderer.setRenderTarget(to); renderer.render(scene, eye);
    renderer.setRenderTarget(null); scene.overrideMaterial = null; renderer.toneMapping = tone;
  }
  return {
    use(c: Casters): void { casters = c; },
    /** Draws the shade of everything that stands still. Again after a lost graphics context. */
    bake(scene: Scene, x0: number, z0: number, w: number, d: number): void { for (const _ of this.steps((draw) => draw(), scene, x0, z0, w, d)); },
    /** The same in small steps, for one picture each, so that no picture draws much more than usual. The old shade stays until the last. `bare` gets the drawing and has to show everything around it. */
    *steps(bare: (draw: () => void) => void, scene: Scene, x0: number, z0: number, w: number, d: number): Generator<void> {
      fallen.uStillArea.value.set(x0, z0, 1 / w, 1 / d);
      const first = target(long / 2, long, false), second = target(long / 2, long, false), things: { o: Mesh; from: number; count: number }[] = [];
      scene.traverse((x) => {
        const o = x as Mesh; if (!o.isMesh || !o.layers.isEnabled(SHADE_STILL)) return;
        const own = o as Mesh & { isInstancedMesh?: true; isBatchedMesh?: true }, n = own.isInstancedMesh || own.isBatchedMesh ? 0 : (o.geometry.index?.count ?? 0);
        if (n <= SLICE * 3) things.push({ o, from: 0, count: 0 }); else for (let from = 0; from < n; from += SLICE * 3) things.push({ o, from, count: Math.min(SLICE * 3, n - from) });
      });
      try {
      // Second channel: what hangs straight above takes away light of the sky.
      for (const above of [false, true]) for (let i = 0; i < things.length;) {
        ink.color.set(above ? 0x00ff00 : 0xff0000); ink.blending = above ? AdditiveBlending : NormalBlending; aim(x0, z0, w, d, !above);
        bare(() => { const { render } = renderer.info, start = render.triangles, [calls, most] = ROOM[quality]; do { renderer.autoClear = !above && i === 0; const { o, from, count } = things[i++], range = o.geometry.drawRange, a = range.start, b = range.count; if (count) o.geometry.setDrawRange(from, count); o.layers.enable(NOW); paint(scene, first, NOW); o.layers.disable(NOW); if (count) o.geometry.setDrawRange(a, b); } while (i < things.length && render.triangles - start < PIECE && render.calls < calls && render.triangles < most); });
        renderer.autoClear = true; ink.blending = NormalBlending; ink.color.set(0xff0000); yield;
      }
      const pass = (from: WebGLRenderTarget, to: WebGLRenderTarget, x: number, y: number) => { quad.material = blur; eye.layers.set(0); blur.uniforms.uMap.value = from.texture; blur.uniforms.uStep.value.set(x, y); renderer.setRenderTarget(to); renderer.render(stage, eye); renderer.setRenderTarget(null); };
      pass(first, second, 0.045 / w, 0); yield; pass(second, still, 0, 0.045 / d);
      } finally { first.dispose(); second.dispose(); }
    },
    /** Leaves the moving shade empty, when the game goes down to low while playing. */
    rest(): void { if (!moving || empty) return; empty = true; renderer.setRenderTarget(moving); renderer.clear(); renderer.setRenderTarget(null); },
    /** `x`, `z`: middle of the area in renderer axes. It moves in whole pixels, so edges do not crawl. */
    follow(scene: Scene, x: number, z: number): void {
      if (!moving || !raw) return; empty = false; const step = AREA / moving.width, x0 = Math.round((x - AREA / 2) / step) * step, z0 = Math.round((z - AREA / 2) / step) * step;
      fallen.uMovingArea.value.set(x0, z0, 1 / AREA, 1 / AREA); aim(x0, z0, AREA, AREA, true); casters?.lend(x, z, AREA / 2); paint(scene, raw, SHADE_MOVING); casters?.back();
      quad.material = round; eye.layers.set(0); renderer.setRenderTarget(moving); renderer.render(stage, eye); renderer.setRenderTarget(null);
    },
    dispose() { still.dispose(); moving?.dispose(); raw?.dispose(); round.dispose(); casters?.dispose(); ink.dispose(); blur.dispose(); quad.geometry.dispose(); },
  };
}
export type Fall = ReturnType<typeof createFall>;
