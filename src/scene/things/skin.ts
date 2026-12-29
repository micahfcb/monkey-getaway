/** The materials of all things: one for what stands (scenery picture), two for what moves (toys picture). */
import type { Chapter } from "../../sim/rush/chapters.ts";
import { MeshLambertMaterial } from "three";
import { finish, type Kit, type Model } from "../kit.ts";

/** Vertex colours are bytes, so they stop at 1. They are stored divided by this, so a thing can be brighter than its picture. */
export const BRIGHT = 1.35;
/** The shared wool tile, repeated so often over the whole UV that a hair has about the same size as on the ground. */
const PILE = 30;

type Shader = { vertexShader: string; fragmentShader: string };
/** The window that frees the view looks at each point alone. Here a whole tree also asks for the middle of its trunk. */
function goesAsOne(s: Shader, stem: string, unless: string): void {
  s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vStem;\nvoid main() {").replace("#include <project_vertex>", `#include <project_vertex>\n${stem}`);
  s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vStem;\nvoid main() {").replace("shadeWindow(vW);", `${unless} { shadeWindow(vW); shadeWindow(vStem); }`);
}

/** Things in the land. `aLife`: x sways in the wind, y flutters like a flag (how far from the pole), z how much of the relief shows, w above 0: it dives when it is passed, and w tells where its middle is.
 *  `crown`: for copies of a tree top. When the trunk below fades to free the view, the whole top goes with it, so no branch is left in the air. */
export function standingSkin(kit: Kit, m: Model, crown = false): MeshLambertMaterial {
  // One model covers a stone, another a house. So the wool lies over the world here, from the side that a surface faces, and hairs have one size everywhere.
  const wool = kit.quality === "low" ? "" : `vec3 faces = abs((vec4(plain, 0.) * viewMatrix).xyz); vec4 wool = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * 1.05);
        wN = normalize(wN + (vec4(wool.rg - .5, 0., 0.) * viewMatrix).xyz * .8); albedo *= .66 + wool.b * .68;`;
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief, vertexColors: true }), {
    kind: "vertex", rim: 0.6, near: true,
    extra: { name: `standing${wool ? " wool" : ""}${crown ? " crown" : ""}`, change(s) {
      if (crown) goesAsOne(s, "#ifdef USE_INSTANCING\nvStem = (modelMatrix * instanceMatrix * vec4(0., -2.4, 0., 1.)).xyz;\n#endif", "");
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aLife; varying float vRelief;\nvoid main() {").replace("#include <begin_vertex>", `vec3 transformed = position; vRelief = aLife.z;
        float gust = sin(uTime * .9 + position.x * .13 - position.z * .17), shiver = sin(uTime * 2.7 + position.x * 1.9 + position.z * 1.3 + position.y);
        transformed.x += aLife.x * (.20 * gust + .05 * shiver + .05); transformed.z += aLife.x * .10 * sin(uTime * 1.1 + position.x * .21); transformed.y += aLife.x * .03 * shiver;
        float wave = uTime * 5.2 - aLife.y * 6.5; transformed.z += aLife.y * .24 * sin(wave); transformed.y += aLife.y * (.05 * sin(wave * .5) - .10 * aLife.y);
        // A rock of the rush dives into the water as soon as he has passed it, so it never fills the lens.
        if (aLife.w > 0.) { float gap = cameraPosition.z - position.z + ((aLife.w * 255. - 1.) / 254. - .5) * 4.; transformed.y -= 8. * (1. - smoothstep(3.3, 5.7, gap)) * step(-12., gap); if (gap < 6.4) vRelief = 2.; }`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vRelief;\nvoid main() {").replace("#include <normal_fragment_maps>", "vec3 plain = normal;\n#include <normal_fragment_maps>\nnormal = normalize(mix(plain, normal, min(vRelief, 1.)));").replace("shadeWindow(vW);", "if (vRelief < 1.01) shadeWindow(vW);").replace("//@surface", `albedo *= ${BRIGHT}; ${wool}\n//@surface`);
    } },
  });
}

