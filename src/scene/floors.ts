/**
 * Waterfalls of the rush (sim/rush/river.ts): behind each edge the whole world lies one floor lower. The rules and all places of the picture stay flat.
 * Only at the very end, when a point goes onto the screen, it is moved up or down: by the floor where it stands, against the floor where he flies now.
 * So light, shade and seams know nothing of it, and the camera needs no other height. Without an edge in the level no shader is changed.
 */
import { ShaderMaterial, type Material, type Mesh, type Object3D } from "three";
import { midOf } from "../sim/rush/shape.ts";
import { FLOOR, flightFrom, floorAt, glideAt } from "../sim/rush/river.ts";
import { FLING } from "../sim/rush/tuning.ts";
import type { Level } from "../sim/types.ts";

const MOST = 5, NONE = -1e5, n = (x: number) => x.toFixed(3);
const uniforms = { uEdge: { value: Array.from({ length: MOST }, () => NONE) }, uHere: { value: 0 } };
let on = false;
/** `floorShift`: things that stand, point by point. `glideShift`: what flies along as a whole. `z`: metres along the way. */
const HEAD = /* glsl */ `
uniform float uEdge[${MOST}], uHere;
float floorShift(float z) { float y = -uHere; for (int i = 0; i < ${MOST}; i++) y += ${n(FLOOR.high)} * (1. - smoothstep(0., 1., (z - uEdge[i]) / ${n(FLOOR.edge)})); return y; }
float glideShift(float z) { float y = -uHere; for (int i = 0; i < ${MOST}; i++) y += ${n(FLOOR.high)} * (1. - pow(smoothstep(.08, 1., (z - uEdge[i] + ${n(midOf(0) + FLOOR.from - flightFrom(0))}) / ${n(FLING.far)}), 1.25)); return y; }
`;
/** The materials of toys and monkeys. Called at the end of `finish` in shade.ts. */
export function floored<M extends Material>(material: M): M {
  if (!on) return material;
  const change = material.onBeforeCompile, key = material.customProgramCacheKey;
  material.customProgramCacheKey = () => `${key.call(material)} floors`;
  material.onBeforeCompile = (s, renderer) => {
    change.call(material, s, renderer); Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace("void main() {", `${HEAD}\nvoid main() {`).replace("#include <project_vertex>", `#include <project_vertex>
      { vec4 stands = vec4(transformed, 1.);
        #ifdef USE_BATCHING
          stands = batchingMatrix * stands;
        #endif
        #ifdef USE_INSTANCING
          stands = instanceMatrix * stands;
        #endif
        #ifdef USE_SKINNING
          float lower = glideShift(-modelMatrix[3].z);
        #else
          float lower = floorShift(-(modelMatrix * stands).z);
        #endif
        mvPosition.xyz += (viewMatrix * vec4(0., lower, 0., 0.)).xyz; gl_Position = projectionMatrix * mvPosition; }`);
  };
  return material;
}
/** The materials with shaders of their own: water, ground, foam, light. `flies`: it belongs to him, not to the floor. */
function own(material: ShaderMaterial, flies: boolean): void {
  const s = material.vertexShader; if (s.includes("uEdge")) return;
  const moved = s.replace(/viewMatrix \* vec4\((\w+), 1\.\)/g, (_, p) => `viewMatrix * vec4(${p} + vec3(0., ${flies ? "glideShift" : "floorShift"}(-${p}.z), 0.), 1.)`);
  if (moved === s) return; Object.assign(material.uniforms, uniforms); material.vertexShader = `${HEAD}\n${moved}`; material.needsUpdate = true;
}
export const floors = {
  /** Before anything of a level is made. */
  begin({ course }: Level): void { const falls = course?.river.falls ?? []; on = falls.length > 0; uniforms.uEdge.value.forEach((_, i, all) => { all[i] = i < falls.length ? midOf(falls[i]) + FLOOR.from : NONE; }); uniforms.uHere.value = 0; },
  /** After everything stands below the space. */
  join(space: Object3D, flies: Object3D): void { if (on) space.traverse((o) => { const m = (o as Mesh).material; for (const x of m ? [m].flat() : []) if (x instanceof ShaderMaterial) own(x, o === flies); }); },
  /** How far something at this place is moved up or down now. */
  shift: ({ course }: Level, z: number): number => (on ? floorAt(course!.river.falls, z) - uniforms.uHere.value : 0),
  /** Where he is now. */
  frame({ course }: Level, z: number): void { uniforms.uHere.value = on ? glideAt(course!.river.falls, z) : 0; },
};
/** So much higher than the floor below it something hangs in the air that he meets on his way down. */
export const airborne = ({ course }: Level, z: number): number => (on ? glideAt(course!.river.falls, z) - floorAt(course!.river.falls, z) : 0);
