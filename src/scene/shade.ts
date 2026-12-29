/**
 * The one light of the game: sun, sky and ground fill, rim, the queen's warm light, haze, grade and tone curve.
 * There are no THREE lights. Everything is computed here, so that all tiers and all materials agree.
 *
 * Models:      `finish(new MeshLambertMaterial({ map, normalMap }), { kind: "plush" })`, once per material.
 *              Maps, vertex colours, instances (with instance colour), batches and skins all work.
 * One mesh, many materials: `{ kind: "vertex" }` reads the kind of each point from `aFlag.w`, see KINDS.
 * Own shaders: spread `...look` into the uniforms and put `SHADE` on top of both shaders, with `#define SHADE_FRAGMENT` before it
 *              in the fragment shader. Light with `shadeLight(p, n)`, then end with
 *                  gl_FragColor = vec4(shadeFinish(colour, p), 1.);     // or shadeBlend(premultiplied, p) for see-through things
 *                  #include <tonemapping_fragment>
 *                  #include <colorspace_fragment>
 *
 * Colours are linear light. A sunlit middle surface is near 0.4, white cloth in the sun near 1.
 * Only the scene writes `look`. Never write smoothstep(high, low, x): GLSL leaves it undefined.
 */
import { Color, DataTexture, ShaderChunk, Vector2, Vector3, Vector4, type Material, type MeshLambertMaterial, type Texture } from "three";
import { floored } from "./floors.ts";

/** What a surface is made of. The order is the number that `aFlag.w` stores: w = index / 8. */
export const KINDS = ["plush", "fabric", "satin", "felt", "canvas", "rubber", "wax"] as const;
export type Kind = (typeof KINDS)[number];

/**
 * How each kind answers light.
 * a: wrap (light creeps round the form), scatter (warm light inside the pile at the edge of shade), fuzz (pile that lights up at a grazing angle), rim (sun on the edge)
 * b: gloss, tight (6 broad, 60 a small spot), sky (mirror of the sky at the edge), thin (light from behind)
 */
const ANSWER: Record<Kind, { a: [number, number, number, number]; b: [number, number, number, number] }> = {
  plush:  { a: [0.34, 0.55, 0.60, 1.70], b: [0.00, 4, 0.00, 0.10] },
  fabric: { a: [0.30, 0.25, 0.26, 0.45], b: [0.05, 5, 0.00, 0.05] },
  satin:  { a: [0.15, 0.10, 0.10, 0.40], b: [0.55, 18, 0.45, 0.05] },
  felt:   { a: [0.35, 0.30, 0.34, 0.40], b: [0.00, 4, 0.00, 0.55] },
  canvas: { a: [0.20, 0.15, 0.14, 0.45], b: [0.16, 10, 0.05, 0.00] },
  rubber: { a: [0.15, 0.00, 0.10, 0.60], b: [0.22, 9, 0.22, 0.00] },
  wax:    { a: [0.40, 0.60, 0.00, 0.35], b: [0.42, 22, 0.16, 0.25] },
};

const pixel = (...c: number[]) => { const t = new DataTexture(new Uint8Array(c), 1, 1); t.needsUpdate = true; return t as Texture; };