/** Red of the colour of a copy that is a bird. */
export const BIRD = 1.25;
/** Things that move. The colour of a copy dyes only its canvas, so windows and lamps keep theirs. `birds`: copies in the colour BIRD get a slate back and a dark edge around, so that they stand out from every sky. */
export function movingSkin(kit: Kit, m: Model, birds = false): MeshLambertMaterial {
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief }), {
    kind: "vertex", rim: 1, near: true, fibre: kit.quality === "low" ? 0 : PILE,
    extra: { name: birds ? "moving bird" : "moving", change(s) {
      s.vertexShader = s.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\nvPaint = vec3(0.);\n#ifdef USE_BATCHING_COLOR\nif (vColor.r > 1.5) { vPaint = vColor.rgb - 2.; vColor = vec4(1.); } else if (abs(aFlag.w * 8. - 4.) > .5) vColor = vec4(1.);\n#endif").replace("void main() {", "varying vec3 vPaint;\nvoid main() {");
      // A colour above 2 repaints all that is red on a toy, and leaves its yellow, glass and wheels.
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vPaint;\nvoid main() {").replace("//@surface", "if (vPaint.r + vPaint.g + vPaint.b > 0.) { float red = smoothstep(.25, .6, (albedo.r - max(albedo.g, albedo.b)) / max(albedo.r, .02)); albedo = mix(albedo, vPaint * (.35 + 1.1 * albedo.r), red); }\n//@surface");
      if (!birds) return;
      s.vertexShader = s.vertexShader.replace("void main() {", "varying float vBird;\nvoid main() {").replace("#include <color_vertex>", "#include <color_vertex>\nvBird = 0.;\n#ifdef USE_BATCHING_COLOR\nvec3 dye_ = getBatchingColor(getIndirectIndex(gl_DrawID)).rgb; vBird = dye_.r > 1.1 && dye_.r < 1.5 ? 1. : 0.; if (vBird > .5) vColor = vec4(1.);\n#endif");
      // Her pale felt turns slate on the back and the wings. Face, beak and eyes keep their colours.
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vBird;\nvoid main() {").replace("//@surface", "if (vBird > .5) { float pale_ = smoothstep(.35, .6, min(albedo.r, albedo.b)); vec3 up_ = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); albedo = mix(albedo, vec3(.075, .11, .24), pale_ * smoothstep(-.1, .45, up_.y)); }\n//@surface")
        // Right before the lens a thin line is enough.
        .replace("//@done", "float edge_ = mix(.74, .42, smoothstep(5., 13., length(vViewPosition)));\nif (vBird > .5) outgoingLight = mix(outgoingLight, vec3(.012, .012, .045), smoothstep(edge_, edge_ + .26, 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)))) * (1. - vFlag.z));\n//@done");
    } },
  });
}

/**
 * Vines. Each copy hangs along its own matrix, and the shader adds what a stiff copy cannot do.
 * `aHang`: xy sideways belly of the cord, zw how far the loose end trails. `aMood`: x flowers open, y the hand squeezes, z lit as the next vine, w half gnawed through (2.1 m below the branch, BITTEN in vines.ts): a candy cane without leaves.
 * `aRole` of a point: xyz the place where a flower sits, w 0 cord and leaf, 1 open flower, 2 closed flower.
 * w also says for cord 0, leaf 0.2 and glowing knot 0.4, so each world can dye them.
 */
export type Dress = Chapter | "pond" | "river" | "ocean" | "volcano";
/** Colours of cord, leaves (up to three) and open flowers in a world, in linear light. Missing: as in the picture.
 *  `hem`: the dark edge along both sides of each cord. A light cord with a dark hem stands out from a bright sky and from deep water as well, at every hour. `glow`: light of its own, only by night. */
