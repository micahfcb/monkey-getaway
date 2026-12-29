/** The one material of the jungle. It has no pictures of its own: ribs of corduroy, leaves, veins and threads are drawn from the numbers in `aSew`, so they stay sharp beside the camera. */
import { MeshLambertMaterial } from "three";
import type { Quality } from "../../sim/types.ts";
import { finish, KINDS } from "../kit.ts";
import { REACHES } from "./shapes.ts";

/** Cloth that only the later worlds have: rock, glowing seams, sails, nets, falling satin, ropes. The jungle's shader stays small without it. */
const MORE = `
        else if (vSewn < 5.5) {
          // Rock: broad bands of felt, sewn on each other. They run through all stones of a wall, so it reads as one canyon.
          float high = vW.y + .22 * sin(vW.x * .45 + vW.z * .31) + .08 * sin(vW.z * 1.2 + vW.x), b = high / 1.15, band = floor(b), off = (.5 - abs(fract(b) - .5)) * 1.15, blur = max(fwidth(high), .004), seen = 1. - smoothstep(.05, .25, blur), t1 = dice(vec3(band, 3., 7.)), t2 = dice(vec3(band, 11., 2.)), run = abs(wN.x) > abs(wN.z) ? vW.z : vW.x;
          albedo *= mix(.74, 1.24, t1) * mix(vec3(1.07, .92, .82), vec3(.98, 1.06, 1.1), t2);
          relief += (-.10 * exp(-off * 7.) + .012 * sin(run * 17. + band * 3.) * exp(-off * 6.) + .025 * sin(vSew.x * 3.1 + vSew.w * 40.) * sin(vSew.y * 3.7 + vSew.z * 2.9)) * seen; albedo *= 1. - .38 * exp(-off * 8.) * seen;
          float w = max(blur, .008), thread = (1. - smoothstep(.035, .035 + w, abs(off - .1))) * smoothstep(.0, .35, sin(run * 21.)) * (1. - smoothstep(.02, .06, max(blur, fwidth(run)))); albedo = mix(albedo, albedo * 1.35 + vec3(.16, .12, .07), thread * .85); relief += thread * .02;
        } else if (vSewn < 6.5) {
          vec3 d = vSew.xyz; float id = vSew.w, blur = max(length(fwidth(d)), .004), flat_ = length(d.xz);
          if (id > .92) {
            // A lamp of ribbed felt.
            float rib = abs(sin(atan(d.z, d.x) * 6.)); albedo *= .6 + .5 * rib; shine = albedo * (.95 + .16 * sin(uTime * 2.1 + vW.x * 3. + vW.z)); relief += rib * .03;
          } else {
            // Black rock, stuffed. Warm light comes out of the seams of some of the stones, and it breathes.
            float gore = atan(d.z, d.x) / 6.2832 * 4. + .10 * sin(d.y * 2.3 + id * 19.) + id * 3., off = (.5 - abs(fract(gore) - .5)) * 1.57 * flat_, belt = abs(d.y + .22 * sin(atan(d.z, d.x) * 2. + id * 30.)), near_ = min(off, belt), seen = 1. - smoothstep(.08, .4, blur), hot = step(.42, id) * (.72 + .28 * sin(uTime * .9 + id * 40.));
            relief += (-.12 * exp(-near_ * 6.) + .02 * sin(d.x * 5. + id * 20.) * sin(d.y * 6. + d.z * 5.)) * seen; albedo *= 1. - .45 * exp(-near_ * 6.) * seen;
            float w = max(blur, .01), thread = (1. - smoothstep(.03, .03 + w, abs(near_ - .13))) * smoothstep(.0, .35, sin((off < belt ? d.y : flat_ * atan(d.z, d.x)) * 23.)) * (1. - smoothstep(.02, .06, blur)); albedo = mix(albedo, vec3(.42, .32, .44), thread * .7);
            shine = vec3(1.5, .40, .07) * hot * (exp(-near_ * 15.) * 1.25 + .10 * exp(-near_ * 3.));
          }
        } else {
          float kind = floor(vSew.z + .5), u = vSew.x, v = vSew.y, blur = max(fine.x, fine.y);
          if (kind < .5) { float row = fract(v / 1.3) - .5, off = abs(row) * 1.3, w = max(fine.y, .006), stitch = (1. - smoothstep(.02, .02 + w, abs(off - .05))) * smoothstep(0., .3, sin(u * 24.)) * (1. - smoothstep(.02, .06, blur)); relief += -.03 * exp(-off * 14.) + .02 * sin(u * 3. + v * .7); albedo *= 1. - .22 * exp(-off * 12.); albedo = mix(albedo, albedo * .55, stitch * .7); }
          else if (kind < 1.5) { vec2 q = mat2(.7071, .7071, -.7071, .7071) * vec2(u, v) / .34, e = .5 - abs(fract(q) - .5); float w = fwidth(q.x) + fwidth(q.y), line = min(e.x, e.y), knot = length(e), on = 1. - smoothstep(.10, .10 + w, line); on = max(on, 1. - smoothstep(.16, .2, knot)); if (on * mix(1., .55, smoothstep(.2, .7, w)) < shadeGrain(gl_FragCoord.xy)) discard; relief += (.1 - min(line, .1)) * .3; }
          else if (kind < 2.5) {
            // Falling satin: long folds, and light pieces that run down in them.
            float fold = sin(u * 5.2 + .5 * sin(v * .8)) + .5 * sin(u * 11.7 + 1.3), run = v * .55 - uTime * 1.5, lane = floor(u * 2.3 + .2 * sin(v * .9)), beat = fract(run + dice(vec3(lane, 1., 5.)) * 7.), streak = smoothstep(0., .12, beat) * (1. - smoothstep(.12, .5, beat)) * smoothstep(.4, .1, abs(fract(u * 2.3 + .2 * sin(v * .9)) - .5));
            float hot = step(vColor.b * 4., vColor.r); // On the volcano the satin is lava, and it glows.
            relief += fold * .05; albedo *= .82 + .16 * fold; albedo = mix(albedo, mix(vec3(.6, .72, .74), vec3(.95, .36, .12), hot), streak * .55); shine = albedo * hot * .6;
          }
          else if (kind < 3.5) { float r = v / .42, f = fract(r), w = max(fwidth(r), .02); relief += .05 * f * (1. - smoothstep(.2, .8, w)); albedo *= mix(.72, 1.1, smoothstep(0., .3, f)) * (.9 + .1 * sin(u * 31.) * (1. - smoothstep(.02, .08, blur))); float stitch = (1. - smoothstep(.05, .05 + w, abs(f - .82))) * smoothstep(.1, .4, sin(u * 26.)) * (1. - smoothstep(.02, .06, blur)); albedo = mix(albedo, vec3(.86, .76, .6), stitch * .7); }
          else if (kind < 4.5) { float t = sin(u * 26. + v * 30.) * (1. - smoothstep(.02, .10, blur)); relief += t * .012; albedo *= 1. + .28 * t; }
          else if (kind < 5.5) { float p = v / .42, f = abs(fract(p) - .5) * .42, w = max(fine.y, .006), gap = 1. - smoothstep(.015, .015 + w, .21 - f); albedo *= mix(.72, 1.18, dice(vec3(floor(p), 5., 1.))) * (1. - .8 * gap * (1. - smoothstep(.1, .3, w))); relief += -.05 * gap + .006 * sin(u * 40.) * (1. - smoothstep(.02, .08, blur)); }
          else { float r = v / 1.25 + .06 * sin(u * 2.1), off = (.5 - abs(fract(r) - .5)) * 1.25, w = max(fine.y, .008), seen = 1. - smoothstep(.1, .5, blur), stitch = (1. - smoothstep(.03, .03 + w, abs(off - .14))) * smoothstep(0., .35, sin(u * 21.)) * (1. - smoothstep(.02, .06, blur)); relief += (-.13 * exp(-off * 5.) + .015 * sin(u * 7. + floor(r) * 5.)) * seen; albedo *= 1. - .4 * exp(-off * 5.) * seen; albedo = mix(albedo, vec3(.42, .32, .44), stitch * .7); shine = vec3(1.5, .40, .07) * step(.45, dice(vec3(floor(r + .5), 9., 4.))) * (.75 + .25 * sin(uTime * .9 + floor(r + .5) * 2.)) * (exp(-off * 16.) + .08 * exp(-off * 3.)); }
        }`;