export const look = {
  uTime: { value: 0 },
  /** Direction toward the sun (renderer axes), and its colour. */
  uKey: { value: new Vector3(0.62, 0.62, -0.48).normalize() }, uKeyColor: { value: new Color(2.5, 2.2, 1.72) },
  /** Light of the sky from above, and of the ground from below. */
  uFillUp: { value: new Color(0.5, 0.68, 0.98) }, uFillDown: { value: new Color(0.34, 0.4, 0.26) },
  /** A weak wide light over the shoulder of the camera: the player always sees the back of the hero, and the sun stands before him. */
  uFront: { value: new Color(0.42, 0.38, 0.34) },
  uRimColor: { value: new Color(1.7, 1.5, 1.15) },
  /** The queen: her place, w the radius of her light. Then its colour, w its strength. */
  uQueen: { value: new Vector4(0, -99, 0, 7) }, uQueenColor: { value: new Vector4(1.0, 0.62, 0.5, 0) },
  /** Haze: away from the sun, toward the sun, then x density, y where it starts, z the most of it. */
  uHazeColor: { value: new Color(0.5, 0.71, 0.95) }, uHazeKey: { value: new Color(0.95, 0.88, 0.74) }, uHaze: { value: new Vector3(0.009, 12, 0.94) },
  uSkyHigh: { value: new Color(0.1, 0.33, 0.82) },
  /** Colour of shade and of light, then x saturation, y contrast, z vignette, w brightness. */
  uShadeTint: { value: new Color(0.95, 0.99, 1.08) }, uLightTint: { value: new Color(1.03, 1, 0.95) }, uGrade: { value: new Vector4(1.1, 1.04, 0.16, 1) },
  /** From the camera to the hero: xyz the direction, w the distance. 0 on the pages of the menu. */
  uHero: { value: new Vector4(0, 0, -1, 0) },
  /** After a rescue and behind a flag: 1 takes everything out of the picture that stands over the water between the lens and the hero. */
  uClear: { value: 0 },
  /** The same to the landing ring, 0 without one. */
  uGoal: { value: new Vector4(0, 0, -1, 0) },
  /** What else must stay in sight around a boss: he, his last log, and the next vine. Each is a line of two entries, both from the camera: start and radius (0 = off), end and how much of the way before it stays. */
  uShow: { value: Array.from({ length: 6 }, () => new Vector4()) },
  /** Cloth of the land: colours of the patches, the hem of sand, and the satin of the water. */
  uGreen: { value: Array.from({ length: 5 }, () => new Vector3(0.1, 0.2, 0.03)) }, uSand: { value: new Vector3() }, /** The hour dyes the leaves of trees and bushes. Vines keep their green, because they are the way. */ uLeaf: { value: new Color(1, 1, 1) }, uShallow: { value: new Vector3() }, uDeep: { value: new Vector3() },
  /** 1 / size of the drawing in pixels. */
  uPixel: { value: new Vector2(1 / 1280, 1 / 800) },
  /** One small tile of pile, shared by all: rg relief, b height of the fibres, a woven threads. */
  uFibre: { value: pixel(128, 128, 128, 128) },
};