const DRESS: Record<Dress, { cord?: string; leaves?: [string, string, string]; flower?: string; charm?: string; hem: string; glow?: string }> = {
  bloom: { cord: "vec3(.05, .32, .09)", flower: "vec3(1., .16, .32)", hem: "vec3(.009, .036, .01)" },
  silk: { cord: "vec3(.29, .115, .047)", charm: "vec3(.95, .51, .08)", hem: "vec3(.034, .008, .021)" },
  lantern: { cord: "vec3(.035, .34, .29)", charm: "vec3(1., .23, .098)", hem: "vec3(.008, .026, .04)" },
  ember: { cord: "vec3(.13, .45, .28)", charm: "vec3(1., .72, .38)", hem: "vec3(.012, .032, .021)" },
  honey: { cord: "vec3(.36, .05, .12)", charm: "vec3(1., .56, .15)", hem: "vec3(.033, .007, .023)" },
  frost: { cord: "vec3(.145, .15, .52)", charm: "vec3(.41, .92, 1.)", hem: "vec3(.016, .012, .056)" },
  comet: { cord: "vec3(.04, .36, .49)", charm: "vec3(1., .74, .24)", hem: "vec3(.009, .014, .045)" },
  dino: { cord: "vec3(.06, .31, .15)", charm: "vec3(.91, .76, .49)", hem: "vec3(.013, .025, .009)" },
  pirate: { cord: "vec3(.43, .18, .08)", charm: "vec3(1., .64, .07)", hem: "vec3(.031, .009, .012)" },
  egypt: { cord: "vec3(.03, .23, .41)", charm: "vec3(1., .6, .07)", hem: "vec3(.01, .021, .04)" },
  candy: { cord: "vec3(.53, .04, .21)", charm: "vec3(.33, 1., .82)", hem: "vec3(.032, .008, .023)" },
  storm: { cord: "vec3(.14, .21, .58)", charm: "vec3(1., .86, .21)", hem: "vec3(.014, .023, .05)" },
  robot: { cord: "vec3(.47, .12, .04)", charm: "vec3(.19, .95, .84)", hem: "vec3(.023, .01, .021)" },
  ghost: { cord: "vec3(.38, .16, .57)", charm: "vec3(1., .68, .26)", hem: "vec3(.018, .011, .038)" },
  whale: { cord: "vec3(.026, .37, .23)", charm: "vec3(1., .24, .21)", hem: "vec3(.007, .019, .036)" },
  turbo: { cord: "vec3(.46, .04, .04)", charm: "vec3(.98, .96, .91)", hem: "vec3(.025, .007, .02)" },
  dream: { cord: "vec3(.31, .14, .52)", charm: "vec3(1., .86, .34)", hem: "vec3(.025, .013, .04)" },
  pond: { hem: "vec3(.006, .035, .012)" },
  // The canyon: autumn has come to the leaves.
  river: { leaves: ["vec3(.58, .17, .035)", "vec3(.44, .09, .03)", "vec3(.40, .34, .05)"], hem: "vec3(.012, .03, .006)" },
  // The sea: a green vine of seaweed with leaves of kelp and coral flowers. By night it glows a little, as the sea does.
  ocean: { cord: "vec3(.03, .30, .14)", leaves: ["vec3(.02, .36, .28)", "vec3(.05, .42, .20)", "vec3(.02, .30, .32)"], flower: "vec3(1., .27, .20)", hem: "vec3(.002, .022, .022)", glow: "vec3(.10, .62, .34)" },
  // The volcano: a cord of warm amber in a hem of dark plum. Knots glow on it.
  volcano: { cord: "vec3(1., .50, .09)", hem: "vec3(.022, .004, .035)" },
};
/** Sews the dark hem along both sides of a cord, outside of its old edge. Farther away it takes more of the cord, so that it never gets thinner than a pixel. `HEM`: so much thicker it makes the cord. */
const HEM = 0.36, CORD = 0.083;
function hemmed(s: Shader, hem: string, glow?: string): void {
  s.vertexShader = s.vertexShader.replace("void main() {", "varying vec2 vHem;\nvoid main() {").replace("#include <project_vertex>", `vec3 round_ = vec3(position.x, 0., position.z); bool cord_ = aRole.w < .1; if (cord_) transformed += round_ * ${HEM};
        #include <project_vertex>
        // Around the cord: 0 where it looks at the lens, 1 and -1 at its two edges.
        mat4 hang_ = modelViewMatrix * instanceMatrix; vec3 along_ = normalize((hang_ * vec4(0., 1., 0., 0.)).xyz), beside_ = normalize(cross(along_, -mvPosition.xyz));
        vHem = vec2(dot(normalize((hang_ * vec4(round_, 0.)).xyz + 1e-5), beside_) * length(round_) / ${CORD}, cord_ ? 1. : 0.);`);
  s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec2 vHem;\nvoid main() {").replace("//@done", `if (vHem.y > .5) {${glow ? ` outgoingLight += ${glow} * (.35 + 1.1 * max(albedo.g, albedo.r)) * (1. - smoothstep(.46, 1.2, uKeyColor.r));` : ""}
          float wide = smoothstep(9., 24., distance(vW, cameraPosition)), at_ = abs(vHem.x); outgoingLight = mix(outgoingLight, ${hem} + outgoingLight * .04, smoothstep(.62 - .14 * wide, .74 - .12 * wide, at_)); }
//@done`);
}
export function vineSkin(kit: Kit, m: Model, grip: number, dress: Dress = "pond"): MeshLambertMaterial {
  const { cord, leaves, flower, hem, glow, charm } = DRESS[dress], dyed = dress !== "pond", none = "vec3(0.)";
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief }), {
    kind: "vertex", rim: 1, near: "hero", fibre: kit.quality === "low" ? 0 : PILE,
    extra: { name: `vine ${dress}`, change(s) {
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aHang, aMood, aRole; varying float vLit, vRaw, vKey; varying vec3 vCane;\nvoid main() {").replace("#include <begin_vertex>", `vec3 transformed = position;
        float open = aRole.w < .5 ? 1. : aRole.w < 1.5 ? aMood.x : 1. - aMood.x;
        if (aRole.w > .5) transformed = aRole.xyz + (transformed - aRole.xyz) * open;
        float down = -transformed.y / ${grip.toFixed(3)}, past = max(down - 1., 0.), off = transformed.y + ${grip.toFixed(3)}, dent = off / .11, bulge = (abs(off) - .21) / .10;
        float raw = (transformed.y + 2.1) / .3; vRaw = aRole.w < .5 && length(transformed.xz) < .16 ? aMood.w * exp(-raw * raw * raw * raw) : 0.; transformed.xz *= 1. - .6 * aMood.w * exp(-raw * raw * 5.) * step(aRole.w, .5);
        transformed.xz *= 1. + aMood.y * (.26 * exp(-bulge * bulge) - .30 * exp(-dent * dent));
        transformed.xz += aHang.xy * 4. * down * (1. - min(down, 1.)) + aHang.zw * past * 4.6;
        transformed.y += past * past * 3. * length(aHang.zw);
        ${charm || dress === "bloom" ? "transformed.y += past * 3.74 * aMood.y;" : ""}
        vLit = aMood.z; vKey = aMood.w; vCane = position; if (vKey > .5 && aRole.w > .1) transformed = vec3(0.);`);
      if (dyed) {
        s.vertexShader = s.vertexShader.replace("void main() {", `varying vec4 vDye;
void main() {
        float one = fract(aRole.y * 3.7);
        vDye = aRole.w < .1 ? vec4(${cord ?? none}, 0.) : aRole.w < .3 ? vec4(${leaves ? `one < .4 ? ${leaves[0]} : one < .7 ? ${leaves[1]} : ${leaves[2]}` : none}, 0.) : aRole.w < .5 ? vec4(aRole.w > .42 ? vec3(.58, .13, .13) : ${charm ?? "vec3(1., .56, .26)"}, 1.) : vec4(${flower ?? none}, -1.);`);
        // The light and dark of the picture stays, only its hue is new. A flower keeps its heart.
        s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec4 vDye;\nvoid main() {").replace("//@surface", `if (vDye.x > 0.) { float most = max(albedo.r, max(albedo.g, albedo.b)); albedo = vDye.w > .5 ? vDye.rgb : vDye.w < -.5 ? mix(albedo, vDye.rgb * min(most * 1.25, 1.1), smoothstep(.1, .3, albedo.r - albedo.g) * smoothstep(.02, .1, albedo.b)) : vDye.rgb * clamp(.35 + most * 1.5, .4, 1.35); }
//@surface`).replace("//@done", `if (vDye.w > .5) outgoingLight = mix(outgoingLight, vDye.rgb * (1. + .8 * face * face), ${charm ? ".17" : ".8"});\n//@done`);
      }
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vLit, vRaw, vKey; varying vec3 vCane;\nvoid main() {").replace("//@surface", "if (vKey > .5) { float lum = max(albedo.r, max(albedo.g, albedo.b)); float turn = abs(fract(vCane.y * .8 + atan(vCane.z, vCane.x) * .15915) - .5) * 2.; albedo = mix(vec3(.80, .02, .04), vec3(1., .94, .88), smoothstep(.44, .56, turn)) * clamp(.45 + lum * 1.3, .6, 1.25); }\n        albedo = mix(albedo, vec3(1., .86, .62), smoothstep(.25, .6, vRaw));\n//@surface").replace("//@done", "outgoingLight += albedo * (vec3(1., .92, .55) * vLit + vKey * .35);\n//@done");
      hemmed(s, hem, glow);
    } },
  });
}