export function jungleCloth(quality: Quality, more = false): MeshLambertMaterial {
  const wool = quality !== "low";
  return finish(new MeshLambertMaterial({ vertexColors: true, side: 2 }), {
    kind: "vertex", rim: 0.45, near: true,
    extra: { name: `jungle${wool ? " wool" : ""}${more ? " more" : ""}`, change(s) {
      // `aSew.w` says how it is sewn, which ball it is, and how far the wind moves it. What the light needs to know (`aFlag`) follows from that.
      s.vertexShader = s.vertexShader.replace("void main() {", "attribute vec4 aSew; varying vec4 vSew; varying float vSewn;\nvoid main() {").replace("attribute vec4 aFlag;", "vec4 aFlag;").replace("#include <begin_vertex>", `vec3 transformed = position, here = (modelMatrix * vec4(position, 1.)).xyz; float code = floor(aSew.w * 32767. + .5), ball = floor(mod(code, 4096.) / 256.), sway = mod(code, 256.) / 255.; vSewn = floor(code / 4096.); vSew = vec4(aSew.xyz * 32., ball / 16.);
        aFlag = vec4(vSewn > .5 && vSewn < 1.5 ? .42 : 0., 0., 0., vSewn < .5 ? ${KINDS.indexOf("fabric") / 8} : ${KINDS.indexOf("felt") / 8});${more ? `
        if (vSewn > 6.5) { float kind = floor(vSew.z + .5); aFlag.w = kind < .5 ? ${KINDS.indexOf("canvas") / 8} : kind > 5.5 ? ${KINDS.indexOf("felt") / 8} : ${KINDS.indexOf("fabric") / 8}; aFlag.x = kind < .5 ? .3 : 0.; }` : ""}
        float gust = sin(uTime * .9 + here.x * .13 - here.z * .17), shiver = sin(uTime * 2.3 + here.x * 1.1 + here.z * .9);
        transformed += sway * vec3(.22 * gust + .06 * shiver, .10 * shiver, .10 * sin(uTime * 1.1 + here.x * .21)) / ${REACHES}.;`);
      s.fragmentShader = s.fragmentShader.replace("void main() {", `varying vec4 vSew; varying float vSewn;
      float dice(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      void main() {`).replace("//@surface", `
        // How wide one pixel is on the cloth: every line fades before it is finer than that.
        vec2 fine = fwidth(vSew.xy); float relief = 0., tuft = 0.; vec3 shine = vec3(0.);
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
        } else if (vSewn < 2.5 || vSewn > 3.5 && vSewn < 4.5) {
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
        }${more ? " else if (vSewn < 3.5) {}" + MORE : ""}
        // Relief to a normal, from how it changes between neighbours on the screen.
        vec3 px = dFdx(vW), py = dFdy(vW), r1 = cross(py, wN), r2 = cross(wN, px); float det = dot(px, r1); wN = normalize(abs(det) * wN - sign(det) * (clamp(dFdx(relief), -.05, .05) * r1 + clamp(dFdy(relief), -.05, .05) * r2));
        ${wool ? `vec3 faces = abs(wN); vec4 pile_ = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * .95); wN = normalize(wN + (pile_.rgr - .5) * vec3(.5, 0., .5)); albedo *= .64 + pile_.b * .72;` : ""}
        // The outline of stuffed cloth is not cut: tufts of pile stand out of it, so the edge is never straight.
        if (tuft > .5) { float side = abs(dot(normalize(vNormal), normalize(vViewPosition))), hair = ${wool ? "pile_.b" : ".5 + .5 * sin(vSew.x * 61. + 3. * sin(vSew.y * 37.)) * sin(vSew.z * 53. + vSew.y * 41.)"}; if (side < .34 * hair) discard; albedo *= 1. + .5 * hair * (1. - smoothstep(.1, .55, side)); }`)
        // Under the leaves the sun comes only in spots, which wander a little with the wind.
        .replace("//@lit", `float spots = sin(vW.x * 1.3 + vW.y * .7 + .3 * sin(uTime * .6)) * sin(vW.z * 1.15 - vW.y * .9 + .4 * sin(uTime * .47)), open = mix(smoothstep(.25, .75, spots) * .9, 1., smoothstep(.0, 1., vColor.a));
        ${more ? "open = 1.;" : ""} light -= uKeyColor * lit * (1. - open); light *= mix(${more ? ".45" : ".62"}, 1., vColor.a);`).replace("//@done", "outgoingLight += shine;\n//@done");
    } },
  });
}