/** Uniforms and functions for vertex and fragment shaders. Needs `look` in the uniforms. */
export const SHADE = /* glsl */ `
#ifndef SHADE_ONCE
#define SHADE_ONCE
uniform float uTime;
uniform vec3 uKey, uKeyColor, uFillUp, uFillDown, uFront, uRimColor;
uniform vec4 uQueen, uQueenColor, uGrade, uHero, uGoal, uShow[6];
uniform float uClear;
uniform vec3 uHazeColor, uHazeKey, uHaze, uSkyHigh, uShadeTint, uLightTint;
uniform vec2 uPixel;

/** Sky and ground light without the sun. */
vec3 shadeFill(vec3 p, vec3 n) {
  float up = n.y * .5 + .5;
  vec3 front = normalize(vec3(-.25, .45, .85) * mat3(viewMatrix));
  vec3 q = uQueen.xyz - p; float far = length(q);
  return mix(uFillDown, uFillUp, up * up * (3. - 2. * up)) + uFront * max(dot(n, front) * .75 + .25, 0.)
    + uQueenColor.rgb * (uQueenColor.w * (dot(n, q) / max(far, .01) * .4 + .6) * (1. - smoothstep(0., uQueen.w, far)));
}
/** How much sun reaches a surface. wrap: 0 hard, 0.5 soft like wool. */
float shadeSun(vec3 n, float wrap) { return max((dot(n, uKey) + wrap) / (1. + wrap), 0.); }
/** All light on a matte surface. Multiply it with the colour. */
vec3 shadeLight(vec3 p, vec3 n) { return uKeyColor * shadeSun(n, .2) + shadeFill(p, n); }
/** The sky in a direction, without the sun disc: the same colours as the dome and the haze. */
vec3 shadeSky(vec3 d) {
  float s = max(dot(d, uKey), 0.); s *= s * s; s *= s;
  return mix(mix(uHazeColor, uHazeKey, s), uSkyHigh, 1. - exp(-3. * max(d.y, 0.)));
}
float hazeAt(vec3 p) { return min(1. - exp(-max(distance(p, cameraPosition) - uHaze.y, 0.) * uHaze.x), uHaze.z); }
vec3 hazeColor(vec3 p) { float s = max(dot(normalize(p - cameraPosition), uKey), 0.); s *= s * s; return mix(uHazeColor, uHazeKey, s * s); }
#ifdef SHADE_FRAGMENT
vec3 shadeGrade(vec3 c) {
  c *= uGrade.w;
  float l = dot(c, vec3(.25, .5, .25));
  c *= mix(uShadeTint, uLightTint, smoothstep(0., .5, l));
  c = max(mix(vec3(l), c, uGrade.x), 0.);
  c = .18 * pow(c / .18, vec3(uGrade.y));
  vec2 v = gl_FragCoord.xy * uPixel - .5;
  return c * (1. - uGrade.z * smoothstep(.12, .62, dot(v, v) * 1.25));
}
/** Haze and grade for a covering surface. */
vec3 shadeFinish(vec3 c, vec3 p) { return shadeGrade(mix(c, hazeColor(p), hazeAt(p))); }
/** The same for see-through things. The colour is premultiplied. Alpha 0 with colour is pure light. */
vec4 shadeBlend(vec4 c, vec3 p) { float h = hazeAt(p); return vec4(shadeGrade(c.rgb * (1. - h) + hazeColor(p) * h * c.a), c.a); }
/** A fixed fine pattern, 0 to 1, for soft holes without blending. */
float shadeGrain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
/** Things right before the lens fade away in a fine pattern, so that nothing ever fills the picture. */
void shadeNear(vec3 p, float from, float to) { if (smoothstep(from, to, distance(p, cameraPosition)) < shadeGrain(gl_FragCoord.xy) * .98 + .01) discard; }
float shadeHole(vec3 v, float far, vec4 to) {
  float on = dot(v, to.xyz), off = sqrt(max(far * far - on * on, 0.)) * to.w / max(on, .1); return max(smoothstep(.72, 1.3, off), smoothstep(to.w - .95, to.w - .45, on));
}
/** The same around a line: off is how far the look passes by it, on how far away that is. */
float shadeAlong(vec3 d, float far, vec4 from, vec4 to) {
  if (from.w == 0.) return 1.;
  vec3 e = to.xyz - from.xyz; float ee = dot(e, e), de = dot(d, e); vec3 p = from.xyz + e * clamp((de * dot(d, from.xyz) - dot(e, from.xyz)) / max(ee - de * de, .001), 0., 1.);
  float on = dot(p, d), off = length(p - d * on); return max(smoothstep(from.w, from.w * 1.6, off), smoothstep(on - to.w - .5, on - to.w, far));
}
/** Leaves and toys fade before the lens. Whatever passes before the hero or the landing ring gets a round window, so neither is ever lost. */
void shadeWindow(vec3 p) {
  vec3 v = p - cameraPosition; float far = length(v), keep = min(smoothstep(1.2, 3., far), min(shadeHole(v, far, uHero), shadeHole(v, far, uGoal)));
  if (uClear > 0. && uHero.w > 0. && abs(v.x - uHero.x * uHero.w) < 8.) keep = min(keep, mix(1., smoothstep(-2., -1., dot(v, uHero.xyz) - uHero.w), uClear));
  if (uShow[0].w > 0.) { vec3 d = v / far; keep = min(keep, min(shadeAlong(d, far, uShow[0], uShow[1]), min(shadeAlong(d, far, uShow[2], uShow[3]), shadeAlong(d, far, uShow[4], uShow[5])))); }
  if (keep < shadeGrain(gl_FragCoord.xy) * .98 + .01) discard;
}
#endif
#endif
`;

/** The tone curve. Used inside materials when they draw to the screen, and by the last pass when there is one. */
export const TONE = /* glsl */ `
vec3 filmCurve(vec3 c) {
  vec3 a = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
  // Half of the brightness goes in one step for all channels, so that banana yellow and truck red keep their hue.
  float l = max(c.r, max(c.g, c.b)), t = (l * (2.51 * l + .03)) / (l * (2.43 * l + .59) + .14);
  return clamp(mix(a, c * (t / max(l, 1e-4)), .6), 0., 1.);
}`;
ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace(
  "vec3 CustomToneMapping( vec3 color ) { return color; }", `${TONE}\nvec3 CustomToneMapping( vec3 color ) { return filmCurve(toneMappingExposure * color); }`);

