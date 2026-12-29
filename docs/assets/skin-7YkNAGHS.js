import{H as e,ut as t}from"./scene-Dqiz1-pm.js";var n=1.35,r=30;function i(e,t,n){e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vStem;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
${t}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vStem;
void main() {`).replace(`shadeWindow(vW);`,`${n} { shadeWindow(vW); shadeWindow(vStem); }`)}function a(r,a,o=!1){let s=r.quality===`low`?``:`vec3 faces = abs((vec4(plain, 0.) * viewMatrix).xyz); vec4 wool = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * 1.05);
        wN = normalize(wN + (vec4(wool.rg - .5, 0., 0.) * viewMatrix).xyz * .8); albedo *= .66 + wool.b * .68;`;return e(new t({map:a.color,normalMap:a.relief,vertexColors:!0}),{kind:`vertex`,rim:.6,near:!0,extra:{name:`standing${s?` wool`:``}${o?` crown`:``}`,change(e){o&&i(e,`#ifdef USE_INSTANCING
vStem = (modelMatrix * instanceMatrix * vec4(0., -2.4, 0., 1.)).xyz;
#endif`,``),e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 aLife; varying float vRelief;
void main() {`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vRelief = aLife.z;
        float gust = sin(uTime * .9 + position.x * .13 - position.z * .17), shiver = sin(uTime * 2.7 + position.x * 1.9 + position.z * 1.3 + position.y);
        transformed.x += aLife.x * (.20 * gust + .05 * shiver + .05); transformed.z += aLife.x * .10 * sin(uTime * 1.1 + position.x * .21); transformed.y += aLife.x * .03 * shiver;
        float wave = uTime * 5.2 - aLife.y * 6.5; transformed.z += aLife.y * .24 * sin(wave); transformed.y += aLife.y * (.05 * sin(wave * .5) - .10 * aLife.y);
        // A rock of the rush dives into the water as soon as he has passed it, so it never fills the lens.
        if (aLife.w > 0.) { float gap = cameraPosition.z - position.z + ((aLife.w * 255. - 1.) / 254. - .5) * 4.; transformed.y -= 8. * (1. - smoothstep(3.3, 5.7, gap)) * step(-12., gap); if (gap < 6.4) vRelief = 2.; }`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vRelief;
void main() {`).replace(`#include <normal_fragment_maps>`,`vec3 plain = normal;
#include <normal_fragment_maps>
normal = normalize(mix(plain, normal, min(vRelief, 1.)));`).replace(`shadeWindow(vW);`,`if (vRelief < 1.01) shadeWindow(vW);`).replace(`//@surface`,`albedo *= ${n}; ${s}
//@surface`)}}})}function o(n,i){return e(new t({map:i.color,normalMap:i.relief}),{kind:`vertex`,rim:1,near:!0,fibre:n.quality===`low`?0:r,extra:{name:`moving`,change(e){e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
vPaint = vec3(0.);
#ifdef USE_BATCHING_COLOR
if (vColor.r > 1.5) { vPaint = vColor.rgb - 2.; vColor = vec4(1.); } else if (abs(aFlag.w * 8. - 4.) > .5) vColor = vec4(1.);
#endif`).replace(`void main() {`,`varying vec3 vPaint;
void main() {`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vPaint;
void main() {`).replace(`//@surface`,`if (vPaint.r + vPaint.g + vPaint.b > 0.) { float red = smoothstep(.25, .6, (albedo.r - max(albedo.g, albedo.b)) / max(albedo.r, .02)); albedo = mix(albedo, vPaint * (.35 + 1.1 * albedo.r), red); }
//@surface`)}}})}var s={pond:{},river:{leaves:[`vec3(.58, .17, .035)`,`vec3(.44, .09, .03)`,`vec3(.40, .34, .05)`]},ocean:{cord:`vec3(.92, .77, .52)`,leaves:[`vec3(.02, .36, .28)`,`vec3(.05, .42, .20)`,`vec3(.02, .30, .32)`],flower:`vec3(.95, .86, .82)`},volcano:{cord:`vec3(.34, .22, .46)`}};function c(n,i,a,o=`pond`){let{cord:c,leaves:l,flower:u}=s[o],d=o!==`pond`,f=`vec3(0.)`;return e(new t({map:i.color,normalMap:i.relief}),{kind:`vertex`,rim:1,near:`hero`,fibre:n.quality===`low`?0:r,extra:{name:`vine ${o}`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 aHang, aMood, aRole; varying float vLit, vRaw, vKey;
void main() {`).replace(`#include <begin_vertex>`,`vec3 transformed = position;
        float open = aRole.w < .5 ? 1. : aRole.w < 1.5 ? aMood.x : 1. - aMood.x;
        if (aRole.w > .5) transformed = aRole.xyz + (transformed - aRole.xyz) * open;
        float down = -transformed.y / ${a.toFixed(3)}, past = max(down - 1., 0.), off = transformed.y + ${a.toFixed(3)}, dent = off / .11, bulge = (abs(off) - .21) / .10;
        float raw = (transformed.y + 2.1) / .3; vRaw = aRole.w < .5 && length(transformed.xz) < .16 ? aMood.w * exp(-raw * raw * raw * raw) : 0.; transformed.xz *= 1. - .6 * aMood.w * exp(-raw * raw * 5.) * step(aRole.w, .5);
        transformed.xz *= 1. + aMood.y * (.26 * exp(-bulge * bulge) - .30 * exp(-dent * dent));
        transformed.xz += aHang.xy * 4. * down * (1. - min(down, 1.)) + aHang.zw * past * 4.6;
        transformed.y += past * past * 3. * length(aHang.zw); vLit = aMood.z; vKey = aMood.w;`),d&&(e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec4 vDye;
void main() {
        float one = fract(aRole.y * 3.7);
        vDye = aRole.w < .1 ? vec4(${c??f}, 0.) : aRole.w < .3 ? vec4(${l?`one < .4 ? ${l[0]} : one < .7 ? ${l[1]} : ${l[2]}`:f}, 0.) : aRole.w < .5 ? vec4(1., .56, .26, 1.) : vec4(${u??f}, -1.);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec4 vDye;
void main() {`).replace(`//@surface`,`if (vDye.x > 0.) { float most = max(albedo.r, max(albedo.g, albedo.b)); albedo = vDye.w > .5 ? vDye.rgb : vDye.w < -.5 ? mix(albedo, vDye.rgb * min(most * 1.25, 1.1), smoothstep(.1, .3, albedo.r - albedo.g) * smoothstep(.02, .1, albedo.b)) : vDye.rgb * clamp(.35 + most * 1.5, .4, 1.35); }
//@surface`).replace(`//@done`,`if (vDye.w > .5) outgoingLight = mix(outgoingLight, vDye.rgb * (1. + .8 * face * face), .8);
//@done`)),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vLit, vRaw, vKey;
void main() {`).replace(`//@surface`,`if (vKey > .5) { float lum = max(albedo.r, max(albedo.g, albedo.b)); albedo = vec3(1., .50, .04) * clamp(.45 + lum * 1.3, .5, 1.3); }
        albedo = mix(albedo, vec3(1., .86, .62), smoothstep(.25, .6, vRaw));
//@surface`).replace(`//@done`,`outgoingLight += albedo * (vec3(1., .92, .55) * vLit + vKey * .35);
//@done`)}}})}function l(n,a){return e(new t({map:a.color,normalMap:a.relief}),{kind:`vertex`,rim:.8,near:!0,fibre:n.quality===`low`?0:r*.7,extra:{name:`wood`,change(e){i(e,`#ifdef USE_BATCHING
vStem = (modelMatrix * batchingMatrix * vec4(0., 2.4, 0., 1.)).xyz;
#endif`,`if (vSolid < .5)`),e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec2 aBite; varying float vBark, vSolid;
void main() {`).replace(`#include <color_vertex>`,`#include <color_vertex>
        float bitten = 0.; vSolid = 0.;
        #ifdef USE_BATCHING_COLOR
          bitten = vColor.r; vSolid = vColor.g; vColor = vec4(1.);
        #endif`).replace(`#include <begin_vertex>`,`vec3 transformed = position;
        // Bite after bite: each side of the trunk has its own moment. Until then the bare wood is covered with bark.
        float side = mod(floor(atan(position.z, position.x) * 1.90986 + .5), 12.), late = fract(sin(side * 12.99 + 1.) * 437.58) * .55, got = smoothstep(late, late + .45, bitten);
        transformed.xz *= 1. - got * .76 * pow(aBite.x, .75); vBark = aBite.y * (1. - got);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vBark, vSolid;
void main() {`).replace(`//@surface`,`albedo *= mix(vec3(1.), vec3(.40, .22, .13), vBark);
//@surface`)}}})}export{l as a,c as i,o as n,a as r,n as t};