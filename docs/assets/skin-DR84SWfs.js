import{J as e,yt as t}from"./scene-CdcqS-tT.js";var n=1.35,r=30;function i(e,t,n){e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vStem;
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
//@surface`)}}})}var o=1.25;function s(n,i,a=!1){return e(new t({map:i.color,normalMap:i.relief}),{kind:`vertex`,rim:1,near:!0,fibre:n.quality===`low`?0:r,extra:{name:a?`moving bird`:`moving`,change(e){e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
vPaint = vec3(0.);
#ifdef USE_BATCHING_COLOR
if (vColor.r > 1.5) { vPaint = vColor.rgb - 2.; vColor = vec4(1.); } else if (abs(aFlag.w * 8. - 4.) > .5) vColor = vec4(1.);
#endif`).replace(`void main() {`,`varying vec3 vPaint;
void main() {`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vPaint;
void main() {`).replace(`//@surface`,`if (vPaint.r + vPaint.g + vPaint.b > 0.) { float red = smoothstep(.25, .6, (albedo.r - max(albedo.g, albedo.b)) / max(albedo.r, .02)); albedo = mix(albedo, vPaint * (.35 + 1.1 * albedo.r), red); }
//@surface`),a&&(e.vertexShader=e.vertexShader.replace(`void main() {`,`varying float vBird;
void main() {`).replace(`#include <color_vertex>`,`#include <color_vertex>
vBird = 0.;
#ifdef USE_BATCHING_COLOR
vec3 dye_ = getBatchingColor(getIndirectIndex(gl_DrawID)).rgb; vBird = dye_.r > 1.1 && dye_.r < 1.5 ? 1. : 0.; if (vBird > .5) vColor = vec4(1.);
#endif`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vBird;
void main() {`).replace(`//@surface`,`if (vBird > .5) { float pale_ = smoothstep(.35, .6, min(albedo.r, albedo.b)); vec3 up_ = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); albedo = mix(albedo, vec3(.075, .11, .24), pale_ * smoothstep(-.1, .45, up_.y)); }
//@surface`).replace(`//@done`,`float edge_ = mix(.74, .42, smoothstep(5., 13., length(vViewPosition)));
if (vBird > .5) outgoingLight = mix(outgoingLight, vec3(.012, .012, .045), smoothstep(edge_, edge_ + .26, 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)))) * (1. - vFlag.z));
//@done`))}}})}var c={bloom:{cord:`vec3(.05, .32, .09)`,flower:`vec3(1., .16, .32)`,hem:`vec3(.009, .036, .01)`},silk:{cord:`vec3(.29, .115, .047)`,charm:`vec3(.95, .51, .08)`,hem:`vec3(.034, .008, .021)`},lantern:{cord:`vec3(.035, .34, .29)`,charm:`vec3(1., .23, .098)`,hem:`vec3(.008, .026, .04)`},ember:{cord:`vec3(.13, .45, .28)`,charm:`vec3(1., .72, .38)`,hem:`vec3(.012, .032, .021)`},honey:{cord:`vec3(.36, .05, .12)`,charm:`vec3(1., .56, .15)`,hem:`vec3(.033, .007, .023)`},frost:{cord:`vec3(.145, .15, .52)`,charm:`vec3(.41, .92, 1.)`,hem:`vec3(.016, .012, .056)`},comet:{cord:`vec3(.04, .36, .49)`,charm:`vec3(1., .74, .24)`,hem:`vec3(.009, .014, .045)`},dino:{cord:`vec3(.06, .31, .15)`,charm:`vec3(.91, .76, .49)`,hem:`vec3(.013, .025, .009)`},pirate:{cord:`vec3(.43, .18, .08)`,charm:`vec3(1., .64, .07)`,hem:`vec3(.031, .009, .012)`},egypt:{cord:`vec3(.03, .23, .41)`,charm:`vec3(1., .6, .07)`,hem:`vec3(.01, .021, .04)`},candy:{cord:`vec3(.53, .04, .21)`,charm:`vec3(.33, 1., .82)`,hem:`vec3(.032, .008, .023)`},storm:{cord:`vec3(.14, .21, .58)`,charm:`vec3(1., .86, .21)`,hem:`vec3(.014, .023, .05)`},robot:{cord:`vec3(.47, .12, .04)`,charm:`vec3(.19, .95, .84)`,hem:`vec3(.023, .01, .021)`},ghost:{cord:`vec3(.38, .16, .57)`,charm:`vec3(1., .68, .26)`,hem:`vec3(.018, .011, .038)`},whale:{cord:`vec3(.026, .37, .23)`,charm:`vec3(1., .24, .21)`,hem:`vec3(.007, .019, .036)`},turbo:{cord:`vec3(.46, .04, .04)`,charm:`vec3(.98, .96, .91)`,hem:`vec3(.025, .007, .02)`},dream:{cord:`vec3(.31, .14, .52)`,charm:`vec3(1., .86, .34)`,hem:`vec3(.025, .013, .04)`},pond:{hem:`vec3(.006, .035, .012)`},river:{leaves:[`vec3(.58, .17, .035)`,`vec3(.44, .09, .03)`,`vec3(.40, .34, .05)`],hem:`vec3(.012, .03, .006)`},ocean:{cord:`vec3(.03, .30, .14)`,leaves:[`vec3(.02, .36, .28)`,`vec3(.05, .42, .20)`,`vec3(.02, .30, .32)`],flower:`vec3(1., .27, .20)`,hem:`vec3(.002, .022, .022)`,glow:`vec3(.10, .62, .34)`},volcano:{cord:`vec3(1., .50, .09)`,hem:`vec3(.022, .004, .035)`}},l=.36,u=.083;function d(n,i,a,o=`pond`){let{cord:s,leaves:d,flower:f,hem:p,glow:m,charm:h}=c[o],g=o!==`pond`,_=`vec3(0.)`;return e(new t({map:i.color,normalMap:i.relief}),{kind:`vertex`,rim:1,near:`hero`,fibre:n.quality===`low`?0:r,extra:{name:`vine ${o}`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 aHang, aMood, aRole; varying float vLit, vRaw, vKey; varying vec3 vCane;
void main() {`).replace(`#include <begin_vertex>`,`vec3 transformed = position;
        float open = aRole.w < .5 ? 1. : aRole.w < 1.5 ? aMood.x : 1. - aMood.x;
        if (aRole.w > .5) transformed = aRole.xyz + (transformed - aRole.xyz) * open;
        float down = -transformed.y / ${a.toFixed(3)}, past = max(down - 1., 0.), off = transformed.y + ${a.toFixed(3)}, dent = off / .11, bulge = (abs(off) - .21) / .10;
        float raw = (transformed.y + 2.1) / .3; vRaw = aRole.w < .5 && length(transformed.xz) < .16 ? aMood.w * exp(-raw * raw * raw * raw) : 0.; transformed.xz *= 1. - .6 * aMood.w * exp(-raw * raw * 5.) * step(aRole.w, .5);
        transformed.xz *= 1. + aMood.y * (.26 * exp(-bulge * bulge) - .30 * exp(-dent * dent));
        transformed.xz += aHang.xy * 4. * down * (1. - min(down, 1.)) + aHang.zw * past * 4.6;
        transformed.y += past * past * 3. * length(aHang.zw);
        ${h||o===`bloom`?`transformed.y += past * 3.74 * aMood.y;`:``}
        vLit = aMood.z; vKey = aMood.w; vCane = position; if (vKey > .5 && aRole.w > .1) transformed = vec3(0.);`),g&&(e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec4 vDye;
void main() {
        float one = fract(aRole.y * 3.7);
        vDye = aRole.w < .1 ? vec4(${s??_}, 0.) : aRole.w < .3 ? vec4(${d?`one < .4 ? ${d[0]} : one < .7 ? ${d[1]} : ${d[2]}`:_}, 0.) : aRole.w < .5 ? vec4(aRole.w > .42 ? vec3(.58, .13, .13) : ${h??`vec3(1., .56, .26)`}, 1.) : vec4(${f??_}, -1.);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec4 vDye;
void main() {`).replace(`//@surface`,`if (vDye.x > 0.) { float most = max(albedo.r, max(albedo.g, albedo.b)); albedo = vDye.w > .5 ? vDye.rgb : vDye.w < -.5 ? mix(albedo, vDye.rgb * min(most * 1.25, 1.1), smoothstep(.1, .3, albedo.r - albedo.g) * smoothstep(.02, .1, albedo.b)) : vDye.rgb * clamp(.35 + most * 1.5, .4, 1.35); }
//@surface`).replace(`//@done`,`if (vDye.w > .5) outgoingLight = mix(outgoingLight, vDye.rgb * (1. + .8 * face * face), ${h?`.17`:`.8`});
//@done`)),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vLit, vRaw, vKey; varying vec3 vCane;
void main() {`).replace(`//@surface`,`if (vKey > .5) { float lum = max(albedo.r, max(albedo.g, albedo.b)); float turn = abs(fract(vCane.y * .8 + atan(vCane.z, vCane.x) * .15915) - .5) * 2.; albedo = mix(vec3(.80, .02, .04), vec3(1., .94, .88), smoothstep(.44, .56, turn)) * clamp(.45 + lum * 1.3, .6, 1.25); }
        albedo = mix(albedo, vec3(1., .86, .62), smoothstep(.25, .6, vRaw));
//@surface`).replace(`//@done`,`outgoingLight += albedo * (vec3(1., .92, .55) * vLit + vKey * .35);
//@done`),function(e,t,n){e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vHem;
void main() {`).replace(`#include <project_vertex>`,`vec3 round_ = vec3(position.x, 0., position.z); bool cord_ = aRole.w < .1; if (cord_) transformed += round_ * ${l};
        #include <project_vertex>
        // Around the cord: 0 where it looks at the lens, 1 and -1 at its two edges.
        mat4 hang_ = modelViewMatrix * instanceMatrix; vec3 along_ = normalize((hang_ * vec4(0., 1., 0., 0.)).xyz), beside_ = normalize(cross(along_, -mvPosition.xyz));
        vHem = vec2(dot(normalize((hang_ * vec4(round_, 0.)).xyz + 1e-5), beside_) * length(round_) / ${u}, cord_ ? 1. : 0.);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec2 vHem;
void main() {`).replace(`//@done`,`if (vHem.y > .5) {${n?` outgoingLight += ${n} * (.35 + 1.1 * max(albedo.g, albedo.r)) * (1. - smoothstep(.46, 1.2, uKeyColor.r));`:``}
          float wide = smoothstep(9., 24., distance(vW, cameraPosition)), at_ = abs(vHem.x); outgoingLight = mix(outgoingLight, ${t} + outgoingLight * .04, smoothstep(.62 - .14 * wide, .74 - .12 * wide, at_)); }
//@done`)}(e,p,m)}}})}function f(n,a){return e(new t({map:a.color,normalMap:a.relief}),{kind:`vertex`,rim:.8,near:!0,fibre:n.quality===`low`?0:r*.7,extra:{name:`wood`,change(e){i(e,`#ifdef USE_BATCHING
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
//@surface`)}}})}export{d as a,a as i,n,f as o,s as r,o as t};