type Shader = { uniforms: Record<string, { value: unknown }>; vertexShader: string; fragmentShader: string };
export type Finish = {
  /** `vertex`: each point carries its own kind in `aFlag.w` = index in KINDS / 8. So one mesh can be canvas, rubber and plush in one draw call. */
  kind: Kind | "vertex";
  /** Scales the sun on the edge. 1.3 hero, 1 queen and dangers, 0.5 scenery. Default 1. */
  rim?: number;
  /** The model has `aFlag` of the studio files: x thin (light passes, on top of the kind), y glow, z glass (eyes, lamps), w kind. */
  flags?: boolean;
  /** Extra fine pile from the shared tile, repeated so many times over the UV. Needs a `map`. Costs one texture read, so leave it out on low. */
  fibre?: number;
  /** `true`: fades away right before the lens and between the lens and the hero, for trees and toys that the camera may pass. `"hero"`: gone when it is nearer to the camera than the hero, for vines that he has left behind. */
  near?: boolean | "hero";
  /**
   * More changes to the shader, after these. Give a `name`, or the wrong program is reused. In the fragment shader `vW` is the place
   * and `wN` the normal, both in renderer axes. `albedo` can be changed at `//@surface`, `light` at `//@lit`, `outgoingLight` at `//@done`.
   */
  extra?: { name: string; change(shader: Shader): void };
};

