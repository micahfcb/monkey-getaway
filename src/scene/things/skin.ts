/** The materials of all things: one for what stands (scenery picture), two for what moves (toys picture). */
import { MeshLambertMaterial } from "three";
import { finish, type Kit, type Model } from "../kit.ts";

/** Vertex colours are bytes, so they stop at 1. They are stored divided by this, so a thing can be brighter than its picture. */
export const BRIGHT = 1.35;
/** The shared wool tile, repeated so often over the whole UV that a hair has about the same size as on the ground. */
const PILE = 30;

/** Things in the land. `aLife`: x sways in the wind, y flutters like a flag (how far from the pole), z how much of the relief shows. */
export function standingSkin(kit: Kit, m: Model): MeshLambertMaterial {
  // One model covers a stone, another a house. So the wool lies over the world here, from the side that a surface faces, and hairs have one size everywhere.
  const wool = kit.quality === "low" ? "" : `vec3 faces = abs(wN); vec4 wool = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * 1.05);
        wN = normalize(wN + (vec4(wool.rg - .5, 0., 0.) * viewMatrix).xyz * .8); albedo *= .66 + wool.b * .68;`;
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief, vertexColors: true }), {
    kind: "vertex", rim: 0.6, near: true,
    extra: { name: wool ? "standing wool" : "standing", change(s) {
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aLife; varying float vRelief;\nvoid main() {").replace("#include <begin_vertex>", `vec3 transformed = position; vRelief = aLife.z;
        float gust = sin(uTime * .9 + position.x * .13 - position.z * .17), shiver = sin(uTime * 2.7 + position.x * 1.9 + position.z * 1.3 + position.y);
        transformed.x += aLife.x * (.20 * gust + .05 * shiver + .05); transformed.z += aLife.x * .10 * sin(uTime * 1.1 + position.x * .21); transformed.y += aLife.x * .03 * shiver;
        float wave = uTime * 5.2 - aLife.y * 6.5; transformed.z += aLife.y * .24 * sin(wave); transformed.y += aLife.y * (.05 * sin(wave * .5) - .10 * aLife.y);`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vRelief;\nvoid main() {").replace("#include <normal_fragment_maps>", "vec3 plain = normal;\n#include <normal_fragment_maps>\nnormal = normalize(mix(plain, normal, vRelief));").replace("//@surface", `albedo *= ${BRIGHT}; ${wool}\n//@surface`);
    } },
  });
}

/** Things that move. The colour of a copy dyes only its canvas, so windows and lamps keep theirs. */
export function movingSkin(kit: Kit, m: Model): MeshLambertMaterial {
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief }), {
    kind: "vertex", rim: 1, near: true, fibre: kit.quality === "low" ? 0 : PILE,
    extra: { name: "moving", change(s) {
      s.vertexShader = s.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\n#ifdef USE_BATCHING_COLOR\nif (abs(aFlag.w * 8. - 4.) > .5) vColor = vec4(1.);\n#endif");
    } },
  });
}

/**
 * Vines. Each copy hangs along its own matrix, and the shader adds what a stiff copy cannot do.
 * `aHang`: xy sideways belly of the cord, zw how far the loose end trails. `aMood`: x flowers open, y the hand squeezes, z lit as the next vine.
 * `aRole` of a point: xyz the place where a flower sits, w 0 cord and leaf, 1 open flower, 2 closed flower.
 */
export function vineSkin(kit: Kit, m: Model, grip: number): MeshLambertMaterial {
  return finish(new MeshLambertMaterial({ map: m.color, normalMap: m.relief }), {
    kind: "vertex", rim: 1, near: "hero", fibre: kit.quality === "low" ? 0 : PILE,
    extra: { name: "vine", change(s) {
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aHang, aMood, aRole; varying float vLit;\nvoid main() {").replace("#include <begin_vertex>", `vec3 transformed = position;
        float open = aRole.w < .5 ? 1. : aRole.w < 1.5 ? aMood.x : 1. - aMood.x;
        if (aRole.w > .5) transformed = aRole.xyz + (transformed - aRole.xyz) * open;
        float down = -transformed.y / ${grip.toFixed(3)}, past = max(down - 1., 0.), off = transformed.y + ${grip.toFixed(3)}, dent = off / .11, bulge = (abs(off) - .21) / .10;
        transformed.xz *= 1. + aMood.y * (.26 * exp(-bulge * bulge) - .30 * exp(-dent * dent));
        transformed.xz += aHang.xy * 4. * down * (1. - min(down, 1.)) + aHang.zw * past * 4.6;
        transformed.y += past * past * 3. * length(aHang.zw); vLit = aMood.z;`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vLit;\nvoid main() {").replace("//@done", "outgoingLight += albedo * vec3(1., .92, .55) * vLit;\n//@done");
    } },
  });
}
