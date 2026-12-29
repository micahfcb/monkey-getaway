/** The one material of the jungle. It has no pictures of its own: ribs of corduroy, leaves, veins and threads are drawn from the numbers in `aSew`, so they stay sharp beside the camera. */
import { MeshLambertMaterial } from "three";
import type { Quality } from "../../sim/types.ts";
import { finish, KINDS } from "../kit.ts";
import { REACHES } from "./shapes.ts";

export function jungleCloth(quality: Quality): MeshLambertMaterial {
  const wool = quality !== "low";
  return finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), {
    kind: "vertex", rim: 0.45, near: true,
    extra: { name: `jungle${wool ? " wool" : ""}`, change(s) {
      // `aSew.w` says how it is sewn, which ball it is, and how far the wind moves it. What the light needs to know (`aFlag`) follows from that.
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aSew; varying vec4 vSew; varying float vSewn;\nvoid main() {").replace("attribute vec4 aFlag;", "vec4 aFlag;").replace("#include <begin_vertex>", `vec3 transformed = position, here = (modelMatrix * vec4(position, 1.)).xyz; float code = floor(aSew.w * 32767. + .5), ball = floor(mod(code, 4096.) / 256.), sway = mod(code, 256.) / 255.; vSewn = floor(code / 4096.); vSew = vec4(aSew.xyz * 32., ball / 16.);
        aFlag = vec4(vSewn > .5 && vSewn < 1.5 ? .42 : 0., 0., 0., vSewn < .5 ? ${KINDS.indexOf("fabric") / 8} : ${KINDS.indexOf("felt") / 8});
        float gust = sin(uTime * .9 + here.x * .13 - here.z * .17), shiver = sin(uTime * 2.3 + here.x * 1.1 + here.z * .9);
        transformed += sway * vec3(.22 * gust + .06 * shiver, .10 * shiver, .10 * sin(uTime * 1.1 + here.x * .21)) / ${REACHES}.;`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", `varying vec4 vSew; varying float vSewn;
      float dice(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      void main() {`).replace("//@surface", `
        // How wide one pixel is on the cloth: every line fades before it is finer than that.
        vec2 fine = fwidth(vSew.xy); float relief = 0., tuft = 0.;
        if (vSewn < .5) {
          // Bark: ribs along the wood, and a sewn ring now and then, each at its own height. Moss covers both.
          float rib = sin(vSew.x * 27. + .5 * sin(vSew.y * 1.7)) * (1. - vSew.z), soft = 1. - smoothstep(.04, .12, fine.x), row = fract(vSew.y / 2.6) - .5, off = abs(row) * 2.6 + vSew.z, w = max(fine.y, .006);
          relief += rib * .011 * soft - .05 * exp(-off * 9.); albedo *= (1. + .15 * rib * soft) * (1. - .34 * exp(-off * 7.));
          float stitch = (1. - smoothstep(.07, .07 + w, off)) * smoothstep(.25, .55, sin(vSew.x * 23.)) * (1. - smoothstep(.02, .06, max(fine.x, fine.y))); albedo = mix(albedo, vec3(.82, .72, .55), stitch * .85); relief += stitch * .02;
        } else if (vSewn < 1.5) {
          // Leaf: side veins run from the rib to the edge like folds, a light rib in the middle, and one line of thread along the edge.
          float across = abs(vSew.x), v = vSew.y * 5.2 - across * 2.1, soft = 1. - smoothstep(.08, .3, fwidth(v)), fold = abs(fract(v) - .5) * 2.;
          relief += (fold * fold * .035 * (1. - across * .4) + .04 * smoothstep(0., .16, across)) * soft; albedo *= mix(1., .8 + .3 * fold, soft) * mix(.72, 1., smoothstep(.02, .14, across));
          float w = max(fine.x, .012), rib = (1. - smoothstep(.022, .022 + w, across)) * (1. - smoothstep(.05, .2, fine.x)), hem = (1. - smoothstep(.022, .022 + w, abs(across - .84))) * smoothstep(-.1, .2, sin(vSew.y * 34.)) * (1. - smoothstep(.03, .09, max(fine.x, fine.y)));
          albedo = mix(albedo, albedo * 1.5 + vec3(.07, .12, .02), max(rib * .8, hem * .75));
        } else if (vSewn < 2.5 || vSewn > 3.5) {
          // Stuffed ball: a few pieces of cloth, sewn together from pole to pole. The seam pulls the filling in, and small folds run to it.
          vec3 d = vSew.xyz; float R = length(d), id = vSew.w, flat_ = length(d.xz), blur = max(length(fwidth(d)), .004), gore = atan(d.z, d.x) / 6.2832 * 5. + .06 * sin(d.y * 4. + id * 9.), side = abs(fract(gore + id) - .5), off = (.5 - side) * 1.2566 * flat_, seen = 1. - smoothstep(.05, .22, blur);
          float folds = sin(d.y * 19. + sin(gore * 31.) * 1.5) * exp(-off * 7.);
          relief += (-.10 * exp(-off * 8.) + .010 * folds + .02 * sin(d.x * 5. + id * 20.) * sin(d.y * 6. + d.z * 5.)) * seen; albedo *= 1. - (.42 * exp(-off * 9.) + .06 * folds) * seen;
          float w = max(blur, .008), thread = (1. - smoothstep(.055, .055 + w, off)) * smoothstep(.1, .4, sin(d.y * 42.)) * step(.12, flat_ / R) * (1. - smoothstep(.02, .05, blur)); albedo = mix(albedo, albedo * 1.7 + vec3(.10, .13, .05), thread * .8); relief += thread * .02;
          // Here and there a leaf of felt is sewn on, each turned its own way. On some bushes also flowers.
          vec3 a = abs(d); vec2 q = a.y > max(a.x, a.z) ? d.xz : a.x > a.z ? d.zy : d.xy; vec2 cell = floor(q / .62 + id * 7.), mid = (cell + .5 - id * 7.) * .62; float face_ = a.y > max(a.x, a.z) ? 1. : a.x > a.z ? 2. : 3., luck = dice(vec3(cell, face_ + floor(id * 97.)));
          if (length(mid) < R * .74) {
            float turn = luck * 47., c1 = cos(turn), s1 = sin(turn); vec2 p = mat2(c1, s1, -s1, c1) * (q - mid);
            if (luck < .34) {
              float x = abs(p.x) / .115, y = p.y / .27, edge_ = 1. - y * y - x * (1. + .35 * y), on = smoothstep(0., .05 + blur * 6., edge_) * seen, under = smoothstep(-.7, 0., edge_) * (1. - on);
              albedo *= 1. - .35 * under * seen; albedo = mix(albedo, albedo * (1.35 + luck * 2.) * mix(.7, 1., smoothstep(.04, .16 + blur * 5., x)) + vec3(.01, .02, 0.), on); relief += on * .035;
              float hem = (1. - smoothstep(.06, .10 + blur * 5., abs(edge_ - .22))) * step(0., sin(p.y * 90.)) * (1. - smoothstep(.012, .03, blur)); albedo = mix(albedo, albedo * 1.5 + vec3(.06, .09, .02), hem * .7);
            } else if (vSewn > 3.5 && luck > .56) {
              float r = length(p), petal = (1. - smoothstep(0., .02 + blur, r - .135 - .035 * cos(atan(p.y, p.x) * 5.))); vec3 tint = fract(vSew.w * 1.0 + floor(luck * 3.) * 0. + .13) > .5 ? vec3(.5, .24, .8) : vec3(.92, .84, .8);
              albedo = mix(albedo, mix(vec3(.9, .5, .16), tint * (.75 + r * 1.8), smoothstep(.03, .05, r)), petal); relief += petal * .04;
            }
          }
          tuft = 1.;
        }
        // Relief to a normal, from how it changes between neighbours on the screen.
        vec3 px = dFdx(vW), py = dFdy(vW), r1 = cross(py, wN), r2 = cross(wN, px); float det = dot(px, r1); wN = normalize(abs(det) * wN - sign(det) * (clamp(dFdx(relief), -.05, .05) * r1 + clamp(dFdy(relief), -.05, .05) * r2));
        ${wool ? `vec3 faces = abs(wN); vec4 pile_ = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * .95); wN = normalize(wN + (pile_.rgr - .5) * vec3(.5, 0., .5)); albedo *= .64 + pile_.b * .72;` : ""}
        // The outline of stuffed cloth is not cut: tufts of pile stand out of it, so the edge is never straight.
        if (tuft > .5) { float side = abs(dot(normalize(vNormal), normalize(vViewPosition))), hair = ${wool ? "pile_.b" : ".5 + .5 * sin(vSew.x * 61. + 3. * sin(vSew.y * 37.)) * sin(vSew.z * 53. + vSew.y * 41.)"}; if (side < .34 * hair) discard; albedo *= 1. + .5 * hair * (1. - smoothstep(.1, .55, side)); }`)
        // Under the leaves the sun comes only in spots, which wander a little with the wind.
        .replace("//@lit", `float spots = sin(vW.x * 1.3 + vW.y * .7 + .3 * sin(uTime * .6)) * sin(vW.z * 1.15 - vW.y * .9 + .4 * sin(uTime * .47)), open = mix(smoothstep(.25, .75, spots) * .9, 1., smoothstep(.0, 1., vColor.a));
        light -= uKeyColor * lit * (1. - open); light *= mix(.62, 1., vColor.a);`);
    } },
  });
}