/** Gives a MeshLambertMaterial the shared light, haze and grade. Call once per material. */
/** Every lit material comes through here, so the floors of the waterfalls join here, too. */
export const finish = (material: MeshLambertMaterial, options: Finish): MeshLambertMaterial => floored(finished(material, options));
function finished(material: MeshLambertMaterial, options: Finish): MeshLambertMaterial {
  const { kind, rim = 1, fibre = 0, near = false, extra } = options, each = kind === "vertex", flags = options.flags ?? each;
  material.dithering = true;
  (material as Material).customProgramCacheKey = () => `finish ${each} ${flags} ${fibre > 0} ${near} ${extra?.name ?? ""}`;
  material.onBeforeCompile = (s) => {
    const answers = each ? KINDS : [kind as Kind];
    Object.assign(s.uniforms, look, {
      uAnswerA: { value: answers.map((k) => new Vector4(...ANSWER[k].a)) }, uAnswerB: { value: answers.map((k) => new Vector4(...ANSWER[k].b)) },
      uRim: { value: rim }, uFibreScale: { value: fibre },
    });
    const vary = `varying vec3 vW; ${flags ? "varying vec4 vFlag;" : ""} ${each ? "varying vec4 vA, vB;" : ""}\n`;
    s.vertexShader = s.vertexShader
      .replace("void main() {", `${vary}${flags ? "attribute vec4 aFlag;" : ""}\n${each ? `uniform vec4 uAnswerA[${KINDS.length}], uAnswerB[${KINDS.length}];` : ""}\n${SHADE}\nvoid main() {`)
      .replace("#include <project_vertex>", `#include <project_vertex>
        vec4 wp = vec4(transformed, 1.);
        #ifdef USE_BATCHING
          wp = batchingMatrix * wp;
        #endif
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vW = (modelMatrix * wp).xyz; ${flags ? "vFlag = aFlag;" : ""}
        ${each ? `int which = int(clamp(floor(aFlag.w * 8. + .5), 0., ${KINDS.length - 1}.)); vA = uAnswerA[which]; vB = uAnswerB[which];` : ""}`);
    s.fragmentShader = s.fragmentShader
      .replace("void main() {", `#define SHADE_FRAGMENT\n${vary}uniform float uRim, uFibreScale; uniform vec3 uLeaf; uniform sampler2D uFibre; ${each ? "" : "uniform vec4 uAnswerA[1], uAnswerB[1];"}\n${SHADE}\nvoid main() {${near === "hero" ? "\nshadeNear(vW, uHero.w - 1.3, uHero.w - .7);" : near ? "\nshadeWindow(vW);" : ""}`)
      .replace("#include <lights_lambert_fragment>", "").replace("#include <lights_fragment_begin>", "").replace("#include <lights_fragment_maps>", "").replace("#include <lights_fragment_end>", "").replace("#include <aomap_fragment>", "")
      .replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;", `
        vec4 A = ${each ? "vA" : "uAnswerA[0]"}, B = ${each ? "vB" : "uAnswerB[0]"};
        vec3 wN = normalize((vec4(normal, 0.) * viewMatrix).xyz), view = normalize(cameraPosition - vW), albedo = diffuseColor.rgb;
        ${fibre > 0 ? `vec4 pile = texture2D(uFibre, vMapUv * uFibreScale); wN = normalize(wN + (vec4(pile.rg - .5, 0., 0.) * viewMatrix).xyz * .55); albedo *= .78 + pile.b * .44;` : ""}
        ${near === true ? "albedo *= mix(vec3(1.), mix(uLeaf, vec3(1.), .3 + .3 * sin(vW.x * .31 + 2. * sin(vW.z * .23))), smoothstep(.02, .12, albedo.g - max(albedo.r, albedo.b)));" : ""}
        //@surface
        float face = max(dot(wN, view), 0.), graze = 1. - face, sun = dot(wN, uKey);
        float lit = max((sun + A.x) / (1. + A.x), 0.), lamp = smoothstep(-.35, .6, sun);
        vec3 light = uKeyColor * lit + shadeFill(vW, wN);
        // The edge of shade glows a little in the own colour: light that has wandered through wool.
        light += uKeyColor * A.y * .5 * albedo * smoothstep(-.55, .05, sun) * (1. - smoothstep(.05, .6, sun));
        //@lit
        vec3 outgoingLight = albedo * light;
        // Pile: darker where it looks at us, bright and pale where we look along it. Never a spot of light.
        float fuzz = graze * graze * A.z; vec3 pale = mix(albedo, vec3(dot(albedo, vec3(.33))) + .12, .35);
        outgoingLight = outgoingLight * (1. - A.z * .16 * face) + pale * fuzz * (uKeyColor * lamp * .55 + uFillUp * (.35 + .35 * wN.y));
        // Sun on the edge, 1 to 2 % of the body width, only on the side of the sun or toward the sky.
        float edge = graze * graze; edge *= edge;
        float down = A.w > 1. ? graze * graze * sqrt(graze) : edge; // long wool shines wider
        outgoingLight += uRimColor * mix(vec3(.5), albedo, A.w > 1. ? .3 : .55) * (down * A.w * uRim * clamp(sun * .8 + wN.y * .25 + .3, 0., 1.));
        outgoingLight += uKeyColor * (B.x * pow(max(dot(wN, normalize(uKey + view)), 0.), B.y) * lamp);
        if (B.z > 0.) outgoingLight += shadeSky(reflect(-view, wN)) * (B.z * (.12 + .88 * edge * graze));
        float through = pow(max(dot(-view, normalize(uKey + wN * .2)), 0.), 3.) + .12;
        outgoingLight += albedo * uKeyColor * (through * (B.w ${flags ? "+ vFlag.x" : ""}));
        ${flags ? `
        // Glass: a deep surface with one clean light and the sky at the edge. Glow: a light of its own.
        vec3 spark = normalize(view + (vec4(-.35, .5, 0., 0.) * viewMatrix).xyz);
        outgoingLight = mix(outgoingLight, albedo * light * .6 + shadeSky(reflect(-view, wN)) * (.06 + .7 * edge) + uKeyColor * 1.6 * smoothstep(.965, .985, dot(wN, spark)), vFlag.z);
        outgoingLight += albedo * vFlag.y * 2.6;` : ""}
        outgoingLight += totalEmissiveRadiance;
        //@done`)
      .replace("#include <tonemapping_fragment>", "gl_FragColor.rgb = shadeFinish(gl_FragColor.rgb, vW);\n#include <tonemapping_fragment>");
    extra?.change(s as never);
  };
  return material;
}