/** Wood of the beaver's place, all in one batch. Of a copy's colour, red says how far it is bitten through, 0 to 1. Green 1: it stays solid also between the lens and the hero, as logs and dam do, because the play is there. `aBite` of a point: x how deep a bite pulls it in, y 1 on bare wood. */
export function woodSkin(kit: Kit, m: Model): MeshLambertMaterial {
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief }), {
    kind: "vertex", rim: 0.8, near: true, fibre: kit.quality === "low" ? 0 : PILE * 0.7,
    extra: { name: "wood", change(s) {
      goesAsOne(s, "#ifdef USE_BATCHING\nvStem = (modelMatrix * batchingMatrix * vec4(0., 2.4, 0., 1.)).xyz;\n#endif", "if (vSolid < .5)");
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec2 aBite; varying float vBark, vSolid;\nvoid main() {").replace("#include <color_vertex>", `#include <color_vertex>
        float bitten = 0.; vSolid = 0.;
        #ifdef USE_BATCHING_COLOR
          bitten = vColor.r; vSolid = vColor.g; vColor = vec4(1.);
        #endif`).replace("#include <begin_vertex>", `vec3 transformed = position;
        // Bite after bite: each side of the trunk has its own moment. Until then the bare wood is covered with bark.
        float side = mod(floor(atan(position.z, position.x) * 1.90986 + .5), 12.), late = fract(sin(side * 12.99 + 1.) * 437.58) * .55, got = smoothstep(late, late + .45, bitten);
        transformed.xz *= 1. - got * .76 * pow(aBite.x, .75); vBark = aBite.y * (1. - got);`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vBark, vSolid;\nvoid main() {").replace("//@surface", "albedo *= mix(vec3(1.), vec3(.40, .22, .13), vBark);\n//@surface");
    } },
  });
}
