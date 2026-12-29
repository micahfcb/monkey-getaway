import{$ as e,G as t,Q as n,R as r,V as i,bt as a,c,ct as s,et as o,ht as u,l,nt as d,q as f}from"./scene-BvsA6n22.js";import{q as p,z}from"./index-a6mL2OWv.js";import{n as h,t as g}from"./loom-56OpIHx6.js";var _=0xeaa544,v=0xffe7b3,y=7749707,b=Math.PI*2,x=[0xf6758d,0xffca61,0xc098ff,0xff9580,0xffefd1];function S(e,t,n){for(let r=0;r<n;r++)e.local([0,0,0],[0,.09*Math.sin(r*5),r*b/n],()=>e.pillow(t,[0,1.53,0],[.96,1.67,.42],.21,.42));e.pillow(0xcf6940,[0,0,.29],[1.32,1.32,.38]),e.pillow(0xffb240,[0,0,.49],[1.11,1.11,.56]);for(let t=0;t<6;++t){let n=t*b/6;e.rod(v,[.65*Math.cos(n),.65*Math.sin(n),.73],[.68*Math.cos(n),.68*Math.sin(n),1],.12,.07,5)}}var C=(e,t,n)=>{let r=n===2?4:6.4+2.2*e.random(),i=x[(n+e.stage-1)%x.length];e.vessel(9390904,[t*2,0,0],[[-13,3.1],[-4,2.1],[-2,3.4],[-1.7,6.1],[-.4,6.9],[0,6.6]]);for(let n=-1;n<=1;n++){let r=t*(n===0?1.4:2.2);e.pillow(n===0?4823653:6598773,[r,-.23,n*4.4],[5.9,1.75,4.4]),e.pillow(n===0?9288798:0x9bc95b,[r-t*2,.79,n*4.26],[3.2,1.04,2.57])}let a=-t*.87;e.rod(4360278,[1.4*t,.8,-.6],[a,r,0],.53,.34,9);for(let t of[-1,1])e.local([t*1.38,r*.52,.16],[.4,0,-.83*t],()=>{e.pillow(8108102,[0,0,0],[1.04,2.7,.48],-.32,.69),e.rod(0xd1d86e,[0,-1.8,.37],[0,1.8,.41],.082,.032)});if(n===2){e.pillow(0xffc26a,[a,r+1.83,0],[1.58,2.49,1.58]);for(let t=0;t<5;t++)e.local([a,r,0],[0,t*b/5,0],()=>e.pillow(t%2?i:0xff8964,[0,1.81,1.35],[1.65,2.69,.94],-.32,-.5))}else if(n===3)for(let n of[-1,1]){let a=r+n*1.3;e.rod(4622425,[0,r*.62,0],[n*1.74,a,0],.24),e.local([n*1.74,a,0],[-.23,-.42*t,.28*n],()=>S(e,n===1?i:v,6),[.69,.69,.69])}else e.local([a,r,0],[-.16,-t*.46,e.random()-.5],()=>S(e,i,e.stage===2?5:7));for(let r=0;r<3;r++){let i=3.5+r*1.17;e.pillow(x[(n+r+e.stage)%x.length],[-t*(2.3-r*.73),2,i],[.71,1+r*.3,.7],.23)}e.pillow(4097641,[11*t,2.5,-5],[8.4,n===0?9:5,9])};function w(e,t,n){e.move(n,()=>{e.ring(t,[0,0,0],3,.58);for(let n=0;n<12;n++){let r=b*n/12,i=Math.cos(r),a=Math.sin(r);e.rod(t,[3*i,3*a,0],[4.2*i,4.2*a,0],.59,.43,5),e.rod(t,[4*i,4*a,0],[4.24*i,4.24*a,0],.46,0,5),n%2||e.rod(t,[0,0,0],[3*i,3*a,0],.22,.38)}e.pillow(t,[0,0,0],[1,1,.83]),e.pillow(y,[0,0,.65],[.48,.48,.31])})}var T=(e,t,n)=>{let r=[6702455,4018562,7621228,3761785,6437990][e.stage-1],i=e.stage%2?_:0xeb9360;e.block(r,[8*t,5,0],[1.3,28,20]),e.block(3745621,[3*t,6,6],[2.7,27,3],.62),e.block(7489379,[2*t,1,6],[4.3,2,4],.37),e.pad(i,[3*t,2,6],2.17,.63),e.rod(i,[2*t,1,6],[2*t,18,6],.53),e.local([-t,5.3,-.24],[0,-t*.26,0],()=>{n===2?(e.rod(y,[0,2,0],[0,12,0],.27),e.vessel(i,[0,0,0],[[-2.36,0,y],[-2.38,3.94],[-1.85,3.89],[-1.21,2.86],[1.73,2.29],[2.81,1.56],[3.19,0]],18),e.pillow(0xa14543,[0,-2.41,0],[.93,1.22,.94]),e.pad(v,[0,1.48,0],2.37,.38,16)):n===0?function(e,t){e.local([0,0,0],[Math.PI/2,0,0],()=>{e.pad(5516890,[0,0,0],4.56,1.16,24),e.pad(v,[0,.5,0],4,.52,24)}),e.ring(_,[0,0,.7],4.16,.36,28);for(let t=0;t<12;t++){let n=t*b/12,r=Math.cos(n),i=Math.sin(n);e.rod(y,[r*(t%3?3:2.72),i*(t%3?3:2.72),.79],[r*3.55,i*3.55,.79],t%3?.102:.17)}e.rod(5583209,[0,0,.9],[2*Math.sin(t),2*Math.cos(t),.9],.24,.14),e.move(-.46,()=>e.rod(4403559,[0,-.6,1.16],[0,2.89,1.16],.17,.09)),e.pillow(_,[0,0,1.3],[.51,.51,.32])}(e,e.stage):(w(e,i,t*.32),n===3&&e.local([3.36,4.29,0],[0,0,.22],()=>w(e,7324608,-t*.75),[.44,.44,.44]),e.local([1.1,-5.7,0],[0,0,.22],()=>w(e,0xcb6b56,-t*.6),[.56,.56,.56]))});for(let t of[-1,1])e.rod(0xd4934a,[0,17,t*5.4],[0,1.8,t*5.4],.07),e.pillow(h(0xe6aa4a),[0,t+2.3,t*5.4],[.67,1.24,.67]);e.block(3746911,[0,14,0],[36,1.6,2])};function E(e,t,n,r,i){e.vessel(h(t),[n,r,i],[[-1,.43],[-.9,.74],[-.33,.94],[.33,.94],[.9,.74],[1,.43]],10),e.rod(y,[n,r-1.14,i],[n,r-.86,i],.58),e.rod(_,[n,r+.87,i],[n,r+1.14,i],.56),e.rod(0xe07450,[n,r-1.08,i],[n,r-1.79,i],.08,.21)}var D=(e,t,n)=>{let r=[0xc6547a,4171955,0xa675cb,5335226,0xf69571][e.stage-1];for(let n=0;n<4;n++)e.pillow(n===1?0xfecacc:0xffe3db,[t*(n%2?0:-1),-2.6+e.random(),n*4-6],[4.9,2.3+e.random(),4.7]);if(n===2){e.pad(v,[0,1,0],4.51,1.03,16),e.vessel(r,[0,0,0],[[5.77,0],[5.89,4.8],[6.57,5],[9.7,.36]],16);for(let t=0;t<8;t++){let n=b*t/8,i=3.68*Math.cos(n),a=3.68*Math.sin(n);e.rod(_,[i,1,a],[i,6,a],.118),e.pillow(t%2?0xffaca2:r,[i,2.8,a],[.96,.56,1.04]),e.rod(v,[i*1.28,6.64,a*1.28],[0,9.88,0],.39,.11)}e.pillow(_,[0,9.79,0],[.72,.72,.72])}else if(n===0){for(let t of[-1,1])e.rod(_,[0,5.4,0],[t*2.66,0,0],.21,.41);e.local([0,5.4,.35],[0,0,0],()=>e.move(t*.14,()=>{e.ring(r,[0,0,0],4.31,.37,24),e.ring(v,[0,0,.29],4.31,.13,24),e.pillow(_,[0,0,.23],[1,1,.6]);for(let t=0;t<8;t++){let n=t*b/8,r=4.34*Math.cos(n),i=4.34*Math.sin(n);e.rod(v,[0,0,0],[r,i,0],.12),e.pillow(h(t%2?0xff9781:0xffce63),[r,i,.39],[.7,.7,.59])}}))}else e.local([0,5.85,0],[0,0,.12*t],()=>e.move(2.84,()=>{e.vessel(r,[0,0,0],[[-3.5,1.05],[-1.2,2.95],[.6,3.48],[2.28,3.08],[3.34,1.75],[3.68,0]],24);for(let t=0;t<7;t++)e.local([0,0,0],[0,t*b/7,0],()=>{e.pillow(t%2?0xffb56a:v,[0,.36,2.08],[1.06,3.37,1.48],.28)});e.pad(_,[0,-3.29,0],1.11,.51);for(let t of[-1,1])e.rod(y,[t,-3,0],[t*.65,-4.7,0],.067);e.pad(0xba7140,[0,-4.78,0],1.05,1.2)}));if(n===3)for(let t=0;t<3;++t)e.local([2-t*2,6.6+t*1.42,-5],[0,0,.17],()=>e.move(2.92,()=>E(e,0xffb853,0,0,0)));e.local([-t*3.95,4+e.random()*3,5.48],[0,0,0],()=>e.move(3.2,()=>E(e,0xff8952,0,0,0))),e.pillow(0xf1b1c3,[10*t,0,5],[7,2.4+e.random()*4,9])},O=0xffebcb,k=0xf6b757,A=7419973,j=Math.PI*2;function M(e,t,n,r){e.pad(0xc67a42,[0,r,0],t,3.7,16),e.pad(O,[0,r,0],t+.12,.51,16),e.pad(n,[0,r+1.6,0],t+.16,.86,16);for(let i=0;i<9;i++){let a=j*i/9;e.pillow(n,[t*Math.cos(a),r+1.52,t*Math.sin(a)],[.48,.74+e.random()*.56,.48],.27)}}var N=(e,t,n)=>{let r=[0xffc3a2,0xf192ae,8768684,0xf3d992,0x9b5145][e.stage-1];if(e.block(0xb06345,[t*3,-2.6,0],[16,5,18],.7),e.block(9978954,[6*t,6,0],[1,24,19]),e.block(0xf59c63,[4*t,9.27,0],[4,.56,18]),n===3){e.vessel(0xae4647,[0,0,0],[[0,2.91],[3.82,4.1],[4,3.7]],30,(e,t,n,r)=>[Math.cos(e)*(t+r%2*.34),n,Math.sin(e)*(t+r%2*.34)]);for(let t=0;t<4;++t)e.pillow(t%2?O:r,[t*.24,4.19+t*1.4,0],[4.29-.96*t,1.41,4.29-.96*t]);e.pillow(0xdc4159,[1.29,9.94,0],[1.08,1.16,1.1])}else n%2==0?e.local([0,0,0],[0,-.8*t,0],()=>{e.block(0xb95946,[0,3.78,0],[10.8,8.1,5.8],1.05),e.block(O,[0,7.66,0],[11.29,.92,6.26],.51),e.block(A,[0,3.28,2.88],[9.3,5,.85],.48),e.block(h(0xed6932),[0,3.31,3.28],[8.2,3.7,.38],.39);for(let t=-1;t<=1;t++)e.pillow(0xd8863c,[t*2.42,2.71,3.43],[1.22,.84,.64]),e.rod(O,[t*2.42-.24,3.34,3.79],[t*2.42+.26,2.75,4],.11),e.pillow(k,[t*2.12,6.48,2.9],[.51,.51,.44]);if(e.block(7160130,[0,2.18,3.69],[7.9,.27,1]),n===2)for(let t=0;t<3;++t)e.local([-2.36+t*1.74,9,0],[Math.PI/2,0,0],()=>e.pad(r,[0,0,0],1.64,1.1));e.block(0xbd7650,[2.84,10,0],[2.86,5.8,3.08],.33),e.block(O,[2.84,12,0],[3.5,1.7,3.76],.44)}):(M(e,4.34,r,1.69),M(e,3.01,O,5.21),e.pillow(0xcc3858,[0,7.81,0],[1.4,1.38,1.4],-.1),e.rod(A,[0,8.88,0],[.72,10,0],.16));e.local([-3.91*t,2.5,5.9],[1.12,-t*.63,.36],()=>{e.pad(0xd7954b,[0,0,0],2.5,.86,14);for(let t=0;t<6;t++)e.pillow(A,[1.6*Math.cos(t),.39,1.54*Math.sin(t)],[.3,.19,.36])})},P=(e,t,n)=>{let r=[0xd05160,5275591,0x9957a5,0xbc743a,0xe9536c][e.stage-1];if(e.block(4664661,[t*6,4,0],[1.5,25,19]),e.block(0x9a5548,[t*2,-1.6,0],[15,3.3,19]),n===3){let n=[0xcb6866,0xef9a4e,k,8505220,5946820,6916285,0xa57fbd];e.local([0,1,0],[0,-.68*t,.08],()=>{for(let t of[-3,3])e.rod(7812659,[t,0,0],[t,8.24,0],.23);n.forEach((t,n)=>{e.block(t,[0,n*1.23,.43],[10.56-.63*n,1.07,1.13],.29);for(let t of[-2.84,2.84])e.pillow(O,[t,n*1.23,1],[.19,.19,.17])})})}else if(n%2){for(let n=-3;n<=3;++n){let r=10.6-(n+3)*.96;e.vessel(n%2?k:0xc57648,[t*n*1.18,0,n*.8],[[0,.55],[r-1.68,.55],[r-.44,.67],[r-.24,.95],[r,.97],[r,.72],[r-1.19,.39,A]],10),e.block(A,[t*n*1.18,r-2,n*.8+.53],[.56,.92,.16])}for(let n=0;n<8;++n)e.block(O,[-t*3.21,1.18,n*1.05-3],[4.35,1.74,1]),n%4!=0&&e.block(3419218,[-t*2.67,2,n*1.05-3.48],[2.6,.7,.46])}else{e.pad(r,[0,2.7,0],4.2,5.32,20);for(let t of[.46,4.9])e.pad(k,[0,t,0],4.44,.66,20);e.pad(O,[0,5.23,0],4.06,.44,18);for(let t=0;t<16;t++){let n=t*j/16,r=(t+(t%2?1:-1))*j/16;e.rod(O,[4.42*Math.cos(n),.43,4.42*Math.sin(n)],[4.42*Math.cos(r),4.92,4.42*Math.sin(r)],.13)}for(let t of[-1,1])e.rod(k,[t*3.4,10,0],[t,6.22,0],.2),e.pillow(O,[t,6.22,0],[.8,.86,.8])}n===2&&(e.rod(O,[t*4,0,5],[t*4,8,5],.13),e.vessel(k,[t*4,8,5],[[0,0],[0,2.72],[.36,1.44],[.78,.31],[.86,0]],16)),e.local([-3.2*t,4.36+2*e.random(),4.93],[0,-.24*t,-.34],()=>e.move(3.64,()=>function(e,t){e.pillow(t,[-.49,-.89,0],[.76,.54,.29]),e.rod(t,[0,-.93,0],[0,1.33,0],.18),e.rod(t,[0,1.08,0],[1.04,.74,0],.27,.43)}(e,h(0xf6ae55))))};function F(e,t,n,r,i,a,c,s){e.local([n,r,i],[0,.15,a],()=>{e.vessel(t,[0,0,0],[[-.3,s*.68],[c*.29,s],[c*.76,s*.94],[c*.8,s*.91,0xadf4ff],[c,.13,0xfffcf4],[c,0]],6),e.rod(h(9227469),[s*.4,c*.28,s*.87],[s*.44,c*.74,s*.8],.046,.094,4)})}var I=(e,t,n)=>{let r=[5629679,0xada0f7,8444844,7246572,0xe27bcd][e.stage-1];e.pillow(4347797,[7*t,4,0],[7,15,16]),e.pillow(8492746,[0,-2.37,0],[5.6,4.75,10]),e.pillow(0xd8efff,[0,.43,0],[5.8,2,9]),e.pillow(4671622,[t*2,19,2],[19,6.3,17]);for(let n=0;n<6;n++){let i=e.random();F(e,n%3==0?3710149:r,(i-.5)*3,.5,2.26*n-6,(i-.51)*.83,6.85+4.4*e.random(),1+1.19*i),F(e,n%3?7717084:8680890,-t*3.35,.15,2.54*n-6,(e.random()-.5)*.88,2.36+e.random()*2.3,.77)}for(let n=0;n<4;n++)F(e,6327481,-t*(n*2.44+1),14.2,4*n-5,Math.PI+.21*t,n<2?6.8:3.46,1.21);n>1&&e.local([-2.85*t,6.47,1.83],[0,-t*.56,.15],()=>{e.ring(r,[0,0,0],2.71,.74,12);for(let t=0;t<8;++t){let n=j*t/8;F(e,0xdfffff,-Math.sin(n)*2.36,Math.cos(n)*2.36,0,n+Math.PI,1.31,.54)}}),e.local([-4.9*t,3+n,4],[0,0,.14],()=>e.move(3.23,()=>{for(let t=0;t<6;t++){let n=t*j/6;e.rod(h(0xe2ffff),[0,0,0],[.93*Math.cos(n),.93*Math.sin(n),0],.13,.04)}}))},L=(e,t,n)=>{let r=[5613771,0xd26b8c,8485068,5288347,9067950][e.stage-1];n===3?e.local([0,4.1,0],[0,-.81*t,.22],()=>e.move(2.84,()=>{e.block(r,[0,0,0],[11,4.27,4.18],.77),e.block(k,[0,2.21,0],[11.34,.76,4.86],.42);for(let t of[-3.4,0,3.4])e.ring(O,[t,.37,2.11],1.19,.21),e.pillow(h(9229276),[t,.37,2.09],[1.13,1.13,.28]);for(let t of[-3.56,3.56])e.ring(7689605,[t,-2,1.43],1.23,.42)})):n%2?e.local([0,2+1.6*e.random(),0],[0,-.39*t,.13*t],()=>e.move(2.74,()=>function(e,t){e.block(3352402,[0,1,0],[4.7,.85,9.8]),e.block(t,[0,3.26,-2.8],[4.3,5.1,3.43],.54),e.block(O,[0,5.48,-2.8],[5.14,.79,4.33],.32);for(let t of[-1,1]){e.block(h(0xf9b067),[t*2.15,3.96,-2.8],[.34,1.86,2.15]);for(let n=0;n<3;n++)e.local([2.11*t,.51,n*3-3],[0,Math.PI/2,0],()=>{e.ring(0xcb5270,[0,0,0],.88,.33,10),e.rod(k,[0,0,-.51],[0,0,.46],.4)})}e.local([0,2.79,1.52],[Math.PI/2,0,0],()=>{e.pad(t,[0,0,0],1.88,5.46,16),e.pad(k,[0,2.64,0],1.7,.64),e.pad(h(0xffe59c),[0,2.93,0],.87,.79)}),e.rod(5388392,[0,4.1,2],[0,6.34,2],.55,1.04),e.pad(k,[0,6.3,2],1.19,.55);for(let t=0;t<3;t++)e.pillow(0xa8b0ef,[0,t*.96+7.43,2-t*1.32],[.79+t*.33,.79+t*.3,.9+t*.4])}(e,r))):e.local([1.5*t,5.42,0],[.16,0,e.random()*.7-.46],()=>{e.vessel(r,[0,0,0],[[-4.3,0],[-3.6,2.37],[-2.73,3.31],[-1.44,4.06,0xc492f1],[-1.16,4.14,0xffb687],[.3,4.3,0xf2947e],[.63,4.26],[1.2,4.14],[2.8,3.25],[3.9,1.81],[4.3,0]],20),e.local([0,0,0],[1.26,0,0],()=>{e.ring(h(0xefac65),[0,0,0],6.11,.35,32),e.ring(0x98b7fd,[0,0,0],6.97,.15,32)})}),n===2&&e.local([-3.89*t,8.16,3.18],[0,0,0],()=>e.move(2.89,()=>{e.pillow(0xe0d9d4,[0,0,0],[1.97,1.97,1.97]);for(let t of[-1,1])e.pillow(0xa293ab,[t*.84,t*.74,1.55],[.46,.48,.14])}));for(let n=0;n<3;n++){let r=(e.random()-.64)*12*t;e.local([r,1.38+e.random()*11,4.16+n*.69],[0,0,0],()=>{e.move(.17*t,()=>e.vessel(h(0xecc587),[0,0,0],[[-.22,0],[0,.63],[.22,0]],10,(e,t,n,r)=>[Math.cos(e)*t*(r%2?.5:1),Math.sin(e)*t*(r%2?.5:1),-n]))})}},R=Math.PI*2,m=h(0xffc85f);function B(e,n=!1){return new a({uniforms:{...f,animate:e},vertexShader:`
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
      }`,fragmentShader:`#define SHADE_FRAGMENT
      ${t}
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
        float air = ${n?`.48`:`mix(hazeAt(p) * .63, 1., fade)`};
        gl_FragColor = vec4(shadeGrade(mix(c, hazeColor(p), air)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var V={bloom:[6463579,0xd6e78c,`
    // Leaves in pairs, with a ridge down the centre.
    vec2 leaf = vec2(fract(x + .5) - .5, fract(z / 3.) - .5);
    float petal = length(vec2((abs(leaf.x) - .17 + .44 * leaf.y) * 1.8, leaf.y));
    float vein = abs(abs(leaf.x) - .17 + .44 * leaf.y);
    fabric *= .92 + .18 * smoothstep(.23, .3, petal) - .12 * line(vein, .014) * line(petal, .24);
    seam = abs(fract(z / 6. + .17 * abs(leaf.x)) - .5);
  `],silk:[5395849,0xf3ad57,`
    // Hour marks inlaid in the carpet.
    float arc = length(vec2(fract(x + .5) - .5, fract(z / 2.7) - .5));
    fabric *= .87 + .25 * line(abs(arc - .31), .017);
    fabric = mix(fabric, trim, .42 * line(abs(fract(z / .6) - .5), .1) * step(5.9, abs(uv.x)));
    seam = abs(fract(z / 5.4) - .5);
  `],lantern:[9855915,0xffb779,`
    vec2 silk = vec2(x * .5 + z / 5., x * .5 - z / 5.);
    vec2 panels = abs(fract(silk) - .5);
    seam = min(panels.x, panels.y);
    fabric *= .86 + .24 * sin(silk.x * 3.14159) * sin(silk.y * 3.14159);
  `],ember:[9328203,0xffbc7f,`
    // A belt of soft slats with an icing zigzag along both edges.
    float run = z + animate * 1.2;
    seam = abs(fract(run / 1.5) - .5);
    fabric *= .83 + .22 * smoothstep(.0, .18, seam);
    fabric = mix(fabric, trim, .66 * line(abs(abs(uv.x) - 6.25 - .18 * sin(run * 3.)), .04));
  `],honey:[3706502,0xf8d497,`
    // Five lines of music, well away from the five paths above.
    float stave = abs(uv.x) - 6.06;
    fabric = mix(fabric, trim, .28 * line(abs(fract(stave * 5.) - .5), .09) * line(abs(stave), .46));
    seam = abs(fract(z / 2.4) - .5);
    fabric *= .84 + .22 * fract(floor(z / 2.4 + .5) * .387);
  `],frost:[7384519,0xd8fdfd,`
    vec2 facet = vec2(x + z * .32, x - z * .32);
    vec2 prism = fract(facet);
    fabric *= .84 + .19 * prism.x + .12 * prism.y;
    seam = abs(fract(facet.x * .5) - .5);
    fabric += vec3(.04, .07, .12) * line(abs(prism.y - .5), .025);
  `],comet:[3423603,8906229,`
    // Sleepers and two narrow silver rails for each train.
    seam = abs(fract(z / 1.65) - .5);
    float rail = abs(abs(fract(x + .5) - .5) - .28);
    fabric *= .63 + .53 * line(seam, .28);
    fabric = mix(fabric, trim, .20 * line(rail, .033));
  `]},H={bloom:[C,5274434,0xc9de7f],silk:[T,8935499,0xedb44f],lantern:[D,9911648,0xffcc85],ember:[N,0xba7150,0xffe9c3],honey:[P,6436424,0xefbd64],frost:[I,7706062,0xc9fafa],comet:[L,6509702,9361663]};async function U(_,v,y,b){let[x,S,C]=H[_],w=v.boss?5:Number(v.id.slice(-1)),T=new s,E={value:0},D=v.goal.z;T.name=_;let O=new g(_,w,y.quality===`high`,r(v.seed+w*723)),k=[16,18,15,17,16][w-1],A=w%2?1:-1,j=[[1,0,1,0],[2,1,0,2,1],[3,0,3,1,3],[2,3,1,0,3,2],[0,3,1,2]][w-1];for(let e=0;;e++){let t=(e-4)*k;if(t>D+72)break;for(let n of[A,-A]){let r=t+(v.boss||n===A?0:k*.48);O.row(r);let i=j[(e+(v.boss||n===A?0:1))%j.length],a=z(r)+n*(13.63+.65*Math.sin(e*1.6));O.local([a,0,-r],[0,0,0],()=>x(O,n,i))}e%8==7&&await b()}let M=O.finish(),N=new u(M.geometry,B(E));N.name=`scenery`,i(N);let P=new g(_,w,!1,r(v.seed));for(let e=-p.row*2;e<=D;e+=p.row)P.row(e),P.local([z(e),p.top+.2,-e],[0,0,0],()=>{for(let e=-4;e<4;e++){let t=e*p.wide,n=(e+1)*p.wide;P.rod(S,[t,1.3+.22*e*e,0],[n,1.3+.22*(e+1)**2,0],.084)}for(let e=-2;e<=2;e++){let t=e*p.wide;P.rod(S,[t,0,0],[t,1.34+.22*e*e,0],.065),P.rod(C,[t,-.19,0],[t,.11,0],.176,.11,7)}});let F=P.finish(),I=new u(F.geometry,N.material);I.name=`supports`;let L=function(e){let r=e===`comet`||e===`frost`,i=new a({side:1,depthWrite:!1,uniforms:{...f},vertexShader:`varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`#define SHADE_FRAGMENT
      ${t}
      varying vec3 ray;
      void main() {
        vec3 d = normalize(ray);
        vec3 c = mix(hazeColor(cameraPosition + d), uSkyHigh, smoothstep(-.03, .31, d.y));
        c = mix(c, uSkyHigh * .72, smoothstep(.02, .42, -d.y));
        ${r?`
          vec2 p = vec2(atan(d.x, -d.z), d.y) * 28.;
          vec2 cell = floor(p);
          float k = fract(sin(dot(cell, vec2(82.7, 113.5))) * 132.1);
          vec2 q = abs(fract(p) - .2 - .6 * vec2(k, fract(k * 19.)));
          c += vec3(1., .9, .82) * step(.72, k) * (1. - smoothstep(.012, .12, min(q.x, q.y) * 2. + max(q.x, q.y) * .58));
        `:``}
        gl_FragColor = vec4(shadeGrade(c) + (shadeGrain(gl_FragCoord.xy) - .5) * .004, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new u(new n(300,300,300),i);return c.renderOrder=-10,c}(_),U=function(n,r,i,s){let[h,g,_]=V[n],v=[],y=[],b=[],x=[[-7.9,-.65],[-7.78,.05],[-7.43,.22],[-7.06,.13],[-6.85,0],[0,0],[6.85,0],[7.06,.13],[7.43,.22],[7.78,.05],[7.9,-.65]];for(let e=-84;e<=r+90;e+=1.5)for(let t=0;t<x.length;t++){let[n,r]=x[t],i=y.length/3;if(y.push(n+z(e),r,-e),b.push(n,e),t&&e>-84){let e=i-x.length;v.push(e-1,e,i,i,i-1,e-1)}}let S=new o;S.setAttribute(`position`,new e(Float32Array.from(y),3)),S.setAttribute(`uv`,new e(Float32Array.from(b),2)),S.setIndex(v),S.computeVertexNormals();let C=new a({uniforms:{...f,...l,ground:{value:new d(h)},trim:{value:new d(g)},animate:s},vertexShader:`varying vec2 stitch; varying vec3 p, n;
      void main() {
        stitch = uv; p = position; n = normal;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,fragmentShader:`#define SHADE_FRAGMENT
      ${i?`#define MOVING`:``}
      ${t}
      ${c}
      varying vec2 stitch; varying vec3 p, n;
      uniform vec3 ground, trim; uniform float animate; uniform sampler2D uFibre;
      float line(float d, float width) {
        float aa = max(.001, fwidth(d) * .7);
        return 1. - smoothstep(width - aa, width + aa, d);
      }
      void main() {
        vec2 uv = stitch;
        float x = uv.x / ${p.wide}, z = uv.y;
        float edge = abs(uv.x), lane = abs(fract(x) - .5);
        vec4 yarn = texture2D(uFibre, uv * .91);
        vec3 fabric = ground; float seam;
        ${_}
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
      }`}),w=new u(S,C),T=(x.length-1)*6;return w.onBeforeRender=(e,t,n)=>{let r=-n.position.z,i=n.matrixWorld.elements[10],a=Math.max(0,Math.floor((r+84-(i>.7?8:74))/1.5)),c=Math.ceil((r+84+(i<-.7?8:74))/1.5);S.setDrawRange(a*T,(c-a)*T)},w}(_,D,y.quality!==`low`,E),W=function(e,t){if(e===`comet`)return null;let n=new g(e,t,!1,r(331+t)),i=t%2==0?-1:1;switch(e){case`bloom`:n.local([i*18,10,-78],[0,0,t*.2],()=>{n.pillow(m,[0,0,0],[5.7,5.7,4]);for(let e=0;e<10;e++)n.local([0,0,0],[0,0,R*e/10],()=>n.pillow(0xffb339,[0,7,0],[.81,1.64,.8],-.35))});for(let e of[-1,1])n.local([e*29,e===i?4:9,-74],[0,0,0],()=>{for(let e=-2;e<=2;e++)n.pillow(0xfffff9,[e*6,0,n.random()*3],[8,e?3+2*n.random():6,4])});break;case`silk`:n.local([0,16,-78],[0,0,0],()=>{n.local([0,0,0],[Math.PI/2,0,0],()=>n.pad(h(0xffc78b),[0,0,0],15,1,32)),n.ring(6565717,[0,0,1],15,2.5,36),n.ring(9914963,[0,0,1],7.54,.98);for(let e=0;e<12;e++){let t=R*e/12;n.rod(7419216,[0,0,1],[15*Math.cos(t),15*Math.sin(t),1],.61)}});break;case`lantern`:for(let e=0;e<21;e++){let t=(e-10)*4.62,r=5.3+n.random()*14;n.local([t,r,-70-20*n.random()],[0,0,.26*n.random()-.13],()=>{let t=h(e%3==1?0xe65a5c:e%3?0xef8353:0xffce62);n.vessel(t,[0,0,0],[[-2,1.15],[-1.5,1.4],[1.48,1.7],[2,1.2],[2,0]],8),n.rod(0xb45460,[0,-2.36,0],[0,-1.91,0],1.19),n.pillow(m,[0,-2.27,0],[.61,.58,.58])})}break;case`ember`:for(let e=-2;e<=2;e++)n.local([e*17,0,-76-n.random()*10],[0,0,0],()=>{let r=13+4*Math.sin(t+e);n.block(0xa7503c,[0,0,0],[16.8,r*2,10]);for(let e of[-1,1])n.rod(0xfdd7b1,[0,r+7,6],[e*10,r-.6,6],1.31),n.block(h(0xff9736),[e*3.35,r-4.8,5],[4,6.57,1.86]),n.rod(9060944,[e*3.35,r-8.2,6],[e*3.35,r-1.4,6],.32)});break;case`honey`:for(let e=-2;e<=2;e++)n.pillow(8661084,[e*14,18,-84],[11,10,4]),n.pillow(0xe9944b,[e*14,19.5,-81],[11,10,4]),n.pillow(0xb52f57,[e*14,20.62,-80],[11,10,4]);for(let e=-4;e<=4;e++)n.pillow(m,[e*7,7.24-1.5*Math.cos(e*3.14),-74],[.85,.85,.85]);break;case`frost`:for(let e=-5;e<=5;e++){let t=n.random()*12,r=6+n.random()*3;n.vessel(e%2?8947417:7854303,[e*6,-11,-73-n.random()*14],[[0,r],[13+t,r],[19+t,.16,0xeefaff]],6)}}return n.finish().geometry}(_,w),G=W?new u(W,B(E,!0)):null;return G&&T.add(G),T.add(L,U,N,I),{root:T,frame(e,t){y.reducedMotion||(E.value=e),L.position.copy(t.position),G&&G.position.copy(t.position),M.frame(t),F.frame(t)},dispose(){G?.geometry.dispose(),G?.material.dispose();for(let e of[L,U,N,I])e.geometry.dispose();for(let e of[L,U,N])e.material.dispose()}}}export{U as createChapter};