import { BackSide, BoxGeometry, BufferAttribute, BufferGeometry, Color, Mesh, ShaderMaterial } from "three";
import type { Chapter } from "../../sim/rush/chapters.ts";
import { bendOf } from "../../sim/rush/shape.ts";
import { PATHS } from "../../sim/rush/tuning.ts";
import { FALLEN, fallen } from "../fall.ts";
import { look, SHADE } from "../shade.ts";

/** Wool catches the light across an edge. The fibres move with the object. */
export function upholstery(animate: { value: number }, distant = false) {
  return new ShaderMaterial({
    uniforms: { ...look, animate },
    vertexShader: `
      attribute vec4 color, aPivot; uniform float animate;
      varying vec4 dye; varying vec3 p, n, local;
      void main() {
        p = local = position; n = normal; dye = color;
        float rate = aPivot.w;
        if (abs(rate) > .001) {
          if (rate > 2.) {
            float phase = aPivot.z * .31 + animate * (rate - 2.);
            p.y += .28 * sin(phase); p.x += .12 * cos(phase);
          } else {
            float a = animate * rate, c = cos(a), s = sin(a);
            mat2 turn = mat2(c, s, -s, c);
            p.xy = aPivot.xy + turn * (p.xy - aPivot.xy);
            n.xy = turn * n.xy;
          }
        }
        p += modelMatrix[3].xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE}
      uniform sampler2D uFibre;
      varying vec4 dye; varying vec3 p, n, local;
      void main() {
        vec3 side = abs(n);
        vec2 uv = side.y > max(side.x, side.z) ? local.xz : side.x > side.z ? local.zy : local.xy;
        vec4 thread = texture2D(uFibre, uv * .58);
        vec3 w = normalize(n + (thread.rgb - .5) * .48);
        vec3 view = normalize(cameraPosition - p);
        float edge = 1. - max(dot(view, w), 0.);
        float key = shadeSun(w, .38);
        vec3 fabric = dye.rgb * (.69 + .62 * thread.b);
        vec3 c = fabric * (shadeFill(p, w) * .71 + uKeyColor * key * 1.03 + dye.a * .93);
        c += (fabric + .14) * edge * edge * (.23 * uFillUp + .64 * uRimColor * key);
        c *= mix(.53, 1., smoothstep(-.4, 4., p.y));
        c *= .8 + .2 * n.y + .07 * sin(p.z * .94 + p.y * .58);
        c += .16 * fabric * max(0., dot(w, vec3(-.55, .4, .62)));
        float fade = smoothstep(30., 60., distance(p, cameraPosition));
        float air = ${distant ? ".48" : "mix(hazeAt(p) * .63, 1., fade)"};
        gl_FragColor = vec4(shadeGrade(mix(c, hazeColor(p), air)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

const runway: Record<Chapter, [ground: number, piping: number, print: string]> = {
  bloom: [0x62a05b, 0xd6e78c, `
    // Leaves in pairs, with a ridge down the centre.
    vec2 leaf = vec2(fract(x + .5) - .5, fract(z / 3.) - .5);
    float petal = length(vec2((abs(leaf.x) - .17 + .44 * leaf.y) * 1.8, leaf.y));
    float vein = abs(abs(leaf.x) - .17 + .44 * leaf.y);
    fabric *= .92 + .18 * smoothstep(.23, .3, petal) - .12 * line(vein, .014) * line(petal, .24);
    seam = abs(fract(z / 6. + .17 * abs(leaf.x)) - .5);
  `],
  silk: [0x525589, 0xf3ad57, `
    // Hour marks inlaid in the carpet.
    float arc = length(vec2(fract(x + .5) - .5, fract(z / 2.7) - .5));
    fabric *= .87 + .25 * line(abs(arc - .31), .017);
    fabric = mix(fabric, trim, .42 * line(abs(fract(z / .6) - .5), .1) * step(5.9, abs(uv.x)));
    seam = abs(fract(z / 5.4) - .5);
  `],
  lantern: [0x9663ab, 0xffb779, `
    vec2 silk = vec2(x * .5 + z / 5., x * .5 - z / 5.);
    vec2 panels = abs(fract(silk) - .5);
    seam = min(panels.x, panels.y);
    fabric *= .86 + .24 * sin(silk.x * 3.14159) * sin(silk.y * 3.14159);
  `],
  ember: [0x8e564b, 0xffbc7f, `
    // A belt of soft slats with an icing zigzag along both edges.
    float run = z + animate * 1.2;
    seam = abs(fract(run / 1.5) - .5);
    fabric *= .83 + .22 * smoothstep(.0, .18, seam);
    fabric = mix(fabric, trim, .66 * line(abs(abs(uv.x) - 6.25 - .18 * sin(run * 3.)), .04));
  `],
  honey: [0x388e86, 0xf8d497, `
    // Five lines of music, well away from the five paths above.
    float stave = abs(uv.x) - 6.06;
    fabric = mix(fabric, trim, .28 * line(abs(fract(stave * 5.) - .5), .09) * line(abs(stave), .46));
    seam = abs(fract(z / 2.4) - .5);
    fabric *= .84 + .22 * fract(floor(z / 2.4 + .5) * .387);
  `],
  frost: [0x70adc7, 0xd8fdfd, `
    vec2 facet = vec2(x + z * .32, x - z * .32);
    vec2 prism = fract(facet);
    fabric *= .84 + .19 * prism.x + .12 * prism.y;
    seam = abs(fract(facet.x * .5) - .5);
    fabric += vec3(.04, .07, .12) * line(abs(prism.y - .5), .025);
  `],
  dino: [0x65935d, 0xd4e584, `
    // Alternating tracks with a heel and three small toes.
    vec2 foot = vec2(fract(x + .5) - .5, fract(z / 3.4) - .5);
    foot.x -= .13 * sign(sin(z * .924));
    float toes = length(vec2(abs(foot.x) - .133, foot.y - .107));
    float printMask = max(line(length(foot), .11), max(line(toes, .048), line(length(foot - vec2(0., .161)), .054)));
    fabric *= .99 - .17 * printMask;
    seam = abs(fract(z / 6.8 + .05 * cos(x * 3.14)) - .5);
  `],
  pirate: [0x318ba9, 0xffde97, `
    float swell = z * .47 + .13 * sin(uv.x * 1.6);
    #ifdef MOVING
      swell += .18 * animate;
    #endif
    seam = abs(fract(swell * .5) - .5);
    fabric *= .94 + .087 * sin(swell * 6.283);
    fabric = mix(fabric, trim, .19 * line(abs(fract(swell) - .67), .023));
  `],
  egypt: [0xb07848, 0xf8cc72, `
    vec2 brick = fract(vec2(x + floor(z / 2.) * .5, z / 2.));
    seam = min(min(brick.x, 1. - brick.x), min(brick.y, 1. - brick.y));
    fabric *= .96 + .13 * brick.y - .09 * brick.x;
    fabric = mix(fabric, trim, .49 * line(abs(abs(edge - 6.12) + .6 * abs(brick.y - .5) - .32), .056));
  `],
  candy: [0xb65982, 0xffdab6, `
    vec2 sweet = fract(vec2(x + z * .18, z / 2.6)) - .5;
    float drop = length(sweet);
    seam = abs(fract(z * .24 + .12 * cos(x * 3.14)) - .5);
    fabric *= .91 + .16 * line(drop, .29) + .16 * line(length(sweet + vec2(.1, .1)), .068);
    fabric = mix(fabric, trim, .58 * line(abs(fract(z * .63 - edge * .65) - .5), .25) * step(5.91, edge));
  `],
  storm: [0x575797, 0xffde8f, `
    float flash = abs(fract(x * .5) - .5);
    seam = abs(fract(z / 3. + .59 * flash) - .5);
    fabric = mix(fabric, trim, .18 * line(abs(seam - .06), .024));
    fabric *= .89 + .18 * smoothstep(.01, .47, seam);
  `],
  robot: [0x3c647d, 0x73ebc7, `
    vec2 panel = abs(fract(vec2(x + .5, z / 2.85)) - .5);
    seam = .5 - max(panel.x, panel.y);
    fabric *= .79 + .26 * smoothstep(.01, .07, seam);
    fabric = mix(fabric, trim, .36 * line(length(panel - vec2(.407)), .027));
  `],
  ghost: [0x7d3a6b, 0xf2a378, `
    vec2 tile = abs(fract(vec2(x + .5, z * .31)) - .5);
    float rose = length(tile - vec2(.128));
    seam = abs(tile.x + tile.y - .5);
    fabric = mix(fabric, trim, .14 * line(abs(rose - .127), .024));
  `],
  whale: [0x26778e, 0x97edce, `
    vec2 ripple = uv;
    #ifdef MOVING
      ripple += vec2(.67, .18) * animate;
    #endif
    float caustic = sin(ripple.x * 1.7 + sin(ripple.y)) + sin(ripple.y * 1.45 + .72 * cos(ripple.x));
    fabric *= .95 + .28 * line(abs(caustic), .16);
    seam = abs(fract(z / 3. - .11 * cos(x * 6.283)) - .5);
  `],
  turbo: [0x484f69, 0xfff4d3, `
    seam = abs(fract(z / 6.) - .5);
    float kerb = mod(floor((edge - 5.81) * 2.) + floor(z * 1.6), 2.);
    fabric = mix(fabric, mix(vec3(.11, .09, .18), trim, kerb), .72 * step(5.81, edge));
    fabric = mix(fabric, trim, .54 * line(lane, .022) * line(abs(fract(z / 3.2) - .5), .31));
  `],
  dream: [0x5d529e, 0xffccaa, `
    vec2 pin = abs(fract(vec2(x, z / 3.27)) - .5);
    seam = abs(fract(z / 4. + .17 * sin(uv.x * .9)) - .5);
    float star = max(pin.x, pin.y) + min(pin.x, pin.y) * 2.74;
    fabric = mix(fabric, trim, .22 * line(star, .23));
  `],
  comet: [0x343d73, 0x87e5f5, `
    // Sleepers and two narrow silver rails for each train.
    seam = abs(fract(z / 1.65) - .5);
    float rail = abs(abs(fract(x + .5) - .5) - .28);
    fabric *= .63 + .53 * line(seam, .28);
    fabric = mix(fabric, trim, .20 * line(rail, .033));
  `],
};

// In three arenas the creature is the colour of the course. Lay a
// contrasting carpet under the puzzle while keeping each stitched motif.
const carpets: Partial<Record<Chapter, number>> = { dino: 0x387888, egypt: 0x456486, candy: 0x795aa5 };

export function track(chapter: Chapter, end: number, moving: boolean, animate: { value: number }, boss = false) {
  const [base, accent, motif] = runway[chapter];
  const order: number[] = [], pos: number[] = [], coords: number[] = [];
  // Flat in the five paths, then a rolled hem and the skirt of the hanging track.
  const profile = [[-7.9, -.65], [-7.78, .05], [-7.43, .22], [-7.06, .13], [-6.85, 0],
    [0, 0], [6.85, 0], [7.06, .13], [7.43, .22], [7.78, .05], [7.9, -.65]];
  for (let z = -84; z <= end + 90; z += 1.5) {
    for (let i = 0; i < profile.length; i++) {
      const [x, y] = profile[i], j = pos.length / 3;
      pos.push(x + bendOf(z), y, -z);
      coords.push(x, z);
      if (i && z > -84) {
        const a = j - profile.length;
        order.push(a - 1, a, j, j, j - 1, a - 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(Float32Array.from(pos), 3));
  geometry.setAttribute("uv", new BufferAttribute(Float32Array.from(coords), 2));
  geometry.setIndex(order);
  geometry.computeVertexNormals();
  const material = new ShaderMaterial({
    uniforms: { ...look, ...fallen, ground: { value: new Color(boss ? carpets[chapter] ?? base : base) }, trim: { value: new Color(accent) }, animate },
    vertexShader: `varying vec2 stitch; varying vec3 p, n;
      void main() {
        stitch = uv; p = position; n = normal;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${moving ? "#define MOVING" : ""}
      ${SHADE}
      ${FALLEN}
      varying vec2 stitch; varying vec3 p, n;
      uniform vec3 ground, trim; uniform float animate; uniform sampler2D uFibre;
      float line(float d, float width) {
        float aa = max(.001, fwidth(d) * .7);
        return 1. - smoothstep(width - aa, width + aa, d);
      }
      void main() {
        vec2 uv = stitch;
        float x = uv.x / ${PATHS.wide}, z = uv.y;
        float edge = abs(uv.x), lane = abs(fract(x) - .5);
        vec4 yarn = texture2D(uFibre, uv * .91);
        vec3 fabric = ground; float seam;
        ${motif}
        fabric *= 1. - .28 * line(seam, .012);
        float guards = line(abs(edge - 7.38), .20);
        fabric = mix(fabric, trim, guards * .79);
        float dashes = line(abs(fract(z * 3.) - .5), .31);
        float thread = max(line(abs(edge - 6.9), .024), line(lane, .007) * .45) * dashes;
        fabric = mix(fabric, trim, .72 * thread);
        fabric *= (.76 + .47 * yarn.b) * (1. - .18 * line(lane, .04)) * (1. - .36 * smoothstep(4., 7.3, edge));
        vec3 w = normalize(n + vec3(yarn.r - .5, 0., yarn.g - .5) * .33);
        vec2 shade = fallen(p);
        vec3 c = fabric * (uKeyColor * shadeSun(w, .19) * (.18 + .45 * shade.x) + shadeFill(p, w) * (.57 + .31 * shade.y));
        c += .075 * trim * guards;
        gl_FragColor = vec4(shadeFinish(mix(c, hazeColor(p), smoothstep(31., 63., distance(cameraPosition, p))), p), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const way = new Mesh(geometry, material);
  const step = (profile.length - 1) * 6;
  way.onBeforeRender = (_renderer, _scene, camera) => {
    const z = -camera.position.z, facing = camera.matrixWorld.elements[10];
    const start = Math.max(0, Math.floor((z + 84 - (facing > .7 ? 8 : 74)) / 1.5));
    const stop = Math.ceil((z + 84 + (facing < -.7 ? 8 : 74)) / 1.5);
    geometry.setDrawRange(start * step, (stop - start) * step);
  };
  return way;
}

export function dome(chapter: Chapter) {
  const night = chapter === "comet" || chapter === "frost" || chapter === "dream" || chapter === "ghost";
  const material = new ShaderMaterial({
    side: BackSide, depthWrite: false, uniforms: { ...look },
    vertexShader: `varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `#define SHADE_FRAGMENT
      ${SHADE}
      varying vec3 ray;
      void main() {
        vec3 d = normalize(ray);
        vec3 c = mix(hazeColor(cameraPosition + d), uSkyHigh, smoothstep(-.03, .31, d.y));
        c = mix(c, uSkyHigh * .72, smoothstep(.02, .42, -d.y));
        ${night ? `
          vec2 p = vec2(atan(d.x, -d.z), d.y) * 28.;
          vec2 cell = floor(p);
          float k = fract(sin(dot(cell, vec2(82.7, 113.5))) * 132.1);
          vec2 q = abs(fract(p) - .2 - .6 * vec2(k, fract(k * 19.)));
          c += vec3(1., .9, .82) * step(.72, k) * (1. - smoothstep(.012, .12, min(q.x, q.y) * 2. + max(q.x, q.y) * .58));
        ` : ""}
        gl_FragColor = vec4(shadeGrade(c) + (shadeGrain(gl_FragCoord.xy) - .5) * .004, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const sky = new Mesh(new BoxGeometry(300, 300, 300), material);
  sky.renderOrder = -10;
  return sky;
}
