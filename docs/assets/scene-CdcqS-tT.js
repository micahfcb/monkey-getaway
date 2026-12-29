const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cast-BGvi8R6x.js","./index-DjAYP8tK.js","./rolldown-runtime-DRW34idl.js","./index-BWTmDYGf.css","./raft-BPWY2Uqt.js","./poop-BEyXasRO.js","./BufferGeometryUtils-Cc1arBfT.js","./things-BWWzlxR2.js","./fruit-CaBBdCgj.js","./skin-DR84SWfs.js","./rig-DzjQTCS3.js","./vines-Dk1hZw_8.js","./ballden-BkQvHOlt.js","./poopden-LITLaRjj.js","./chips-Ct47vmX-.js","./rushden-XHaOHRc2.js","./rushloop-BiRv86Cn.js","./toys-Bdjy08jQ.js","./chapters-Cf4B4XjC.js","./loom-BwwSAdY_.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DRW34idl.js";import{Ct as m,Dt as t,Et as wr,It as i,Lt as a,Mt as o,Ot as s,Tt as c,a as l,at as u,bt as d,ft as f,i as p,it as n,kt as h,ot as g,rt as _,t as v,ut as y,vt as b,wt as x,xt as S}from"./index-DjAYP8tK.js";function C(e,t,n=d()){return b(n,e.anchor),e.drift&&(n[e.drift.axis]+=e.drift.amplitude*Math.sin(2*Math.PI*t/e.drift.period+e.drift.phase)),n}var w=`attached`,T=1e3,E=1001,D=1002,O=1003,k=1004,A=1005,j=1006,M=1007,N=1008,P=1009,F=1010,I=1011,ee=1012,L=1013,te=1014,ne=1015,re=1016,ie=1017,ae=1018,oe=1020,se=35902,ce=35899,le=1021,ue=1022,de=1023,fe=1026,pe=1027,me=1028,he=1029,ge=1030,_e=1031,ve=1033,ye=33776,be=33777,xe=33778,Se=33779,Ce=35840,we=35841,Te=35842,Ee=35843,et=36196,tt=37492,nt=37496,rt=37488,it=37489,at=37490,ot=37491,st=37808,R=37809,ct=37810,lt=37811,ut=37812,z=37813,dt=37814,B=37815,ft=37816,pt=37817,mt=37818,ht=37819,gt=37820,_t=37821,vt=36492,yt=36494,bt=36495,xt=36283,St=36284,Ct=36285,wt=36286,Tt=2300,Et=2301,en=2302,tn=2303,nn=2400,rn=2401,an=2402,on=3200,sn=`srgb`,cn=`srgb-linear`,ln=`linear`,un=`srgb`,dn=7680,fn=35044,pn=35048,mn=2e3;function hn(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function gn(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}function _n(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vn={};function yn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=bn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=bn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xn(...e){let t=e.join(` `);t in vn||(vn[t]=!0,V(...e))}var Sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tn=Math.PI/180,En=180/Math.PI;function er(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+`-`+wn[t&255]+wn[t>>8&255]+`-`+wn[t>>16&15|64]+wn[t>>24&255]+`-`+wn[n&63|128]+wn[n>>8&255]+`-`+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function tr(e,t,n){return(1-n)*e+n*t}function nr(e){return 2**Math.floor(Math.log2(e))}function rr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new G,or=new ir,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sr.makeScale(e,t)),this}rotate(e){return xn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return xn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sr=new K,cr=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lr=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ur=function(){let e={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ln:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cn]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:r,transfer:un,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}();function dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pr,mr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=_n(`canvas`)),pr.width=e.width,pr.height=e.height;let t=pr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_n(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dr(t[e]/255)*255):t[e]=dr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hr=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_r(r[t].image)):e.push(_r(r[t]))}else e=_r(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _r(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var vr=0,yr=new G,br=class e extends Cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=E,i=E,a=j,o=N,s=de,c=P,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=er(),this.name=``,this.source=new gr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case T:e.x-=Math.floor(e.x);break;case E:e.x=e.x<0?0:1;break;case D:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case T:e.y-=Math.floor(e.y);break;case E:e.y=e.y<0?0:1;break;case D:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null,br.DEFAULT_MAPPING=300,br.DEFAULT_ANISOTROPY=1;var q=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:j,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new q(0,0,e,t),this.scissorTest=!1,this.viewport=new q(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new br({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:j,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=class extends xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=O,this.minFilter=O,this.wrapR=E,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),i=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ti,e,ni)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ri.crossVectors(n,ai),ri.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ri.crossVectors(n,ai)),ri.normalize(),ii.crossVectors(ai,ri),r[0]=ri.x,r[4]=ii.x,r[8]=ai.x,r[1]=ri.y,r[5]=ii.y,r[9]=ai.y,r[2]=ri.z,r[6]=ii.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),s=Er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ei.copy(this);let c=1/a,l=1/o,u=1/s;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=l,ei.elements[5]*=l,ei.elements[6]*=l,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new G,ei=new Tr,ti=new G(0,0,0),ni=new G(1,1,1),ri=new G,ii=new G,ai=new G,oi=new Tr,si=new ir,ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return si.setFromEuler(this),this.setFromQuaternion(si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER=`XYZ`;var li=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ui=0,di=new G,fi=new ir,pi=new Tr,mi=new G,hi=new G,gi=new G,_i=new ir,vi=new G(1,0,0),yi=new G(0,1,0),bi=new G(0,0,1),xi={type:`added`},Si={type:`removed`},Ci={type:`childadded`,child:null},wi={type:`childremoved`,child:null},Ti=!0,Ei=!0,ea=class e extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=er(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ci,r=new ir,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tr},normalMatrix:{value:new K}}),this.matrix=new Tr,this.matrixWorld=new Tr,this.matrixAutoUpdate=Ti,this.matrixWorldAutoUpdate=Ei,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vi,e)}rotateY(e){return this.rotateOnAxis(yi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return di.copy(e).applyQuaternion(this.quaternion),this.position.add(di.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vi,e)}translateY(e){return this.translateOnAxis(yi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hi,mi,this.up):pi.lookAt(mi,hi,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(pi),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,e,gi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,_i,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei=e}};ea.DEFAULT_UP=new G(0,1,0);var ta=class extends ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},na={type:`move`},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(na)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aa={h:0,s:0,l:0},oa={h:0,s:0,l:0};function sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ur.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ur.workingColorSpace){return this.r=e,this.g=t,this.b=n,ur.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ur.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sa(i,r,e+1/3),this.g=sa(i,r,e),this.b=sa(i,r,e-1/3)}return ur.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=ia[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return ur.workingToColorSpace(ca.copy(this),e),Math.round(U(ca.r*255,0,255))*65536+Math.round(U(ca.g*255,0,255))*256+Math.round(U(ca.b*255,0,255))}getHexString(e=sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ur.workingColorSpace){ur.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ur.workingColorSpace){return ur.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=sn){ur.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(oa),aa.s===0&&(aa.h=oa.h),oa.s===0&&(oa.h=aa.h);let n=tr(aa.h,oa.h,t),r=tr(aa.s,oa.s,t),i=tr(aa.l,oa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new J;J.NAMES=ia;var la=class extends ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=new q,xa=new q,Sa=new q,Ca=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ua.subVectors(e,t),r.cross(ua);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ua.subVectors(r,t),da.subVectors(n,t),fa.subVectors(e,t);let a=ua.dot(ua),o=ua.dot(da),s=ua.dot(fa),c=da.dot(da),l=da.dot(fa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pa)!==null&&pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pa.x),s.addScaledVector(a,pa.y),s.addScaledVector(o,pa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ba.setScalar(0),xa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ba,i.x),a.addScaledVector(xa,i.y),a.addScaledVector(Sa,i.z),a}static isFrontFacing(e,t,n,r){return ua.subVectors(n,t),da.subVectors(e,t),ua.cross(da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ua.subVectors(this.c,this.b),da.subVectors(this.a,this.b),ua.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ma.subVectors(r,n),ha.subVectors(i,n),_a.subVectors(e,n);let s=ma.dot(_a),c=ha.dot(_a);if(s<=0&&c<=0)return t.copy(n);va.subVectors(e,r);let l=ma.dot(va),u=ha.dot(va);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ma,a);ya.subVectors(e,i);let f=ma.dot(ya),p=ha.dot(ya);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ha,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ga.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ga,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ma,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ea):Ea.fromBufferAttribute(r,t),Ea.applyMatrix4(e.matrixWorld),this.expandByPoint(Ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ea),Ea.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(so),co.subVectors(this.max,so),to.subVectors(e.a,so),no.subVectors(e.b,so),ro.subVectors(e.c,so),!po(fo,to,no,ro,co)))return!1;io.subVectors(no,to),ao.subVectors(ro,no),oo.subVectors(to,ro);let t=[0,-io.z,io.y,0,-ao.z,ao.y,0,-oo.z,oo.y,io.z,0,-io.x,ao.z,0,-ao.x,oo.z,0,-oo.x,-io.y,io.x,0,-ao.y,ao.x,0,-oo.y,oo.x,0];return po(t,to,no,ro,co)?(lo.crossVectors(io,ao),t=[lo.x,lo.y,lo.z],po(t,to,no,ro,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ta=[new G,new G,new G,new G,new G,new G,new G,new G],Ea=new G,eo=new wa,to=new G,no=new G,ro=new G,io=new G,ao=new G,oo=new G,so=new G,co=new G,lo=new G,uo=new G,fo=[1,0,0,0,1,0,0,0,1];function po(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uo.fromArray(e,a);let o=i.x*Math.abs(uo.x)+i.y*Math.abs(uo.y)+i.z*Math.abs(uo.z),s=t.dot(uo),c=n.dot(uo),l=r.dot(uo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mo=new G,ho=new W,go=0,Y=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fn,this.updateRanges=[],this.gpuType=ne,this.version=0,this._normalizationScale=e===void 0?void 0:rr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix4(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyNormalMatrix(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.transformDirection(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},_o=class extends Y{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vo=class extends Y{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yo=class extends Y{constructor(e,t,n){super(new Float32Array(e),t,n)}},bo=new wa,xo=new G,So=new G,Co=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(So)),this.expandByPoint(xo.copy(e.center).sub(So)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wo=0,To=new Tr,Eo=new ea,es=new G,ts=new wa,ns=new wa,rs=new G,is=new G,as=new G,os=class e extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=er(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?vo:_o)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return To.makeRotationFromQuaternion(e),this.applyMatrix4(To),this}rotateX(e){return To.makeRotationX(e),this.applyMatrix4(To),this}rotateY(e){return To.makeRotationY(e),this.applyMatrix4(To),this}rotateZ(e){return To.makeRotationZ(e),this.applyMatrix4(To),this}translate(e,t,n){return To.makeTranslation(e,t,n),this.applyMatrix4(To),this}scale(e,t,n){return To.makeScale(e,t,n),this.applyMatrix4(To),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ts.setFromBufferAttribute(n),this.morphTargetsRelative?(is.addVectors(this.boundingBox.min,ts.min),as.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(is),this.boundingBox.expandByPoint(as)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(is.addVectors(ts.min,ns.min),as.addVectors(ts.max,ns.max),ts.expandByPoint(is),ts.expandByPoint(as)):(ts.expandByPoint(ns.min),ts.expandByPoint(ns.max))}ts.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rs.fromBufferAttribute(a,t),o&&(es.fromBufferAttribute(e,t),rs.add(es)),r=Math.max(r,n.distanceToSquared(rs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Y(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Y(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rs.fromBufferAttribute(e,t),rs.normalize(),e.setXYZ(t,rs.x,rs.y,rs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Y(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ss=new G,cs=new G,ls=new K,us=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ss.subVectors(n,t).cross(cs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ss),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ls.getNormalMatrix(e),r=this.coplanarPoint(ss).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ds=0,fs=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ds++}),this.uuid=er(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new us().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ps=new G,ms=new G,hs=new G,gs=new G,_s=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ms.copy(e).add(t).multiplyScalar(.5),hs.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(ms);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hs),o=gs.dot(this.direction),s=-gs.dot(hs),c=gs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ms).addScaledVector(hs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),r=ps.dot(ps)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*te,oe=ee*ie-L*re,se=te*L-ne*ee;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=I*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ys=new Tr,bs=new _s,xs=new Co,Ss=new G,Cs=new G,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new W,rc=new W,ic=new W,ac=new q,oc=new q,sc=new G,cc=new G,lc=class extends ea{constructor(e=new os,t=new vs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){oc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ac.fromBufferAttribute(a[e],t),o?oc.addScaledVector(ac,r):oc.addScaledVector(ac.sub(n),r))}n.add(oc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(i),bs.copy(e.ray).recast(e.near),xs.containsPoint(bs.origin)===!1&&(bs.intersectSphere(xs,Ss)===null||bs.origin.distanceToSquared(Ss)>(e.far-e.near)**2)||(ys.copy(i).invert(),bs.copy(e.ray).applyMatrix4(ys),(n.boundingBox===null||bs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function uc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cs),e.getVertexAttribute(`position`,c,ws),e.getVertexAttribute(`position`,l,Ts);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cc.copy(s),cc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cc);return c<n.near||c>n.far?null:{distance:c,point:cc.clone(),object:e}}(e,t,n,r,Cs,ws,Ts,sc);if(u){let t=new G;Ca.getBarycoord(sc,Cs,ws,Ts,t),i&&(e.getVertexAttribute(`uv`,s,nc),e.getVertexAttribute(`uv`,c,rc),e.getVertexAttribute(`uv`,l,ic),u.uv=new W().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nc),e.getVertexAttribute(`uv1`,c,rc),e.getVertexAttribute(`uv1`,l,ic),u.uv1=new W().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z)),o&&(e.getVertexAttribute(`normal`,s,Es),e.getVertexAttribute(`normal`,c,ec),e.getVertexAttribute(`normal`,l,tc),u.normal=new G().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Ca.getNormal(Cs,ws,Ts,n.normal),u.face=n,u.barycoord=t}return u}var dc=new q,fc=new q,pc=new q,mc=new q,hc=new q,gc=new G,_c=new Co,vc=new Tr,yc=new _s,bc=class extends lc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=w,this.bindMatrix=new Tr,this.bindMatrixInverse=new Tr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(r),e.ray.intersectsSphere(_c)!==!1&&(vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc),this.boundingBox===null||yc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,yc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(hc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,hc),n.x=hc.x,n.y=hc.y,n.z=hc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new q,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fc.fromBufferAttribute(r.attributes.skinIndex,e),pc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(dc.copy(t),t.set(0,0,0,0)):(dc.set(t.x,t.y,t.z,1),t.set(0,0,0)),dc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=pc.getComponent(e);if(r!==0){let i=fc.getComponent(e);mc.copy(dc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(mc,r)}}return t.isVector4&&(t.w=dc.w),t.applyMatrix4(this.bindMatrixInverse)}},xc=class extends ea{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Sc=class extends br{constructor(e=null,t=1,n=1,r,i,a,o,s,c=O,l=O,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=new Tr,wc=new Tr,Tc=class e{constructor(e=[],t=[]){this.uuid=er(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Tr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Tr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:wc;Cc.multiplyMatrices(i,t[r]),Cc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sc(t,e,e,de,ne);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new xc),this.bones.push(i),this.boneInverses.push(new Tr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ec=class extends Y{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},el=new Tr,tl=new Tr,nl=[],rl=new wa,il=new Tr,al=new lc,ol=new Co,sl=class extends lc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,il)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),rl.copy(e.boundingBox).applyMatrix4(el),this.boundingBox.union(rl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),ol.copy(e.boundingSphere).applyMatrix4(el),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,el),tl.multiplyMatrices(n,el),al.matrixWorld=tl,al.raycast(e,nl);for(let e=0,n=nl.length;e<n;e++){let n=nl[e];n.instanceId=i,n.object=this,t.push(n)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(r*this.count),r,this.count,me,ne));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cl=new Co,ll=new W(.5,.5),ul=new G,dl=class{constructor(e=new us,t=new us,n=new us,r=new us,i=new us,a=new us){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cl)}intersectsSprite(e){return cl.center.set(0,0,0),cl.radius=.7071067811865476+ll.distanceTo(e.center),cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fl=new Tr,pl=class e{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dl),n[e].setFromProjectionMatrix(fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function ml(e,t){return e-t}function hl(e,t){return e.z-t.z}function gl(e,t){return t.z-e.z}var _l=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},vl=new Tr,yl=new J(1,1,1),bl=new dl,xl=new pl,Sl=new wa,Cl=new Co,wl=new G,Tl=new G,El=new G,eu=new G,tu=new _l,nu=new lc,ru=[];function iu(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function au(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var ou=class extends lc{constructor(e,t,n=t*2,r){super(new os,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new Sc(new Uint32Array(e*e),e,e,he,te)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Sc(new Float32Array(e*e*4),e,e,de,ne);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Sc(new Float32Array(e*e*4).fill(1),e,e,de,ne);t.colorSpace=ur.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new Y(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Y(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,vl),this.getBoundingBoxAt(r,Sl).applyMatrix4(vl),e.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,vl),this.getBoundingSphereAt(r,Cl).applyMatrix4(vl),e.union(Cl)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=gn(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;vl.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(yl.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?i[o=gn(this._availableGeometryIds)]=r:(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);iu(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,hn(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,hn(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new wa,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(wl.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new Co;this.getBoundingBoxAt(e,Sl),Sl.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),wl.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(wl))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(ml);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);au(this._multiDrawCounts,r),au(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);au(this._mergedDrawCounts,a),au(this._mergedDrawStarts,o),au(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),au(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),au(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),au(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new os,this._initializeGeometry(r));let i=this.geometry;r.index&&au(r.index.array,i.index.array);for(let e in r.attributes)au(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(i),e.ray.intersectsSphere(Cl)!==!1){nu.material=this.material,nu.geometry.index=a.index,nu.geometry.attributes=a.attributes,nu.geometry.boundingBox===null&&(nu.geometry.boundingBox=new wa),nu.geometry.boundingSphere===null&&(nu.geometry.boundingSphere=new Co);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];nu.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,nu.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,nu.geometry.boundingBox),this.getBoundingSphereAt(o,nu.geometry.boundingSphere),nu.raycast(e,ru);for(let e=0,n=ru.length;e<n;e++){let n=ru[e];n.object=this,n.batchId=a,t.push(n)}ru.length=0}nu.material=null,nu.geometry.index=null,nu.geometry.attributes={},nu.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?xl:bl;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){vl.copy(this.matrixWorld).invert(),Tl.setFromMatrixPosition(e.matrixWorld).applyMatrix4(vl),El.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(vl);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,vl),this.getBoundingSphereAt(t,Cl).applyMatrix4(vl);let n=!1;if(h&&(n=!_.intersectsSphere(Cl)),!n){let n=m[t],r=eu.subVectors(Cl.center,Tl).dot(El);tu.push(n.start,n.count,r,e)}}let t=tu.list,i=this.customSort;i===null?t.sort(n.transparent?gl:hl):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}tu.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,vl),this.getBoundingSphereAt(t,Cl).applyMatrix4(vl),n=!_.intersectsSphere(Cl)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},su=class extends br{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends br{constructor(e,t,n=te,r,i,a,o=O,s=O,c,l=fe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=te,n=301,r,i,a=O,o=O,s,c=fe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends br{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends os{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yo(c,3)),this.setAttribute(`normal`,new yo(l,3)),this.setAttribute(`uv`,new yo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends os{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new yo(u,3)),this.setAttribute(`normal`,new yo(d,3)),this.setAttribute(`uv`,new yo(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pu=class e extends os{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new yo(i,3)),this.setAttribute(`normal`,new yo(i.slice(),3)),this.setAttribute(`uv`,new yo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},mu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hu=class extends mu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gu=class extends hu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function _u(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var vu=new G,yu=new G,bu=new _u,xu=new _u,Su=new _u,Cu=class extends mu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(yu.subVectors(n[0],n[1]).add(n[0]),s=yu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(vu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=vu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),bu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),xu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Su.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(bu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),xu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Su.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(bu.calc(o),xu.calc(o),Su.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Tu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Eu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ed=class extends mu{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Eu(e,n.x,r.x,i.x,a.x),Eu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends mu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Eu(e,n.x,r.x,i.x,a.x),Eu(e,n.y,r.y,i.y,a.y),Eu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nd=class extends mu{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends mu{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends mu{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tu(e,n.x,r.x,i.x),Tu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends mu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tu(e,n.x,r.x,i.x),Tu(e,n.y,r.y,i.y),Tu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:Cu,CubicBezierCurve:ed,CubicBezierCurve3:td,EllipseCurve:hu,LineCurve:nd,LineCurve3:rd,QuadraticBezierCurve:id,QuadraticBezierCurve3:ad,SplineCurve:class extends mu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(wu(a,o.x,s.x,c.x,l.x),wu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}}}),sd=class e extends pu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cd=class e extends os{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new yo(a,3)),this.setAttribute(`uv`,new yo(o,2)),this.setAttribute(`normal`,new yo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ld=class e extends os{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yo(p,3)),this.setAttribute(`normal`,new yo(m,3)),this.setAttribute(`uv`,new yo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ud=class e extends os{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yo(p,3)),this.setAttribute(`normal`,new yo(m,3)),this.setAttribute(`uv`,new yo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dd=class e extends os{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yo(c,3)),this.setAttribute(`normal`,new yo(l,3)),this.setAttribute(`uv`,new yo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fd=class e extends os{constructor(e=new ad(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new yo(u,3)),this.setAttribute(`normal`,new yo(d,3)),this.setAttribute(`uv`,new yo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new od[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hd(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function md(e){let t={};for(let n=0;n<e.length;n++){let r=pd(e[n]);for(let e in r)t[e]=r[e]}return t}function hd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ur.workingColorSpace}var _d={clone:pd,merge:md},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bd=class extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xd=class extends bd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sd=class extends fs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cd=class extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=on,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Td(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ed(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ef=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tf=class extends ef{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},af=class extends ef{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cf(n,t,g,y,r);i[p]=of(x,o,_,b,m)}return i}};function of(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=of(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Td(t,this.TimeBufferType),this.values=Td(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Td(e.times,Array),values:Td(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ed(e.settings)&&(n.settings={inTangents:Td(e.settings.inTangents,Array),outTangents:Td(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new af(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tt:t=this.InterpolantFactoryMethodDiscrete;break;case Et:t=this.InterpolantFactoryMethodLinear;break;case en:t=this.InterpolantFactoryMethodSmooth;break;case tn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tt;case this.InterpolantFactoryMethodLinear:return Et;case this.InterpolantFactoryMethodSmooth:return en;case this.InterpolantFactoryMethodBezier:return tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ed(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ed(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===en,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ed(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function uf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function df(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lf.prototype.ValueTypeName=``,lf.prototype.TimeBufferType=Float32Array,lf.prototype.ValueBufferType=Float32Array,lf.prototype.DefaultInterpolation=Et;var ff=class extends lf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`bool`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=Tt,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`color`;var mf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`number`;var hf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ir.slerpFlat(i,0,a,c-o,a,c,s);return i}},gf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};gf.prototype.ValueTypeName=`quaternion`,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends lf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`string`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=Tt,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`vector`;var yf=new G,bf=new ir,xf=new G,Sf=class extends ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Tr,this.projectionMatrix=new Tr,this.projectionMatrixInverse=new Tr,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cf=new G,wf=new W,Tf=new W,Ef=class extends Sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=En*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return En*2*Math.atan(Math.tan(Tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z),Cf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ep=class extends Sf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tp=class extends os{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},np=-90,rp=1,ip=class extends ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ef(np,rp,e,t);r.layers=this.layers,this.add(r);let i=new Ef(np,rp,e,t);i.layers=this.layers,this.add(i);let a=new Ef(np,rp,e,t);a.layers=this.layers,this.add(a);let o=new Ef(np,rp,e,t);o.layers=this.layers,this.add(o);let s=new Ef(np,rp,e,t);s.layers=this.layers,this.add(s);let c=new Ef(np,rp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ap=class extends Ef{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},op=RegExp(`[\\[\\]\\.:\\/]`,`g`),sp=`[^\\[\\]\\.:\\/]`,cp=`((?:WC+[\\/:])*)`.replace(`WC`,sp),lp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sp),up=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sp),dp=RegExp(`^`+cp+`([^\\[\\]:\\/]+)?`+lp+up+`$`),fp=[`material`,`materials`,`bones`,`map`],pp=[`__proto__`,`constructor`,`prototype`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(op,``)}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(pp.includes(r)||pp.includes(n.objectIndex)||pp.includes(i)||pp.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function gp(e,t,n,r){let i=function(e){switch(e){case P:case F:return{byteLength:1,components:1};case ee:case I:case re:return{byteLength:2,components:1};case ie:case ae:return{byteLength:2,components:4};case te:case L:case ne:return{byteLength:4,components:1};case se:case ce:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case le:return e*t;case me:case he:return e*t/i.components*i.byteLength;case ge:case _e:return e*t*2/i.components*i.byteLength;case ue:return e*t*3/i.components*i.byteLength;case de:case ve:return e*t*4/i.components*i.byteLength;case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:case Ee:return Math.max(e,16)*Math.max(t,8)/4;case Ce:case Te:return Math.max(e,8)*Math.max(t,8)/2;case et:case tt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nt:case at:case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ct:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case z:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case dt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case B:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _t:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vt:case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ct:case wt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yp=class extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new du(5,5,5),i=new bd({name:`CubemapFromEquirect`,uniforms:pd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new lc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=j),new ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ip(1,10,null),this._boxMesh=new lc(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xp(e,t,n){return new yp(e,{minFilter:N,generateMipmaps:t,type:re,colorSpace:cn,depthBuffer:n})}function Sp(e,t,n){return new bd({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cp(e){return Sp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(e){return Sp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tp=256,Ep=256,em=512,tm=class{constructor(e){this._cubeMapGenerator=new bp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nr(6/i),16),Tp),o=Math.min(2*a,Ep),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xp(a,!1,!1),n.texture.minFilter=j);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nr(n),Ep),em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},nm={basic:{uniforms:md([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:md([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:md([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:md([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:md([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:md([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:md([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:md([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:md([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:md([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:md([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:md([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:md([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};nm.physical={uniforms:md([nm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var rm={r:0,b:0,g:0},im=new Tr,am=new K;am.set(-1,0,0,0,1,0,0,0,1);function om(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rm,gd(e)),n.buffers.color.setClear(rm.r,rm.g,rm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new lc(new du(1,1,1),new bd({name:`BackgroundCubeMaterial`,uniforms:pd(nm.backgroundCube.uniforms),vertexShader:nm.backgroundCube.vertexShader,fragmentShader:nm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(am),l.material.toneMapped=ur.getTransfer(i.colorSpace)!==un,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lc(new ld(2,2),new bd({name:`BackgroundMaterial`,uniforms:pd(nm.background.uniforms),vertexShader:nm.background.vertexShader,fragmentShader:nm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ur.getTransfer(i.colorSpace)!==un,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function um(e){let t=this,n=null,r=0,i=!1,a=!1,o=new us,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dm=256,fm=3,pm=20,mm=256,hm=16,gm=3,_m=new G,vm=new J,ym=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_m}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vm));let h=new ip(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dm,nr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xp(e,!1,!1),n=Math.log2(e)-fm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vo:_o)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tm(e,t,n){let r=new WeakMap,i=new q;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cr(h,p,m,u);g.type=ne,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Em(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function th(e,t,n,r,i,a){let o=new Sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new os;u.setAttribute(`position`,new yo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yo([0,2,0,0,2,0],2));let d=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new lc(u,d),p=new ep(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sr(t,n,{type:re,depthBuffer:!1,stencilBuffer:!1}),c=new Sr(t,n,{type:re,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=pe,l.type=oe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ur.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nh=new br,rh=new cu(1,1),ih=new lu(1),ah=new Cr,oh=new r,sh=new su,ch=[],lh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function ph(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ch[i];if(a===void 0&&(a=new Float32Array(i),ch[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gh(e,t){let n=lh[t];n===void 0&&(n=new Int32Array(t),lh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2fv(this.addr,t),hh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mh(n,t))return;e.uniform3fv(this.addr,t),hh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4fv(this.addr,t),hh(n,t)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;fh.set(r),e.uniformMatrix2fv(this.addr,!1,fh),hh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;dh.set(r),e.uniformMatrix3fv(this.addr,!1,dh),hh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;uh.set(r),e.uniformMatrix4fv(this.addr,!1,uh),hh(n,r)}}function wh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2iv(this.addr,t),hh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3iv(this.addr,t),hh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4iv(this.addr,t),hh(n,t)}}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2uiv(this.addr,t),hh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3uiv(this.addr,t),hh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4uiv(this.addr,t),hh(n,t)}}function ag(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh,n.setTexture2D(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oh,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh,n.setTextureCube(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ah,i)}function ug(e,t){e.uniform1fv(this.addr,t)}function dg(e,t){let n=ph(t,this.size,2);e.uniform2fv(this.addr,n)}function fg(e,t){let n=ph(t,this.size,3);e.uniform3fv(this.addr,n)}function pg(e,t){let n=ph(t,this.size,4);e.uniform4fv(this.addr,n)}function mg(e,t){let n=ph(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hg(e,t){let n=ph(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gg(e,t){let n=ph(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _g(e,t){e.uniform1iv(this.addr,t)}function vg(e,t){e.uniform2iv(this.addr,t)}function yg(e,t){e.uniform3iv(this.addr,t)}function bg(e,t){e.uniform4iv(this.addr,t)}function xg(e,t){e.uniform1uiv(this.addr,t)}function Sg(e,t){e.uniform2uiv(this.addr,t)}function Cg(e,t){e.uniform3uiv(this.addr,t)}function wg(e,t){e.uniform4uiv(this.addr,t)}function Tg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oh,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ah,a[e])}var n_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return rg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}(t.type)}},r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},i_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a_=/(\w+)(\])?(\[|\.)?/g;function o_(e,t){e.seq.push(t),e.map[t.id]=t}function s_(e,t,n){let r=e.name,i=r.length;for(a_.lastIndex=0;;){let a=a_.exec(r),o=a_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o_(n,l===void 0?new n_(s,e,t):new r_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i_(s),o_(n,e)),n=e}}}var c_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u_=37297,d_=0,f_=new K;function p_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var m_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h_=new G;function g_(e){return e!==``}function __(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function b_(e){return e.replace(y_,x_)}function x_(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b_(n)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(e){return e.replace(S_,w_)}function w_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var E_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e1={302:`ENVMAP_MODE_REFRACTION`},t1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(g+=`
`)):(h=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g_).join(`
`),g=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m_[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){ur._getMatrix(f_,ur.workingColorSpace,e);let t=`mat3( ${f_.elements.map(e=>e.toFixed(4))} )`;switch(ur.getTransfer(e)){case ln:return[t,`LinearTransferOETF`];case un:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ur.getLuminanceCoefficients(h_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h_.x.toFixed(4)}, ${h_.y.toFixed(4)}, ${h_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g_).join(`
`)),o=b_(o),o=__(o,n),o=v_(o,n),s=b_(s),s=__(s,n),s=v_(s,n),o=C_(o),s=C_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l_(i,i.VERTEX_SHADER,v),x=l_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p_(i,b,`vertex`),n=p_(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r1=0,i1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a1(e),t.set(e,n)),n}},a1=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function o1(e,t,n,r,i,a){let o=new li,s=new i1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,L=ee&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,R=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:L,envMapMaxLod:L?lt.length-1:null,envMapSize:L?lt[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ur.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ur.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nm[t];n=_d.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c1),r.length>1&&r.sort(t||l1),i.length>1&&i.sort(t||l1)}}}function d1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u1,e.set(t,[i])):n>=r.length?(i=new u1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var p1=0;function m1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h1(e){let t=new f1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Tr,o=new Tr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=p1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g1(e){let t=new h1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g1(e),t.set(n,[a])):r>=i.length?(a=new g1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],x1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],S1=new Tr,C1=new G,w1=new G;function T1(e,t,n){let r=new dl,i=new W,a=new W,o=new q,s=new Cd,c=new wd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:v1,fragmentShader:y1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new os;m.setAttribute(`position`,new Y(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new lc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sr(i.x,i.y,{format:ge,type:re,minFilter:j,magFilter:j,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,ne),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=fe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O}else l.isPointLight?(d.map=new yp(i.x),d.map.depthTexture=new lu(i.x,te)):(d.map=new Sr(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,te)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=fe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=j,d.map.depthTexture.magFilter=j):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),C1.setFromMatrixPosition(l.matrixWorld),e.position.copy(C1),w1.copy(e.position),w1.add(b1[t]),e.up.copy(x1[t]),e.lookAt(w1),e.updateMatrixWorld(),n.makeTranslation(-C1.x,-C1.y,-C1.z),S1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(S1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sr(i.x,i.y,{format:ge,type:re}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function E1(e,t){let n=new function(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new q().fromArray(F),L=new q().fromArray(I);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_n(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ln:ur.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function I(e){L(e.target)}function ee(e){te(e.target)}function L(e){e.removeEventListener(`dispose`,I),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function te(t){t.removeEventListener(`dispose`,ee),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let re=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(le(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===pe,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let oe={[T]:e.REPEAT,[E]:e.CLAMP_TO_EDGE,[D]:e.MIRRORED_REPEAT},se={[O]:e.NEAREST,[k]:e.NEAREST_MIPMAP_NEAREST,[A]:e.NEAREST_MIPMAP_LINEAR,[j]:e.LINEAR,[M]:e.LINEAR_MIPMAP_NEAREST,[N]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&xn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=O,s=s!==1003&&s!==1006&&a.mipmaps.length>0?k:O),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===pe,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=gp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=gp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ur.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):L(t))}m.clear(),d.clear()}}function t0(e,t){return{convert:function(n,r=``){let i,a=ur.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,i0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bd({vertexShader:n0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lc(new ld(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a0=class extends Cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new i0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new Ef;T.viewport=new q;let E=new Ef;E.viewport=new q;let D=[T,E],O=new ap,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?pe:fe,a=_.stencil?oe:te);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sr(d.textureWidth,d.textureHeight,{format:de,type:P,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sr(f.framebufferWidth,f.framebufferHeight,{format:de,type:P,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=En*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new _p;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ef,o.layers.enable(n),o.viewport=new q,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},o0=new Tr,s0=new K;s0.set(-1,0,0,0,1,0,0,0,1);function c0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d0=null,f0=class{constructor(e={}){let{canvas:t=function(){let e=_n(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=P}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ve,_e,he]),g=new Set([P,te,ee,oe,ie,ae]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,O=null,k=null,A=null,M=null;this._outputColorSpace=sn;let F=0,I=0,L=null,ne=-1,se=null,ce=new q,le=new q,ue=null,de=new J(0),fe=0,pe=t.width,me=t.height,ye=1,be=null,xe=null,Se=new q(0,0,pe,me),Ce=new q(0,0,pe,me),we=!1,Te=new dl,Ee=new pl,et=!1,tt=!1,nt=new Tr,rt=new G,it=new q,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return L===null?ye:1}let R=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,z,dt,B,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),H(`WebGLRenderer: `+e.message),e}function rn(){lt=new xm(R),lt.init(),en=new t0(R,lt),ut=new lm(R,lt,e,en),z=new E1(R,lt),ut.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),k=R.createFramebuffer(),A=R.createFramebuffer(),M=R.createFramebuffer(),dt=new wm(R),B=new s1,ft=new e0(R,lt,z,B,ut,en,dt),pt=new bm(T),mt=new vp(R),tn=new sm(R,mt),ht=new Sm(R,mt,dt,tn),gt=new Em(R,ht,mt,tn,dt),wt=new Tm(R,ut,ft),xt=new um(B),_t=new o1(T,pt,lt,ut,tn,xt),vt=new c0(T,B),yt=new d1,bt=new _1(lt),Ct=new om(T,pt,z,gt,p,s),St=new T1(T,gt,ut),nn=new l0(R,dt,ut,z),Tt=new cm(R,lt,dt),Et=new Cm(R,lt,dt),dt.programs=_t.programs,T.capabilities=ut,T.extensions=lt,T.properties=B,T.renderLists=yt,T.shadowMap=St,T.state=z,T.info=dt}m!==1009&&(w=new th(m,t.width,t.height,o,r,i));let an=new a0(T,R);function on(e){e.preventDefault(),yn(`WebGLRenderer: Context Lost.`),D=!0}function cn(){yn(`WebGLRenderer: Context Restored.`),D=!1;let e=dt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;rn(),dt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function ln(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),B.remove(e)}(t)}function dn(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),et===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=an,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){an.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*ye,me*ye).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(ce.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(le.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),ft.dispose(),B.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),tn.dispose(),nn.dispose(),_t.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,pn),an.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?T.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ur.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(et===!0&&(tt===!0||e!==se)){let t=e===se&&r.id===ne;xt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Tn(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,w,v));let D=!1,k=!1,A=!1,M=w.getUniforms(),N=v.uniforms;if(z.useProgram(w.program)&&(A=k=D=!0),r.id!==ne&&(ne=r.id,k=!0),D||se!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(R,`projectionMatrix`,e.projectionMatrix),M.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(R,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&M.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,A=k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(R,`sunShadowMap`,b.state.sunShadowMap,ft),b.state.directionalShadowMap.length>0&&M.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,ft),b.state.spotShadowMap.length>0&&M.setValue(R,`spotShadowMap`,b.state.spotShadowMap,ft),b.state.pointShadowMap.length>0&&M.setValue(R,`pointShadowMap`,b.state.pointShadowMap,ft)),i.isSkinnedMesh){M.setOptional(R,i,`bindMatrix`),M.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(R,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(M.setOptional(R,i,`batchingTexture`),M.setValue(R,`batchingTexture`,i._matricesTexture,ft),M.setOptional(R,i,`batchingIdTexture`),M.setValue(R,`batchingIdTexture`,i._indirectTexture,ft),M.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(R,`batchingColorTexture`,i._colorsTexture,ft));let P=n.morphAttributes;if((P.position!==void 0||P.normal!==void 0||P.color!==void 0)&&wt.update(i,n,w),(k||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(d0===null&&(d0=new Sc(u0,16,16,ge,re),d0.name=`DFG_LUT`,d0.minFilter=j,d0.magFilter=j,d0.wrapS=E,d0.wrapT=E,d0.generateMipmaps=!1,d0.needsUpdate=!0),d0)),k){if(M.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,A),a&&r.fog===!0&&vt.refreshFogUniforms(N,a),vt.refreshMaterialUniforms(N,r,ye,me,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}c_.upload(R,En(v),N,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c_.upload(R,En(v),N,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(R,`center`,i.center),M.setValue(R,`modelViewMatrix`,i.modelViewMatrix),M.setValue(R,`normalMatrix`,i.normalMatrix),M.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,w),nn.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=mt.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),x=bt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),tt=this.localClippingEnabled,(et=xt.init(this.clippingPlanes,tt))===!0&&xt.setGlobalState(this.clippingPlanes,t),O!==null&&St.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){gn.stop()}function hn(){gn.start()}let gn=new _p;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=gt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,it.z,s,t)}}else a.visible&&b.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),et===!0&&xt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ce.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sr(1,1,{generateMipmaps:!0,type:e?re:P,minFilter:N,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ur.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(de),(fe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ot&&Ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),et===!0&&xt.setGlobalState(T.clippingPlanes,r),Sn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(de,fe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=at);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=_t.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,T),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function U(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){fn=e,an.setAnimationLoop(e),e===null?gn.stop():gn.start()},an.addEventListener(`sessionstart`,pn),an.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=w!==null&&(L===null||n)&&w.begin(T,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,L),x=bt.get(e,C.length),x.init(t),x.state.textureUnits=ft.getTextureUnits(),C.push(x),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,mn,t.reversedDepth),tt=this.localClippingEnabled,et=xt.init(this.clippingPlanes,tt),b=yt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),O!==null&&O.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(be,xe),(ot=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&Ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&xt.beginShadows();let i=x.state.shadowsArray;if(St.render(i,e,t),et===!0&&xt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);ot&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(b,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),ot&&Ct.render(e),bn(b,e,t)}L!==null&&I===0&&(ft.updateMultisampleRenderTarget(L),ft.updateRenderTargetMipmap(L)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tn.resetDefaultState(),ne=-1,se=null,C.pop(),C.length>0?(x=C[C.length-1],ft.setTextureUnits(x.state.textureUnits),et===!0&&xt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,F=t,I=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,z.viewport(ce),z.scissor(le),z.setScissorTest(ue),ne=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(Se).multiplyScalar(ye).round(),le.copy(Ce).multiplyScalar(ye).round(),ue=we;if(n!==0&&(r=k),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ce),z.scissor(le),z.setScissorTest(ue),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=U(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=U(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,A),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){F=0,I=0,L=null,z.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ur._getDrawingBufferColorSpace(e),t.unpackColorSpace=ur._getUnpackColorSpace()}};async function p0(e){let t=await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),r=new Uint8Array(t),i=new Map,a=JSON.parse(new TextDecoder().decode(r.subarray(4,4+n))),o=4+n,s=e=>{let t=new Uint16Array(e);for(let n=0,i=0;n<e;n++){let a=r[o+n]|r[o+e+n]<<8;i=i+(a>>>1^-(a&1))&65535,t[n]=i}return o+=e*2,t},c=e=>{let t=new Uint8Array(e);for(let n=0,i=0;n<e;n++)i=i+r[o+n]&255,t[n]=i;return o+=e,t};for(let e of a.meshes){let t=e.verts,n=new os,r=new Float32Array(t*3),a=new Float32Array(t*2),o=new Int8Array(t*4),l=new Uint8Array(t*4);for(let n=0;n<3;n++){let i=s(t),a=(e.max[n]-e.min[n])/65535;for(let o=0;o<t;o++)r[o*3+n]=e.min[n]+i[o]*a}for(let e=0;e<2;e++){let n=s(t);for(let r=0;r<t;r++)a[r*2+e]=n[r]/65535}for(let e=0;e<3;e++){let n=c(t);for(let r=0;r<t;r++)o[r*4+e]=n[r]}for(let e=0;e<4;e++){let n=c(t);for(let r=0;r<t;r++)l[r*4+e]=n[r]}let u=c(t);if(n.setAttribute(`position`,new Y(r,3)),n.setAttribute(`normal`,new Y(o,4,!0)),n.setAttribute(`uv`,new Y(a,2)),n.setAttribute(`aFlag`,new Y(l,4,!0)),e.bones.length){let e=new Uint8Array(t*4),r=new Uint8Array(t*4);for(let n=0;n<t;n++)e[n*4]=u[n],r[n*4]=255;n.setAttribute(`skinIndex`,new Y(e,4)),n.setAttribute(`skinWeight`,new Y(r,4,!0))}n.setIndex(new Y(s(e.tris*3),1)),n.computeBoundingBox(),n.computeBoundingSphere(),i.set(e.name,{geometry:n,bones:e.bones})}return i}var m0=-1e5,h0=e=>e.toFixed(3),g0={uEdge:{value:Array.from({length:5},()=>m0)},uHere:{value:0}},_0=!1,v0=`
uniform float uEdge[5], uHere;
float floorShift(float z) { float y = -uHere; for (int i = 0; i < 5; i++) y += ${h0(_.high)} * (1. - smoothstep(0., 1., (z - uEdge[i]) / ${h0(_.edge)})); return y; }
float glideShift(float z) { float y = -uHere; for (int i = 0; i < 5; i++) y += ${h0(_.high)} * (1. - pow(smoothstep(.08, 1., (z - uEdge[i] + ${h0(m(0)+_.from-n(0))}) / ${h0(t.far)}), 1.25)); return y; }
`;function y0(e,t){let n=e.vertexShader;if(n.includes(`uEdge`))return;let r=n.replace(/viewMatrix \* vec4\((\w+), 1\.\)/g,(e,n)=>`viewMatrix * vec4(${n} + vec3(0., ${t?`glideShift`:`floorShift`}(-${n}.z), 0.), 1.)`);r!==n&&(Object.assign(e.uniforms,g0),e.vertexShader=`${v0}
${r}`,e.needsUpdate=!0)}var b0={begin({course:e}){let t=e?.river.falls??[];_0=t.length>0,g0.uEdge.value.forEach((e,n,r)=>{r[n]=n<t.length?m(t[n])+_.from:m0}),g0.uHere.value=0},join(e,t){_0&&e.traverse(e=>{let n=e.material;for(let r of n?[n].flat():[])r instanceof bd&&y0(r,e===t)})},shift:({course:e},t)=>_0?u(e.river.falls,t)-g0.uHere.value:0,frame({course:e},t){g0.uHere.value=_0?g(e.river.falls,t):0}},x0=({course:e},t)=>_0?g(e.river.falls,t)-u(e.river.falls,t):0,S0=[`plush`,`fabric`,`satin`,`felt`,`canvas`,`rubber`,`wax`],C0={plush:{a:[.34,.55,.6,1.7],b:[0,4,0,.1]},fabric:{a:[.3,.25,.26,.45],b:[.05,5,0,.05]},satin:{a:[.15,.1,.1,.4],b:[.55,18,.45,.05]},felt:{a:[.35,.3,.34,.4],b:[0,4,0,.55]},canvas:{a:[.2,.15,.14,.45],b:[.16,10,.05,0]},rubber:{a:[.15,0,.1,.6],b:[.22,9,.22,0]},wax:{a:[.4,.6,0,.35],b:[.42,22,.16,.25]}},Q={uTime:{value:0},uKey:{value:new G(.62,.62,-.48).normalize()},uKeyColor:{value:new J(2.5,2.2,1.72)},uFillUp:{value:new J(.5,.68,.98)},uFillDown:{value:new J(.34,.4,.26)},uFront:{value:new J(.42,.38,.34)},uRimColor:{value:new J(1.7,1.5,1.15)},uQueen:{value:new q(0,-99,0,7)},uQueenColor:{value:new q(1,.62,.5,0)},uHazeColor:{value:new J(.5,.71,.95)},uHazeKey:{value:new J(.95,.88,.74)},uHaze:{value:new G(.009,12,.94)},uSkyHigh:{value:new J(.1,.33,.82)},uShadeTint:{value:new J(.95,.99,1.08)},uLightTint:{value:new J(1.03,1,.95)},uGrade:{value:new q(1.1,1.04,.16,1)},uHero:{value:new q(0,0,-1,0)},uClear:{value:0},uGoal:{value:new q(0,0,-1,0)},uShow:{value:Array.from({length:6},()=>new q)},uGreen:{value:Array.from({length:5},()=>new G(.1,.2,.03))},uSand:{value:new G},uLeaf:{value:new J(1,1,1)},uShallow:{value:new G},uDeep:{value:new G},uPixel:{value:new W(1/1280,1/800)},uFibre:{value:((...e)=>{let t=new Sc(new Uint8Array(e),1,1);return t.needsUpdate=!0,t})(128,128,128,128)}},w0=`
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
`,T0=`
vec3 filmCurve(vec3 c) {
  vec3 a = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
  // Half of the brightness goes in one step for all channels, so that banana yellow and truck red keep their hue.
  float l = max(c.r, max(c.g, c.b)), t = (l * (2.51 * l + .03)) / (l * (2.43 * l + .59) + .14);
  return clamp(mix(a, c * (t / max(l, 1e-4)), .6), 0., 1.);
}`;X.tonemapping_pars_fragment=X.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`${T0}
vec3 CustomToneMapping( vec3 color ) { return filmCurve(toneMappingExposure * color); }`);var E0=(e,t)=>function(e){if(!_0)return e;let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${n.call(e)} floors`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,g0),n.vertexShader=n.vertexShader.replace(`void main() {`,`${v0}
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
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
        mvPosition.xyz += (viewMatrix * vec4(0., lower, 0., 0.)).xyz; gl_Position = projectionMatrix * mvPosition; }`)},e}(function(e,t){let{kind:n,rim:r=1,fibre:i=0,near:a=!1,extra:o}=t,s=n===`vertex`,c=t.flags??s;return e.dithering=!0,e.customProgramCacheKey=()=>`finish ${s} ${c} ${i>0} ${a} ${o?.name??``}`,e.onBeforeCompile=e=>{let t=s?S0:[n];Object.assign(e.uniforms,Q,{uAnswerA:{value:t.map(e=>new q(...C0[e].a))},uAnswerB:{value:t.map(e=>new q(...C0[e].b))},uRim:{value:r},uFibreScale:{value:i}});let l=`varying vec3 vW; ${c?`varying vec4 vFlag;`:``} ${s?`varying vec4 vA, vB;`:``}
`;e.vertexShader=e.vertexShader.replace(`void main() {`,`${l}${c?`attribute vec4 aFlag;`:``}
${s?`uniform vec4 uAnswerA[${S0.length}], uAnswerB[${S0.length}];`:``}
${w0}
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp = vec4(transformed, 1.);
        #ifdef USE_BATCHING
          wp = batchingMatrix * wp;
        #endif
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vW = (modelMatrix * wp).xyz; ${c?`vFlag = aFlag;`:``}
        ${s?`int which = int(clamp(floor(aFlag.w * 8. + .5), 0., ${S0.length-1}.)); vA = uAnswerA[which]; vB = uAnswerB[which];`:``}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`#define SHADE_FRAGMENT
${l}uniform float uRim, uFibreScale; uniform vec3 uLeaf; uniform sampler2D uFibre; ${s?``:`uniform vec4 uAnswerA[1], uAnswerB[1];`}
${w0}
void main() {${a===`hero`?`
shadeNear(vW, uHero.w - 1.3, uHero.w - .7);`:a?`
shadeWindow(vW);`:``}`).replace(`#include <lights_lambert_fragment>`,``).replace(`#include <lights_fragment_begin>`,``).replace(`#include <lights_fragment_maps>`,``).replace(`#include <lights_fragment_end>`,``).replace(`#include <aomap_fragment>`,``).replace(`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;`,`
        vec4 A = ${s?`vA`:`uAnswerA[0]`}, B = ${s?`vB`:`uAnswerB[0]`};
        vec3 wN = normalize((vec4(normal, 0.) * viewMatrix).xyz), view = normalize(cameraPosition - vW), albedo = diffuseColor.rgb;
        ${i>0?`vec4 pile = texture2D(uFibre, vMapUv * uFibreScale); wN = normalize(wN + (vec4(pile.rg - .5, 0., 0.) * viewMatrix).xyz * .55); albedo *= .78 + pile.b * .44;`:``}
        ${a===!0?`albedo *= mix(vec3(1.), mix(uLeaf, vec3(1.), .3 + .3 * sin(vW.x * .31 + 2. * sin(vW.z * .23))), smoothstep(.02, .12, albedo.g - max(albedo.r, albedo.b)));`:``}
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
        outgoingLight += albedo * uKeyColor * (through * (B.w ${c?`+ vFlag.x`:``}));
        ${c?`
        // Glass: a deep surface with one clean light and the sky at the edge. Glow: a light of its own.
        vec3 spark = normalize(view + (vec4(-.35, .5, 0., 0.) * viewMatrix).xyz);
        outgoingLight = mix(outgoingLight, albedo * light * .6 + shadeSky(reflect(-view, wN)) * (.06 + .7 * edge) + uKeyColor * 1.6 * smoothstep(.965, .985, dot(wN, spark)), vFlag.z);
        outgoingLight += albedo * vFlag.y * 2.6;`:``}
        outgoingLight += totalEmissiveRadiance;
        //@done`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = shadeFinish(gl_FragColor.rgb, vW);
#include <tonemapping_fragment>`),o?.change(e)},e}(e,t)),ev={low:{edge:1280,ratio:1,amount:.45,calls:60,triangles:11e4},middle:{edge:1600,ratio:1.5,amount:.75,calls:85,triangles:18e4},high:{edge:2560,ratio:2,amount:1,calls:110,triangles:26e4}},tv=(e,t)=>t.set(e.x,e.y,-e.z),nv=e=>Math.PI-e;function rv(e,t=!1){e.traverse(e=>e.layers.enable(t?2:1))}async function iv(e,t){let n=t===`low`,[r,o,s]=await Promise.all([a(i(`${e}.bin`)).then(p0),ov(`${e}-color.webp`,t,!0,n).catch(av),ov(`${e}-relief.webp`,t,!1,n).catch(av)]);return{meshes:r,color:o,relief:s,geometry(t){let n=r.get(t);if(!n)throw Error(`${e} has no mesh ${t}: ${[...r.keys()].join(`, `)}`);return n.geometry},dispose(){for(let e of r.values())e.geometry.dispose();r.clear(),o?.dispose(),s?.dispose()}}}var av=e=>{if(/ 404$/.test(e.message)||e.name===`InvalidStateError`)return null;throw e};async function ov(e,t,n,r=!1){let o=await(await a(i(e))).blob(),s={premultiplyAlpha:`none`,colorSpaceConversion:`none`},c=await createImageBitmap(o,s);if(r&&c.width>512){let e={resizeWidth:c.width>>1,resizeHeight:c.height>>1,resizeQuality:`high`};c.close(),c=await createImageBitmap(o,{...s,...e})}let l=new br(c);return l.flipY=!1,l.magFilter=j,l.minFilter=N,l.generateMipmaps=!0,l.anisotropy=t===`high`?8:t===`middle`?4:2,n&&(l.colorSpace=sn),l.needsUpdate=!0,l}function sv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var cv=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),lv=(e,t,n)=>{let r=cv((n-e)/(t-e));return r*r*(3-2*r)},$=(e,t,n)=>e+(t-e)*n,uv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},dv=(e,t,n)=>e+(t-e)*n,fv=(e,t,n,r,i,a)=>{e[`${t}${n}x`]=r,e[`${t}${n}y`]=i,e[`${t}${n}z`]=a};function pv(e,t,n,r){let i=Math.sin(t*1.7),a=Math.sin(t*1.7+1.1);e.shrugL=.55,e.shrugR=-.12,e.hipsZ=-.1+i*.02,e.chestZ=-.08,e.headZ=-.17+i*.025,e.hipsX=-.05+n*.12,e.hipsY=r*.2,fv(e,`foot`,`L`,.125-r*.1,-.385,.05-n*.22+i*.035),fv(e,`foot`,`R`,-.12-r*.1,-.345,.09-n*.22+a*.045),e.toeL=.45,e.toeR=.3,e.tailAside=-.95+i*.1,e.tailDown=.85,e.tailRoll=.08+i*.06,e.brow=.15}function mv(e,t){pv(e,t,0,0);let n=Math.sin(t*34)*.006;e.long=.88,e.hipsX=.44,e.chestX=-.12,e.headX=-.3,e.headZ=-.1,fv(e,`foot`,`L`,.13,-.265,.17+n),fv(e,`foot`,`R`,-.13,-.245,.19-n),e.toeL=e.toeR=.1,e.tailAside=-1,e.tailDown=1.2,e.tailRoll=.2,e.frown=.5,e.brow=-.2,e.lid=.14,e.ears=-.5}function hv(e,t,n){pv(e,t,0,0);let r=uv(-.9,.7,n);e.long=1.05+.08*(1-Math.min(1,Math.abs(n))),e.hipsX=dv(.4,.34,r),e.chestX=dv(-.1,-.22,r),e.headX=dv(-.25,-.3,r),fv(e,`foot`,`L`,.13,dv(-.29,-.43,r),dv(-.13,-.2,r)),fv(e,`foot`,`R`,-.13,dv(-.27,-.4,r),dv(-.16,-.26,r)),e.toeL=e.toeR=dv(.7,1.15,r),e.tailAside=-.6,e.tailDown=dv(.5,.85,r),e.brow=.6,e.mouth=.35,e.ears=-.6}function gv(e,t,n,r){let i=uv(.02,.24,n),a=1-uv(-.44,-.2,n),o=(1-i)*(1-a)*(1-r),s=Math.sin(t*11)*.03,c=(e,t,n)=>e*i+t*o+n*(1-i-o);return e.long=c(1.13,.9,1.05),e.shrugL=c(.6,.1,.6),e.shrugR=.05,e.hipsX=c(.26,-.4,-.1),e.chestX=c(-.22,.22,-.02),e.chestZ=c(.1,0,-.1),e.headX=c(-.42,.05,-.28),e.headZ=-.08,fv(e,`hand`,`L`,c(.4,.34,.37-.14*r),c(.58,.16,.52+.1*r),c(.14,.2,.2+.1*r)),fv(e,`foot`,`L`,c(.035,.22,.17),c(-.5,-.2,-.42)+s*i,c(-.15,.1,.04)),fv(e,`foot`,`R`,c(-.165,-.22,-.2),c(-.47,-.18,-.35)-s*i,c(-.22,.12,.08)),e.toeL=c(1.25,.2,.5),e.toeR=c(1.1,.1,.3),e.curlL=c(.05,.6,.05+.25*r),e.tailDown=c(.55,.2,.6),e.tailAside=c(-.35,-1,-1),e.tailRoll=c(0,.25,.1),e.brow=.85,e.mouth=.62,e.ears=c(-1,.3,-.5),e.lid=-.1,i}function _v(e,t){fv(e,`hand`,`R`,-.47,t?.06:.14,-.05),e.bite=0,e.curlR=t?.85:.1}function vv(e,t,n,r){let i=(1-n)*3%1,a=uv(.1,.34,i)*(1-uv(.46,.72,i)),o=uv(.46,.56,i)*(1-uv(.92,1,i));fv(e,`hand`,`R`,-.43*r,.05,.09),e.bite=a,e.curlR=.85,e.wristRx=dv(0,-.3,a),e.mouth=Math.max(a>.75?.75*(1-o):0,o*(.14+.14*Math.sin(t*19))),e.cheeks=o*(.8+.3*Math.sin(t*19)),e.headX+=a*.12+o*.05*Math.sin(t*19),e.headY-=a*.12,e.lid=Math.max(e.lid,o*.35),e.brow+=o*.4}function yv(e,t,n){fv(e,`hand`,`R`,-.32,-.13+Math.sin(t*1.7+.5)*.015,.1-n*.12),e.curlR=.35}function bv(e,t){let n=Math.sin(t*9);fv(e,`hand`,`R`,-.34,.46+n*.12,.1),e.bite=0,e.curlR=.8,e.footLz+=n*.14,e.footRz-=n*.14,e.mouth=.65,e.brow=.8,e.long=1+n*.03}function xv(e,t,n){let r=t*15;fv(e,`hand`,`L`,.42,.24+Math.sin(r)*.2,Math.cos(r)*.2),fv(e,`hand`,`R`,-.42,.24+Math.cos(r)*.2,Math.sin(r)*.2),fv(e,`foot`,`L`,.22,-.32,Math.sin(r*.9)*.22),fv(e,`foot`,`R`,-.22,-.32,-Math.sin(r*.9)*.22),e.curlL=e.curlR=0,e.headX=-.2,e.headZ=Math.sin(r*.5)*.25,e.mouth=.9,e.brow=1,e.frown=-.8,e.lid=-.12,e.tailDown=.35,e.tailRoll=.05,e.tailAside=1+Math.sin(r*.6)*.5,e.ears=.8,e.long=1+.05*n}function Sv(e,t,n){let r=uv(.5,.9,n),i=Math.sin(t*5);e.hipsX=-.25,e.chestX=.2,e.headX=-.1,e.headZ=.14,fv(e,`foot`,`L`,.13,-.27,.33+i*.05),fv(e,`foot`,`R`,-.13,-.27,.33-i*.05),e.toeL=e.toeR=.2,fv(e,`hand`,`L`,dv(.24,.3,r),dv(-.05,.4,r),dv(.24,.12,r)+i*.03*r),fv(e,`hand`,`R`,-.34,.12,.1),e.curlR=.6,e.curlL=.05,e.brow=dv(.9,.5,r),e.frown=dv(-.8,0,r),e.mouth=dv(.1,.55,r),e.tailDown=.6,e.tailAside=.8,e.tailRoll=.15}function Cv(e,t,n){let r=t*8;fv(e,`hand`,`L`,.4,.1+Math.sin(r)*.09,.14+Math.cos(r)*.1),fv(e,`hand`,`R`,-.4,.1-Math.sin(r)*.09,.14-Math.cos(r)*.1),fv(e,`foot`,`L`,.14,-.34,Math.sin(r)*.16),fv(e,`foot`,`R`,-.14,-.34,-Math.sin(r)*.16),e.headX=-.22,e.headZ=Math.sin(r*.5)*.08,e.lid=n<.55?.85:.2,e.cheeks=n<.75?1.3:0,e.mouth=n>.75&&n<1?.4:.05,e.brow=.8,e.frown=-.7,e.ears=.7,e.tailDown=.4,e.tailAside=-1}function wv(e,t,n){let r=t*34;e.headY+=Math.sin(r)*.55*n,e.hipsY+=Math.sin(r-.9)*.4*n,e.chestY+=Math.sin(r-.4)*.3*n,e.lid=Math.max(e.lid,+(n>.15)),e.ears=Math.sin(r)*1.4*n}function Tv(e,t,n,r){let i=t*2.1*Math.PI+n*.35,a=Math.sin(i),o=Math.abs(Math.sin(i)),s=Math.sin(i*.5);return e.hipsZ=a*.2,e.chestZ=-a*.24,e.headZ=a*.16,e.hipsY=s*.3,fv(e,`hand`,`L`,.32,dv(.1,.6,uv(-.4,.6,a)),.14),fv(e,`hand`,`R`,-.32,dv(.1,.6,uv(-.4,.6,-a)),.14),e.shrugL=.35,e.shrugR=.35,e.curlL=e.curlR=.7,fv(e,`foot`,`L`,.15,-.36+Math.max(0,a)*.09,.02+Math.max(0,a)*.08),fv(e,`foot`,`R`,-.15,-.36+Math.max(0,-a)*.09,.02+Math.max(0,-a)*.08),e.long=.94+o*.12,e.mouth=.6+.2*a,e.brow=.7,e.lid=.12,e.tailDown=.45,e.tailAside=-.95+a*.45,e.tailRoll=.1,e.ears=a*.5,o*.13*r}function Ev(e,t,n,r){let i=t*(7+n)+n*9,a=Math.abs(Math.sin(t*(3.4+n*.8)+n*7))*r;return ey(e),fv(e,`hand`,`L`,.3+Math.sin(i)*.11,.56+Math.cos(i)*.02,.1),e.shrugL=.5,e.curlL=0,e.wristLz=Math.sin(i-.7)*.35,fv(e,`hand`,`R`,-.27,-.06+a*.1,.12),e.chestZ=.08,e.headZ=.1*Math.sin(i*.5),e.mouth=.55,e.brow=.6,e.tailDown=.45,e.tailAside=.9+Math.sin(t*3+n*5)*.5,e.long=.97+a*.07,a*.1}function ey(e){fv(e,`foot`,`L`,.135,-.352,.02),fv(e,`foot`,`R`,-.135,-.352,.02),e.tailDown=.45}function ty(e,t){let n=Math.abs(Math.sin(t*4.2));ey(e),fv(e,`hand`,`L`,.17,.18,.27),fv(e,`hand`,`R`,-.17,.18,.27),e.curlL=e.curlR=.9,e.headZ=Math.sin(t*2.1)*.12,e.brow=.8,e.frown=-.8,e.mouth=.2+n*.2,e.long=.97+n*.05,e.tailDown=.2}function ny(e,t){e.chestY-=.45*t,e.hipsY-=.25*t,e.headX-=.05*t,e.mouth=Math.max(e.mouth,.28*t),e.brow=Math.max(e.brow,.7*t)}var ry=e=>{let t=e/2.6%1;return dv(-1,1,uv(.05,.32,t)-uv(.55,.82,t))},iy=class{x;v=0;constructor(e=0){this.x=e}to(e,t,n,r){for(let i=Math.max(1,Math.ceil(r*t*3)),a=r/i;i>0;i--)this.v+=(t*t*(e-this.x)-2*n*t*this.v)*a,this.x+=this.v*a;return this.x}set(e){this.x=e,this.v=0}},ay=class{x=new G;v=new G;to(e,t,n,r){for(let i=Math.max(1,Math.ceil(r*t*3)),a=r/i;i>0;i--)for(let r of oy)this.v[r]+=(t*t*(e[r]-this.x[r])-2*n*t*this.v[r])*a,this.x[r]+=this.v[r]*a;return this.x}set(e){this.x.copy(e),this.v.set(0,0,0)}},oy=[`x`,`y`,`z`],sy=class{now;keys;feel;springs;constructor(e){this.feel=e,this.keys=Object.keys(e);let t=e=>Object.fromEntries(this.keys.map(t=>[t,e()]));this.now=t(()=>0),this.springs=t(()=>new iy)}to(e,t,n=1){for(let r of this.keys){let[i,a]=this.feel[r];this.now[r]=this.springs[r].to(e[r],i*n,a,t)}return this.now}kick(e,t){this.springs[e].v+=t}jump(e){for(let t of this.keys)this.springs[t].set(e[t]),this.now[t]=e[t]}},cy=new G,ly=new G,uy=new ir,dy=(e,t)=>Math.max(-t,Math.min(t,e)),fy=class{target=new G;looking=!1;most=1.15;yaw=new iy;pitch=new iy;eyeX=new iy;eyeY=new iy;blink=0;next;seed;speed=new ay;last=new G;lags=Array.from({length:8},()=>new ay);fresh=!0;constructor(e){this.seed=e,this.next=1+e*2}look(e){this.looking=e!==null,e&&this.target.copy(e)}cut(){this.fresh=!0}face(e,t,n){this.next-=t,this.next<0&&(this.next=1.8+(Math.sin(n*91.7+this.seed*40)+1)/2*3.6,this.blink=.15),this.blink>0&&(this.blink-=t,e.lid=1);let r=Math.sin(n*2.3+this.seed*9);e.chestX+=r*.018,e.long+=r*.006}frame(e,t){let n=0,r=0;this.looking&&(e.root.updateWorldMatrix(!0,!1),cy.copy(this.target),e.root.worldToLocal(cy),cy.y-=e.tall+.12,n=Math.atan2(cy.x,cy.z),r=Math.atan2(-cy.y,Math.hypot(cy.x,cy.z)),Math.abs(n)>2.5&&(n=Math.sign(n)*2.5));let i=e.gaze,a=dy(n,this.most),o=dy(r,.6);if(Math.abs(a-this.yaw.x)>.9&&this.blink<=0&&this.next>.5&&(this.next=0),i.yaw=this.yaw.to(a*.86,8.5,.75,t),i.pitch=this.pitch.to(o*.8,8.5,.75,t),i.eyeX=this.eyeX.to(dy(n-i.yaw,.42),45,1,t),i.eyeY=this.eyeY.to(dy(-(r-i.pitch),.3),45,1,t),cy.setFromMatrixPosition(e.root.matrixWorld),this.fresh||cy.distanceToSquared(this.last)>9){this.fresh=!1,this.last.copy(cy),this.speed.set(ly.set(0,0,0));for(let e of this.lags)e.set(ly)}if(t<=0)return;ly.copy(cy).sub(this.last).divideScalar(Math.max(t,1/240)),this.last.copy(cy),this.speed.to(ly,16,1,t),e.root.getWorldQuaternion(uy).invert(),cy.copy(this.speed.x).applyQuaternion(uy).multiplyScalar(-.16);let s=cy.length();s>1&&cy.divideScalar(s);for(let n=0;n<8;n++)e.drag[n].copy(this.lags[n].to(n?ly:cy,15-n*.6,.38+n*.05,t)),ly.copy(this.lags[n].x)}},py=`hipsX.hipsY.hipsZ.chestX.chestY.chestZ.headX.headY.headZ.handLx.handLy.handLz.handRx.handRy.handRz.footLx.footLy.footLz.footRx.footRy.footRz.wristLx.wristLz.wristRx.wristRz.curlL.curlR.bite.toeL.toeR.shrugL.shrugR.tailDown.tailAside.tailRoll.long.lid.brow.frown.mouth.cheeks.ears`.split(`.`),my=Object.fromEntries(py.map(e=>[e,0]));Object.assign(my,{handLx:.3,handLy:-.1,handLz:.1,handRx:-.3,handRy:-.1,handRz:.1,footLx:.12,footLy:-.35,footLz:0,footRx:-.12,footRy:-.35,footRz:0,curlL:.25,curlR:.25,tailDown:.75,tailAside:-.8,long:1});var hy=()=>({...my}),gy=e=>Object.assign(e,my),_y=[[/^hand/,19,.62],[/^foot/,13,.42],[/^wrist|^curl/,24,.8],[/^bite/,15,.8],[/^head/,15,.62],[/^hips|^chest/,14,.6],[/^tail/,7,.5],[/^toe|^shrug/,16,.6],[/^long/,26,.38],[/^lid/,60,1],[/^ears/,18,.3],[/./,20,.8]],vy=py.map(e=>_y.find(([t])=>t.test(e))[1]),yy=py.map(e=>_y.find(([t])=>t.test(e))[2]),by=class{now=hy();speed=new Float64Array(py.length);to(e,t,n=1){let r=Math.max(1,Math.ceil(t*90));for(let i=0;i<py.length;i++){let a=py[i],o=vy[i]*n,s=2*yy[i]*o,c=Math.max(r,Math.ceil(t*o*2)),l=t/c,u=this.now[a],d=this.speed[i];for(let t=0;t<c;t++)d+=(o*o*(e[a]-u)-s*d)*l,u+=d*l;this.now[a]=u,this.speed[i]=d}return this.now}kick(e,t){this.speed[py.indexOf(e)]+=t}jump(e){Object.assign(this.now,e),this.speed.fill(0)}};function xy(e,t,n,r){Sv(e,t,0),e.handLx=.24,e.handRx=-.24,e.handLy=e.handRy=.02,e.handLz=e.handRz=.34,e.curlL=e.curlR=.89,e.hipsZ=-.12*n,e.headZ=.19*n,e.headX=r?-.42:-.15,e.chestX=r?-.52:-.21,e.tailDown=.4,e.tailAside=-.86,e.mouth=.48,e.brow=.68}function Sy(e){let t=wr(e.friend);return{x:S(t)+(e.caught%2?-6.66:6.66),y:2.22,z:t}}var Cy={uStill:{value:null},uStillArea:{value:new q},uMoving:{value:null},uMovingArea:{value:new q},uStillPower:{value:1}},wy=`
uniform sampler2D uStill, uMoving; uniform vec4 uStillArea, uMovingArea; uniform float uStillPower;
/** x: how much sun arrives, y: how much sky arrives. */
vec2 fallen(vec3 p) {
  vec2 at = p.xz - uKey.xz / uKey.y * p.y;
  vec2 still = 1. - texture2D(uStill, (at - uStillArea.xy) * uStillArea.zw).rg * vec2(uStillPower, 1.);
  #ifdef MOVING
  vec2 m = (at - uMovingArea.xy) * uMovingArea.zw, e = abs(m - .5);
  still.x *= 1. - texture2D(uMoving, m, 1.3).r * (1. - smoothstep(.42, .5, max(e.x, e.y)));
  #endif
  return still;
}`,Ty=26,Ey=3e4,e2=5,t2=1e4,n2={low:[55,95e3],middle:[80,16e4],high:[104,24e4]};function r2(e,t){let n=null,r=new vs({fog:!1,toneMapped:!1,side:2}),i=new ep;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let a=(e,t,n)=>new Sr(e,t,{minFilter:n?N:j,magFilter:j,generateMipmaps:n,depthBuffer:!1}),o=t===`low`?768:1024,s=t===`high`?512:384,c=a(o/2,o,!0),l=t===`low`?null:a(s,s,!0),u=l&&a(s,s,!1),d=!1;Cy.uStill.value=c.texture,Cy.uMoving.value=l?.texture??c.texture;let f=new lc(new ld(2,2)),p=new la;p.add(f),f.frustumCulled=!1;let m=new bd({depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uMap:{value:null},uStep:{value:new W}},vertexShader:`varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uStep;
      void main() { vec2 sum = vec2(0.); float all = 0.;
        for (int i = -8; i <= 8; i++) { float f = float(i), w = exp(-f * f / 26.); sum += vec2(texture2D(uMap, vUv + uStep * f).r, texture2D(uMap, vUv + uStep * f * 3.4).g) * w; all += w; }
        gl_FragColor = vec4(sum / all, 0., 1.); }`}),h=new bd({depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uMap:{value:u?.texture??null},uStep:{value:1/s}},vertexShader:m.vertexShader,fragmentShader:`varying vec2 vUv; uniform sampler2D uMap; uniform float uStep;
      float at(float x, float y) { return texture2D(uMap, vUv + vec2(x, y) * uStep).r; }
      void main() { gl_FragColor = vec4((at(0., 0.) * 2. + at(1.5, .6) + at(-1.5, -.6) + at(-.6, 1.5) + at(.6, -1.5) + (at(2.6, -2.) + at(-2.6, 2.) + at(2., 2.6) + at(-2., -2.6)) * .6) / 8.4, 0., 0., 1.); }`});function g(e,t,n,r,a){let o=a?1/Q.uKey.value.y:0,s=Q.uKey.value.x*o,c=Q.uKey.value.z*o,l=2/n,u=2/r;i.projectionMatrix.set(l,-s*l,0,-e*l-1,0,-c*u,u,-t*u-1,0,-.01,0,0,0,0,0,1),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function _(t,n,a){let o=e.toneMapping;e.toneMapping=0,t.overrideMaterial=r,i.layers.set(a),e.setRenderTarget(n),e.render(t,i),e.setRenderTarget(null),t.overrideMaterial=null,e.toneMapping=o}return{use(e){n=e},bake(e,t,n,r,i){for(let a of this.steps(e=>e(),e,t,n,r,i));},*steps(n,s,l,u,d,h){Cy.uStillArea.value.set(l,u,1/d,1/h);let v=a(o/2,o,!1),y=a(o/2,o,!1),b=[];s.traverse(e=>{if(!e.isMesh||!e.layers.isEnabled(1))return;let t=e.isInstancedMesh||e.isBatchedMesh?0:e.geometry.index?.count??0;if(t<=t2*3)b.push({o:e,from:0,count:0});else for(let n=0;n<t;n+=t2*3)b.push({o:e,from:n,count:Math.min(t2*3,t-n)})});try{for(let i of[!1,!0])for(let a=0;a<b.length;)r.color.set(i?65280:0xff0000),r.blending=i?2:1,g(l,u,d,h,!i),n(()=>{let{render:n}=e.info,r=n.triangles,[o,c]=n2[t];do{e.autoClear=!i&&a===0;let{o:t,from:n,count:r}=b[a++],o=t.geometry.drawRange,c=o.start,l=o.count;r&&t.geometry.setDrawRange(n,r),t.layers.enable(e2),_(s,v,e2),t.layers.disable(e2),r&&t.geometry.setDrawRange(c,l)}while(a<b.length&&n.triangles-r<Ey&&n.calls<o&&n.triangles<c)}),e.autoClear=!0,r.blending=1,r.color.set(0xff0000),yield;let a=(t,n,r,a)=>{f.material=m,i.layers.set(0),m.uniforms.uMap.value=t.texture,m.uniforms.uStep.value.set(r,a),e.setRenderTarget(n),e.render(p,i),e.setRenderTarget(null)};a(v,y,.045/d,0),yield,a(y,c,0,.045/h)}finally{v.dispose(),y.dispose()}},rest(){l&&!d&&(d=!0,e.setRenderTarget(l),e.clear(),e.setRenderTarget(null))},follow(t,r,a){if(!l||!u)return;d=!1;let o=Ty/l.width,s=Math.round((r-Ty/2)/o)*o,c=Math.round((a-Ty/2)/o)*o;Cy.uMovingArea.value.set(s,c,1/Ty,1/Ty),g(s,c,Ty,Ty,!0),n?.lend(r,a,Ty/2),_(t,u,2),n?.back(),f.material=h,i.layers.set(0),e.setRenderTarget(l),e.render(p,i),e.setRenderTarget(null)},dispose(){c.dispose(),l?.dispose(),u?.dispose(),h.dispose(),n?.dispose(),r.dispose(),m.dispose(),f.geometry.dispose()}}}var i2=2.2,a2=(e,t,n,r)=>{let i=Math.abs(e.x-t.x)+Math.abs(e.y-t.y)+Math.abs(e.z-t.z)>i2?1:n;r.x=e.x+(t.x-e.x)*i,r.y=e.y+(t.y-e.y)*i,r.z=e.z+(t.z-e.z)*i},o2=()=>({x:0,y:0,z:0}),s2={cotton:{shape:0,out:2.2,up:1.8,fall:1.2,drag:3.2,life:1.1,size:.34,colors:[[.95,.96,1],[.86,.92,1]]},petal:{shape:1,out:1.6,up:1.5,fall:1.1,drag:1.6,life:2.2,size:.2,colors:[[1,.36,.55],[1,.72,.2],[1,.55,.68]]},drop:{shape:2,out:2.1,up:4.8,fall:12,drag:.4,life:.95,size:.17,colors:[[.35,.7,.95],[.75,.92,1]]},goo:{shape:2,out:2.6,up:4.2,fall:11,drag:.5,life:.95,size:.24,colors:[[.36,.17,.08],[.56,.3,.15]]},leaf:{shape:1,out:1.4,up:1.2,fall:1.5,drag:1.8,life:1.3,size:.1,colors:[[.24,.5,.12],[.36,.6,.18]]},spark:{shape:3,out:2.6,up:2.2,fall:2,drag:2.4,life:.7,size:.16,colors:[[1,.86,.4],[1,.95,.75]]},gold:{shape:4,out:2.4,up:3.4,fall:5,drag:2,life:.7,size:.3,colors:[[1,.72,.08],[1,.9,.5]]},star:{shape:4,out:4.6,up:5,fall:5.5,drag:1.7,life:1.25,size:.85,colors:[[1,.72,.08],[1,.9,.5],[.95,.22,.2],[.25,.6,.95]]},dizzy:{shape:4,out:.1,up:.3,fall:.2,drag:2,life:.6,size:.5,colors:[[1,.78,.15],[1,.92,.6]]},banana:{shape:5,out:3.6,up:5.6,fall:8,drag:.9,life:1.25,size:.62,colors:[[1,.78,.12],[1,.88,.36]]}},c2=160;function l2(e,t=()=>!1){let n=new tp,r=e=>{let t=new Ec(new Float32Array(c2*e),e);return t.setUsage(pn),t},i=r(4),a=r(4),o=r(4),s=r(4),c=0;n.setAttribute(`position`,new Y(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`aFrom`,i),n.setAttribute(`aSpeed`,a),n.setAttribute(`aForm`,o),n.setAttribute(`aTint`,s);for(let e=0;e<c2;e++)i.setW(e,-99);let l=new bd({uniforms:{...Q},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:2,vertexShader:`${w0} attribute vec4 aFrom, aSpeed, aForm, aTint; varying vec2 vP; varying vec4 vTint; varying float vAge, vTurn; varying vec3 vW;
      void main() { float age = uTime - aFrom.w, t = age / aForm.x; if (t < 0. || t > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float drag = aForm.z; vW = aFrom.xyz + aSpeed.xyz * (1. - exp(-drag * age)) / drag; vW.y -= .5 * aSpeed.w * age * age / (1. + drag * age * .6);
        float grow = min(t * 9., 1.) * (1. - smoothstep(.72, 1., t)) * (aTint.w > .5 && aTint.w < 1.5 ? smoothstep(4.2, 5.6, distance(vW, cameraPosition)) : 1.), a = aForm.w * 6.3 + age * (aForm.w - .5) * 7., c = cos(a), s = sin(a); vP = position.xy; vTint = aTint; vAge = t;
        vec2 q = position.xy; vTurn = 1.; if (aTint.w > .5 && aTint.w < 1.5) { vTurn = sin(age * (5. + aForm.w * 4.) + aForm.w * 9.); q.x *= .35 + .65 * abs(vTurn); }
        q = mat2(c, s, -s, c) * q * aForm.y * grow; vec4 v = viewMatrix * vec4(vW, 1.); v.xy += q; gl_Position = projectionMatrix * v; }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec2 vP; varying vec4 vTint; varying float vAge, vTurn; varying vec3 vW;
      void main() { float d = length(vP), a = atan(vP.y, vP.x), k; vec3 c = vTint.rgb; float lit = .72 + .3 * vP.y;
        if (vTint.w < .5) { float rag = .66 + .2 * abs(sin(a * 2.5 + vTint.r * 9.)); k = 1. - smoothstep(rag - .16, rag, d); lit = .62 + .34 * vP.y + .2 * (1. - d); }
        else if (vTint.w < 1.5) { vec2 q = vP; q.x *= 1.5 + .5 * q.y; k = 1. - smoothstep(.82, .92, length(q)); lit = .8 + .3 * vTurn - .25 * (1. - smoothstep(.02, .07, abs(vP.x))); }
        else if (vTint.w < 2.5) { k = 1. - smoothstep(.62, .74, d); lit = .7 + .3 * vP.y + 1.1 * (1. - smoothstep(.1, .2, length(vP - vec2(-.22, .28)))); }
        else if (vTint.w > 4.5) { vec2 q = vP + vec2(0., .42); float r = length(q), arc = atan(q.x, q.y), thick = .24 * (1. - smoothstep(.75, 1.15, abs(arc))); k = 1. - smoothstep(thick, thick + .05, abs(r - .72)); lit = .78 + .5 * smoothstep(-.1, .2, r - .72); c *= 1. - .65 * smoothstep(.95, 1.02, abs(arc)); }
        else if (vTint.w > 3.5) { float b = abs(mod(a, 1.2566) - .6283), edge = min(.84, .2488 / (.2704 * cos(b) + .5479 * sin(b))); k = 1. - smoothstep(edge - .05, edge, d); // cut from felt, with a light seam inside its edge
          lit = .9 + .24 * vP.y - .3 * smoothstep(edge - .16, edge - .06, d); lit += .45 * (1. - smoothstep(.02, .05, abs(d - edge * .68))) * step(0., sin(a * 25.)); }
        else { float star = .34 + .26 * pow(abs(cos(a * 2.)), 5.); k = 1. - smoothstep(star, star + .12, d); lit = 1.9; }
        if (k < .01) discard; vec3 light = uKeyColor * .42 + uFillUp * .45;
        gl_FragColor = shadeBlend(vec4(c * light * lit * k, k), vW);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new lc(n,l);return u.frustumCulled=!1,u.renderOrder=6,u.name=`burst`,{root:u,at(n,r,l){let u=s2[n],d=t(),f=Math.max(1,Math.round(l*e*(d?.5:1)));for(let e=0;e<f;e++){let t=Math.random()*6.283,n=u.out*(.35+Math.random()*.8),l=c;c=(c+1)%c2;let f=u.colors[(e+(c>>3))%u.colors.length];i.setXYZW(l,r.x+Math.cos(t)*.12,r.y,-r.z+Math.sin(t)*.12,Q.uTime.value),a.setXYZW(l,Math.cos(t)*n,u.up*(.5+Math.random()*.7),Math.sin(t)*n,u.fall),o.setXYZW(l,u.life*(.7+Math.random()*.5),u.size*(.65+Math.random()*.7)*(d?.45:.6),u.drag,Math.random()),s.setXYZW(l,f[0],f[1],f[2],u.shape)}i.needsUpdate=a.needsUpdate=o.needsUpdate=s.needsUpdate=!0},dispose(){n.dispose(),l.dispose()}}}var u2=Math.PI/180,d2=50,f2={back:5.8,high:5.55,pitch:-13,look:16,turn:2.6,aside:.8,side:6.5,bank:.022,fov:54,fast:.6,wider:5};function p2(){let e=new Ef(d2,1.6,.15,420),t={x:0,y:0,z:0},n=new Ef,r=new G,i=(e,t)=>1-Math.exp(-e*t),a=0,o=!0,s=0,c=0,l=null,u=0,d=!1,f=1.3,p=180,m=0,h=0,g=0,_=0,v=0;return{camera:e,cut(){o=!0,s=_=h=v=0},rest(e,t=1.3){f=t,e?((o||u===0)&&(u=o?1:.001),l=e):l&&u>.999&&(u=.999),d=!e},kick(e){s=Math.min(1,s+e)},resize(t,n){e.aspect=t/n,p=2*Math.atan(Math.tan(46*u2)/e.aspect)/u2,e.fov=Math.min(p,d2),e.updateProjectionMatrix()},frame(y,b,x){let C=function(n,r,l){let{pos:u}=r.monkey,d=r.rush,f=d.free,y=f?d.z:u.z,b=f?d.side+S(y):u.x,x=o,C=S(y),w=C+(b-C)*f2.aside,T=Math.atan((S(y+f2.look)-S(y-2))/(f2.look+2));a+=(T-a)*(x?1:i(f2.turn,n)),x&&(t.x=w-C,m=y,g=0),o=!1,t.x+=(w-C-t.x)*i(f2.side,n);let E=y-m-(f&&r.phase!==`ready`?d.speed*n:0);Math.abs(E)>.3&&(g-=E),m=y,g*=Math.exp(-5*n),t.z=y+g,h=d.fling>=0||d.high||h>.01?h+(Math.max(0,d.fling>=0?d.up-1:d.high?.on===`sky`?d.lift-.6:d.high?d.lift*.6:0)*(d.high?.on===`sky`?.94:.82)-h)*(x?1:i(9,n)):0,t.y=f2.high+h;let D=r.level.course?.gadgets?.chapter===`turbo`;v+=((l?0:d.clean)-v)*i(1.5,n);let O=f2.fov+f2.wider*v,k=Math.min(p,O),A=(f2.back+f2.fast*v+(D?1.65:0))*Math.tan(O*u2/2)/Math.tan(k*u2/2);e.position.set(C+t.x-Math.sin(a)*A,t.y,-(t.z-Math.cos(a)*A)),c+=n,s=l?0:Math.max(0,s-3*n);let j=s*s;return _=l?0:_+(cv((t.x-(w-C))*f2.bank,-.05,.05)-_)*i(12,n),e.rotation.set((f2.pitch-(D?3:0))*u2+Math.sin(c*38)*j*.012,-a+Math.sin(c*29)*j*.008,_,`YXZ`),k}(y,b,x);if(l){u=cv(u+(d?-y:y)/(x?.01:f));let t=u*u*(3-2*u);tv(l.eye,n.position),n.position.y+=x?0:Math.sin(c*.5)*.06,n.lookAt(tv(l.at,r)),e.position.lerp(n.position,t),e.quaternion.slerp(n.quaternion,t),C+=(Math.min(l.fov,p)-C)*t,d&&u===0&&(l=null)}Math.abs(C-e.fov)>.01&&(e.fov=C,e.updateProjectionMatrix()),e.updateMatrixWorld()}}}var m2=/^(cord|leaf|flower|bud)\b/,h2=e=>!!(e.layers.mask&4),g2=e=>e.index?.count??e.attributes.position.count;function _2(e,t){let n=[],r=[],i=[],a=new G,o=new Tr,s=new Map;return e.traverse(e=>{if(h2(e)){if(e instanceof bc){let t=s.get(e.skeleton);if(!t)s.set(e.skeleton,e);else{let[r,i]=g2(t.geometry)<g2(e.geometry)?[t,e]:[e,t];n.push({full:i,light:r,was:!1,wasLight:!1})}}else if(e instanceof sl){let t=e.parent?.children.find(t=>t instanceof sl&&t!==e&&g2(t.geometry)<g2(e.geometry)),n=t&&function(e){let t=e.attributes.aRole,n=e.attributes.position,r=e.index;if(!t||!r)return null;let i=[],a=[],o=new Set,s=new Map,c=e=>{let t=s.get(e);return t===void 0&&(t=i.length/3,i.push(n.getX(e),n.getY(e),n.getZ(e)),s.set(e,t)),t};for(let e=0;e<r.count;e+=3){let n=r.getX(e);if(t.getW(n)<.5){a.push(c(n),c(r.getX(e+1)),c(r.getX(e+2)));continue}if(t.getW(n)>1.5)continue;let s=t.getX(n),l=t.getY(n),u=t.getZ(n),d=`${s} ${l} ${u}`;if(o.has(d))continue;o.add(d);let f=i.length/3;for(let e=0;e<6;e++)i.push(s+Math.sin(e*1.047)*.27,l+.03,u+.1+Math.cos(e*1.047)*.27);for(let e=1;e<5;e++)a.push(f,f+e,f+e+1)}let l=new os;return l.setAttribute(`position`,new Y(new Float32Array(i),3)),l.setIndex(a),l}(t.geometry);n&&r.push({mesh:e,full:e.geometry,light:n})}else if(e instanceof ou){let n=[...t.meshes.keys()].filter(e=>!m2.test(e)),r=new Int32Array(n.length);try{n.forEach((i,a)=>{if(e.getGeometryRangeAt(a).indexCount!==g2(t.geometry(i)))throw Error(i);let o=n.indexOf(`${i}.light`);r[a]=o<0?a:o}),i.push({mesh:e,light:r,copies:[],full:[]})}catch{}}}}),{lend(e,t,s){for(let r of n){r.was=r.full.visible,r.wasLight=r.light.visible,a.setFromMatrixPosition(r.full.matrixWorld);let n=Math.max(Math.abs(a.x-e),Math.abs(a.z-t))<s+a.y*1.2;r.light.visible=n&&(r.was||r.wasLight),r.full.visible=!1}for(let e of r)e.mesh.geometry=e.light;for(let n of i){n.copies.length=n.full.length=0;let r=n.mesh.instanceCount;for(let i=0;i<r;i++){if(!n.mesh.getVisibleAt(i)||(n.mesh.getMatrixAt(i,o),Math.abs(o.elements[12]-e)>s+9||Math.abs(o.elements[14]-t)>s+9))continue;let r=n.mesh.getGeometryIdAt(i),a=n.light[r];a!==r&&(n.copies.push(i),n.full.push(r),n.mesh.setGeometryIdAt(i,a))}}},back(){for(let e of n)e.full.visible=e.was,e.light.visible=e.wasLight;for(let e of r)e.mesh.geometry=e.full;for(let e of i)e.copies.forEach((t,n)=>e.mesh.setGeometryIdAt(t,e.full[n]))},dispose(){for(let e of r)e.light.dispose()}}}var v2=48,y2=.62;function b2(e){let t=[],n=[];for(let e=0;e<=6;e++)for(let n=0;n<=48;n++)t.push(n/48*Math.PI*2,e/6,0);for(let e=0;e<6;e++)for(let t=0;t<48;t++){let r=e*49+t;n.push(r,r+1,r+48+1,r+1,r+48+2,r+48+1)}let r=new os;r.setAttribute(`position`,new Y(new Float32Array(t),3)),r.setIndex(n);let i={value:0},a=new bd({side:2,uniforms:{...Q,uAge:i,uWet:{value:new G(...e.shallow).multiplyScalar(1.35)}},vertexShader:`${w0} uniform float uAge; varying vec3 vW, vN; varying float vUp;
      vec3 place(float a, float h) {
        float rise = 1. - pow(1. - min(uAge * 4.2, 1.), 3.), sink = smoothstep(.38, 1., uAge), point = .55 + .32 * pow(.5 + .5 * sin(a * 9. + .7 * sin(a * 4.)), 2.) + .16 * sin(a * 5. + 1.);
        float top = h * rise * point * (1. - sink * 1.1), out_ = .42 + .5 * uAge + h * h * (.34 + .4 * uAge); return vec3(cos(a) * out_, top - .12 - sink * .15, sin(a) * out_); }
      void main() { vec3 q = place(position.x, position.y), t = place(position.x + .03, position.y) - q, b = place(position.x, position.y + .04) - q; vUp = position.y;
        vN = normalize(cross(b, t)) * mat3(1.); vec4 w = modelMatrix * vec4(q, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} uniform vec3 uWet; varying vec3 vW, vN; varying float vUp;
      void main() { vec3 n = normalize(vN), view = normalize(cameraPosition - vW); if (dot(n, view) < 0.) n = -n;
        vec3 cloth = mix(uWet, vec3(.8, .92, 1.), smoothstep(.72, .96, vUp) * .8), c = cloth * shadeLight(vW, n);
        float h = max(dot(n, normalize(uKey + view)), 0.), graze = 1. - max(dot(n, view), 0.);
        c = mix(c, shadeSky(reflect(-view, n)), .1 + .4 * graze * graze) + uKeyColor * (pow(h, 14.) * .16 + pow(h, 60.) * .3);
        gl_FragColor = vec4(shadeFinish(c, vW), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new lc(r,a);return o.visible=!1,o.frustumCulled=!1,o.name=`crown`,{root:o,at(e,t){o.position.set(e.x,0,-e.z),o.scale.setScalar(t),i.value=0,o.visible=!0},frame(e){o.visible&&(i.value+=e/y2,i.value>=1&&(o.visible=!1))},dispose(){r.dispose(),a.dispose()}}}var x2={sun:{side:52,up:43},key:[2.3,1.94,1.36],fillUp:[.24,.38,.68],fillDown:[.2,.24,.13],front:[.36,.33,.29],rim:[2.3,1.95,1.35],queen:[1.1,.62,.42],haze:[.32,.6,.92],hazeKey:[.8,.78,.7],air:[.0082,17,.92],skyHigh:[.03,.24,.8],shadeTint:[.94,.99,1.09],lightTint:[1.03,1,.95],grade:[1.16,1.12,.2,1],greens:[[.085,.2,.026],[.125,.235,.03],[.055,.16,.03],[.175,.265,.036],[.07,.19,.055]],leaf:[1,1,1],sand:[.42,.27,.125],shallow:[.05,.3,.42],deep:[.012,.095,.36],toy:{side:27,up:13.5,size:6.5},glow:.1},S2={bank:{high:0,from:1,to:3},hills:{near:.75,far:3.1,valley:5.2},lighthouse:{aside:13,behind:46,size:27},beach:.74,sky:{clouds:1,edge:0,hills:1,stars:0},flow:0,stones:0,falls:!1,plants:{trees:.75,reeds:.3,stones:.32,meadow:1},floats:{lilies:.62,leaves:[5212720,8035380,0xc98f30]}},C2={...x2,sun:{side:33,up:14},key:[3.9,1.62,.66],fillUp:[.27,.26,.74],fillDown:[.24,.13,.26],front:[.33,.25,.36],rim:[4.2,1.7,.7],haze:[.66,.27,.36],hazeKey:[1.35,.5,.2],air:[.0055,26,.92],skyHigh:[.07,.075,.38],shadeTint:[.95,.93,1.16],lightTint:[1.05,1,.95],grade:[1.12,1.24,.28,.98],greens:[[.05,.16,.085],[.1,.2,.075],[.035,.12,.09],[.2,.2,.07],[.06,.13,.12]],leaf:[1.05,.92,1.1],sand:[.72,.47,.23],shallow:[.1,.4,.42],deep:[.02,.085,.27],toy:{side:29,up:7.5,size:11},glow:.14,dusk:{key:[.95,.5,.62],fillUp:[.2,.24,.72],fillDown:[.13,.11,.28],front:[.3,.27,.42],rim:[1.5,.95,1.7],haze:[.2,.13,.37],hazeKey:[.62,.25,.33],skyHigh:[.03,.04,.25],shallow:[.07,.27,.43],deep:[.018,.055,.24]},lamp:{key:[3.7,2.15,.82],fillUp:[.25,.25,.68],fillDown:[.34,.2,.18],front:[.62,.43,.3],rim:[4,2.5,1.1],haze:[.44,.24,.42],hazeKey:[1.75,.88,.3],skyHigh:[.05,.055,.32],shallow:[.12,.42,.42],deep:[.025,.09,.27]}},w2={bank:{high:0,from:1,to:3},hills:{near:.8,far:3,valley:7},lighthouse:{aside:15,behind:17,size:30},beach:6.5,sea:{coast:13,isle:2.5,reef:1},sky:{clouds:1.75,edge:1,hills:.75,stars:7},flow:0,stones:0,falls:!1,plants:{trees:.7,reeds:0,stones:.2,meadow:.8},floats:{lilies:0,leaves:[]}},T2={...x2,sun:{side:41,up:24},key:[3.3,1.98,.78],fillUp:[.25,.33,.66],fillDown:[.3,.22,.1],front:[.32,.3,.33],rim:[3.6,2.1,.8],haze:[.7,.52,.42],hazeKey:[1.75,.92,.3],air:[.0085,17,.88],skyHigh:[.1,.27,.66],shadeTint:[.93,.97,1.13],lightTint:[1.06,1,.9],grade:[1.16,1.2,.26,.93],greens:[[.26,.15,.045],[.16,.17,.035],[.085,.135,.035],[.31,.145,.055],[.12,.15,.035]],leaf:[1.6,.7,.42],sand:[.4,.23,.1],shallow:[.075,.34,.33],deep:[.012,.13,.2],toy:{side:27,up:10.5,size:8},glow:.13},E2={bank:{high:1.15,from:.75,to:2.6},hills:{near:1.05,far:3.6,valley:6},lighthouse:{aside:12,behind:24,size:29},beach:.74,sky:{clouds:1,edge:0,hills:1,stars:0},flow:1.15,stones:1,falls:!0,plants:{trees:.72,reeds:.16,stones:.5,meadow:.9},floats:{lilies:0,leaves:[0xd9982c,0xc4662a,0x9a9a30]}},e4={...x2,sun:{side:40,up:34},key:[1.3,1.1,1.75],fillUp:[.27,.26,.78],fillDown:[.72,.24,.1],front:[.42,.34,.42],rim:[1.5,1.2,2.5],haze:[.3,.17,.5],hazeKey:[.62,.36,.78],air:[.0075,18,.9],skyHigh:[.045,.05,.3],shadeTint:[1,.94,1.12],lightTint:[1.05,.98,.98],grade:[1.14,1.16,.26,1.06],greens:[[.13,.07,.22],[.2,.085,.21],[.07,.075,.2],[.27,.1,.16],[.06,.13,.19]],leaf:[.75,.62,1.5],sand:[.36,.17,.17],shallow:[1,.33,.035],deep:[.34,.03,.036],toy:{side:24,up:15,size:8},glow:.2},t4={pond:S2,river:E2,ocean:w2,volcano:{bank:{high:.8,from:.8,to:3},hills:{near:.9,far:4.2,valley:6},lighthouse:{aside:13,behind:30,size:27},beach:.8,lava:.22,lanterns:8.5,sky:{clouds:.9,edge:.35,hills:1.05,stars:26,cone:!0,moon:!0},flow:0,stones:0,falls:!1,plants:{trees:.26,reeds:0,stones:.4,meadow:.5},floats:{lilies:0,leaves:[]}}},n4={river:{dense:`canyon`,clearing:`bank`,tunnel:`canyon`,trunk:`bridges`,roots:`falls`},ocean:{dense:`palms`,clearing:`open`,tunnel:`kelp`,trunk:`masts`,roots:`palms`},volcano:{dense:`seams`,clearing:`terrace`,tunnel:`ribs`,trunk:`ribs`,roots:`smoke`}},r4=(e,t)=>t.map(t=>({...t,kind:n4[e??`pond`]?.[t.kind]??t.kind})),i4={dense:{roof:1,wall:1,gloom:1},clearing:{roof:0,wall:.3,gloom:0},tunnel:{roof:.25,wall:1,gloom:1},trunk:{roof:.15,wall:.75,gloom:.45},roots:{roof:.5,wall:.85,gloom:.8},canyon:{roof:.45,wall:1,gloom:.5},bridges:{roof:.2,wall:.9,gloom:.35},falls:{roof:.2,wall:.95,gloom:.4},bank:{roof:0,wall:.2,gloom:0},palms:{roof:0,wall:.5,gloom:0},kelp:{roof:0,wall:.8,gloom:.3},masts:{roof:0,wall:.5,gloom:0},open:{roof:0,wall:.1,gloom:0},ribs:{roof:0,wall:.9,gloom:.5},seams:{roof:0,wall:1,gloom:.6},smoke:{roof:0,wall:.6,gloom:.3},terrace:{roof:0,wall:.25,gloom:0}},a4=22,o4=3,s4=(e,t)=>{let n=e[0].kind;for(let r of e)t>=r.from&&(n=r.kind);return n},c4=(e,t)=>{let n=e[0].amount??1;for(let r of e)t>=r.from-4&&(n=r.amount??1);return Math.min(1,Math.max(.5,n))};function l4({line:e,pathWidth:t,sections:n}){let r=t=>{let n=1;for(;n<e.length-1&&e[n].z<t;)n++;return{a:e[n-1],b:e[n],t:Math.min(1,Math.max(0,(t-e[n-1].z)/(e[n].z-e[n-1].z||1)))}};return{z0:e[0].z,z1:e[e.length-1].z,middle(e){let{a:t,b:n,t:i}=r(e);return $(t.x,n.x,i)},half(e){let{a:n,b:i,t:a}=r(e);return($(n.paths,i.paths,a)-1)/2*t+1.8},mood(e){let t=i4[n[0].kind],r=t;for(let i of n.slice(1)){let n=i4[i.kind],a=n.wall<t.wall?lv(i.from-a4,i.from+o4,e):lv(i.from-o4,i.from+a4,e);t=n,a>0&&(r={roof:$(r.roof,n.roof,a),wall:$(r.wall,n.wall,a),gloom:$(r.gloom,n.gloom,a)})}return r}}}function u4(e){if(!e.sections||!e.course)return[];let t=r4(e.place,e.sections),n=sv(e.seed*41+6),r=[],i=e.shore.map(e=>e.z),a=(t,n)=>{let r=n*-1e9;for(let i of e.shore)Math.abs(i.z-t)<4&&(r=n>0?Math.max(r,i.x):Math.min(r,i.x));return r},o=[...e.hazards.flatMap(e=>[e.from,e.to].map(t=>({x:t.x,z:t.z,r:e.radius+2.2}))),...e.blockers.map(e=>({x:e.pos.x,z:e.pos.z,r:Math.hypot(e.size.x,e.size.z)/2+1.8})),...e.vines.filter(e=>e.way===`sky`).map(e=>({x:e.anchor.x,z:e.anchor.z,r:5.5}))],s=1,c=Math.max(...i)-4;for(let e=Math.min(...i)+3;e<c;e+=9+n()*4){let i=s4(t,e);if(i===`kelp`||i===`masts`&&n()<.2)continue;s=s===1?-1:1;let c=null;for(let t=-4;t<=4;t+=.8)for(let n of[1.6,2.6,3.8]){let r=e+t,i=a(r,s)+s*n,l=Math.abs(t)+n;(!c||l<c.cost)&&o.every(e=>Math.hypot(e.x-i,e.z-r)>e.r)&&(c={cost:l,x:i,z:r})}c&&r.push({...c,side:s,isle:.72+n()*.3})}return r}function d4({pos:e,size:t,yaw:n},r){let i=Math.cos(n),a=Math.sin(n),o=r(e.x,e.z)+t.y,s=o-t.y;for(let n of[-1,0,1])for(let o of[-1,0,1]){let c=n*t.x/2,l=o*t.z/2;s=Math.min(s,r(e.x+c*i+l*a,e.z-c*a+l*i))}let c=Math.max(s,-.5)-.08;return{y:c,tall:o-.08-c}}var f4=e=>e.kind===`farmhouse`||e.kind===`barn`,p4=({place:e,blockers:t},n)=>e===`river`&&f4(n)&&!t.some(e=>f4(e)&&e.pos.z<n.pos.z&&n.pos.z-e.pos.z<9),m4=({drift:e})=>!!e&&e.amplitude>2;function h4(e,t){let{vine:n}=e.course,r=(t,n)=>{let r=n*-1e9;for(let i of e.shore)Math.abs(i.z-t)<2.4&&(r=n>0?Math.max(r,i.x):Math.min(r,i.x));return r};return n.flatMap((n,i)=>{let a=n.filter(e=>e!==null).map(t=>e.vines[t].anchor);if(!a.length)return[];let o=i%2?1:-1,s=a[0].z,c=r(s,o)+o*(1.7+i*7%5*.22),l=o>0?a[0]:a[a.length-1];return[{x:c,y:t(c,s),z:s,top:a[0].y,branches:[{x:l.x-o*.5,y:l.y,z:s}],flag:i===0}]})}var g4=3.1,_4=.5,v4=1.3,y4=24,b4={wide:1.25,high:3.1,lip:1.15},x4={high:2.55,steep:.55};function S4(e,t=t4[e.place]){let n=e=>{for(let t=0;t<3;t++)e=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[{x:$(t.x,r.x,.25),z:$(t.z,r.z,.25)},{x:$(t.x,r.x,.75),z:$(t.z,r.z,.75)}]});return e},r=n(e.shore),{sea:i}=t,a=r.map(e=>e.x),o=r.map(e=>e.z),s=Math.max(e.goal.z,...o),c=i?n(function(e,t){let n=e.shore.map(e=>e.z),r=Math.min(...n),i=Math.max(...n),{x:a}=e.goal,o=[{x:230,z:r-60}],s=t=>Math.sin(t*.071+e.seed)+.6*Math.sin(t*.163+1.7),c=t=>{let n=1e9;for(let r of e.shore)Math.abs(r.z-t)<9&&(n=Math.min(n,r.x));return n};for(let e=r-60;e<i-12;e+=8)o.push({x:c(Math.max(r,e))-t*(1-.7*lv(i-45,i,e))+s(e)*t*.28,z:e});for(let[e,t]of[[-12,-3],[-6,0],[0,0],[7,0],[14,1],[21,5],[27,13],[28,23],[22,32],[8,40],[-10,50],[-34,58],[-70,66],[-200,72],[-200,260],[240,260]])o.push({x:a+e,z:i+t});return o}(e,i.coast)):r,l=[c,...(e.islands??[]).map(n),...i?function(e,t){return u4(e).map(({x:e,z:n,isle:r},i)=>Array.from({length:12},(a,o)=>{let s=o/12*Math.PI*2,c=t*r*(1.04+.12*Math.sin(s*2+i)+.07*Math.sin(s*3+i*2.1));return{x:e+Math.sin(s)*c,z:n+Math.cos(s)*c}}))}(e,i.isle):[]],u={x0:Math.min(...a)-62-(i?i.coast:0),x1:Math.max(...a)+62,z0:Math.min(...o)-26,z1:s+74},d=[],f=0;for(let[e,t]of l.entries())for(let n=0,r=t.length-1;n<t.length;r=n++){let i=t[r],a=t[n],o=Math.hypot(a.x-i.x,a.z-i.z);d.push({x:i.x,z:i.z,ex:a.x-i.x,ez:a.z-i.z,long:o,before:f,line:e}),f+=o}let p=i?d.filter(e=>!l.some((t,n)=>n>0&&n!==e.line&&function(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[a],s=e[i];o.z>n!=s.z>n&&t<(s.x-o.x)*(n-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}(t,e.x+e.ex/2,e.z+e.ez/2))):d,m=new Map,h=new Map,g=new Map,_=0,v=0,y=0,b=(e,t,n)=>{let r=t-e.x,i=n-e.z,a=cv((r*e.ex+i*e.ez)/(e.long*e.long||1)),o=r-e.ex*a,s=i-e.ez*a;return _=a,v=o,y=s,o*o+s*s};function x(e,t,n,r,i){let a=(n+5e3)*1e4+r+5e3,o=t.get(a);if(o)return o;let s=(n+.5)*i,c=(r+.5)*i,l=new Float64Array(e.length),u=1e9;for(let t=0;t<e.length;t++)l[t]=Math.sqrt(b(e[t],s,c)),l[t]<u&&(u=l[t]);let d=u+i*1.4143,f=[];for(let t=0;t<e.length;t++)l[t]<=d&&f.push(e[t]);let p={list:f,side:u<i*.708?0:E(s,c)?-1:1};return t.set(a,p),p}let S=1e9,C=1e9,w;function T(e){let t=Math.floor(e/4),n=g.get(t);if(n)return n;let r=d.filter(e=>Math.max(e.z,e.z+e.ez)>=t*4&&Math.min(e.z,e.z+e.ez)<=(t+1)*4);return g.set(t,r),r}function E(e,t){let n=!1,r=!1,a=0;for(let o of T(t)){if(i&&o.line!==a){if(!a)n=r;else if(r)return!1;r=!1,a=o.line}o.z>t!=o.z+o.ez>t&&e<o.ex*(t-o.z)/(o.ez||1e-9)+o.x&&(r=!r)}return a?n&&!r:r}let D=0,O=0,k=0;function A(e,t){let{list:n,side:r}=function(e,t){let n=Math.floor(e/4),r=Math.floor(t/4);return n===S&&r===C?w:(S=n,C=r,w=m.get((n+5e3)*1e4+r+5e3)??x(x(p,h,Math.floor(n/6),Math.floor(r/6),24).list,m,n,r,4))}(e,t),i=1e9;for(let r=0;r<n.length;r++){let a=n[r],o=b(a,e,t);o<i&&(i=o,D=a.before+a.long*_,O=v,k=y)}return(r||(E(e,t)?-1:1))*Math.sqrt(i)}let j=(e,t)=>(A(e,t),D),M=Math.cos(_4),N=Math.sin(_4),P=0,F=0;function I(e,t){let n=(e*M+t*N)/g4,r=(t*M-e*N)/g4;P=n+.2*Math.sin(r*1.7+.6)+.13*Math.sin(r*.63+n*.5),F=r+.2*Math.sin(n*1.45+2.1)+.12*Math.sin(n*.71-r*.4+1)}let ee=(e,t)=>(I(e,t),[P,F]),L=sv(e.seed*7+3),te=[];for(let e=u.z0-4;e<u.z1+8;e+=6.2)for(let n=u.x0-4;n<u.x1+8;n+=6.8){let r=n+(L()-.5)*4.6,i=e+(L()-.5)*4.2,a=A(r,i);if(a<2.2)continue;let o=lv(8,46,a);te.push({x:r,z:i,r:$(3.4,8.5,o)+L()*2.2,h:(.55+L()*.95)*$(t.hills.near,t.hills.far,o)})}let ne=new Map,re=(e,t)=>(e+5e3)*1e4+t+5e3;for(let e of te)for(let t=Math.floor((e.x-e.r)/11);t<=Math.floor((e.x+e.r)/11);t++)for(let n=Math.floor((e.z-e.r)/11);n<=Math.floor((e.z+e.r)/11);n++){let r=re(t,n),i=ne.get(r);i?i.push(e):ne.set(r,[e])}function ie(e,n,r){let i=0;for(let t of ne.get(re(Math.floor(e/11),Math.floor(n/11)))??[]){let r=1-((e-t.x)**2+(n-t.z)**2)/(t.r*t.r);if(r>0){let e=t.h*r*r*(3-2*r)*.9;i=Math.hypot(i,e)+Math.min(i,e)*.25}}return i*lv(.6,5,r)+lv(7,60,r)*t.hills.valley+lv(t.bank.from,t.bank.to,r)*t.bank.high}let ae=e.blockers.filter(e=>e.kind!==`cliff`).map(e=>({x:e.pos.x,z:e.pos.z,r:Math.hypot(e.size.x,e.size.z)/2,y:0})),oe=e.vines.map(e=>({x:e.anchor.x,z:e.anchor.z,top:e.anchor.y-e.length-1.9})),se=(e,t,n)=>{for(let r of oe){if(Math.abs(t-r.z)>9)continue;let i=Math.hypot(e-r.x,t-r.z);i<9&&(n=Math.min(n,Math.max(r.top,.3)+lv(3,9,i)*6))}return n},ce=(e.bridges??[]).flatMap(({from:e,to:t})=>{let n=Math.hypot(t.x-e.x,t.z-e.z),r=(e.x-t.x)/n,i=(e.z-t.z)/n;return[{...e,nx:r,nz:i},{...t,nx:-r,nz:-i}]}),le={aside:99,along:0};function ue(e,t){le.aside=99;for(let n of ce){let r=e-n.x,i=t-n.z,a=r*n.nx+i*n.nz;if(a<-3||a>30)continue;let o=Math.max(Math.abs(r*n.nz-i*n.nx)-v4,-a-1.2,a-y4);o<le.aside&&(le.aside=o,le.along=a)}return le}let de=null;if(t.falls){let t=h4(e,(e,t)=>A(e,t)>.35?1:-1),n=Math.max(...o)-Math.min(...o),r=1e9;for(let i=0;i<c.length;i++){let a=c[i],s=c[(i+1)%c.length],l=Math.hypot(s.x-a.x,s.z-a.z)||1,u=(s.z-a.z)/l,d=-(s.x-a.x)/l;A(a.x+u*.5,a.z+d*.5)<0&&(u=-u,d=-d);let f=(a.z-Math.min(...o))/n;if(u>-.55||f<.1||f>.62)continue;let p=Math.min(...t.map(e=>Math.hypot(e.x-a.x-u*2,e.z-a.z-d*2)-3.4),...e.blockers.map(e=>Math.hypot(e.pos.x-a.x,e.pos.z-a.z)-7),...ce.map(e=>Math.hypot(e.x-a.x,e.z-a.z)-6),...e.vines.map(e=>Math.hypot(e.anchor.x-a.x,e.anchor.z-a.z)-3.6)),m=Math.max(0,1.2-p)*6+Math.abs(f-.24)*5+d*-2.2;m<r&&(r=m,de={x:a.x,z:a.z,nx:u,nz:d})}}let fe=(e,t)=>pe(e,t,A(e,t));function pe(e,n,r){if(i)return r<0?Math.max(-1.3,r*x4.high*x4.steep):function(e,n,r){let i=lv(t.beach*.6,t.beach*1.5,r),a=x4.high*(1-Math.exp(-r*x4.steep));return i<=0?a:(I(e,n),a+=ie(e,n,r)*i+Math.abs(Math.sin(Math.PI*P)*Math.sin(Math.PI*F))**.42*.3*i,se(e,n,a))}(e,n,r);if(r<0)return Math.max(-.9,r*1.1);I(e,n);let a=(Math.abs(Math.sin(Math.PI*P))*Math.abs(Math.sin(Math.PI*F)))**.42,o=ie(e,n,r);for(let t of ae){if(Math.abs(n-t.z)>t.r+3.4)continue;let i=1-lv(t.r*.85,t.r+3.4,Math.hypot(e-t.x,n-t.z));o=$(o,t.y*lv(.1,2.2,r),i)}if(ce.length){let{aside:t,along:r}=ue(e,n);o=Math.min(o,.04+Math.max(0,r)*.03+lv(0,3.4,t)*8)}return se(e,n,function(e,t,n){if(!de)return n;let r=e-de.x,i=t-de.z,a=r*de.nx+i*de.nz,o=Math.abs(r*de.nz-i*de.nx);if(o>9||a>16||a<-2)return n;let s=b4.high*lv(.25,b4.lip,a)*(1-lv(9,16,a)),c=1-lv(2.6,6.5,o),l=.3*(1-lv(b4.wide*.8,b4.wide*1.25,o))*lv(.6,1.4,a);return $(n,Math.max(n*.4,s),c)-l}(e,n,o))+.36*(1-Math.exp(-r*1.15))+a*.3*lv(.5,2,r)}for(let e of ae)e.y=Math.min(1.1,ie(e.x,e.z,A(e.x,e.z)));let me=Array.from({length:65},(e,t)=>{let n=$(Math.min(...o),Math.max(...o),t/64),i=[];for(let e=0,t=r.length-1;e<r.length;t=e++){let a=r[e],o=r[t];a.z>n!=o.z>n&&i.push(a.x+(n-a.z)/(o.z-a.z)*(o.x-a.x))}return i.length?(Math.min(...i)+Math.max(...i))/2:NaN});for(let e=0;e<=64;e++)Number.isNaN(me[e])&&(me[e]=me.find((t,n)=>n>e&&!Number.isNaN(t))??me[e-1]??0);let he=e=>{let t=cv((e-Math.min(...o))/(Math.max(...o)-Math.min(...o)))*64,n=Math.min(63,Math.floor(t));return $(me[n],me[n+1],t-n)},ge=i&&(e=>{let t=Math.min(e,Math.max(...o)-14),n=1e9;for(let e=0,r=c.length-1;e<c.length;r=e++){let i=c[e],a=c[r];i.z>t!=a.z>t&&(n=Math.min(n,i.x+(t-i.z)/(a.z-i.z)*(a.x-i.x)))}return Math.min(n,he(e)-19)}),_e={shore:0,along:0,dx:0,dz:0,y:0,gx:0,gz:0,u:0,v:0};return{shore:A,along:j,height:fe,probe:function(e,t){let n=A(e,t),r=n||1;return _e.shore=n,_e.along=D,Math.abs(n)>1e-4&&(_e.dx=O/r,_e.dz=k/r),_e.y=pe(e,t,n),I(e,t),_e.u=P,_e.v=F,_e.gx=_e.gz=0,n>=-1.6&&(_e.gx=(pe(e+.16,t,n+_e.dx*.16)-_e.y)/.16,_e.gz=(pe(e,t+.16,n+_e.dz*.16)-_e.y)/.16),_e},quilt:ee,road:ue,falls:de,outlines:l,box:u,middle:he,...ge&&{coast:ge}}}function C4(e,t,n){let r=e.falls;if(!r)return null;let i=[],a=[],o=[],s=[],c=sv(n*5+1),l=e.height(r.x+r.nx*b4.lip*1.5,r.z+r.nz*b4.lip*1.5)+.16,u=[];for(let t of[8,6.4,5,3.8,2.8,2.1])u.push([t,Math.max(l,e.height(r.x+r.nx*t,r.z+r.nz*t)+.12),$(b4.wide*.86,b4.wide*.6,lv(2,8,t))]);for(let e=0;e<=11;e++){let t=e/11,n=t*1.45;u.push([$(1.55,-.62,Math.sin(n)**.9),l*(1-t**1.75)-.12*t,b4.wide*(.86+.34*t*t)])}let d=0;u.forEach(([e,t,n],c)=>{c&&(d+=Math.hypot(e-u[c-1][0],t-u[c-1][1]));let l=u[Math.max(0,c-1)],f=u[Math.min(u.length-1,c+1)],p=Math.hypot(f[0]-l[0],f[1]-l[1])||1,m=(l[0]-f[0])/p,h=(l[1]-f[1])/p;for(let l=0;l<=14;l++){let u=l/14*2-1,f=u*n,p=-.16*u*u+.05*Math.sin(u*9.4),g=e-p*h;if(i.push(r.x+r.nx*g+r.nz*f,t+p*m,-(r.z+r.nz*g-r.nx*f)),a.push(-r.nx*h,m,r.nz*h),o.push(f,d,u,0),c&&l){let e=c*15+l;s.push(e-14-2,e-1,e-14-1,e-14-1,e-1,e)}}});let f=new sd(1,1),p=f.getAttribute(`position`);for(let e=0;e<15;e++){let t=((e+.5)/15-.5)*3.5,n=.26+.2*c()*Math.cos(t*.7),l=1.42+.16*c(),u=Math.sin(t)*l,d=-.42-Math.cos(t)*.62+.1*c(),f=c(),m=r.x+r.nx*d+r.nz*u,h=r.z+r.nz*d-r.nx*u;for(let e=0;e<p.count;e++){let t=p.getX(e),r=p.getY(e),c=p.getZ(e);i.push(m+t*n,.03+r*n*.72,-h+c*n),a.push(t,r,c),o.push(f,n,0,1),s.push(i.length/3-1)}}f.dispose();let m=new os;m.setAttribute(`position`,new Y(new Float32Array(i),3)),m.setAttribute(`normal`,new Y(new Float32Array(a),3)),m.setAttribute(`aWay`,new Y(new Float32Array(o),4)),m.setIndex(s),m.computeBoundingSphere();let h=new bd({side:2,uniforms:{...Q,uWet:{value:new G(...t.shallow).multiplyScalar(1.25)}},vertexShader:`${w0} attribute vec4 aWay; varying vec3 vW, vN; varying vec4 vWay;
      void main() { vW = position; vWay = aWay; vN = normal;
        if (aWay.w > .5) vW += normal * aWay.y * .22 * sin(uTime * (2.2 + aWay.x) + aWay.x * 40.) + vec3(0., .07 * sin(uTime * 3.1 + aWay.x * 25.), 0.);
        else vW += normal * .05 * sin(aWay.y * 2.6 - uTime * 7. + aWay.x * 1.7);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} uniform vec3 uWet; uniform sampler2D uFibre; varying vec3 vW, vN; varying vec4 vWay;
      void main() { vec3 n = normalize(vN), view = normalize(cameraPosition - vW), side = normalize(cross(n, vec3(0., 1., 0.)) + 1e-4), c;
        if (vWay.w > .5) { vec4 pile = texture2D(uFibre, vW.xz * .9 + vW.y * .6); n = normalize(n + (pile.rgr - .5) * .5); c = vec3(.86, .92, 1.) * shadeLight(vW, n) * (.72 + .4 * pile.b); }
        else {
          // Five lanes, each with its own speed. The cross seams are arrows that point down.
          float a = vWay.x / .48, lane = floor(a), l = a - lane - .5, slide = vWay.y - uTime * (3.1 + .7 * sin(lane * 2.3)), b = slide / 1.25 + lane * .37 + abs(l) * .7, f = b - floor(b) - .5;
          float seam = min((.5 - abs(l)) * .48, (.5 - abs(f)) * 1.25), soft = max(fwidth(vWay.x), fwidth(vWay.y)), crisp = 1. - smoothstep(.04, .3, soft); vec4 pile = texture2D(uFibre, vec2(vWay.x, slide) * .9);
          n = normalize(n + side * (l * .9 + .25 * sin(vWay.x * 23. + slide)) * crisp + vec3(0., 1., 0.) * f * .35 * crisp);
          float white = smoothstep(.62, .95, abs(vWay.z) + .1 * sin(slide * 5. + lane)), dash = 1. - smoothstep(.03, .05 + soft, abs(l + .1 * sin(slide * 3.)) * .48);
          white = max(white, dash * smoothstep(.35, .7, sin(slide * 2.4 + lane * 2.1)));
          vec3 cloth = mix(uWet, vec3(.84, .93, 1.), white * .9) * (.86 + .28 * pile.a) * (1. - .4 * exp(-seam * 14.) * crisp);
          c = cloth * shadeLight(vW, n); float h = max(dot(n, normalize(uKey + view)), 0.), graze = 1. - max(dot(n, view), 0.);
          c = mix(c, shadeSky(reflect(-view, n)), (.1 + .3 * graze * graze) * (1. - white)) + uKeyColor * (pow(h, 14.) * .12 + pow(h, 60.) * .2); }
        gl_FragColor = vec4(shadeFinish(c, vW), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=new lc(m,h);return g.name=`falls`,{root:g,dispose(){m.dispose(),h.dispose()}}}function w4(e){let t=sv(11),n=new Float32Array(65536);for(let e=0;e<5200;e++){let r=t()*256,i=t()*256,a=t()*6.283,o=(t()-.5)*.35,s=7+t()*9,c=.25+e/5200*.75*(.6+t()*.4);for(let e=0;e<s;e++){let t=c*Math.sin(Math.PI*(e+.5)/s);for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=(Math.round(i)+e+256)%256*256+(Math.round(r)+a+256)%256,s=t*(a||e?.72:1);s>n[o]&&(n[o]=s)}r+=Math.cos(a),i+=Math.sin(a),a+=o,r=(r+256)%256,i=(i+256)%256}}let r=new Uint8Array(262144),i=(e,t)=>n[(t+256)%256*256+(e+256)%256];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(e*256+t)*4,a=(t>>3)+(e>>3)&1,o=((t&7)-3.5)/4,s=((e&7)-3.5)/4;r[n]=128+Math.max(-1,Math.min(1,(i(t-1,e)-i(t+1,e))*.9))*127,r[n+1]=128+Math.max(-1,Math.min(1,(i(t,e-1)-i(t,e+1))*.9))*127,r[n+2]=Math.min(255,40+i(t,e)*215),r[n+3]=255*(a?1-o*o*.7:1-s*s*.7)*.9}let a=new Sc(r,256,256,de);return a.wrapS=a.wrapT=T,a.magFilter=j,a.minFilter=N,a.generateMipmaps=!0,a.anisotropy=e===`high`?8:e===`middle`?4:2,a.needsUpdate=!0,a}var T4=4;function E4(e,t,n,r=1/0,i=0,a=16){let o=t.length/3,s=new Int32Array(o),c=1/0,l=-1/0;for(let e=0;e<o;e++){let r=Math.max(-n[t[e*3]*3+2],-n[t[e*3+1]*3+2],-n[t[e*3+2]*3+2]);s[e]=Math.floor(r/T4),c=Math.min(c,s[e]),l=Math.max(l,s[e])}if(!o)return{frame(){}};let u=new Uint32Array(l-c+2);for(let e=0;e<o;e++)u[s[e]-c+1]++;for(let e=1;e<u.length;e++)u[e]+=u[e-1];let d=u.slice(),f=Array(t.length);for(let e=0;e<o;e++){let n=d[s[e]-c]++*3;f[n]=t[e*3],f[n+1]=t[e*3+1],f[n+2]=t[e*3+2]}e.setIndex(f);let p=e=>u[Math.max(0,Math.min(u.length-1,Math.floor(e/T4)-c))]*3;return{frame(n){let o=n.matrixWorld.elements[10],s=-n.position.z,c=r===1/0||n.position.y>a?1/0:r;if(i){let r=n.position.y>a||Math.abs(o)<.7,c=o>0?p(s+i):0,l=o>0?t.length:p(s-i+12);e.setDrawRange(c,r?0:Math.max(0,l-c));return}if(Math.abs(o)<.7){e.setDrawRange(0,1/0);return}let l=o>0?p(s-2):c===1/0?0:p(s-c),u=o<0?p(s+10):c===1/0?t.length:p(s+c);e.setDrawRange(l,Math.max(0,u-l))}}}var e3=3.6,t3=(e,t,n)=>{let r=n.x-t.x,i=n.z-t.z,a=cv(((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i||1));return Math.hypot(e.x-t.x-r*a,e.z-t.z-i*a)};function n3(e,t,n){let r=[],i=sv(e.seed*17+9);if(!n.flow)return r;let a=e.vines.flatMap(t=>t.next.map(n=>[t.anchor,e.vines[n].anchor])),{z0:o,z1:s}=t.box,c=Math.round((s-o)*14*n.stones),l=Math.round((s-o-100)/5*n.stones);for(let n=0;n<c&&l>0;n++){let n=$(o+24,s-72,i()),c=t.middle(n)+(i()-.5)*34,u=-t.shore(c,n),d=$(.3,.72,i()**1.6);u<d*.4||u>2.6||a.some(([e,t])=>t3({x:c,z:n},e,t)<1.25+d)||r.some(e=>Math.hypot(e.x-c,e.z-n)<2.7*(e.r+d))||(e.bridges??[]).some(e=>t3({x:c,z:n},e.from,e.to)<e.width/2+.9+d)||e.arena&&Math.hypot(c-e.arena.center.x,n-e.arena.center.z)<12||(r.push({x:c,z:n,r:d}),l--)}return r}function r3(e,t,{x0:n,z0:r,step:i,w:a,h:o,shore:s}){let c=a*o,l=new Float32Array(c),u=new Float32Array(c),d=new Uint8Array(c),f=e.islands??[],p=Math.min(...e.shore.map(e=>e.z))+3.2,m=Math.max(...e.shore.map(e=>e.z))-3.2,h=0,g=0,_=0,v=[];for(let e=0;e<o;e++){let n=t.middle(r+e*i);v.push(n),e&&(h+=Math.hypot(n-v[e-1],i));for(let t=0;t<a;t++)u[e*a+t]=h}let y=[];for(let e=0;e<o;e++){let t=1e9,r=-1e9;for(let o=0;o<a;o++)if(s[e*a+o]<0){let e=n+o*i;e<t&&(t=e),e>r&&(r=e)}y.push([t-i/2,r+i/2]),r>t&&(g+=r-t+i,_++)}g/=_||1;let b=(e,t)=>f.findIndex(n=>{let r=0,i=0,a=0;for(let e of n)r+=e.x/n.length,i+=e.z/n.length;for(let e of n)a=Math.max(a,Math.hypot(e.x-r,e.z-i));return Math.hypot(e-r,t-i)<a+.3}),x=f.map(()=>({sum:0,count:0,value:0}));for(let e=0;e<o;e++)for(let t=0;t<a;t++){let o=e*a+t,c=n+t*i,u=r+e*i,[f,h]=y[e];if(l[o]=h>f?cv((c-f)/(h-f),-.3,1.3)*g:g/2,s[o]<0)continue;let _=c>f&&c<h?b(c,u):-1;_>=0?(d[o]=3+_,x[_].sum+=l[o],x[_].count++):u<p||u>m?d[o]=2:(d[o]=1,l[o]=c<v[e]?0:g)}for(let e of x)e.value=e.sum/(e.count||1);let S=[-1,1,-a,a];for(let e=0;e<130;e++){let t=e<6?1:1.72;for(let e=1;e<o-1;e++)for(let n=1;n<a-1;n++){let r=e*a+n;if(s[r]>=0)continue;let i=0,c=0,f=0,p=0;for(let e of S){let t=r+e,n=d[t];if(n===0){i+=l[t],c++,f+=u[t],p++;continue}if(n===2){f+=u[t],p++;continue}let a=Math.max(.2,s[r]/(s[r]-s[t]||-1e-6)),o=n===1?l[t]:x[n-3].value;i+=o/a,c+=1/a}c&&(l[r]+=(i/c-l[r])*t),p>1&&e>1&&e<o-2&&(u[r]+=(f/p-u[r])*t)}if(e%6==5){for(let e of x)e.sum=e.count=0;for(let e=a;e<c-a;e++)if(d[e]>2){for(let t of S)if(d[e+t]===0){let n=x[d[e]-3];n.sum+=l[e+t],n.count++}}for(let e of x)e.count&&(e.value=e.sum/e.count)}}for(let e=a;e<c-a;e++)if(d[e]){let t=0,n=0,r=0;for(let i of S)if(d[e+i]===0){let a=e+i,o=Math.max(.3,s[a]/(s[a]-s[e]||-1e-6)),c=d[e]===1?l[e]:d[e]===2?l[a]:x[d[e]-3].value;t+=l[a]+(c-l[a])/o,n+=u[a],r++}r&&(l[e]=t/r,d[e]!==2&&(u[e]=n/r))}return{across:l,along:u}}var i3=5,a3=`
uniform vec4 uRing[${i3}];
/** Height, then slope in x and z of one ring at a place. */
vec3 ring(vec2 p, vec4 r) {
  vec2 v = p - r.xy; float d = max(length(v), .02), front = r.z * 2.4, inside = d - front, k = r.w * exp(-r.z * 1.7);
  float hull = exp(-inside * inside * 2.2) , wave = sin(inside * 6.5);
  float dent = -1.1 * exp(-d * d * 2.6) * exp(-r.z * 7.) * r.w;
  return vec3(hull * wave * .13 * k + dent, v / d * (hull * cos(inside * 6.5) * .85 * k - dent * d * 3.));
}`,o3={uSwell:{value:new q(0,1,0,0)},uEnds:{value:new W(0,1)}},s3=`
uniform vec4 uSwell; uniform vec2 uEnds;
float open_(float z) { return uSwell.w * smoothstep(uEnds.x, uEnds.x + 9., -z) * (1. - smoothstep(uEnds.y - 9., uEnds.y, -z)); }
float tide(float z) { float c = .5 + .5 * cos(6.283185 * (uSwell.z - z * uSwell.y)); return uSwell.x * c * c * open_(z); }`,c3=`
${a3}
${s3}
float swell(vec2 p, float calm) {
  float y = (sin(p.x * .8 + uTime * .7) * .05 + sin(p.y * 1.1 - uTime * .55 + p.x * .4) * .04) * calm + tide(p.y);
  for (int i = 0; i < ${i3}; i++) if (uRing[i].w > 0.) y += ring(p, uRing[i]).x * calm;
  return y;
}`,l3=`
${w0}
${c3}
attribute float aShore, aAlong; varying vec3 vW; varying float vShore, vAlong;
#ifdef FLOW
attribute vec4 aFlow; attribute vec3 aStone; varying vec4 vFlow; varying vec3 vStone;
#endif
void main() {
  #ifdef FLOW
  vFlow = aFlow; vStone = aStone;
  #endif
  vW = position; vShore = aShore; vAlong = aAlong; float calm = smoothstep(0., 2.5, -aShore);
  vW.y += swell(vW.xz, calm);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
}`,u3=`
#define SHADE_FRAGMENT
${w0}
${wy}
${a3}
${s3}
#ifdef FLOW
#define PILE vec2(way.x, way.y - late) * .95
#elif defined(SEA) || defined(LAVA)
#define PILE p * .85
#else
#define PILE q * 1.1
#endif
uniform sampler2D uFibre; uniform vec3 uShallow, uDeep, uHill; uniform float uCreep; varying vec3 vW; varying float vShore, vAlong;
#if defined(SEA) || defined(LAVA)
float luck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
#endif
#ifdef LAVA
// Chance from whole numbers only: exact, so each step of the search below sees the same cushion. A sine is not, and tears the seams.
vec2 dice(vec2 g) { g = mod(g, 61.); float a = g.x * g.x * 7. + g.x * 13. + g.y * g.y * 11. + g.y * 29. + g.x * g.y * 17.; return vec2(mod(a, 97.), mod(a + g.x * 31. + g.y * g.y * 5., 89.)) / vec2(97., 89.); }
#endif
#ifdef FLOW
uniform float uPace; uniform vec3 uFoot; varying vec4 vFlow; varying vec3 vStone;
float luck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
#endif
void main() {
  vec3 view = cameraPosition - vW; float far = length(view); view /= far;
  // Slow swell under the cloth. It lets the sheen wander.
  vec2 p = vW.xz, tilt = vec2(cos(p.x * .8 + uTime * .7) * .06 + cos(p.x * .47 - p.y * .72 + uTime * .42) * .11, cos(p.y * 1.1 - uTime * .55 + p.x * .4) * .06 + sin(p.x * .54 + p.y * .81 - uTime * .36) * .13);
  float crest = 0.;
  for (int i = 0; i < ${i3}; i++) if (uRing[i].w > 0.) { vec3 r = ring(p, uRing[i]); tilt -= r.yz * .55; crest += max(r.x, 0.); }
  #ifdef FLOW
  // way: metres across and along the stream. Stones push it aside.
  vec2 way = vFlow.xy; float quick = length(vFlow.zw); vec2 down = vFlow.zw / max(quick, .01), side = vec2(-down.y, down.x); float wool = 0., grain = max(fwidth(p.x), fwidth(p.y));
  if (vStone.z > 0.) {
    vec2 v = p - vStone.xy; float R = vStone.z, on = dot(v, down), off = dot(v, side), r = max(length(v), .01), near = 1. - smoothstep(R * 1.8, R * ${e3.toFixed(1)}, r); way += vec2(-off, on) * min(R * R / (r * r), 1.) * near;
    // Foam: a ruffle around the stone, and two threads that open behind it.
    wool = 1. - smoothstep(0., grain * 1.5, r - R * 1.12 - .045 * abs(sin(atan(on, off) * 4. + uTime * .6)) - .03 * sin(uTime * 2.1 + vStone.x * 7.));
    wool = max(wool, (1. - smoothstep(.02, .035 + grain, abs(abs(off) - R * .95 - on * .3))) * step(0., on) * near * smoothstep(-.4, .5, sin(on * 9. - uTime * 7.)));
  }
  // Long lanes along the stream. Each cross seam is an arrow with its tip down the river, and slides that way. No two lanes have the same speed.
  const vec2 SIZE = vec2(1.12, 1.75); float a = way.x / SIZE.x, lane = floor(a), l = a - lane - .5, late = uTime * uPace * (.8 + .4 * luck(vec2(lane, 3.)));
  float b = (way.y - late) / SIZE.y + luck(vec2(lane, 9.)) + abs(l) * .62; vec2 cell = vec2(lane, floor(b)), f = vec2(l, b - cell.y - .5), d = (.5 - abs(f)) * SIZE;
  mat2 turn = mat2(side.x, down.x, side.y, down.y);
  float blurry = max(fwidth(way.x), fwidth(way.y)), crisp = 1. - smoothstep(.06, .6, blurry), seam = min(d.x, d.y), run = d.x < d.y ? f.y * SIZE.y : f.x * SIZE.x;
  // Rapids: where the bed is narrow, small quick waves and dashes of white felt.
  float rush = smoothstep(1.08, 1.5, quick); vec2 g = vec2(way.x / .5, (way.y - uTime * uPace * 1.7) / 2.3); g.y += luck(vec2(floor(g.x), 5.)); vec2 at = floor(g); g = (g - at - .5) * vec2(.5, 2.3);
  float dash = length(vec2(g.x + .06 * sin(g.y * 5.), max(abs(g.y) - .5 - .25 * luck(at), 0.))) - .045 * (1. - .5 * abs(g.y));
  wool = max(wool, (1. - smoothstep(0., grain * 1.4 + .01, dash)) * step(1. - .42 * rush - .1, luck(at + 7.)) * (1. - smoothstep(.12, .5, blurry)));
  tilt += side * sin(way.x * 5.3 + sin(way.y * 1.3 - uTime * 2.6)) * (.05 + .1 * rush) * crisp + down * sin(way.y * 3.1 - uTime * uPace * 4.2 + 1.7 * sin(way.x * 2.)) * (.03 + .12 * rush) * crisp;
  // Rings of foam run out from the foot of the waterfall.
  float foot = distance(p, uFoot.xy); if (foot < 4.2) { float fade = uFoot.z * (1. - smoothstep(1.4, 4.2, foot)), beat = fract(foot * .8 - uTime * 1.1 + .06 * sin(atan(p.y - uFoot.y, p.x - uFoot.x) * 9.)); wool = max(wool, smoothstep(1. - .45 * fade, 1. - .45 * fade + .08 + grain, beat) * step(.02, fade) * (1. - smoothstep(.97, 1., beat))); tilt += (p - uFoot.xy) / max(foot, .1) * sin(foot * 5. - uTime * 6.9) * .2 * fade; }
  // Broad bands of sheen wander down the river. They still show the current far away, where no seam can be seen.
  tilt += down * .2 * sin(way.y * .62 - uTime * uPace * .75 + sin(way.x * .9) * 1.4) + side * .1 * sin(way.x * 1.35 + sin(way.y * .4 - uTime * uPace * .5));
  #elif defined(SEA)
  // The big wave. Its slope catches the low sun, and its crest is a seam with a lace of foam that hangs down on the side of the player.
  float up = tide(p.y), rise = (tide(p.y + .35) - tide(p.y - .35)) / .7, k = uSwell.z - p.y * uSwell.y, crest_ = -(fract(k + .5) - .5) / uSwell.y, sea = open_(p.y); tilt.y -= rise * 1.25;
  float grain = max(fwidth(p.x), fwidth(p.y)), bays = p.x * 1.65 + .8 * sin(p.x * .31 + floor(k + .5) * 2.), bow_ = sqrt(abs(sin(bays))), drop = .55 + .55 * bow_ + .1 * sin(uTime * .9 + p.x * .5);
  // crest_: metres from the crest toward the player.
  float lace = smoothstep(-.12 - grain, -.12 + grain, crest_) * (1. - smoothstep(drop - grain, drop + grain, crest_)), fine = 1. - smoothstep(.02, .07, grain);
  float eye_ = min(length(vec2((fract(bays / 3.14159) - .5) * 1.9, crest_ - drop + .34)) - .1, length(vec2((fract(p.x * 3.2) - .5) / 3.2, crest_ - .3)) - .045); lace *= 1. - fine * (1. - smoothstep(0., .03, eye_)) * .85;
  float hang = lace, under = (1. - smoothstep(drop, drop + .3, crest_)) * step(drop, crest_) * sea; lace *= sea;
  #ifdef CALM
  lace *= .3; under *= .3; // A white bar over all paths would look like something to jump over.
  #endif
  // Shells: rows of round scales, as on old prints of the sea. The ones nearer to the player lie on top, so only their arcs show.
  const float R = 1.6; vec2 u = vec2(p.x, -p.y) / R, v, cell; float row = floor(u.y * 2.) - 1., r_ = 9., over = 9.;
  for (int i = 0; i < 3; i++) { float o = mod(row, 2.), mid = 2. * floor((u.x - o) * .5 + .5) + o; vec2 q = vec2(u.x - mid, u.y - row * .5); float l = length(q); if (l < 1.) { v = q; r_ = l; cell = vec2(mid, row); break; } over = min(over, l - 1.); row += 1.; }
  vec2 f = vec2(v.x * .5, clamp((v.y - .72) * 1.1, -.5, .5)), d = vec2(9.); float seam = min(1. - r_, over) * R, blurry = grain, crisp = 1. - smoothstep(.07, .6, blurry), run = atan(v.x, v.y) * r_ * R;
  const mat2 turn = mat2(1., 0., 0., -1.);
  #elif defined(LAVA)
  // Stuffed felt cushions of all sizes. They creep along together, and warm light comes out of the seams between them.
  vec2 drift = vec2(.25 * sin(uTime * .11), uTime * uCreep), at = (p + drift + .25 * sin(p.yx * 1.3 + uTime * .2)) / 2.1, here_ = floor(at), v = vec2(9.), cell = here_; float first = 9., next = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = here_ + vec2(float(i), float(j)), o = g + .5 + .27 * sin(dice(g) * 6.28 + uTime * vec2(.3, .23)) - at; float l = length(o); if (l < first) { next = first; first = l; v = -o; cell = g; } else next = min(next, l); }
  vec2 f = clamp(v * .72, -.5, .5), d = vec2(9.); float blurry = max(fwidth(p.x), fwidth(p.y)), crisp = 1. - smoothstep(.1, .8, blurry), seam = (next - first) * .5 * 2.1, run = atan(v.x, v.y) * first * 2.1;
  const mat2 turn = mat2(1., 0., 0., 1.);
  #else
  // Quilting: diamonds, sewn with a light thread. The satin is pulled in at each seam and wrinkles there.
  const mat2 turn = mat2(.7071, .7071, -.7071, .7071); vec2 q = turn * (p + tilt * .5) / 1.05, cell = floor(q), f = q - cell - .5, d = (.5 - abs(f)) * 1.05;
  float blurry = max(fwidth(q.x), fwidth(q.y)) * 1.05, crisp = 1. - smoothstep(.05, .5, blurry), seam = min(d.x, d.y), run = (d.x < d.y ? f.y : f.x) * 1.05;
  #endif
  vec2 f5 = f * f; f5 = f * f5 * f5 * 32.;
  vec2 puff = f * .30 + f5 * .42; puff *= vec2(1. - .5 * f.y * f.y * 4., 1. - .5 * f.x * f.x * 4.);
  float gather = exp(-seam * 6.5); vec4 pile = texture2D(uFibre, PILE);
  float wrinkle = (sin(run * 31. + cell.x * 3.) + .6 * sin(run * 53. + cell.y * 5.)) * gather * .16;
  puff += (d.x < d.y ? vec2(0., wrinkle) : vec2(wrinkle, 0.)) + (pile.rg - .5) * .10;
  #ifdef SEA
  // Two more arcs of thread inside each shell.
  float ring_ = min(abs(r_ - .82), abs(r_ - .62)) * R; puff += normalize(v + .001) * (exp(-ring_ * 16.) * sign(r_ - (r_ > .72 ? .82 : .62)) * .3 + .22 * r_); gather = max(gather, exp(-ring_ * 18.) * .45); seam = min(seam, ring_ + .004);
  #endif
  #if defined(CALM) && defined(SEA)
  puff *= .62; gather *= .7;
  #endif
  tilt += (puff * turn) * crisp;
  vec3 n = normalize(vec3(tilt.x, 1., tilt.y));
  #ifdef SEA
  // The line of the water on a beach: the swell runs up the slope of terrain.ts. The top of a wave is thin, so more light comes through.
  float shore = vShore + log(1. - min(up, ${(x4.high*.95).toFixed(3)}) / ${x4.high.toFixed(3)}) / ${x4.steep.toFixed(3)}, deep = smoothstep(.3, 8., -shore) * (1. - .6 * up / max(uSwell.x, .1));
  #ifdef CALM
  // Clear and light, like a lagoon, so that all that is dangerous stands out from it.
  deep *= .5;
  #endif
  #else
  float shore = vShore, deep = smoothstep(.2, 4.6, -vShore);
  #endif
  float sun = dot(n, uKey); vec2 arrives = fallen(vW);
  vec3 cloth = mix(uShallow, uDeep, deep) * (.93 + .14 * fract(cell.x * .37 + cell.y * .61)) * (1. - .34 * gather * crisp);
  float thread = (1. - smoothstep(.013, .013 + max(blurry, .008), seam)) * smoothstep(0., .12, sin(run * 25.) + .35) * (1. - smoothstep(.03, .1, blurry));
  cloth = mix(cloth, cloth * 1.4 + vec3(.05, .12, .18), thread * .7); cloth *= .86 + .28 * pile.a;
  float bright = mix(.06, 1., arrives.x), edge = mix(.55, 1., smoothstep(.05, .7, -shore)) * mix(.55, 1., arrives.y);
  vec3 c = cloth * (uKeyColor * max((sun + .2) / 1.2, 0.) * bright + shadeFill(vW, n) * edge);
  // Satin mirrors softly: hills low, sky high, and a long smooth sheen toward the sun.
  vec3 r = reflect(-view, n); r.y = abs(r.y); float graze = 1. - max(dot(n, view), 0.), mirror = .10 + .62 * graze * graze * graze;
  c = mix(c, mix(uHill, shadeSky(r), smoothstep(.02, .34, r.y)), mirror * edge * mix(.6, 1., arrives.x));
  float h = max(dot(n, normalize(uKey + view)), 0.);
  #ifdef LAVA
  // It glows: yellow satin deep in the seams, and red felt with a warm heart. Each cushion breathes in its own time.
  float own = dice(cell + 7.).x, beat = .5 + .5 * sin(uTime * (.5 + .5 * own) + own * 20.), ember = exp(-seam * 6.5) * mix(1., .45, smoothstep(.06, .5, blurry));
  vec3 fat = normalize(vec3(v.x * 1.15 * crisp + tilt.x * .6, 1., v.y * 1.15 * crisp + tilt.y * .6)); float round_ = max((dot(fat, uKey) + .25) / 1.25, 0.);
  c = mix(uDeep * (.62 + .75 * own), uShallow * .5, .2 * own * own + .13 * beat) * (vec3(1.5, 1.05, .95) * round_ * round_ * mix(.5, 1., arrives.x) * 1.15 + .34) * (.7 + .55 * pile.b) * (1. - .3 * gather * crisp);
  c = mix(c, uShallow * (1.1 + .4 * beat), smoothstep(.2, .95, ember)); c = mix(c, vec3(1., .82, .5), thread * .55); c += vec3(.5, .16, .22) * graze * graze * .16;
  #ifdef CALM
  // In the rush the way is the quiet, light part of the picture: cushions of ash and rose, and only a thin warm line between them. The glow belongs to the banks.
  float thin_ = exp(-seam * 11.) * mix(1., .5, smoothstep(.06, .5, blurry)); vec3 ash = mix(vec3(.40, .23, .33), vec3(.54, .34, .42), own) * (vec3(1.2, 1.1, 1.08) * round_ * mix(.62, 1., arrives.x) * 1.05 + .42) * (.76 + .45 * pile.b) * (1. - .22 * gather * crisp);
  ash = mix(ash, vec3(.62, .30, .30), smoothstep(.3, .95, thin_) * .5); ash = mix(ash, ash * 1.25 + vec3(.08, .06, .07), thread * .4); ash += vec3(.4, .22, .3) * graze * graze * .16;
  c = mix(ash, c * 1.2 + vec3(.10, .025, 0.), smoothstep(1.7, .45, -vShore + .25 * sin(own * 20.)));
  #endif
  #endif
  #ifdef FLOW
  // The low sun lies in gold on every ripple that looks at it.
  c += uKeyColor * vec3(1., .66, .28) * (pow(h, 14.) * .055 + pow(h, 44.) * .17 + pow(h, 160.) * .3) * bright;
  #elif defined(SEA)
  // Glitter: sequins on the satin, only in the way of the sun. Far away one sequin stands for many.
  float big = .16 * exp2(max(0., ceil(log2(grain * 3. / .16)))); vec2 g = floor(p / big); float lot = luck(g), wink = pow(.5 + .5 * sin(uTime * (1.2 + 2.6 * lot) + lot * 90.), 9.), disc = 1. - smoothstep(.3, .46, length(fract(p / big) - .5));
  vec3 flat_ = normalize(vec3(tilt.x * .35, 1., tilt.y * .35)); float path = pow(max(dot(flat_, normalize(uKey + view)), 0.), 26.);
  c += uKeyColor * (path * .1 + pow(h, 40.) * .12 + path * wink * disc * step(.45, luck(g + 9.)) * 2.4) * bright * (1. - lace);
  #elif defined(LAVA)
  c += vec3(1.5, .72, .42) * (pow(h, 14.) * .06 + pow(h, 60.) * .16) * bright;
  #else
  c += uKeyColor * (pow(h, 14.) * .11 + pow(h, 60.) * .24) * bright;
  #endif
  // Foam is a trim of white felt: round scallops with a sewn line, and a soft shade below its edge. It slides in and out a little.
  float bow = abs(sin(vAlong * 5.)), out1 = .16 + .13 * sqrt(bow) + .035 * sin(uTime * .8 + vAlong * .35), soft = max(fwidth(shore), .012), near = 1. - smoothstep(.1, .3, soft);
  float trim = -shore - mix(.25, out1, near), felt = 1. - smoothstep(-soft, soft, trim);
  c *= 1. - .42 * (1. - felt) * (1. - smoothstep(0., .16, trim)) * near;
  float sewn = (1. - smoothstep(.012, .012 + soft, abs(-shore - .13))) * smoothstep(0., .3, sin(vAlong * 30.)) * near * near;
  vec3 white = mix(vec3(.84, .92, 1.), vec3(.35, .66, .95), sewn * .8) * (.9 + .1 * smoothstep(0., -.1, trim));
  #ifdef SEA
  // Foam stays white in the orange light, or it would look like sand.
  vec3 foam = mix(uKeyColor, vec3(dot(uKeyColor, vec3(.4, .5, .1))), .72) * .36 * bright + uFillUp * .55;
  #else
  vec3 foam = uKeyColor * .33 * bright + uFillUp * .42;
  #endif
  #ifdef LAVA
  foam = vec3(1.05, .52, .16); white = mix(vec3(1.), vec3(.55, .12, .05), sewn);
  #endif
  c = mix(c, white * foam * (.82 + .3 * pile.b), felt * .95);
  #ifdef FLOW
  c = mix(c, vec3(.9, .95, 1.) * (uKeyColor * .33 * bright + uFillUp * .5) * (.8 + .35 * pile.b), wool * .92);
  #endif
  #ifdef SEA
  // Light of the sun comes through the thin top of the wave, on the side that looks at the player. So each wave is a bright band between two dark ones.
  float thin = up / max(uSwell.x, .1); c += (uKeyColor * vec3(.03, .17, .15) + uFillUp * vec3(.05, .2, .2)) * smoothstep(.25, 1., thin) * smoothstep(-1.5, 2., crest_) * sea * (1. - .6 * gather * crisp) * (.6 + .4 * bright);
  c *= 1. - .22 * (1. - smoothstep(0., .5, thin)) * sea;
  c *= 1. - .3 * under * fine; float knot = (1. - smoothstep(.012, .012 + grain, abs(crest_ - .02))) * smoothstep(0., .3, sin(p.x * 26.)) * fine;
  c = mix(c, mix(vec3(1.), vec3(.42, .5, .9), knot) * foam * (.8 + .35 * pile.b), lace * .96);
  #endif
  c += vec3(.5, .62, .7) * smoothstep(.02, .13, crest) * bright;
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,d3=105,f3=72;function p3({swell:e},t){e?(o3.uSwell.value.set(e.height,1/e.length,t/e.period%1,1),o3.uEnds.value.set(e.from,e.until)):o3.uSwell.value.set(0,1,0,0)}function m3(e,t,n,r,i,a){let o=t.outlines[0],s=o.map(e=>e.x),c=o.map(e=>e.z),l=a===`high`?r.flow?.68:.62:.95,u=Math.min(...s)-l,d=Math.min(...c)-l,f=(e,t)=>Array.from({length:Math.ceil((t+l-e)/l)+1},(t,n)=>e+n*l),{X:p,Z:m}=r.sea?function(e,t,n){let r=n===`low`?1.5:n===`middle`?1.15:.85,i=e.shore.map(e=>e.z),a=Math.min(...i)-14,o=Math.max(...i),s=i.map(t.middle),c=Math.min(...s)-13,l=Math.max(...s)+13,u=[],d=[];for(let e=c,t=r;e>c-52;t*=1.09)u.unshift(e),e-=t;for(let e=c+r;e<l;e+=r)u.push(e);for(let e=l,t=r;e<l+210;t*=1.17)u.push(e),e+=t;for(let e=a;e<o+20;e+=r*1.15)d.push(e);for(let e=o+20,t=r*1.4;e<o+230;t*=1.2)d.push(e),e+=t;return{X:u,Z:d}}(e,t,a):{X:f(u,Math.max(...s)),Z:f(d,Math.max(...c))},h=p.length,g=m.length,_=r.sea?5.5:.1,v=new Float32Array(h*g),y=[],b=[],x=[],S=[],C=[],w=[];for(let e=0;e<g;e++)for(let n=0;n<h;n++)v[e*h+n]=t.shore(p[n],m[e]);let T=r.flow?r3(e,t,{x0:u,z0:d,step:l,w:h,h:g,shore:v}):null,E=(e,t)=>i.findIndex(n=>Math.hypot(n.x-e,n.z-t)<e3*n.r+l*.75),D=i.map(()=>new Map),O=new Map,k=(e,n)=>{let a=n<0?O:D[n],o=a.get(e);if(o!==void 0)return o;let s=e%h,c=Math.floor(e/h),u=p[s],d=m[c];if(a.set(e,b.length),y.push(u,r.sea?0:-.4*Math.max(0,v[e]-.05),-d),b.push(v[e]),x.push(v[e]>-2.5?t.along(u,d):0),T){let t=T.across,r=s?e-1:e,a=s<h-1?e+1:e,o=c?e-h:e,u=c<g-1?e+h:e,d=(t[a]-t[r])/((a-r)*l),f=(t[u]-t[o])/((u-o)/h*l),p=Math.min(2,Math.hypot(d,f)),m=Math.hypot(d,f)||1;S.push(t[e],T.along[e],(-f/m||0)*Math.max(.2,p),-(d/m||0)*Math.max(.2,p)),n<0?C.push(0,0,0):C.push(i[n].x,-i[n].z,i[n].r)}return b.length-1};for(let e=0;e<g-1;e++)for(let t=0;t<h-1;t++){let n=e*h+t,r=[n,n+1,n+h,n+h+1];if(!r.some(e=>v[e]<_))continue;let a=T&&i.length?E(p[t]+.5*l,m[e]+.5*l):-1,[o,s,c,u]=r.map(e=>k(e,a));w.push(o,s,c,s,u,c)}let A=new os,j=(e,t,n)=>A.setAttribute(e,new Y(new Float32Array(t),n));j(`position`,y,3),j(`aShore`,b,1),j(`aAlong`,x,1),T&&(j(`aFlow`,S,4),j(`aStone`,C,3));let M=r.sea&&!!e.sections,N=E4(A,w,y,M?f3:r.sea?1/0:d3,0,M?24:16),P=null,F=null;if(M){let e=[];for(let t=0;t<g-1;t+=3)for(let n=0;n<h-1;n+=3){let r=Math.min(h-1,n+3),i=Math.min(g-1,t+3),a=!1;for(let e=t;e<=i;e++)for(let t=n;t<=r;t++)a||=v[e*h+t]<_;if(!a)continue;let[o,s,c,l]=[t*h+n,t*h+r,i*h+n,i*h+r].map(e=>k(e,-1));e.push(o,s,c,s,l,c)}P=new os,F=E4(P,e,y,1/0,f3,24);for(let[e,t,n]of[[`position`,y,3],[`aShore`,b,1],[`aAlong`,x,1]])j(e,t,n);for(let e of[`position`,`aShore`,`aAlong`])P.setAttribute(e,A.getAttribute(e))}let I=Array.from({length:i3},()=>new q(0,0,0,0)),ee=0,L=n.greens[2].map(e=>e*1.5),te=new bd({vertexShader:l3,fragmentShader:u3,defines:{...a!==`low`&&{MOVING:1},...T&&{FLOW:1},...r.sea&&{SEA:1},...r.lava&&{LAVA:1},...e.sections&&{CALM:1}},uniforms:{...Q,...Cy,...o3,uRing:{value:I},uPace:{value:r.flow},uCreep:{value:r.lava??0},uFoot:{value:t.falls?new G(t.falls.x-t.falls.nx*.5,-t.falls.z+t.falls.nz*.5,1):new G},uHill:{value:new G(...L)}}}),ne=new lc(A,te);if(ne.name=`water`,ne.frustumCulled=!1,P){let e=new lc(P,te);e.name=`water far`,e.frustumCulled=!1,ne.add(e)}return{root:ne,rings:{value:I},stream(e,t){if(!T)return null;let n=T.across,i=Math.max(1,Math.min(h-2,Math.round((e-u)/l))),a=Math.max(1,Math.min(g-2,Math.round((t-d)/l)))*h+i;return[-(n[a+h]-n[a-h])/(2*l)*r.flow,(n[a+1]-n[a-1])/(2*l)*r.flow]},ripple(e,t,n){I[ee].set(e,-t,0,n),ee=(ee+1)%i3},frame(e,t){N.frame(t),F?.frame(t);for(let t of I)t.w>0&&(t.z+=e,t.y-=r.flow*e,t.z>3&&(t.w=0))},dispose(){A.dispose(),P?.dispose(),te.dispose()}}}var h3=[0xe87a9c,0xee9ab2,0xf6dcdf],g3=0xf3c04a,_3=4161338;function v3(e,t,n,r,i,a){let o=sv(i*7+3),s=[],c=[],l=[],u=[],d=[],f=[],p=new J,m=[0,0,0,1],h=[0,0,0],g=(e,t,n,r,i,a)=>(s.push(e,t,n),c.push(r,i,a),l.push(p.r,p.g,p.b),u.push(...m),d.push(...h),s.length/3-1);function _(e,t,n,r,i,a){p.setHex(a);let o=Math.sin(e),c=Math.cos(e),l=[[0,.35],[.45,1],[.8,.78],[1,.12]],u=s.length/3,d=i/n;for(let[e,a]of l)for(let s of[-1,0,1]){let l=t+e*n,u=s*a*r*.5,f=.03+i*e*e+(s?.16*r*a:0);g(o*l+c*u,f,c*l-o*u,-o*d*e-c*s*.4,1,-c*d*e+o*s*.4)}for(let e=0;e<3;e++)for(let t=0;t<2;t++){let n=u+e*3+t;f.push(n,n+3,n+1,n+1,n+3,n+4)}}function v(e){let t=o()*6.28;p.setHex(_3);let n=g(0,.02,0,0,1,0),r=-1;for(let i=0;i<=14;i++){let a=t+.25+i/14*5.8,o=e*(1.15+.05*Math.sin(i*2.1)),s=g(Math.sin(a)*o,.045,Math.cos(a)*o,Math.sin(a)*-.25,1,Math.cos(a)*-.25);r>=0&&f.push(n,r,s),r=s}for(let n=0;n<8;n++)_(t+n*.785,e*.1,e*.74,e*.46,e*.26,h3[0]);for(let n=0;n<6;n++)_(t+.4+n*1.047,e*.06,e*.5,e*.36,e*.44,h3[2]);p.setHex(g3);let i=g(0,e*.4,0,0,1,0);r=-1;for(let t=0;t<=8;t++){let n=t*.785,a=g(Math.sin(n)*e*.17,e*.24,Math.cos(n)*e*.17,Math.sin(n),.5,Math.cos(n));r>=0&&f.push(i,r,a),r=a}}function y(n,i){let a=t.stream(n,i);if(!a)return!0;let o=Math.hypot(a[0],a[1]);if(o<.2)return!1;let s=a[0]/o*3,c=a[1]/o*3;h=[s*2,-c*2,o/6];for(let t=-1;t<=1;t+=.25){let a=n+s*t,o=i+c*t;if(e.shore(a,o)>-.5||r.some(e=>Math.hypot(e.x-a,e.z-o)<e.r+.4))return!1}return!0}let{x0:b,x1:x,z0:S,z1:C}=e.box,w=[];for(let t=0;t<2600&&w.length<34;t++){let t=b+o()*(x-b),r=S+o()*(C-S);if(e.shore(t,r)>-1.2||w.some(e=>Math.hypot(e.x-t,e.z-r)<4.6))continue;w.push({x:t,z:r});let i=n=>{let i=o()*6.28,a=n*Math.sqrt(o()),s=t+Math.sin(i)*a,c=r+Math.cos(i)*a,l=e.shore(s,c);return m=[s,-c,o(),Math.min(1,-l/2.5)],l<-.6&&y(s,c)};if(o()<n.floats.lilies&&i(.3)&&v(.34+o()*.16),n.floats.leaves.length){for(let e=Math.round((3+o()*5)*(.5+.5*a));e>0;e--)if(i(2.4)){let e=o()<.42,t=e?.3:.2;_(o()*6.28,-t/2,t*(.8+o()*.5),t*(e?.5:.8),.05,(e||n.flow?n.floats.leaves:h3)[Math.floor(o()*3)])}}}let T=new os,E=(e,t,n)=>T.setAttribute(e,new Y(new Float32Array(t),n));E(`position`,s,3),E(`normal`,c,3),E(`color`,l,3),E(`aSpot`,u,4),n.flow&&E(`aTrip`,d,3);let D=new Float32Array(u.length/4*3);for(let e=0;e<u.length/4;e++)D[e*3+2]=u[e*4+1];let O=E4(T,f,D,64),k=E0(new Sd({vertexColors:!0,side:2}),{kind:`felt`,extra:{name:n.flow?`leaves`:`floats`,change(e){e.uniforms.uRing=t.rings,Object.assign(e.uniforms,o3),e.vertexShader=e.vertexShader.replace(`void main() {`,`${c3}
attribute vec4 aSpot; ${n.flow?`attribute vec3 aTrip;`:``}
void main() {`).replace(`#include <begin_vertex>`,`
      vec2 on = aSpot.xy + vec2(sin(uTime * .21 + aSpot.z * 40.), cos(uTime * .17 + aSpot.z * 60.)) * .22 * aSpot.w; ${n.flow?`float trip = fract(uTime * aTrip.z + aSpot.z), sunk = smoothstep(0., .07, trip) * smoothstep(1., .93, trip); on += aTrip.xy * (trip - .5);`:`const float sunk = 1.;`} float spin = .5 * sin(uTime * .15 + aSpot.z * 30.), cs = cos(spin), sn = sin(spin);
      vec3 transformed = vec3(on.x + (position.x * cs - position.z * sn) * sunk, position.y - .1 * (1. - sunk), on.y + (position.x * sn + position.z * cs) * sunk); transformed.y += swell(transformed.xz, aSpot.w) + .02;`)}}}),A=new lc(T,k);return A.frustumCulled=!1,A.name=`floats`,A.onBeforeRender=(e,t,n)=>O.frame(n),{root:A,dispose(){T.dispose(),k.dispose()}}}var y3=`
${w0}
attribute vec4 aLand; varying vec4 vLand; varying vec3 vW, vN;
void main() { vLand = aLand; vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,b3=`
#define SHADE_FRAGMENT
${w0}
${wy}
uniform sampler2D uFibre; uniform vec3 uGreen[5], uSand; uniform float uBeach, uEmber;
varying vec4 vLand; varying vec3 vW, vN;
float luck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 view = cameraPosition - vW; float far = length(view); view /= far;
  float fine = 1. - smoothstep(14., 34., far);
  vec4 pile = texture2D(uFibre, vW.xz * .92);
  // Which patch, and how far its seams are, in metres.
  vec2 cell = floor(vLand.xy), f = vLand.xy - cell - .5, d = (.5 - abs(f)) * ${g4.toFixed(2)};
  float seam = min(d.x, d.y), blurry = max(fwidth(vLand.x), fwidth(vLand.y)) * ${g4.toFixed(2)};
  float a = luck(cell), b = luck(cell + 17.3);
  // Broad change of tone over many patches, as if some had more sun over the years.
  float tone = .5 + .26 * sin(vW.x * .21 - vW.z * .13) + .24 * sin(vW.z * .31 + vW.x * .17 + 2.);
  vec3 cloth = uGreen[int(a * 4.99)]; cloth *= .92 + .16 * b;
  vec2 along = vec2(${Math.cos(_4).toFixed(4)}, ${(-Math.sin(_4)).toFixed(4)}), across = vec2(-along.y, along.x), tilt = (pile.rg - .5) * (1.15 * fine + .1);
  // Kinds of cloth: cord with ribs, cloth with small dots, and plain fleece.
  vec2 local = f * ${g4.toFixed(2)};
  float ribs = step(.74, b) * (1. - smoothstep(.02, .07, blurry)), dots = step(b, .2) * (1. - smoothstep(.02, .08, blurry));
  #ifdef SEA
  ribs *= step(uBeach + .5, vLand.z); dots *= step(uBeach + .5, vLand.z); // sand has no ribs
  #endif
  float rib = sin(local.x * 38.); tilt += along * cos(local.x * 38.) * .38 * ribs; cloth *= 1. + rib * .13 * ribs;
  vec2 g = local / .46; g.x += .5 * mod(floor(g.y), 2.); g = fract(g) - .5; float dot_ = 1. - smoothstep(.13, .13 + max(blurry * 4., .03), length(g));
  cloth = mix(cloth, cloth * 1.5 + vec3(.05, .05, .02), dot_ * dots * .75);
  // Hem of sand-coloured felt along the water, cut in soft waves and sewn on.
  float hem = vLand.z - (uBeach + .13 * sin(vLand.w * 1.7) + .11 * sin(vLand.w * .61 + 1.) * (1. + uBeach)), wide = max(fwidth(vLand.z), .015);
  float sand = 1. - smoothstep(-wide, wide, hem);
  cloth = mix(cloth, uSand * (.9 + .2 * tone), sand);
  #ifdef SEA
  // Terry cloth: small loops in uneven rows, and wet and smooth where the swell has been.
  float dry = smoothstep(1.35, 2., vW.y + .12 * sin(vW.x * 1.3) * sin(vW.z * 1.1)), near = 1. - smoothstep(9., 24., far); vec4 loops = texture2D(uFibre, vW.zx * 2.6 + .3);
  vec2 row = vW.xz * 11. + (loops.rg - .5) * 2.2; tilt += (loops.rg - .5) * 1.5 * sand * near * dry + vec2(cos(row.x), cos(row.y)) * .22 * sand * near * dry;
  cloth *= mix(1., mix(.62, 1. + .16 * sin(row.x) * sin(row.y) * near + (loops.b - .5) * .5, dry), sand);
  cloth = mix(cloth, cloth * vec3(.8, .86, 1.1), sand * (1. - dry));
  #endif
  float lip = 1. - smoothstep(0., .16, hem); lip *= 1. - sand;                                    // the felt lies on top and throws a small shade
  // Seams pull the cloth in. Two rows of thread run beside them.
  float open = 1. - sand, pull = exp(-seam * 7.) * open, side = d.x < d.y ? f.y : f.x;
  vec2 to = d.x < d.y ? along * sign(f.x) : across * sign(f.y);
  tilt += to * pull * .95 + (d.x < d.y ? across : along) * sin(side * 74.) * exp(-seam * 9.) * .3 * open * fine;
  float thread = 0., t = max(blurry, .008), run = side * ${g4.toFixed(2)};
  thread += (1. - smoothstep(.016, .016 + t, abs(seam - .13))) * smoothstep(.0, .1, sin(run * 26.) + .25) * open;
  thread += (1. - smoothstep(.016, .016 + t, abs(hem + .13))) * smoothstep(.0, .1, sin(vLand.w * 26.) + .25);
  thread *= 1. - smoothstep(.03, .075, blurry);
  vec3 n = normalize(vN + vec3(tilt.x, 0., tilt.y));
  vec3 paint = cloth * (.66 + .62 * pile.b * mix(.75, 1., fine) + .12 * (1. - fine)) * (.86 + .28 * tone);
  paint = mix(paint, mix(cloth, vec3(.95, .9, .66), .62), thread);
  vec2 arrives = fallen(vW);
  float sun = dot(n, uKey), lit = max((sun + .32) / 1.32, 0.) * mix(.05, 1., arrives.x), sky = (1. - .62 * pull) * (1. - .45 * lip) * mix(.42, 1., arrives.y);
  // Shade is not flat: light that wandered through the cloth makes its edge warm.
  vec3 light = uKeyColor * (lit + .10 * paint * (1. - arrives.x) * arrives.x * 4.) + shadeFill(vW, n) * sky;
  float graze = 1. - max(dot(n, view), 0.); graze *= graze;
  vec3 c = paint * light + mix(paint, vec3(dot(paint, vec3(.33))), .25) * graze * .3 * (uKeyColor * arrives.x * smoothstep(-.3, .6, sun) * .6 + uFillUp * .45);
  // Lava lights its banks from below, and breathes a little.
  c += paint * vec3(3.1, .95, .22) * uEmber * (.9 + .1 * sin(uTime * .8 + vW.z * .3)) * (.45 + .55 * sky) * (exp(-max(vLand.z, 0.) * .5) + .1 * exp(-max(vLand.z, 0.) * .1));
  gl_FragColor = vec4(shadeFinish(c, vW), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,x3={low:4,middle:7,high:11},S3=150,C3=50;async function w3(e,t,n,r,i){let a=new ta,o=[],s=new bd({vertexShader:y3,fragmentShader:b3,defines:{...r!==`low`&&{MOVING:1},...n.sea&&{SEA:1}},uniforms:{...Q,...Cy,uBeach:{value:n.beach},uEmber:{value:+!!n.lava}}});o.push(s);let c=r===`low`?.8:r===`middle`?.66:.46,l=r===`low`?13:r===`middle`?15:17,u=Math.round(l/c)*2,d=r===`low`?10:14,{x0:f,x1:p,z0:m,z1:h}=e.box,g=[];for(let e=d;e>0;e--)g.push(-l-(e/d)**1.7*60);for(let e=0;e<=u;e++)g.push($(-l,l,e/u));for(let e=1;e<=d;e++)g.push(l+(e/d)**1.7*60);let{coast:_}=e,v=[];if(_){g.length=0;for(let e=d;e>0;e--)v.push(-9-(e/d)**1.6*52);for(let e=-9;e<4;e+=c*1.6)v.push(e);for(let e=-10.5;e<11;e+=c*1.15)g.push(e);for(let e=11;e<38;e+=c*2.6)g.push(e)}let y=[];for(let e=m;e<h;)y.push(e),e+=c*(1+2.2*lv(h-62,h-20,e));y.push(h);let b=v.length+g.length,x=y.length,S=r===`middle`?22:26,C=[],w=new Float32Array(b*x*3),T=new Float32Array(b*x*3),E=new Float32Array(b*x*4);for(let t=0;t<x;t++){let n=e.middle(y[t]),r=_?.(y[t])??0;t%S===0&&await i();for(let i=0;i<b;i++){let a=cv(i<v.length?r+v[i]:n+g[i-v.length],f,p),o=y[t],s=e.probe(a,o),l=Math.abs(s.shore)<c*.55;l&&(a-=s.dx*s.shore,o-=s.dz*s.shore,s=e.probe(a,o));let u=t*b+i,d=u*3,m=u*4,h=Math.sqrt(s.gx*s.gx+s.gz*s.gz+1);if(w[d]=a,w[d+1]=s.y,w[d+2]=-o,T[d]=-s.gx/h,T[d+1]=1/h,T[d+2]=s.gz/h,E[m]=s.u,E[m+1]=s.v,E[m+2]=l?0:s.shore,E[m+3]=s.along,s.shore>.6){let{aside:t,along:n}=e.road(a,o);t+.74<s.shore&&(E[m+2]=Math.max(-.6,t+.74),E[m+3]=n)}}}let D=e=>E[e*4+2]<(n.sea?-1.8:-1.3);for(let e=0;e<x-1;e+=S){await i();let t=Math.min(x-1,e+S),n=[],r=[],c=(n,r)=>new Y(n.slice(e*b*r,(t+1)*b*r),r);for(let i=e;i<t;i++)for(let a=0;a<b-1;a++){let o=i*b+a,s=(i-e)*b+a;if(D(o)&&D(o+1)&&D(o+b)&&D(o+b+1)||n.push(s,s+1,s+b,s+1,s+b+1,s+b),i-e&1||a&1)continue;let c=i+2<=t?2*b:b;if(D(o)&&D(o+1)&&D(o+2)&&D(o+c)&&D(o+c+1)&&D(o+c+2))continue;let l=s+c;i===e?r.push(l,s,s+1,l,s+1,s+2):r.push(l,s,s+2),i+c/b===t?r.push(l,s+2,l+1,l+1,s+2,l+2):r.push(l,s+2,l+2)}let l=c(w,3),u=c(T,3),d=c(E,4),f=e=>{let t=new os;t.setAttribute(`position`,l),t.setAttribute(`normal`,u),t.setAttribute(`aLand`,d),t.setIndex(e),t.computeBoundingBox(),o.push(t);let n=new lc(t,s);return n.name=`ground`,n.frustumCulled=!1,a.add(n),n},p=f(n);C.push({fine:p,wide:f(r),box:p.geometry.boundingBox})}let O=n.sea?null:function(e,t,n){let r=[],i=[],a=[],o=[],s=n===`low`?.5:n===`middle`?.42:.32,c=n===`low`?3:n===`middle`?4:5;for(let t of e.outlines){let e=[],n=0,l=0;t.forEach((r,i)=>{let a=t[(i+1)%t.length],o=Math.hypot(a.x-r.x,a.z-r.z);for(;l<o;l+=s)e.push({x:$(r.x,a.x,l/o),z:$(r.z,a.z,l/o),s:n+l});l-=o,n+=o});let u=r.length/3,d=e.length;for(let t=0;t<=d;t++){let o=e[(t-1+d)%d],s=e[t%d],l=e[(t+1)%d],u=l.x-o.x,f=l.z-o.z,p=Math.hypot(u,f)||1,m=f/p,h=-u/p;for(let e=0;e<=c;e++){let o=e/c*4.1-.48,l=Math.cos(o),u=Math.sin(o);r.push(s.x+m*l*.15,.08+u*.15,-(s.z+h*l*.15)),i.push(m*l,u,-h*l),a.push(t===d?n:s.s,o,0)}}for(let e=0;e<d;e++)for(let t=0;t<c;t++){let n=u+e*(c+1)+t;o.push(n,n+1,n+c+1,n+1,n+c+2,n+c+1)}}let l=new os;l.setAttribute(`position`,new Y(new Float32Array(r),3)),l.setAttribute(`normal`,new Y(new Float32Array(i),3)),l.setAttribute(`color`,new Y(new Float32Array(a),3));let u=E4(l,o,r,C3),d=E0(new Sd({vertexColors:!0,side:2}),{kind:`fabric`,rim:.5,extra:{name:`cord`,change(e){e.uniforms.uCord={value:new J(...t.sand).lerp(new J(1,.95,.82),.6)},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 uCord;
void main() {`).replace(`#include <color_fragment>`,``).replace(`//@surface`,`
      float twist = sin(vColor.x * 34. + vColor.y), soft = 1. - smoothstep(.5, 1.6, fwidth(vColor.x * 34.)); albedo = uCord * (.86 + .2 * twist * soft);`)}}}),f=new lc(l,d);return f.frustumCulled=!1,{mesh:f,ahead:u,trash:[l,d]}}(e,t,r);O&&(o.push(...O.trash),a.add(O.mesh));let k=new dl,A=new Tr;return{root:a,frame(e){O?.ahead.frame(e),k.setFromProjectionMatrix(A.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let{x:t,z:n}=e.position;for(let{fine:e,wide:i,box:a}of C){let o=k.intersectsBox(a),s=Math.max(a.min.z-n,n-a.max.z,a.min.x-t,t-a.max.x)>x3[r],c=a.max.z<n-S3;e.visible=o&&!s,i.visible=o&&s&&!c}},dispose(){for(let e of o)e.dispose();a.clear()}}}var T3={bark:0,leaf:1,bush:2,plain:3,bloom:4,rock:5,ember:6,other:7},E3={sail:0,net:1,falls:2,rings:3,rope:4,planks:5,rib:6},e6=.97,t6=(e,t,n,r)=>e===2?r:e===1?n:t,n6=32,r6=0,i6=new Float32Array,a6=new Float32Array,o6=new Float32Array,s6=new Float32Array,c6=new Float32Array,l6=new Int32Array,u6=new Uint32Array,d6=class{n=0;t=0;eyes;ground;near;far;constructor(e,t,n=.5,r=90){this.eyes=e,this.ground=t,this.near=n,this.far=r}need(e,t){if(this.n+e>r6){r6=Math.max(r6*2,this.n+e,16384);let t=(e,t)=>{let n=new Float32Array(r6*t);return n.set(e),n};i6=t(i6,3),a6=t(a6,3),o6=t(o6,4),s6=t(s6,3),c6=t(c6,3),l6=new Int32Array(r6)}if((this.t+t)*3>u6.length){let e=new Uint32Array(Math.max(u6.length*2,(this.t+t)*3,65536));e.set(u6),u6=e}}point(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=this.n++,m=p*3,h=p*4;i6[m]=e,i6[m+1]=t,i6[m+2]=-n,o6[h]=r,o6[h+1]=i,o6[h+2]=a,o6[h+3]=o,s6[m]=s,s6[m+1]=c,s6[m+2]=l,c6[m]=d,c6[m+1]=u,c6[m+2]=f}face(e,t,n,r){let i=i6,a=e*3,o=t*3,s=n*3,c=i[a],l=i[a+1],u=i[a+2],d=i[o]-c,f=i[o+1]-l,p=i[o+2]-u,m=i[s]-c,h=i[s+1]-l,g=i[s+2]-u,_=f*g-p*h,v=p*m-d*g,y=d*h-f*m;if(_*_+v*v+y*y<1e-12)return;if(this.eyes&&r){let e=a6;_*(e[a]+e[o]+e[s])+v*(e[a+1]+e[o+1]+e[s+1])+y*(e[a+2]+e[o+2]+e[s+2])<0&&(_=-_,v=-v,y=-y);let t=this.eyes(-u);if(Math.max(_*(t[0]-c),_*(t[1]-c))+Math.max(v*(t[2]-l),v*(t[3]-l))+Math.max(y*this.near,y*this.far)<=0)return}let b=this.t++*3;u6[b]=e,u6[b+1]=t,u6[b+2]=n}grid(e,t,n,r,i){let a=e+1,o=this.n-a*(t+1),s=i6,c=a6;for(let r=0;r<=t;r++)for(let l=0;l<=e;l++){let u=o+r*a+(l?l-1:n?e-1:0),d=o+r*a+(l<e?l+1:n?1:e),f=o+(r?r-1:0)*a+l,p=o+(r<t?r+1:t)*a+l,m=(o+r*a+l)*3,h=s[d*3]-s[u*3],g=s[d*3+1]-s[u*3+1],_=s[d*3+2]-s[u*3+2],v=s[p*3]-s[f*3],y=s[p*3+1]-s[f*3+1],b=s[p*3+2]-s[f*3+2],x=(g*b-_*y)*i,S=(_*v-h*b)*i,C=(h*y-g*v)*i,w=Math.sqrt(x*x+S*S+C*C);w>1e-9?(c[m]=x/w,c[m+1]=S/w,c[m+2]=C/w):(c[m]=0,c[m+1]=1,c[m+2]=0)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=o+n*a+t;i>0?(this.face(e,e+1,e+a,r),this.face(e+1,e+a+1,e+a,r)):(this.face(e,e+a,e+1,r),this.face(e+1,e+a,e+a+1,r))}}*pack(e,t,n){let{n:r}=this,i=l6;i.fill(0,0,r);let a=0,o=e=>{let t=i6[e*3+1];return t<1.2&&t<this.ground(i6[e*3],-i6[e*3+2])-.25};for(let e=0;e<r;e++)e%1024==1023&&(yield),i[e]=i6[e*3+1]<1.2&&o(e)?-2:-1;yield;for(let e=0;e<this.t;e++){e%4096==4095&&(yield);let t=u6[e*3],n=u6[e*3+1],r=u6[e*3+2];(i[t]!==-2||i[n]!==-2||i[r]!==-2)&&(u6[a*3]=t,u6[a*3+1]=n,u6[a*3+2]=r,a++)}let s=0,c=r>65535?new Uint32Array(a*3):new Uint16Array(a*3);for(let e=0;e<a*3;e++){let t=u6[e];i[t]<0&&(i[t]=s++),c[e]=i[t]}yield;let l=new Int16Array(s*4),u=new Int8Array(s*4),d=new Uint8Array(s*4),f=new Int16Array(s*4),p=819.175,m=32767/n6,h=e=>e<=0?0:e>=1?255:e*255+.5;for(let a=0;a<r;a++){a%1024==1023&&(yield);let r=i[a]*4;if(r<0)continue;let o=a*3,s=a*4;l[r]=(i6[o]-e)*p,l[r+1]=(i6[o+1]-t)*p,l[r+2]=(i6[o+2]-n)*p,u[r]=a6[o]*127,u[r+1]=a6[o+1]*127,u[r+2]=a6[o+2]*127;for(let e=0;e<4;e++)d[r+e]=h(o6[s+e]);for(let e=0;e<3;e++)f[r+e]=cv(s6[o+e]*m,-32767,32767);f[r+3]=c6[o]*4096+Math.floor(c6[o+1]*15.99)*256+Math.floor(cv(c6[o+2])*255)}let g=new os;return g.setAttribute(`position`,new Y(l,4,!0)),g.setAttribute(`normal`,new Y(u,4,!0)),g.setAttribute(`color`,new Y(d,4,!0)),g.setAttribute(`aSew`,new Y(f,4,!0)),g.setIndex(new Y(c,1)),g.computeBoundingSphere(),this.n=this.t=0,g}};function f6(e){let t=e.length-1;return(n,r)=>{let i=cv(n)*t,a=Math.min(t-1,Math.floor(i)),o=i-a,s=e[a?a-1:0],c=e[a],l=e[a+1],u=e[a+2>t?t:a+2],d=o*o,f=d*o;for(let e=0;e<3;e++)r[e]=.5*(2*c[e]+(l[e]-s[e])*o+(2*s[e]-5*c[e]+4*l[e]-u[e])*d+(3*c[e]-s[e]-3*l[e]+u[e])*f);return r}}var p6=[0,0,0],m6=[0,0,0],h6=[0,0,0];function g6(e,t,n){let r=f6(t.line),i=t.folds??5,a=t.turn??0,o=t.sun??1,s=t.foot||t.big,c=0;r(0,m6);for(let e=1;e<=12;e++)r(e/12,p6),c+=Math.hypot(p6[0]-m6[0],p6[1]-m6[1],p6[2]-m6[2]),m6[0]=p6[0],m6[1]=p6[1],m6[2]=p6[2];let l=Math.max(3,Math.round(c/t6(n,1.7,t.foot?1.2:.85,.5))),u=s?t6(n,8,14,20):t6(n,5,8,12);e.need((u+1)*(l+1),u*l*2);for(let n=0;n<=l;n++){let s=n/l;r(s,p6),r(s+.01,m6),r(s-.01,h6);let d=m6[0]-h6[0],f=m6[1]-h6[1],p=m6[2]-h6[2],m=Math.sqrt(d*d+f*f+p*p)||1;d/=m,f/=m,p/=m;let h=p,g=-d;Math.sqrt(h*h+g*g)<.35&&(h=1-d*d,g=-d*p);let _=Math.sqrt(h*h+g*g)||1;h/=_,g/=_;let v=f*g,y=p*h-d*g,b=-f*h,x=t.r(s),S=t.foot?t.foot*Math.exp(-s*c*.85):0;for(let n=0;n<=u;n++){let r=n/u,l=r*Math.PI*2+a,d=Math.cos(l),f=Math.sin(l),p=x*(1+.05*Math.sin(l*3+s*7)+(S>.004?S*(.45+.75*Math.max(0,Math.cos(l*i))**1.5):0)),m=d*p,_=f*p,C=f*y,w=.72+.28*cv(.5+.7*C),T=t.moss?cv((C-.15+.3*Math.sin(s*31+l*2))*3):0,E=t.dye,D=t.moss??E;e.point(p6[0]+h*m+v*_,p6[1]+y*_,p6[2]+g*m+b*_,$(E[0]*w,D[0],T),$(E[1]*w,D[1],T),$(E[2]*w,D[2],T),o,r*2*Math.PI*x,s*c,t.cloth??T,0,t.cloth===void 0?T3.bark:T3.other,0)}}e.grid(u,l,!0,!0,-1)}var _6=new Map;function v6(e){let t=_6.get(e);if(t)return t;let n=(1+Math.sqrt(5))/2,r=[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],a=new Map,o=[],s=[],c=(e,t,n)=>{let r=Math.hypot(e,t,n),i=`${Math.round(e/r*1e4)} ${Math.round(t/r*1e4)} ${Math.round(n/r*1e4)}`,s=a.get(i);return s===void 0&&(s=o.length/3,o.push(e/r,t/r,n/r),a.set(i,s)),s};for(let t=0;t<60;t+=3){let[n,a,o]=[r[i[t]],r[i[t+1]],r[i[t+2]]],l=(t,r)=>{let i=e-t-r;return c((n[0]*i+a[0]*t+o[0]*r)/e,(n[1]*i+a[1]*t+o[1]*r)/e,(n[2]*i+a[2]*t+o[2]*r)/e)};for(let t=0;t<e;t++)for(let n=0;n<e-t;n++)s.push(l(t,n),l(t+1,n),l(t,n+1)),t+n<e-1&&s.push(l(t+1,n),l(t+1,n+1),l(t,n+1))}let l={at:new Float32Array(o),faces:new Uint16Array(s)};return _6.set(e,l),l}var y6=new Float32Array(64);function b6(e,t,n){let r=t.back&&n?n-1:n,i=sv(t.seed),a=Math.min(8,Math.max(1,r===0?(t.balls??4)<3?1:2:t.balls??4)),[o,s,c]=t.at,[l,u,d]=t.size,f=t.sun??1,p=t.sway??.16,m=t.wool||a===1&&(t.balls??4)===1?T3.plain:t.bloom?T3.bloom:T3.bush,h=(l+u+d)/3,g=i()*6.283;for(let e=0;e<8&&e<(t.balls??4);e++){let n=e*8,r=g+e*2.4+i()*.7,f=e?$(-.25,.75,i()):0,p=e?$(.5,.66,i()):0,m=Math.sqrt(1-f*f)*p,h=e?$(.4,.62,i()):(t.balls??4)===1?1:.8;if(e>=a)break;y6[n]=o+Math.cos(r)*m*l,y6[n+1]=s+(e?f*p:0)*u,y6[n+2]=c+Math.sin(r)*m*d,y6[n+3]=h*l*$(.9,1.1,i()),y6[n+4]=h*u*$(.85,1.05,i()),y6[n+5]=h*d*$(.9,1.1,i()),y6[n+6]=i()}for(let n=0;n<a;n++){let i=n*8,o=y6[i],c=y6[i+1],l=y6[i+2],d=y6[i+3],g=y6[i+4],_=y6[i+5],v=y6[i+6],y=(d+g+_)/3,{at:b,faces:x}=v6(h<.6?t6(r,1,2,2):h<1.4||n?t6(r,n?1:2,2,3):t6(r,2,3,4)),S=e.n,C=b.length/3,w=Math.cos(v*6.283),T=Math.sin(v*6.283),E=v*19,D=v*43;e.need(C,x.length/3);let O=l6;for(let r=0;r<C;r++){let i=b[r*3],h=b[r*3+1],x=b[r*3+2],S=1+.05*Math.sin(i*3+E)*Math.sin(x*3.4+D)+.05*Math.sin(h*4+D+i*2),C=o+i*d*S,k=c+h*g*S,A=l+x*_*S,j=1;O[r]=0;for(let e=0;e<a;e++)if(e!==n){let t=e*8,n=(C-y6[t])/y6[t+3],i=(k-y6[t+1])/y6[t+4],a=(A-y6[t+2])/y6[t+5],o=Math.sqrt(n*n+i*i+a*a);o<.9&&(O[r]=1),j=Math.min(j,cv((o-.82)/.42))}let M=cv(.5+.52*((k-s)/u)),N=M*$(.45,1,j),P=e.n*3,F=i/d,I=h/g,ee=x/_,L=Math.sqrt(F*F+I*I+ee*ee);e.point(C,k,A,$(t.low[0],t.dye[0],N),$(t.low[1],t.dye[1],N),$(t.low[2],t.dye[2],N),f,(i*w+x*T)*y,h*y,(x*w-i*T)*y,v,m,p*M),a6[P]=F/L,a6[P+1]=I/L,a6[P+2]=-ee/L}for(let t=0;t<x.length;t+=3){let n=x[t],r=x[t+1],i=x[t+2];O[n]&&O[r]&&O[i]||e.face(S+n,S+i,S+r,!0)}}let _=r?Math.round((t.tufts??0)*(r===2?1:.7)):0;for(let n=0;n<_;n++){let n=Math.floor(i()*a)*8,o=i()*6.283,s=$(-.1,.95,i()),c=Math.sqrt(1-s*s),l=$(1.1,1.75,i()),u=$(.4,.75,i())*$(.8,1.2,cv(h/3));x6(e,{at:[y6[n]+Math.cos(o)*c*y6[n+3]*.96,y6[n+1]+s*y6[n+4]*.96,y6[n+2]+Math.sin(o)*c*y6[n+5]*.96],yaw:Math.PI/2-o+$(-.7,.7,i()),rise:$(-.3,.9,cv(s+.2)),long:u,wide:u*.3,droop:.4,dye:[t.dye[0]*l,t.dye[1]*l,t.dye[2]*l],sun:f,small:!0},r)}}function x6(e,t,n){let r=Math.sin(t.yaw),i=Math.cos(t.yaw),a=Math.sin(t.rise),o=Math.cos(t.rise),s=n?t.cuts??0:0,c=t.small?t6(n,2,2,3):s&&n===2?s*2:t6(n,2,3,6),l=t.roll??0,u=t.sun??1;e.need(3*(c+1),c*4);for(let n=0;n<=c;n++){let d=n/c,f=Math.max(.02,t.heart?Math.sin(Math.PI*(1-(1-d)**1.9))**.62:Math.sin(Math.PI*Math.min(1,d*.94+.06)**.82)**.72),p=s?1-.42*(Math.cos(d*s*Math.PI*2)*.5+.5):1,m=t.long*d,h=o*m*(1-.12*d*d),g=a*m-t.droop*t.long*d*d,_=$(.74,1.12,d);for(let n=-1;n<=1;n++){let a=f*t.wide*n*(n?p:1),o=g+(n?.24*t.wide*f-(s?.12*d*t.wide:0):0)+a*l,c=n?_*.9:_;e.point(t.at[0]+r*h+i*a,t.at[1]+o,t.at[2]+i*h-r*a,t.dye[0]*c,t.dye[1]*c,t.dye[2]*c,u,n,m,0,0,T3.leaf,d*d*.7)}}e.grid(2,c,!1,!1,1)}function S6(e,t,n){let r=t.across[n],i=t.along[n],a=t.sun??1;e.need((r+1)*(i+1),r*i*2);for(let n=0;n<=i;n++)for(let o=0;o<=r;o++){let s=o/r,c=n/i,l=t.at(s,c),u=t.dye(s,c);e.point(l[0],l[1],l[2],u[0],u[1],u[2],a,s*t.wide,c*t.long,t.cloth,0,T3.other,t.sway?.(s,c)??0)}e.grid(r,i,!!t.ring,!1,1)}var C6=`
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
        }`;function w6(e,t=!1){let n=e!==`low`;return E0(new Sd({vertexColors:!0,side:2}),{kind:`vertex`,rim:.45,near:!0,extra:{name:`jungle${n?` wool`:``}${t?` more`:``}`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 aSew; varying vec4 vSew; varying float vSewn;
void main() {`).replace(`attribute vec4 aFlag;`,`vec4 aFlag;`).replace(`#include <begin_vertex>`,`vec3 transformed = position, here = (modelMatrix * vec4(position, 1.)).xyz; float code = floor(aSew.w * 32767. + .5), ball = floor(mod(code, 4096.) / 256.), sway = mod(code, 256.) / 255.; vSewn = floor(code / 4096.); vSew = vec4(aSew.xyz * 32., ball / 16.);
        aFlag = vec4(vSewn > .5 && vSewn < 1.5 ? .42 : 0., 0., 0., vSewn < .5 ? ${S0.indexOf(`fabric`)/8} : ${S0.indexOf(`felt`)/8});${t?`
        if (vSewn > 6.5) { float kind = floor(vSew.z + .5); aFlag.w = kind < .5 ? ${S0.indexOf(`canvas`)/8} : kind > 5.5 ? ${S0.indexOf(`felt`)/8} : ${S0.indexOf(`fabric`)/8}; aFlag.x = kind < .5 ? .3 : 0.; }`:``}
        float gust = sin(uTime * .9 + here.x * .13 - here.z * .17), shiver = sin(uTime * 2.3 + here.x * 1.1 + here.z * .9);
        transformed += sway * vec3(.22 * gust + .06 * shiver, .10 * shiver, .10 * sin(uTime * 1.1 + here.x * .21)) / 40.;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec4 vSew; varying float vSewn;
      float dice(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      void main() {`).replace(`//@surface`,`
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
        }${t?` else if (vSewn < 3.5) {}`+C6:``}
        // Relief to a normal, from how it changes between neighbours on the screen.
        vec3 px = dFdx(vW), py = dFdy(vW), r1 = cross(py, wN), r2 = cross(wN, px); float det = dot(px, r1); wN = normalize(abs(det) * wN - sign(det) * (clamp(dFdx(relief), -.05, .05) * r1 + clamp(dFdy(relief), -.05, .05) * r2));
        ${n?`vec3 faces = abs(wN); vec4 pile_ = texture2D(uFibre, (faces.y > max(faces.x, faces.z) ? vW.xz : faces.x > faces.z ? vW.zy : vW.xy) * .95); wN = normalize(wN + (pile_.rgr - .5) * vec3(.5, 0., .5)); albedo *= .64 + pile_.b * .72;`:``}
        // The outline of stuffed cloth is not cut: tufts of pile stand out of it, so the edge is never straight.
        if (tuft > .5) { float side = abs(dot(normalize(vNormal), normalize(vViewPosition))), hair = ${n?`pile_.b`:`.5 + .5 * sin(vSew.x * 61. + 3. * sin(vSew.y * 37.)) * sin(vSew.z * 53. + vSew.y * 41.)`}; if (side < .34 * hair) discard; albedo *= 1. + .5 * hair * (1. - smoothstep(.1, .55, side)); }`).replace(`//@lit`,`float spots = sin(vW.x * 1.3 + vW.y * .7 + .3 * sin(uTime * .6)) * sin(vW.z * 1.15 - vW.y * .9 + .4 * sin(uTime * .47)), open = mix(smoothstep(.25, .75, spots) * .9, 1., smoothstep(.0, 1., vColor.a));
        ${t?`open = 1.;`:``} light -= uKeyColor * lit * (1. - open); light *= mix(${t?`.45`:`.62`}, 1., vColor.a);`).replace(`//@done`,`outgoingLight += shine;
//@done`)}}})}var T6=[[.3,.155,.075],[.25,.14,.08],[.34,.185,.09]],E6=[.008,.04,.02],eb=[[.05,.17,.028],[.032,.13,.045],[.085,.21,.03],[.026,.105,.05]],tb=[[.1,.29,.03],[.055,.22,.05],[.16,.33,.035]],nb=[[.42,.2,.72],[.86,.8,.74],[.84,.3,.2]],rb=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ib=(e,t,n)=>[$(e[0],t[0],n),$(e[1],t[1],n),$(e[2],t[2],n)],ab=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ob=(e,t,n)=>[$(e[0],t[0],n),$(e[1],t[1],n),$(e[2],t[2],n)],sb={river:[.2,.24,.03],ocean:[.03,.24,.13],volcano:[.62,.27,.05]},cb=[[.78,.68,.5],[.05,.36,.36],[.78,.27,.15],[.3,.17,.52]],lb=[[.6,.36,.2],[.5,.29,.17]],ub=[[.07,.3,.12],[.12,.36,.1],[.04,.24,.15]],db=[[.1,.27,.07],[.15,.3,.05],[.07,.24,.1]],fb=[.74,.58,.36],pb=[.55,.33,.18],mb=[.86,.74,.56],hb=[.5,.31,.17],gb=[.86,.8,.72],_b=[[.36,.15,.07],[.34,.12,.065],[.45,.235,.12],[.27,.095,.06]],vb=[.12,.045,.045],yb=[[.36,.2,.1],[.42,.25,.13]],bb=[.62,.46,.25],xb=[[.42,.3,.035],[.3,.27,.04],[.5,.24,.05]],Sb=[.055,.27,.36],Cb=[.62,.72,.74],wb=[[.085,.06,.115],[.115,.07,.12],[.07,.06,.13]],Tb=[.03,.018,.045],Eb=[.42,.27,.3],e8=[[1,.34,.08],[1,.24,.1],[1,.4,.12]],t8=[[.72,.46,.56],[.62,.42,.62],[.82,.55,.52]],n8=[[.86,.17,.035],[.72,.085,.04]],r8=[.3,.2,.42],i8=[[.2,.1,.34],[.09,.2,.3],[.34,.12,.3]],a8=12,o8={low:[0,.1,62],middle:[0,14,92],high:[.5,20,104]},s8=12,c8=1,l8=(e,t,n)=>{let r=s4(e,t.z)===`clearing`;return t.kind.startsWith(`tree`)?!r||n<21:t.kind===`bush`||(t.kind===`tuft`||t.kind===`flower`||t.kind===`stone`)&&(n>(r?9:4)||n>1.5&&t.mix>.35)};async function u8(e,t,n){let{quality:r,amount:i}=t,a=l4(e),{place:o}=e,s=!o||o===`pond`,c=s?function(e,t,n,r){let i=sv(e.seed*47+11),a=[],o=(e,t)=>$(e,t,i()),s=e=>e[Math.floor(i()*e.length)],c=(e,t,n)=>{l||a.push({z:e,from:t,draw:n})},l=!1,u=sv(e.seed*13+7),d=(t,n)=>{let r=l,i=c4(e.sections,t);i<1&&u()>i&&(l=!0),n(),l=r},f=new Map,p=(e,r)=>{let i=`${Math.round(e)} ${r}`,a=f.get(i);if(a!==void 0)return a;let o=t.middle(e),s=t.half(e);for(;s<40&&n(o+r*s,e)<.12;)s+=.4;return f.set(i,s),s},m=(e,n,r)=>t.middle(e)+n*(p(e,n)+r),h=(t,n,r)=>e.keep.every(e=>Math.hypot(e.x-t,e.z-n)>e.r+r),g=r<.6,_=g?21:30,v=(e,n)=>$(1,$(.2,.95,cv((n-2)/11)),t.mood(e).gloom),y=(e,t,n,r,a,o={})=>{let s=Math.floor(i()*1e6),l=o.sun??v(e,n[1]+r[1]*.5),u=o.low??ib(E6,a,.16);c(e,t,(e,t)=>b6(e,{...o,at:n,size:r,dye:a,low:u,seed:s,sun:l},t))},b=(e,t,n)=>{let r=n.sun??v(e,n.at[1]+2.4);c(e,t,(e,t)=>x6(e,{...n,sun:r},t))};function x(e,t,n,r,a,c,l,u=!1){d(e,()=>function(e,t,n,r,a,c,l,u){let d=s(tb),f=i()<.55?5:0,p=!f&&i()<.5;for(let i=0;i<a;i++){let s=a>1?i/(a-1)-.5:0,m=c*o(.78,1.12)*(1-.35*Math.abs(s));b(e,i%2&&l<2?l+1:l,{at:t,yaw:n+s*r+o(-.15,.15),rise:u?o(-.7,-.1):o(.75,1.2)-Math.abs(s)*.5,long:m,wide:m*(f?.2:p?.36:.23),droop:u?.35:o(.42,.72),dye:rb(d,o(.72,1.1)),cuts:f,heart:p,roll:o(-.25,.25)})}}(e,t,n,r,a,c,l,u))}function S(e,t,n){d(e,()=>function(e,t,n){let r=s(nb),a=i()*6;for(let i=0;i<5;i++)b(e,1,{at:t,yaw:a+i*1.2566,rise:.5,long:n,wide:n*.42,droop:.35,dye:r,heart:!0,sun:.9});y(e,1,[t[0],t[1]+n*.12,t[2]],[n*.2,n*.2,n*.2],[.9,.62,.2],{sun:1,balls:1,low:[.6,.3,.06],sway:0})}(e,t,n))}let C=[];for(let t of[...e.vines].sort((e,t)=>e.z-t.z||e.x-t.x)){let e=C.at(-1);e&&Math.abs(e[0].z-t.z)<.6?e.push(t):C.push([t])}let w=t=>s4(e.sections,t),T=e=>C.reduce((t,n)=>Math.abs(n[0].z-e)<Math.abs(t[0].z-e)?n:t),E=new Set,D=new Set;e.sections.forEach((n,r)=>{let i=e.sections[r+1]?.from??t.z1;if(n.kind===`trunk`&&E.add(T((n.from+i)/2)),n.kind===`roots`)for(let e=n.from+8;e<i-5;e+=17)D.add(T(e))});let O=(e,t)=>[...E,...D].some(n=>Math.abs(n[0].z-e)<t),k=[],A=t.z1-26,j=i()<.5?1:-1;for(let e=t.z0-3;e<A;e+=o(11.5,15)){if(w(e)===`tunnel`||O(e,5))continue;j=j===1?-1:1;let t=null;for(let n=-5;n<=5;n+=.7)for(let r of[2,3,4.2]){let i=e+n,a=m(i,j,r),o=Math.abs(n)+r*1.4;(!t||o<t.cost)&&h(a,i,1.7)&&(t={cost:o,x:a,z:i})}t&&k.push({side:j,...t,y:n(t.x,t.z)-.25,r:o(.62,.86),top:o(13,16),load:0,stem:()=>[0,0,0]})}let M=new Map(k.map(e=>[e,s(T6)]));for(let e of k){let{x:t,y:n,z:r,r:a,top:l}=e,u=e.side,d=[[t,n,r],[t+u*.25,$(n,l,.3),r+.2],[t-u*.3,$(n,l,.65),r-.1],[t-u*1.1,l,r+o(-.6,.6)]],f=M.get(e),p=i()*6,m=f6(d);e.stem=e=>m(cv(e),[0,0,0]),c(r,0,(e,t)=>g6(e,{line:d,r:e=>a*$(1.05,.6,e),dye:f,foot:.95,folds:5,turn:p,sun:v(r,6)},t));for(let e=0;e<(g?2:3);e++){let n=p+e*2.1,i=e?o(2,3):0;y(r,0,[t-u*1.1+Math.cos(n)*i,l+(e?o(-.6,.6):1.6),r+Math.sin(n)*i],[o(2.8,3.5),o(1.5,2),o(2.8,3.5)],s(eb),{sun:.95,balls:g?2:3,back:!0})}x(r,[t-u*.7,n+.35,r-.7],u>0?-2.2:2.2,3,5,1.5,1),i()<.8&&x(r,[t-u*.55,$(n,l,.36),r-.45],u>0?-2.3:2.3,2.6,5,1.9,1,!0)}let N=(e,t,n)=>k.filter(r=>r.side===t&&Math.abs(r.z-e)<n).sort((t,n)=>Math.abs(t.z-e)+t.load*3-Math.abs(n.z-e)-n.load*3)[0];C.forEach((e,r)=>{for(let t of e)y(t.z,0,[t.x,t.y+.1,t.z],[.3,.26,.3],[.09,.25,.03],{sun:.85,balls:1,sway:0});if(E.has(e)){{let{z:r,y:a}=e[0],l=i()<.5?1:-1,u=a+.12+1.3,d=t.middle(r),f=d+l*(p(r,l)+4.4),m=d-l*(p(r,-l)+7.5),h=[.27,.15,.085],g=[[f,u+.35,r-.2],[$(f,m,.25),u+.02,r],[$(f,m,.5),u,r],[$(f,m,.75),u+.03,r],[m,u+.5,r+.4]],_=[.055,.17,.03];c(r,0,(e,t)=>g6(e,{line:g,r:e=>1.3*$(1.12,.92,e),dye:h,sun:.9,big:!0,moss:_},t)),y(r,0,[f+l*.25,u+.35,r-.2],[.7,1.75,1.75],[.2,.11,.06],{sun:.7,balls:1,sway:0,low:[.06,.03,.015]});for(let e=0;e<11;e++){let t=e/11*6.283+i()*.3,n=o(2.1,3.5),a=Math.sin(t),s=Math.cos(t),d=[[f-l*.2,u+.35+a*.8,r-.2+s*.8],[f+l*.45,u+.35+a*n*.6,r-.2+s*n*.6],[f+l*o(.2,1),u+.35+a*n+o(-.4,.4),r-.2+s*n]];c(r,e%2?1:0,(e,t)=>g6(e,{line:d,r:e=>$(.42,.07,e),dye:rb(h,.9),sun:.8},t))}for(let[e,t]of[[f-l*2.1,l],[m+l*2.2,-l]]){let i=n(e,r),a=u+.7;for(let n of[-1,1]){let o=[[e+t*.5,i-.3,r+n*.25],[e+t*.35,$(i,u,.45),r+n*.4],[e+t*.1,u-1.3*.7,r+n*1.15],[e,a,r+n*1.75]];c(r,0,(e,t)=>g6(e,{line:o,r:e=>.62*$(1.1,.5,e),dye:rb(h,1.15),foot:.6,sun:.75},t))}}for(let e of[f-l*.6,m+l*1.5]){let t=n(e,r),i=u-1.3-t;y(r,0,[e,t+i*.45,r+.6],[2.5,i*.62,2.4],rb(s(eb),.8),{tufts:6})}for(let e=0;e<6;e++){let t=$(f,m,.14+e*.145);x(r,[t,u+1.3*.9,r+o(-.5,.3)],o(0,6),5,5,o(1,1.7),e%2?1:0),e%2&&y(r,0,[t+.6,u+1.118,r-.3],[o(.8,1.2),.45,.8],s(eb),{balls:3,bloom:!0})}S(r,[$(f,m,.3),u+1.3*.75,r-1.3*.75],.75),S(r,[$(f,m,.66),u+1.04,r-1.3*.7],.6)}return}D.has(e)&&function(e){let r=t.middle(e),i=s(T6),a=[.05,.16,.03];for(let t of[-1,1]){let l=p(e,t),u=p(e,-t);for(let s=0;s<4;s++){let d=.8+s*.75,f=o(-.5,.5),p=r+t*(l+d),m=[[p+t*o(.3,1.2),n(p,e)-.4,e+f*3],[p,2.6,e+f*2+o(-.4,.4)],[r+t*(l+d*.55),5.6,e+f+o(-.5,.5)],[r+t*(l*.72+s*.35),8.6+s*.4,e+o(-.5,.5)],[r+t*l*.1,9.5+s*.35,e+o(-.4,.4)],[r-t*u*.65,9.3+s*.4,e+o(-.6,.6)],[r-t*(u+1.4),8.4+s*.5,e+o(-.8,.8)]],h=o(.34,.52)*(s?.85:1.15);c(e,0,(t,n)=>g6(t,{line:m,r:e=>h*($(1,.42,e)+.7*Math.exp(-e*13)),dye:rb(i,1-s*.08),sun:v(e,6),moss:s%2?a:void 0},n))}for(let n=0;n<5;n++){let n=r+t*(l+o(.2,2.2)),a=o(7.2,8.6),s=o(3.4,5.4),u=e+o(-.9,.9),d=[[n,a,u],[n+o(-.2,.2),$(a,s,.5),u+.1],[n+o(-.2,.2),s,u]];c(e,1,(e,t)=>g6(e,{line:d,r:e=>$(.075,.025,e),dye:i,sun:.7},+!!t))}let d=r+t*(l+1);y(e,0,[d+t*.6,n(d,e)+.3,e-.6],[1.3,.8,1],s(eb),{bloom:!0,tufts:4}),x(e,[d+t*.2,5.4,e-.4],-t*2.2,3,5,1.6,0,!0),S(e,[r+t*(l+.7),3.6,e-.8],.55)}}(e[0].z);let{z:a}=e[0],l=N(a,-1,17),u=N(a,1,17),d=l&&u&&r%4==2,f=l?u?Math.abs(l.z-a)+l.load*3<Math.abs(u.z-a)+u.load*3?l:u:l:u;D.has(e)||w(a)===`tunnel`||!f||[...E,...D].some(e=>e[0].z>a&&e[0].z-a<15)?ee(e,P(a,-1),P(a,1)):d?ee(e,l,u):function(e,t){t.load++;let n=t.side>0?[...e].reverse():e,r=n[0],a=n[n.length-1],l=t.side,u=r.z,d=t.stem((r.y-o(1.8,.6)-t.y)/(t.top-t.y)),f=M.get(t),p=o(.5,.64),m=[d,[$(t.x,r.x,.34),r.y+o(.5,1.1),$(t.z,u,.42)],[$(t.x,r.x,.74),r.y+o(.65,1.1),$(t.z,u,.86)]],h=e=>p*($(1,.28,e**.7)+.35*Math.exp(-e*14));n.forEach((e,t)=>{let r=n[t+1];m.push([e.x,e.y+.27,e.z]),r&&m.push([$(e.x,r.x,.5),e.y+.27+o(.12,.34),u+o(-.55,.55)])}),m.push([a.x-l*1.3,a.y+.75,u+.3],[a.x-l*2.1,a.y+1.25,u+.9]),c(u,0,(e,t)=>g6(e,{line:m,r:h,dye:f,sun:v(u,9)},t));for(let e of[0,1]){let t=m[1+e],n=m[2+e],r=o(.3,.7);y(u,1,[$(t[0],n[0],r),$(t[1],n[1],r)+.34,$(t[2],n[2],r)],[o(.7,1),.36,.55],s(eb),{balls:1})}x(u,[m[2][0],m[2][1]+.3,m[2][2]],i()*6,4.5,5,1.35,1),x(u,[a.x-l*1.7,a.y+.9,u+.4],-l*1.57,3.6,6,1.5,0),i()<.4&&S(u,[m[2][0]-l*.5,m[2][1]+.55,m[2][2]-.3],.5)}(e,f)});function P(e,n){return{x:t.middle(e)+n*(p(e,n)+.4),z:e}}function F(e,r,i,a){let o=Math.PI*(1-r),s=Math.cos(o),c=Math.sin(o),l=(Math.abs(s)**2.8+Math.abs(c)**2.8)**(-1/2.8),u=s<0?-1:1,d=t.middle(e)+s*l*(p(e,u)+a);return[d,Math.max(0,i*c*l)+(c<.05?n(d,e)-.2:0),e]}function I(e){let t=o(10,10.6),n=s(T6),r=[];for(let n=0;n<=8;n++){let i=F(e,n/8,t,1.1);r.push([i[0],i[1],i[2]+o(-.35,.35)])}c(e,0,(e,t)=>g6(e,{line:r,r:()=>.17,dye:rb(n,.8),sun:.3},t));for(let n=0;n<_;n++){let r=(n+i())/_,a=F(e+(n%2?1.6:0),r,t+.25,1.35),c=r<.5?-1:1,l=1-Math.abs(r-.5)*2,u=o(2.1,3);b(e,n%(g?2:3)?0:1,{at:[a[0]-c*.25,a[1]+.35,a[2]],yaw:c*$(1.75,1.2,i())+(i()<.35?Math.PI:0)*l,rise:$(-1.1,-.05,l),long:u,wide:u*.33,droop:$(.15,.3,l),dye:rb(s(tb),o(.55,1.05)),sun:o(.35,.9),heart:i()<.4,roll:o(-.3,.3)})}for(let n of[.09,.2,.33,.5,.67,.8,.91]){let r=F(e+1,n+o(-.03,.03),t+1.6,2.6);y(e,0,[r[0],Math.max(r[1],1.4),r[2]],[o(2,2.6),o(1.7,2.2),2.3],rb(s(eb),.55),{sun:.5,back:!0,balls:g?2:3})}for(let n of[-1,1])if(i()<.55){let r=F(e,n<0?.13:.87,t,.8);S(e,[r[0]-n*.2,r[1],r[2]-.5],o(.45,.65))}}function ee(e,t,n){let{z:r,y:a}=e[0],l=e[0],u=e[e.length-1],d=[[t.x,a+2.2,t.z],[$(t.x,l.x,.6),a+.95,$(t.z,r,.8)],...e.map(e=>[e.x,e.y+.2,e.z]),[$(n.x,u.x,.6),a+.95,$(n.z,r,.8)],[n.x,a+2.2,n.z]];for(let e of[0,Math.PI]){let t=d.length>1?(t,n)=>[t[0],t[1]+Math.sin(n*9*6.283+e)*.11,t[2]+Math.cos(n*9*6.283+e)*.11]:e=>e;c(r,+!!e,(e,n)=>{let i=[],a=n===2?36:n===1?20:10;for(let e=0;e<=a;e++){let n=e/a*(d.length-1),r=Math.min(d.length-2,Math.floor(n)),o=n-r,s=o*o*(3-2*o);i.push(t([$(d[r][0],d[r+1][0],o),$(d[r][1],d[r+1][1],s),$(d[r][2],d[r+1][2],s)],e/a))}g6(e,{line:i,r:()=>n?.13:.2,dye:[.2,.19,.06],sun:v(r,9)},+!!n)})}for(let e=l.x-3.4;e<u.x+3.6;e+=o(.7,1.1)){let c=cv((e-t.x)/(n.x-t.x));b(r,i()<.5?0:1,{at:[e,a+.42+(e<l.x||e>u.x?.45:0),r+o(-.15,.15)],yaw:i()*6.283,rise:o(.2,.9),long:o(.75,1.15),wide:.36,droop:.35,dye:rb(s(tb),.9),heart:!0,sun:$(.6,1,c)})}}for(let[t,n]of e.sections.entries())if(n.kind===`tunnel`)for(let r=n.from;r<(e.sections[t+1]?.from??A);r+=3.4)I(r);for(let a=t.z0-6;a<t.z1;a+=3.1){let c=t.mood(a),l=t.middle(a),u=a>A-4;for(let t of[-1,1]){let f=p(a,t),m=e=>l+t*(f+e),_=1-.45*c.gloom,v=(t,r,o,s,c,l=0)=>{let u=m(t),f=a+r;if(t<9&&!h(u,f,Math.max(s[0],s[2])*.8))return;let p=t>9||c4(e.sections,a)===1;(p?(e,t)=>t():d)(a,()=>y(a,l,[u,n(u,f)+o,f],s,rb(c,_),{bloom:o<2.4&&i()<.34,tufts:g||!p?0:t<6?4:t<9?2:0,balls:g?t<6?3:2:t<6?4:3,back:t>9}))};if(i()<.55+.35*c.wall){let e=o(.9,1.5)*$(.8,1.15,c.wall);v(o(3.4,4.8),o(-1,1),e*.45,[e*1.15,e,e],s(eb))}if(i()<.3+.7*c.wall){let e=o(1.9,2.6)*$(.6,1,c.wall);v(o(6.4,8.2),o(-1,1),e*$(.4,1.05,c.wall),[e*1.1,e*1.15,e],s(eb))}if(i()<(c.wall-.4)*1.6){let e=o(2.9,3.7);v(o(10,12.5),o(-1,1),e*1.7,[e*1.15,e*1.35,e*1.1],rb(s(eb),.8))}if(i()<c.roof*.85){let e=o(3,4);v(o(9.5,12),o(-1,1),o(10,12),[e*1.2,e*.9,e],rb(s(eb),.75))}if(!u&&i()<(.42+.5*c.wall)*$(.6,1,r)){let e=m(o(1.9,3.2)),r=a+o(-1,1);h(e,r,1.4)&&(x(a,[e,n(e,r),r],-t*o(1.2,2.2),3.1,6+Math.floor(i()*2),o(2.5,3.7),0),i()<.35&&S(a,[e-t*.5,n(e,r)+o(1,1.7),r-.5],o(.5,.7)))}for(let e of[0,1])if(!u&&i()<.95*$(.4,1,r)){let r=m(e?o(.9,2.6):o(2.4,5)),s=a+e*1.5;h(r,s,.8)&&x(a,[r,n(r,s)-.05,s],-t*1.6+o(-1,1),4.2,4,o(1.05,1.8),1),e&&i()<.3&&S(a,[r,n(r,s)+.5,s],o(.3,.45))}if(i()<c.roof){let e=o(2.4,3.2),n=l+t*o(f-1,f+3.5),r=o(10.7,12);y(a,0,[n,r,a],[e*1.15,e*.62,e],rb(s(eb),.62),{sun:.3,balls:g?2:3}),i()<.8&&x(a,[l+t*(f+o(-.8,1)),o(9,10.2),a-.6],-t*2.2,3,6,o(1.9,2.7),0,!0)}}if(i()<c.roof*.72){let e=o(2.1,2.9);y(a,0,[l+o(-5,5),o(12.6,14),a],[e*1.3,e*.55,e],rb(s(eb),.7),{sun:.4,back:!0,balls:g?2:3})}}return a}(e,a,t.height,i):[];if(!s){let n=function(e,t,n,r){let i=sv(e.seed*53+17),a=[],o=r<.6,s=(e,t)=>$(e,t,i()),c=e=>e[Math.floor(i()*e.length)],l=(e,t,n)=>{a.push({z:e,from:t,draw:n})},u=new Map,d=(r,i)=>{let a=`${Math.round(r)} ${i}`,o=u.get(a);if(o!==void 0)return o;let s=t.middle(r),c=t.half(r);if(e.place!==`ocean`)for(;c<40&&n(s+i*c,r)<.12;)c+=.4;return u.set(a,c),c},f=[];for(let t of[...e.vines].sort((e,t)=>e.z-t.z||e.x-t.x)){let e=f.at(-1);e&&Math.abs(e[0].z-t.z)<.6?e.push(t):f.push([t])}let p=(e,t,n)=>{let r=Math.floor(i()*1e6),a=n.low??ab(n.dye,.35);l(e,t,(e,t)=>b6(e,{...n,seed:r,low:a},t))},m=(e,t,n)=>{let r=Math.floor(i()*1e6),a=n.low??ab(n.dye,.5);l(e,t,(e,t)=>function(e,t,n){let r=t.back&&n?n-1:n,[i,a,o]=t.size,s=(i+a+o)/3,{at:c,faces:l}=v6(s<.5?t6(r,1,2,3):s<1.3?t6(r,2,3,4):t6(r,2,4,5)),u=e.n,d=c.length/3,f=sv(t.seed),p=f()*6,m=f()*6,h=t.lamp?e6:f()*.9,g=t.square??3.4,_=Math.cos(t.yaw??0),v=Math.sin(t.yaw??0),y=t.sun??1,b=t.lamp?0:.045;e.need(d,l.length/3);for(let n=0;n<d;n++){let r=c[n*3],s=c[n*3+1],l=c[n*3+2],u=Math.abs(r),d=Math.abs(s),f=Math.abs(l),x=(u**g+d**g+f**g)**(-1/g)*(1+b*Math.sin(r*4+p)*Math.sin(l*4.4+m)+b*Math.sin(s*5+m+r*2)),S=r*x*i,C=s*x*a,w=l*x*o,T=Math.sign(r)*u**(g-1)/i,E=Math.sign(s)*d**(g-1)/a,D=Math.sign(l)*f**(g-1)/o,O=Math.sqrt(T*T+E*E+D*D)||1;T/=O,E/=O,D/=O;let k=cv(.5+.55*C/a),A=e.n*3;e.point(t.at[0]+S*_+w*v,t.at[1]+C,t.at[2]+w*_-S*v,$(t.low[0],t.dye[0],k),$(t.low[1],t.dye[1],k),$(t.low[2],t.dye[2],k),y,S,C,w,h,t.ember||t.lamp?T3.ember:T3.rock,0),a6[A]=T*_+D*v,a6[A+1]=E,a6[A+2]=-(D*_-T*v)}for(let t=0;t<l.length;t+=3)e.face(u+l[t],u+l[t+2],u+l[t+1],!0)}(e,{...n,seed:r,low:a},t))},h=(e,t,n)=>l(e,t,(e,t)=>g6(e,n,t));return{input:e,way:t,ground:n,amount:r,few:o,rnd:i,span:s,some:c,out:a,rows:f,plant:l,shore:d,puff:p,stone:m,beam:h,blade:(e,t,n)=>l(e,t,(e,t)=>x6(e,n,t)),rope:(e,t,n,r,i=.075,a=0)=>{let o=[];n.forEach((e,t)=>{let r=n[t+1];o.push(e),r&&a&&o.push([$(e[0],r[0],.5),$(e[1],r[1],.5)-a*Math.min(1,Math.hypot(r[0]-e[0],r[2]-e[2])/5),$(e[2],r[2],.5)])}),h(e,t,{line:o,r:()=>i,dye:r,cloth:E3.rope})},pennants:(e,t,n,r,i,a=0)=>{for(let o=0;o<r;o++){let s=(o+.5)/r,c=$(t[0],n[0],s),u=$(t[1],n[1],s)-.04,d=$(t[2],n[2],s),f=Math.hypot(n[0]-t[0],n[2]-t[2])||1,p=(n[0]-t[0])/f,m=(n[2]-t[2])/f,h=cb[o+Math.floor(e)&3];l(e,a,(e,t)=>S6(e,{at:(e,t)=>{let n=(e-.5)*i*(1-t*.94);return[c+p*n,u-t*i*1.25,d+m*n+.06*Math.sin(t*3)]},wide:i,long:i*1.25,dye:()=>h,cloth:E3.sail,sway:(e,t)=>t*.5,across:[1,1,2],along:[1,2,3]},t))}},knots:(t,n=.1)=>{for(let r of t)p(r.z,0,{at:[r.x,r.y+n,r.z],size:[.3,.26,.3],dye:sb[e.place??``]??sb.river,balls:1,sway:0})},beside:(e,n,r)=>t.middle(e)+n*(d(e,n)+r),kind:t=>s4(e.sections,t),much:t=>c4(e.sections,t),free:(t,n,r)=>e.keep.every(e=>Math.hypot(e.x-t,e.z-n)>e.r+r)}}(e,a,t.height,i);o===`river`?function(e){let{way:t,rows:n,span:r,some:i,rnd:a,few:o,stone:s,puff:c,blade:l,beam:u,rope:d,knots:f,pennants:p,beside:m,kind:h}=e,g=t.z1-24,_=e.ground,v=(e,n)=>(n>0?5.6:1.7)+.4*Math.sin(e*.21+n)+(1-t.mood(e).wall)*(n>0?9:2.6),y=(e,n)=>$(n>0?2:3.6+1.3*Math.sin(e*.17),n>0?10.2:12,t.mood(e).wall);n.forEach((n,a)=>{let s=n[0].z,l=h(s);f(n),(l===`bridges`?a%2==0:l!==`bank`&&a%7==3)?function(t){let{z:n,y:r}=t[0],i=m(n,-1,v(n,-1)+.8),a=m(n,1,v(n,1)+.8),s=a-i,c=e=>r+.24+1.5*(2*e-1)**2,l=[.5,.29,.14];e.plant(n,0,(e,t)=>S6(e,{ring:!0,cloth:E3.planks,wide:2.4,long:s,across:[4,4,4],along:[10,16,26],dye:e=>ab(l,e>.2&&e<.8?.85:1.1),sun:.9,at:(e,t)=>{let r=Math.round(e*4)%4,o=r===0||r===3?-.95:.95,s=r<2?0:.12;return[$(i,a,t),c(t)+s,n+o]}},t));for(let e of[-.95,.95]){let t=[];for(let r=0;r<=8;r++){let o=r/8;t.push([$(i,a,o),c(o)+1.02-.2*Math.sin(o*Math.PI),n+e])}if(d(n,0,t,bb,.06),!(e>0&&o))for(let t=1;t<14;t++){let r=t/14,o=$(i,a,r);u(n,e<0?0:1,{line:[[o,c(r),n+e],[o,c(r)+.5,n+e],[o,c(r)+1-.2*Math.sin(r*Math.PI),n+e]],r:()=>.035,dye:bb,cloth:E3.rope})}}for(let[e,t]of[[.05,.32],[.32,.5],[.5,.68],[.68,.95]])p(n,[$(i,a,e),c(e)+.98,n-.95-.05],[$(i,a,t),c(t)+.84,n-.95-.05],o?2:3,.36,0)}(n):l===`bank`||t.mood(s).wall<.55?function(e){let{z:t,y:n}=e[0],r=m(t,-1,.7),a=m(t,1,.7),o=i(yb);for(let e of[r,a]){let r=_(e,t);u(t,0,{line:[[e,r-.3,t],[e+.04,$(r,n,.5),t],[e,n+.75,t]],r:e=>$(.24,.18,e),dye:o}),c(t,1,{at:[e,n+.3,t],size:[.27,.2,.27],dye:bb,balls:1,sway:0})}u(t,0,{line:[[r-.9,n+.42,t],...e.map(e=>[e.x,e.y+.24,e.z]),[a+.9,n+.42,t]],r:()=>.17,dye:ab(o,1.1)}),p(t,[r+.2,n+.2,t-.1],[e[0].x-.6,n+.12,t-.1],3,.42,1),p(t,[e[e.length-1].x+.6,n+.12,t-.1],[a-.2,n+.2,t-.1],3,.42,1)}(n):function(e,t){let{z:n,y:a}=e[0],o=m(n,-1,v(n,-1)+1),s=m(n,1,v(n,1)+1),l=t%2?.35:-.35,d=i(yb),f=r(.2,.38),p=()=>r(-.22,.22),h=[[o,a+.9+l,n+r(-.4,.4)],[$(o,e[0].x,.6),a+.5+l*.4+p(),n+p()],...e.map(e=>[e.x,e.y+f+.04,e.z+p()*.5]),[$(s,e[e.length-1].x,.6),a+.45-l*.4,n],[s,a+.9-l,n+r(-.4,.4)]];u(n,0,{line:h,r:e=>f*$(1.15,.85,e),dye:d});for(let t of e)c(n,1,{at:[t.x,t.y+f,t.z],size:[.13,f+.05,f+.06],dye:bb,balls:1,sway:0})}(n,a)});for(let n=t.z0-6;n<t.z1;n+=4.4)for(let u of[-1,1]){let d=t.mood(n).wall,f=v(n,u),p=y(n,u),h=n>g-4;if(d<.3&&u>0){a()<.8&&x(n,u);continue}let S=Math.min(_(m(n,u,f),n),_(m(n,u,f),n+2),_(m(n,u,f),n-2))-.9,C=f,w=0;for(;S<p-.8;){let e=Math.min(p-S,r(2.6,3.7)),t=r(2.5,3.1),a=r(1.5,2.1),o=w%2*2.2+r(-.4,.4),c=m(n,u,C+a);s(n,0,{at:[c,S+e/2,n+o],size:[a,e*.56,t],yaw:r(-.16,.16),dye:ab(i(_b),$(.9,1.12,S/10)),low:ob(vb,_b[0],S<1?.2:.5),square:r(3.6,5.5),sun:u>0?.9:1}),S+=e*.97,C+=r(.35,1),w++}if(!h)for(let[t,o,c]of u<0?[[.95,.55,.85],[2.3,1.15,1.2]]:[[1,.5,.8],[5.2,1.3,1.1]])for(let l of[0,2.2]){let d=n+l+r(-.35,.35),f=m(n,u,t+r(-.2,.2)),p=_(f,d);a()<.86&&e.free(f,d,c)&&s(n,+!!l,{at:[f,p+o*.32,d],size:[c,o*.8,r(1,1.45)],yaw:r(-.3,.3),dye:ab(i(_b),1.05),low:vb,square:3})}let T=m(n,u,C+1.6);if(c(n,0,{at:[T,S+.5,n],size:[r(1.5,2.2),r(.9,1.3),2],dye:i(xb),balls:o?2:3,tufts:o?0:3}),a()<.5){let e=r(3,6.5),t=m(n,u,f+e*.13+.2),a=i(xb);for(let i=0;i<5;i++)l(n,i%2?1:0,{at:[t,e,n+(i-2)*.28],yaw:-u*(1.57+(i-2)*.3),rise:.5,long:r(.9,1.4),wide:.2,droop:.9,dye:ab(a,r(.9,1.4))})}if(!h&&a()<.55){let t=r(.4,.85),o=m(n,u,u>0?f-.4:r(.7,1.3)),c=n+r(-1.5,1.5);e.free(o,c,t)&&s(n,0,{at:[o,_(o,c)+t*.4,c],size:[t*1.2,t*.8,t],yaw:a()*3,dye:i(_b),square:2.6})}if(!h&&a()<.5*e.much(n)){let t=m(n,u,r(.6,1.4)),i=n+r(-2,2);e.free(t,i,.6)&&b(n,t,i)}}function b(e,t,n){let o=i(xb),s=_(t,n)-.05;for(let i=0;i<6;i++)l(e,i%2?1:0,{at:[t,s,n],yaw:i*1.05+a(),rise:1.15,long:r(.7,1.2),wide:.09,droop:.4,dye:ab(o,r(.9,1.5))})}function x(t,n){let l=r(6.5,9),u=m(t,n,l),d=_(u,t);if(e.free(u,t,1.6)){if(a()<.3){let e=r(2.2,5);s(t,0,{at:[m(t,n,l+7),d+e*.45,t],size:[2.2,e*.6,2.4],yaw:a(),dye:i(_b),low:vb})}c(t,0,{at:[u,d+.4,t],size:[r(1,1.6),r(.7,1.1),1.2],dye:i(xb),tufts:o?0:4,balls:3}),b(t,m(t,n,r(2.5,4.5)),t+r(-1.5,1.5))}}for(let[t,n]of e.input.sections.entries()){let i=e.input.sections[t+1]?.from??g;if(n.kind===`falls`)for(let e=n.from+7,t=0;e<i-4;e+=15,t++)S(e,t%3==2?1:-1,r(2.6,3.6));else n.kind!==`bank`&&S((n.from+i)/2+r(-4,4),-1,2.4)}function S(n,a,l){if(n<t.z0+8||!e.free(m(n,a,.5),n,1.6))return;let u=y(n,a)-.6,d=m(n,a,2.1),f=m(n,a,-.7),p=u+3;e.plant(n,0,(e,t)=>S6(e,{cloth:E3.falls,wide:l,long:p,across:[4,7,12],along:[6,10,16],dye:(e,t)=>ob(Sb,Cb,Math.max(0,t-.72)*2.4+(t<.12?.35:0)),at:(e,t)=>{let r=Math.max(0,(t-.14)/.86),i=t<.14?u+.18*Math.sin(t/.14*1.6):u*(1-r*r*.5-r*.5)+.02,o=t<.14?$(2.4,0,t/.14):0,s=Math.sin(e*Math.PI)*.35;return[$(d,f,Math.sqrt(r))+a*o-a*s,i,n+(e-.5)*l*(1+r*.25)+.12*Math.sin(e*14)]}},t));for(let e=0;e<(o?4:7);e++){let t=r(.4,.85);c(n,e<4?0:1,{at:[f+a*r(-.2,.7),.12,n+(e/6-.5)*l*1.35],size:[t,t*.75,t],dye:Cb,low:[.45,.62,.66],balls:1,wool:!0,sway:.25})}s(n,0,{at:[d+a*1.7,u*.5-.5,n],size:[1.6,u*.55,l*.7],dye:_b[3],low:vb,square:4});for(let e of[-1,1])s(n,0,{at:[$(d,f,.1)+a*.5,u*.5-.3,n+e*(l*.5+.9)],size:[1.5,u*.55,.85],dye:i(_b),low:ob(vb,_b[0],.3),square:3.2})}return e.out}(n):o===`ocean`?function(e){let{way:t,rows:n,span:r,some:i,rnd:a,few:o,stone:s,puff:c,blade:l,beam:u,rope:d,knots:f,pennants:p,shore:m,beside:h,kind:g}=e,_=[],v=e.ground,y=e=>t.middle(e);for(let t of e.input.palms??[])x(t.x,t.z,t.side,t.isle);e.input.sections.forEach((n,r)=>{let i=e.input.sections[r+1]?.from??t.z1-30;if(n.kind===`masts`)for(let e=n.from+3,t=1;e<i;e+=9.5,t=t===1?-1:1)C(e,t)}),n.forEach((t,n)=>{let{z:c}=t[0];f(t),g(c)===`kelp`&&!e.input.above?.some(e=>Math.abs(e-c)<15)?function(e,t){let{z:n,y:c}=e[0],f=i(db),p=y(n);for(let e of[-1,1]){let t=m(n,e)+r(.2,.7),d=m(n,-e),h=e*.14,g=[[p+e*(t+.7),-.6,n+h],[p+e*(t+.85),3,n+h*2],[p+e*(t+.1),6.3,n+h],[p+e*t*.62,c+.75,n],[p,c+.62+h,n-h],[p-e*d*.55,c+.8,n-h],[p-e*d*.98,c+1.9,n+h*2]];u(n,0,{line:g,r:e=>$(.24,.09,e)*(1+.5*Math.exp(-e*9)),dye:f}),u(n,o?2:1,{line:g.map(([t,n,r],i)=>[t+e*.22*Math.cos(i*2.2),n+.1,r+.3*Math.sin(i*2.2)]),r:e=>$(.13,.06,e),dye:ab(f,1.3)}),[[1.6,[p+e*(t+.85),1.6,n]],[3,[p+e*(t+.85),3,n]],[4.4,[p+e*(t+.6),4.4,n]],[5.8,[p+e*(t+.2),5.8,n]],[7,[p+e*t*.82,7.1,n]],[8,[p+e*t*.5,c+.8,n]],[8.6,[p+e*t*.2,c+.7,n]]].forEach(([t,a],c)=>{for(let t of o&&c%2?[0]:c<5?[0,1,2]:[0,1]){let s=c>=5;l(n,t===2||o&&t?1:0,{at:a,yaw:s?r(-.9,.9)+(t?Math.PI:0):e*(1.57+(t-1)*.8+r(-.3,.3)),rise:s?r(.7,1.1):r(.2,.9),long:s?r(1.3,2):r(2.4,3.8),wide:s?r(.26,.36):r(.36,.52),droop:s?.3:r(.5,.9),dye:ab(i(db),r(.8,1.35)),roll:r(-.4,.4)})}c%2&&c<6&&s(n,+(c>3),{at:[a[0]-e*.1,t+.3,n-.32],size:[.2,.26,.2],dye:[.4,.26,.6],square:2})}),a()<.6&&s(n,0,{at:[p+e*(t+1),-.1,n+.4],size:[1.3,.55,1],yaw:a(),dye:[.4,.24,.34],low:[.12,.08,.16],square:2.5})}d(n,0,[[p-m(n,-1)*.8,c+.75,n],...e.map(e=>[e.x,e.y+.2,e.z]),[p+m(n,1)*.8,c+.75,n]],fb,.06)}(t,n):function(e,t,n){let{y:r}=e[0],i=e[0],a=e[e.length-1];d(i.z,0,[[t.x,t.y,t.z],...e.map(e=>[e.x,e.y+.12,e.z]),[n.x,n.y,n.z]],fb,.085,0);for(let[e,r]of[[t,i],[n,a]]){let t=Math.min(.75,1.2/Math.max(1,Math.abs(e.x-r.x)));p(i.z,[e.x,e.y-.1,e.z],[$(r.x,e.x,t),$(r.y+.1,e.y,t*.8),$(r.z,e.z,t)],Math.min(o?3:5,Math.max(1,Math.round(Math.abs(e.x-r.x)/.8))),.46)}}(t,b(c,-1),b(c,1))});function b(t,n){return _.filter(e=>e.side===n&&Math.abs(e.z-t)<8.5).sort((e,n)=>Math.abs(e.z-t)-Math.abs(n.z-t))[0]??function(t,n){let a=y(t)+n*(m(t,n)+.5),o=ab(pb,r(.9,1.2));e.input.keep.some(e=>Math.hypot(e.x-a,e.z-t)<e.r+.6)&&(t+=1.6),s(t,0,{at:[a,.12,t],size:[.85,.34,.85],dye:i(cb),low:ab(cb[1],.5),square:2.3}),s(t,1,{at:[a,.44,t],size:[.52,.2,.52],dye:gb,square:2.3}),u(t,0,{line:[[a,0,t],[a+n*.06,4.5,t],[a,9.3,t]],r:e=>$(.17,.1,e),dye:o}),S([a,9.2,t],n,t);let c={side:n,x:a,y:8.75,z:t};return _.push(c),c}(t+r(.6,1.4),n)}function x(e,t,n,d){let f=v(e,t),p=r(.9,1.7),m=[e-n*p,r(8.9,9.7),t-r(.2,.9)],h=[[e,f-.4,t],[e+n*.55,2.8,t+.25],[e+n*.25,6,t+.1],m],g=i(lb),y=i(ub);s(t,0,{at:[e,0,t],size:[2.6*d,Math.max(.4,f+.2),2.6*d],dye:hb,low:ab(hb,.75),square:2.5,sun:.8}),u(t,0,{line:h,r:e=>$(.44,.24,e),dye:g,foot:.35,folds:6,cloth:E3.rings}),_.push({side:n,x:e-n*p*.72,y:8.55,z:m[2]+.2});let b=o?8:11;for(let e=0;e<b;e++){let n=e/b*6.283+a()*.3,i=e%2;l(t,+(e%4==3),{at:[m[0],m[1]+.1,m[2]],yaw:n,rise:i?.85:.35,long:r(3.4,4.3),wide:r(.6,.75),droop:i?.75:.85,dye:ab(y,r(.8,1.25)),cuts:7,roll:r(-.3,.3)})}for(let e=0;e<3;e++)c(t,+!!e,{at:[m[0]+Math.cos(e*2.1)*.3,m[1]-.25,m[2]+Math.sin(e*2.1)*.3-.1],size:[.27,.27,.27],dye:[.34,.17,.08],balls:1,sway:0});if(a()<.7)for(let a=0;a<5;a++)l(t,a%2?1:0,{at:[e+n*1.1*d,f+.02,t-.7],yaw:a*1.3,rise:1,long:r(.8,1.3),wide:.13,droop:.5,dye:i(ub)})}function S(t,n,r){let a=i(cb);e.plant(r,0,(e,r)=>S6(e,{at:(e,r)=>[t[0]+n*r*1.3,t[1]-.05-e*.62*(1-r*.85)-r*.3,t[2]+.12*Math.sin(r*5)],wide:.62,long:1.3,dye:()=>a,cloth:E3.sail,sway:(e,t)=>t*.9,across:[1,1,2],along:[2,4,7]},r))}function C(t,n){let r=y(t)+n*(m(t,n)+2.6),a=i([cb[1],cb[2],cb[3]]);if(!e.free(r,t,2.6)||(e.input.palms??[]).some(e=>Math.abs(e.z-t)<6&&e.side===n))return;e.plant(t,0,(e,n)=>S6(e,{cloth:E3.sail,wide:3.4,long:6.2,across:[6,10,12],along:[6,12,16],dye:e=>Math.abs(e-.5)>.47?gb:Math.abs(e-.5)>.16?a:ab(gb,.7),at:(e,n)=>{let i=(e-.5)*Math.PI,a=n*2-1,o=1.35*Math.sqrt(Math.max(0,1-Math.abs(a)**2.6)),s=.95+.55*a*a;return[r+Math.sin(i)*o,-.35+(1-Math.cos(i))*(s+.35),t+a*3.1]}},n)),s(t,0,{at:[r,.55,t],size:[1.161,.12,3.1*.8],dye:ab(pb,1.3),square:2.4}),u(t,0,{line:[[r,.3,t+.3],[r,5,t+.3],[r,10.6,t+.3]],r:e=>$(.17,.09,e),dye:pb}),u(t,0,{line:[[r,2,t+.2],[r+n*.25,2.05,t-1.4],[r+n*.5,2.15,t-2.9]],r:()=>.09,dye:pb}),e.plant(t,0,(e,i)=>S6(e,{cloth:E3.sail,wide:3,long:7.6,across:[3,5,8],along:[6,12,12],sun:.8,dye:(e,t)=>Math.round(t*12)%5>2||t<.05?a:ab(mb,.8),sway:(e,t)=>Math.sin(e*3.1)*.25*(1-t),at:(e,i)=>{let a=e*(1-i)*3;return[r+n*(.12+a*.17+.55*Math.sin(e*Math.PI)*(1-i)),$(2.25,10.1,i),t+.15-a]}},i)),S([r,10.6,t+.3],n,t),_.push({side:n,x:r,y:8.9,z:t+.3});let o=t+4.7,c=y(o)+n*(m(o,n)+1.9);e.free(c,o,1)&&(d(o,0,[[r,8.6,t+.3],[c,6.2,o],[c+n*.3,7.6,o+4.6]],fb,.06),e.plant(o,0,(e,i)=>S6(e,{cloth:E3.net,wide:7,long:3,across:[5,8,12],along:[3,4,6],dye:()=>[.62,.46,.3],sway:(e,t)=>t*.4,at:(e,i)=>{let a=$(e<.5?8.6:7.6,6.2,Math.sin(e*Math.PI));return[$(r,c,Math.min(1,e*2))+n*.2*i,a-i*(2.6+.8*Math.sin(e*Math.PI)),$(t+.3,o+4.6,e)]}},i)))}return e.out}(n):o===`volcano`&&function(e){let{way:t,rows:n,span:r,some:i,rnd:a,few:o,stone:s,puff:c,blade:l,beam:u,rope:d,knots:f,shore:p,beside:m,kind:h}=e,g=e.ground,_=t.z1-24,v=t.middle,y=(e,n)=>2.7+.6*Math.sin(e*.23+n*2)+(1-t.mood(e).wall)*6,b=e=>$(1.6,9.5,t.mood(e).wall);n.forEach((e,n)=>{let{z:o}=e[0],c=h(o);f(e),(c===`ribs`?n%2==0:c===`seams`&&n%3==0)?function(e){let{z:t,y:n}=e[0],o=v(t),c=i(wb),l=r(-.5,.5);for(let e of[-1,1]){let r=p(t,e)+.9,d=o+e*(r+1.1),f=[[d+e*.7,g(d,t)-.8,t+.6],[d+e*.25,3,t+.35],[o+e*(r+.3),6.2,t+.12],[o+e*r*.66,n+1.05,t],[o+l-e*.35,n+.75,t]];u(t,0,{line:f,r:e=>$(1.02,.36,e**.75),dye:ab(c,1.15),big:!0,cloth:E3.rib}),s(t,0,{at:[d+e*1.2,g(d,t)+.4,t+.5],size:[1.7,1.2,1.5],yaw:a(),dye:i(wb),low:Tb,ember:!0,square:2.7})}s(t,0,{at:[o+l,n+.8,t],size:[.62,.5,.55],dye:ab(c,1.2),low:Tb,ember:!0,square:2.4}),d(t,0,[[o-p(t,-1)*.72,n+.8,t],...e.map(e=>[e.x,e.y+.16,e.z]),[o+p(t,1)*.72,n+.8,t]],Eb,.08)}(e):function(e){let{z:n,y:i}=e[0],a=t.mood(n).wall<.7,o=[-1,1].map(e=>{let t=m(n,e,a?.8:y(n,e)+1);if(a){let r=g(t,n);u(n,0,{line:[[t+e*.3,r-.3,n],[t+e*.1,4.5,n],[t,i+1.35,n]],r:e=>$(.24,.13,e),dye:ab(wb[1],2.2),cloth:E3.rings})}return[t,i+(a?1.2:1.7),n]}),s=e[0],c=e[e.length-1];d(n,0,[o[0],...e.map(e=>[e.x,e.y+.14,e.z]),o[1]],Eb,.085),[[o[0],s,-1],[o[1],c,1]].forEach(([e,t,i])=>{let a=Math.abs(e[0]-t.x),o=Math.min(3,Math.floor((a-.9)/1.15));for(let s=0;s<Math.max(1,o);s++){let c=t.x+i*(o>0?1.25+s*1.15:a*.8),l=Math.abs(c-t.x)/a,u=$(t.y+.14,e[1],l),d=r(.24,.33);x([c,u-d-.16,n],d,n)}})}(e)});function x(e,t,n){let r=i(e8);s(n,0,{at:e,size:[t,t*1.12,t],dye:r,low:ab(r,.6),lamp:!0,square:2.3}),c(n,1,{at:[e[0],e[1]+t*1.12,e[2]],size:[t*.5,.08,t*.5],dye:Eb,balls:1,sway:0})}for(let n=t.z0-6;n<t.z1;n+=4.2)for(let t of[-1,1]){let o=b(n),c=n>_-4,u=-.5,d=y(n,t),f=0;for(;u<o-.6;){let a=Math.min(o-u+.4,r(2.1,3.3)),c=r(1.5,2.2),l=f%2*2.1+r(-.5,.5),p=m(n,t,d+c);(e.free(p,n+l,c)||d>6)&&s(n,0,{at:[p,u+a/2,n+l],size:[c,a*.62,r(1.9,2.6)],yaw:r(-.4,.4),dye:ab(i(wb),r(.9,1.5)),low:Tb,ember:!0,square:r(2.4,3)}),u+=a*.9,d+=r(.5,1.2),f++}if(!c&&a()<.75*e.much(n)){let o=m(n,t,r(1,2.1)),s=n+r(-1.5,1.5),c=g(o,s),u=i(i8);if(e.free(o,s,.8))for(let e=0;e<6;e++)l(n,e%2?1:0,{at:[o,c-.05,s],yaw:e*1.05+a(),rise:r(.8,1.2),long:r(.9,1.7),wide:.2,droop:.5,dye:ab(u,r(.9,1.6))})}if(!c&&a()<.4){let o=r(.35,.7),c=m(n,t,r(.6,1.6)),l=n+r(-2,2);e.free(c,l,o)&&s(n,0,{at:[c,g(c,l)+o*.4,l],size:[o*1.2,o*.9,o],yaw:a()*3,dye:i(wb),low:Tb,ember:a()<.5,square:2.4})}}function S(t,n){let a=b(t)-.5,l=r(2,2.8),u=m(t,n,2.7),d=m(t,n,1.1),f=g(d,t),p=a+2.5;if(e.free(d,t,1.3)){e.plant(t,0,(e,r)=>S6(e,{cloth:E3.falls,wide:l,long:p,across:[4,7,12],along:[6,10,16],dye:(e,t)=>ob(n8[0],n8[1],t),at:(e,r)=>{let i=Math.max(0,(r-.14)/.86),o=r<.14?a+.18*Math.sin(r/.14*1.6):$(a,f+.05,i*i*.5+i*.5),s=r<.14?$(2.6,0,r/.14):0;return[$(u,d,Math.sqrt(i))+n*s-n*Math.sin(e*Math.PI)*.35,o,t+(e-.5)*l*(1+i*.3)+.12*Math.sin(e*14)]}},r));for(let e=0;e<(o?3:5);e++){let i=r(.4,.7);c(t,0,{at:[d+n*r(-.2,.6),f+.12,t+(e/4-.5)*l*1.3],size:[i,i*.7,i],dye:t8[e%3],low:[.8,.3,.14],balls:1,wool:!0,sway:.25})}s(t,0,{at:[u+n*1.8,a*.5-.5,t],size:[1.6,a*.55,l*.75],dye:wb[1],low:Tb,square:4});for(let e of[-1,1])s(t,0,{at:[$(u,d,.1)+n*.6,a*.5-.3,t+e*(l*.5+.9)],size:[1.5,a*.53,.9],dye:ab(i(wb),1.2),low:Tb,ember:!0,square:3.2})}}function C(t,n,i){let o=m(t,n,r(3.4,4.6)),c=g(o,t),l=2+(i>>1)%3;if(!e.free(o,t,1.9))return;let u=c-.1,d=r(1.6,2);for(let e=0;e<l;e++)s(t,0,{at:[o+r(-.15,.15),u+.34,t],size:[d,.46,d],yaw:a()*3,dye:ab(e%2?r8:wb[1],e%2?1:1.8),low:Tb,ember:e%2==0,square:2.8}),u+=.74,d*=.78;x([o,u+.42,t],.46,t)}e.input.sections.forEach((t,n)=>{let r=e.input.sections[n+1]?.from??_;if(t.kind===`seams`)for(let e=t.from+6,n=-1;e<r-3&&e<_;e+=11,n=n===1?-1:1)S(e,n)}),e.input.sections.forEach((t,n)=>{let r=e.input.sections[n+1]?.from??_;if(t.kind===`terrace`)for(let e=t.from+4,n=0;e<r-2&&e<_;e+=5.5,n++)C(e,n%2?1:-1,n)}),e.input.sections.forEach((t,n)=>{let r=e.input.sections[n+1]?.from??_;for(let e=t.from+(t.kind===`smoke`?5:21),n=1;e<r-3&&e<_;e+=t.kind===`smoke`?9:34,n=n===1?-1:1)w(e,n)});function w(t,n){let a=h(t)===`smoke`,l=m(t,n,a?2.8:y(t,n)+2.4),u=g(l,t),d=a?2.7:Math.max(b(t)*.75,3.4);if(!e.free(l,t,1.5))return;s(t,0,{at:[l,u+d*.4,t],size:[1.7,d*.62,1.7],dye:ab(wb[1],1.4),low:Tb,ember:!0,square:2.5});let f=i(t8),p=d+.6,_=a?.95:.75,v=l;for(let e=0;e<(o?5:7);e++)c(t,0,{at:[v,p,t+r(-.4,.4)],size:[_*1.15,_,_*1.1],dye:ob(f,[.85,.7,.76],e/8),low:ob([.8,.3,.14],ab(f,.6),Math.min(1,e/3)),balls:o?2:3,wool:!0,sway:.25+e*.12,back:!0}),p+=_*1.15,v+=(a&&e>2?-.7:1)*n*_*r(.1,.5),_+=r(.22,a?.5:.42)}return e.out}(n),c.push(...n.out)}let l=w6(r,!s),u=new ta,d=o8[r],f=new Map;for(let e of c){let t=Math.floor(e.z/a8),n=f.get(t);n||f.set(t,n=[]),n.push(e)}let p=new Map,m=e=>{let t=Math.round(e),n=p.get(t);if(n)return n;let r=1/0,i=-1/0;for(let e=0;e<=90;e+=10){let n=a.middle(t-e),o=a.half(t-e);r=Math.min(r,n-o),i=Math.max(i,n+o)}let o=[r,i,3.5,7.5];return p.set(t,o),o},h=new Map,g=(e,n)=>{let r=(e+500)*1e4+n+1e3,i=h.get(r);return i===void 0&&h.set(r,i=t.height(e*2,n*2)),i},_=(e,t)=>{let n=Math.floor(e/2),r=Math.floor(t/2),i=e/2-n,a=t/2-r;return(g(n,r)*(1-i)+g(n+1,r)*i)*(1-a)+(g(n,r+1)*(1-i)+g(n+1,r+1)*i)*a};function*v(t,n){let r=new d6(t.from<e.line[0].z+40?null:m,_,Math.max(.5,(n<2?d[1-n]:0)-3),d[2-n]+a8+6);for(let e of t.list)e.from<=n&&(e.draw(r,n),yield);let i=t.from+a8/2,o=a.middle(i),s=new lc(yield*r.pack(o,7,-i),l);s.position.set(o,7,-i),s.scale.setScalar(40),s.updateMatrix(),s.matrixAutoUpdate=!1,s.visible=!1,s.name=`jungle`,s.userData.fine=n,u.add(s),t.forms.push({mesh:s,till:d[2-n]}),t.forms.sort((e,t)=>e.till-t.till)}let y=[...f].map(([e,t])=>({from:e*a8,list:t,forms:[]})).sort((e,t)=>e.from-t.from),b=[0,1,2].filter(e=>d[2-e]),x=(t,n)=>d[2-n]>4&&t.from<e.line[0].z+s8,S=e.line[0].z,C=e=>e.from<S+d[2]+26,w=e=>rv(e.forms[e.forms.length-1].mesh);for(let e of y)if(C(e)){await n();for(let t of b)if(!t||x(e,t))for(let n of v(e,t));w(e)}let T=!1,E=!1,D=!0,O=e=>e.from<S+48,k=(function*(){for(let e of y)if(O(e))for(let t of b)t&&!x(e,t)&&(yield*v(e,t));for(let e of y)C(e)||(yield*v(e,0),w(e));T=!0;for(let e of y)if(!O(e))for(let t of b)t&&(yield*v(e,t))})(),A=function(e,t,n,r){let i=sv(t*5+3),a=Q.uKey.value,o=[],s=[],c=[];for(let t=e.z0;t<e.z1;t+=$(5.5,3.6,n)){let{roof:n}=e.mood(t),r=$(.7,1.7,i()),l=n*$(.5,1,i()),u=i()<.5?-1:1,d=e.middle(t)+u*$(e.half(t)*.95,e.half(t)+5.5,i());if(n<.4)continue;let f=a.x/a.y*13,p=a.z/a.y*13,m=o.length/3;for(let[e,n]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(d+f*n+e*r*$(1.35,.8,n),n*13,-t+p*n),s.push(e,n,l,i());c.push(m,m+1,m+2,m,m+2,m+3)}for(let t of r){let n=o.length/3,r=t.z+1.5,i=.6+$(0,.6,e.mood(r).gloom);for(let[e,n]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(t.x+e*2.6,5.6-n*5.6,-r),s.push(e,n,-i,0);c.push(n,n+1,n+2,n,n+2,n+3)}let l=new os;l.setAttribute(`position`,new Y(new Float32Array(o),3)),l.setAttribute(`aBeam`,new Y(new Float32Array(s),4)),l.setIndex(c);let u=new bd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...Q},vertexShader:`${w0} attribute vec4 aBeam; varying vec3 vBeam, vW; void main() { vBeam = aBeam.xyz; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec3 vBeam, vW;
      void main() {
        if (vBeam.z < 0.) { vec2 c = vec2(vBeam.x, vBeam.y * 2. - 1.1); float far = distance(vW, cameraPosition), k = max(1. - dot(c, c), 0.); k *= k * -vBeam.z * smoothstep(13., 24., far) * (1. - smoothstep(60., 85., far)); gl_FragColor = vec4(uKeyColor * vec3(.80, 1., .86) * k * .03, 1.); }
        else { float across = 1. - vBeam.x * vBeam.x, far = distance(vW, cameraPosition), k = across * across * smoothstep(0., .25, vBeam.y) * (1. - smoothstep(.7, 1., vBeam.y)) * vBeam.z * smoothstep(9., 17., far) * (1. - smoothstep(45., 75., far));
        k *= .85 + .15 * sin(uTime * .7 + vW.x * 2.); gl_FragColor = vec4(uKeyColor * vec3(1., .93, .62) * k * .03, 1.); }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new lc(l,u);return d.frustumCulled=!1,d.renderOrder=3,d.name=`shafts`,{mesh:d,dispose(){l.dispose(),u.dispose()}}}(a,e.seed,i,e.dangers);return e.place&&e.place!==`pond`&&e.place!==`river`||u.add(A.mesh),u.name=`jungle`,{root:u,frame(e){if(D){let e=performance.now()+c8;do D=!k.next().done;while(D&&performance.now()<e)}let t=-e.position.z,n=e.matrixWorld.elements[10]>.7;for(let{from:e,forms:r}of y){let i=Math.max(e-t,t-e-a8,0),a=n&&e+a8<t+1.5;for(let e of r)e.mesh.visible=!a&&i<=e.till,a||=e.mesh.visible}},grown(){let e=T&&!E;return E||=e,e},dispose(){for(let{forms:e}of y)for(let{mesh:t}of e)t.geometry.dispose();A.dispose(),l.dispose(),u.clear()}}}var d8=1.4,f8=.95,p8=.22,m8=[36,31],h8=new J(.05,.022,.022),g8=new J(.26,.12,.07),_8=new J(1,.93,.72),v8=new J(.03,.012,.01);function y8(e){let{course:t}=e;if(!t)return[];let n=new Set(t.river.slides.map(e=>e.row*5+e.was)),r=[];return t.rows.forEach((e,i)=>{let a=wr(i),o=(e,t,n)=>r.push({x:c(e)+S(a),y:t,z:a,vine:n});e.crest||e.signs.forEach((e,r)=>{e===`-`&&!n.has(i*5+r)&&o(r,h.top,t.cut.find(e=>e.row===i&&e.path===r)?.vine??null)}),e.sky?.forEach((e,t)=>{e===`-`&&o(t,h.top+y.high,null)})}),r}function b8(e,t){let n=y8(e);if(!n.length)return null;let r=E0(new Sd({vertexColors:!0,side:2}),{kind:`felt`,rim:.5,near:`hero`,extra:{name:`stump`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float aLoose; varying float vLoose;
void main() {`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vLoose = aLoose; vec3 from_ = instanceMatrix[3].xyz; float sway_ = uTime * 1.3 + from_.x * 1.7 + from_.z;
        transformed.x += position.y * .07 * sin(sway_) + aLoose * .03 * sin(uTime * 6. + position.x * 40. + from_.x); transformed.z += position.y * .05 * cos(sway_ * .8);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vLoose;
void main() {`).replace(`//@done`,`outgoingLight += albedo * smoothstep(0., .4, vLoose) * (.25 + .5 * (1. - smoothstep(.46, 1.2, uKeyColor.r)));
//@done`).replace(`shadeFinish(gl_FragColor.rgb, vW)`,`shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), hazeAt(vW) * .4))`)}}}),i=function(e){let t=[],n=[],r=[],i=[],a=e===`low`?6:9,o=e===`low`?6:10,s=e===`low`?8:12,c=new J,l=(e,r,a,o,s)=>(t.push(e,r,a),n.push(o.r,o.g,o.b),i.push(s),t.length/3-1);for(let e=0;e<=o;e++)for(let n=0;n<=a;n++){let i=e/o,s=n/a*Math.PI*2,u=s+i*7,d=p8*(1+.16*Math.sin(u*2)+.35*i*i*i);if(l(Math.cos(s)*d,-i*d8,Math.sin(s)*d,c.copy(h8).lerp(g8,.5+.5*Math.sin(u*2)),0),n&&e){let e=t.length/3-1;r.push(e-a-2,e-a-1,e-1,e-a-1,e,e-1)}}let u=t.length/3,d=l(0,-1.42,0,v8,0);for(let e=0;e<=a;e++){let t=e/a*Math.PI*2;l(Math.cos(t)*p8*1.4,-1.4,Math.sin(t)*p8*1.4,v8,0),e&&r.push(d,u+e,u+e+1)}for(let e=0;e<s;e++){let n=e/s*Math.PI*2+.3*Math.sin(e*5),i=f8*(e%2?1:.68),a=.34+.24*Math.abs(Math.sin(e*2.3)),o=t.length/3;for(let e=0;e<=3;e++){let t=e/3,r=p8*.8+a*t*(.6+.6*t),o=-1.4+.05-i*Math.sin(t*1.9)/1,s=.1*(1-.75*t);for(let e=0;e<3;e++){let i=e/3*Math.PI*2;l(Math.cos(n)*r-Math.sin(n)*Math.cos(i)*s,o+Math.sin(i)*s*.4,Math.sin(n)*r+Math.cos(n)*Math.cos(i)*s+Math.sin(i)*s*Math.sin(n),c.copy(g8).lerp(_8,Math.min(1,.7+t*1.6)),t)}}for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=o+e*3+t,i=o+e*3+(t+1)%3;r.push(n,i,n+3,i,i+3,n+3)}}let f=new os;return f.setAttribute(`position`,new Y(new Float32Array(t),3)),f.setAttribute(`color`,new Y(new Float32Array(n),3)),f.setAttribute(`aLoose`,new Y(new Float32Array(i),1)),f.setIndex(r),f.computeVertexNormals(),f}(t),a=new sl(i,r,n.length),o=new Tr,s=new ir,c=new G,l=new G,u=new G(0,1,0);return a.name=`stumps`,a.frustumCulled=!1,a.instanceMatrix.setUsage(pn),a.count=1,n.forEach((e,t)=>a.setMatrixAt(t,o)),{root:a,frame(e,t){let r=-e.position.z,i=0;for(let e of n){let n=e.z-r;if(n<1||n>m8[0]||e.vine!==null&&!t.down?.[e.vine])continue;let d=cv((m8[0]-n)/(m8[0]-m8[1]));a.setMatrixAt(i++,o.compose(c.set(e.x,e.y,-e.z),s.setFromAxisAngle(u,e.x*3+e.z),l.set(1,.05+.95*d,1)))}a.count=i,a.visible=i>0,i&&(a.instanceMatrix.needsUpdate=!0)},dispose(){a.dispose(),i.dispose(),r.dispose()}}}function x8(e,t,n){let r=e.shore.map(e=>e.z),i=Math.min(...r)-6,a=Math.max(...r)+34,o=[],{course:s}=e;for(let e=i;e<=a;e+=3){let t=s?.rows,r=Math.max(0,Math.min((t?.length??1)-1,Math.floor(e/h.row))),i=t?[r-1,r,r+1].map(e=>t[Math.max(0,Math.min(t.length-1,e))].signs.filter(e=>e!==`#`).length):[3];o.push({z:e,x:n(e),paths:Math.max(...i)})}let c=[...e.vines.filter(e=>e.way!==`sky`).map(e=>({...e.anchor})),...y8(e).filter(e=>e.vine===null&&e.y<11).map(({x:e,y:t,z:n})=>({x:e,y:t,z:n}))].sort((e,t)=>e.z-t.z||e.x-t.x),l=[...e.hazards.filter(e=>e.kind===`truck`&&e.parks===1/0||e.still&&e.kind!==`ball`).map(e=>({x:e.from.x,z:e.from.z})),...e.blockers.filter(e=>e.kind===`branch`).map(e=>({x:e.pos.x,z:e.pos.z}))];return{seed:e.seed,place:e.place,palms:e.place===`ocean`?u4(e):void 0,line:o,pathWidth:h.wide,sections:r4(e.place,t),vines:c,dangers:l,keep:[...e.hazards.flatMap(e=>[e.from,e.to].map(t=>({x:t.x,z:t.z,r:e.radius+.5}))),...e.blockers.map(e=>({x:e.pos.x,z:e.pos.z,r:Math.hypot(e.size.x,e.size.z)/2})),{x:e.goal.x,z:e.goal.z,r:9}],above:e.vines.filter(e=>e.anchor.y>11).map(e=>e.anchor.z)}}var S8=Object.assign({"./cast/index.ts":()=>v(()=>import(`./cast-BGvi8R6x.js`),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url)}),C8=Object.assign({"./things/index.ts":()=>v(()=>import(`./things-BWWzlxR2.js`).then(e=>e.t),__vite__mapDeps([7,2,1,3,8,9,10,11,6]),import.meta.url)}),w8=`./cast/index.ts`,T8=`./things/index.ts`,E8=async e=>(await S8[w8]()).createCast(e),ex=async e=>(await C8[T8]()).createThings(e),tx=Object.assign({"./things/ballden.ts":()=>v(()=>import(`./ballden-BkQvHOlt.js`),__vite__mapDeps([12,1,2,3,4,10,9]),import.meta.url),"./things/poopden.ts":()=>v(()=>import(`./poopden-LITLaRjj.js`),__vite__mapDeps([13,1,2,3,5,4,14,8,9]),import.meta.url),"./things/rushden.ts":()=>v(()=>import(`./rushden-XHaOHRc2.js`),__vite__mapDeps([15,1,2,3,14,4,9,11,6]),import.meta.url),"./things/rushloop.ts":()=>v(()=>import(`./rushloop-BiRv86Cn.js`),__vite__mapDeps([16,1,2,3,4,10,9]),import.meta.url)}),nx={beaver:[`./things/rushden.ts`,`createRushDen`],loop:[`./things/rushloop.ts`,`createRushLoop`],soccer:[`./things/ballden.ts`,`createBallDen`],poop:[`./things/poopden.ts`,`createPoopDen`]},rx={beaver:[`world/dam`,`cast/beaver`],loop:[`world/river`,`cast/loop`],soccer:[`world/soccer`,`cast/soccer`],poop:[`world/poop`,`cast/poop`]};function ix({id:e,boss:t,place:n}){if(o(e))t&&v(()=>import(`./toys-Bdjy08jQ.js`),__vite__mapDeps([17,1,2,3]),import.meta.url).catch(()=>{});else{t&&tx[nx[t][0]]?.().catch(()=>{});for(let e of t?rx[t]:n===`river`?[`world/river`]:n===`ocean`?[`world/ocean`,`world/surf`]:[])for(let t of[`.bin`,`-color.webp`,`-relief.webp`])fetch(i(`models/${e}${t}`)).catch(()=>{})}}async function ax(e,{boss:t,id:n}){if(!t||o(n))return null;let[r,i]=nx[t];return(await tx[r]?.())?.[i]?.(e)??null}var ox=5,sx=`varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,cx={pond:x2,river:T2,ocean:C2,volcano:e4};function lx(e,t,n){let r=e*Math.PI/180,i=t*Math.PI/180;return n.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i))}function ux(e,t,n){let r=(e,t)=>typeof e==`number`?e+(t-e)*n:Array.isArray(e)?e.map((e,n)=>r(e,t[n])):Object.fromEntries(Object.entries(e).filter(([e])=>e in t).map(([e,n])=>[e,r(n,t[e])]));return r(e,t)}function dx(e){let t=(e,t)=>[e[0]*t[0],e[1]*t[1],e[2]*t[2]],n=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],[r,i,a,o]=e.grade;return{...e,sun:{side:e.sun.side,up:Math.max(9,e.sun.up*.55)},key:t(e.key,[1.12,.84,.6]),fillUp:t(e.fillUp,[.9,.82,.92]),fillDown:t(e.fillDown,[1.05,.9,.8]),front:t(e.front,[1.15,1,.85]),rim:t(e.rim,[1.25,.9,.6]),haze:n(t(e.haze,[.95,.82,.8]),[.78,.42,.24],.26),hazeKey:n(e.hazeKey,[1.3,.62,.24],.45),skyHigh:t(e.skyHigh,[1.1,.8,.82]),lightTint:t(e.lightTint,[1.03,.99,.93]),grade:[r,i,a+.14,o*.97]}}function fx(e){lx(e.sun.side,e.sun.up,Q.uKey.value);let t=(e,t)=>e.value.setRGB(...t);t(Q.uKeyColor,e.key),t(Q.uFillUp,e.fillUp),t(Q.uFillDown,e.fillDown),t(Q.uFront,e.front),t(Q.uRimColor,e.rim),t(Q.uLeaf,e.leaf),t(Q.uHazeColor,e.haze),t(Q.uHazeKey,e.hazeKey),t(Q.uSkyHigh,e.skyHigh),t(Q.uShadeTint,e.shadeTint),t(Q.uLightTint,e.lightTint),e.greens.forEach((e,t)=>Q.uGreen.value[t].set(...e)),Q.uSand.value.set(...e.sand),Q.uShallow.value.set(...e.shallow),Q.uDeep.value.set(...e.deep),Q.uHaze.value.set(...e.air),Q.uGrade.value.set(...e.grade),Q.uQueenColor.value.set(...e.queen,0)}var px={bloom:{sun:{side:38,up:43},key:[2.48,2.02,1.48],fillUp:[.28,.42,.67],fillDown:[.22,.3,.16],front:[.42,.36,.33],rim:[2.22,1.82,1.53],haze:[.36,.72,.84],hazeKey:[1.28,.89,.62],skyHigh:[.035,.29,.84],glow:.1},silk:{sun:{side:-43,up:39},key:[2.42,1.79,1.45],fillUp:[.33,.32,.63],fillDown:[.32,.2,.23],front:[.48,.42,.51],rim:[2.4,1.85,1.33],haze:[.31,.26,.47],hazeKey:[.94,.61,.42],skyHigh:[.18,.09,.24],glow:.13},lantern:{sun:{side:-31,up:25},key:[2.63,1.68,1.37],fillUp:[.33,.36,.66],fillDown:[.39,.24,.37],front:[.49,.42,.52],rim:[2.35,1.59,1.18],haze:[.77,.39,.5],hazeKey:[1.31,.73,.39],skyHigh:[.16,.25,.69],glow:.18},ember:{sun:{side:-43,up:26},key:[2.28,1.21,.86],fillUp:[.31,.32,.62],fillDown:[.62,.24,.14],front:[.54,.42,.46],rim:[2.5,1.43,.94],haze:[.46,.2,.28],hazeKey:[1.18,.49,.22],skyHigh:[.29,.1,.19],glow:.18},honey:{sun:{side:54,up:23},key:[2.27,1.65,1.27],fillUp:[.22,.36,.57],fillDown:[.24,.32,.32],front:[.46,.42,.46],rim:[2.38,1.78,1.27],haze:[.24,.36,.44],hazeKey:[1.15,.67,.34],skyHigh:[.08,.14,.37],glow:.16},frost:{sun:{side:45,up:32},key:[1.72,2.08,2.66],fillUp:[.3,.45,.69],fillDown:[.22,.37,.54],front:[.43,.53,.66],rim:[1.4,2.2,2.68],haze:[.25,.48,.69],hazeKey:[.77,.94,1.2],skyHigh:[.036,.068,.31],glow:.14},dino:{sun:{side:-38,up:48},key:[2.58,2.18,1.52],fillUp:[.26,.46,.63],fillDown:[.19,.36,.17],front:[.46,.38,.35],rim:[2.15,1.99,1.38],haze:[.35,.72,.62],hazeKey:[1.34,.98,.47],skyHigh:[.06,.44,.7],glow:.13},pirate:{sun:{side:37,up:34},key:[2.68,2.18,1.64],fillUp:[.25,.48,.73],fillDown:[.17,.37,.44],front:[.49,.43,.39],rim:[2.34,1.79,1.44],haze:[.37,.79,.94],hazeKey:[1.42,1.01,.77],skyHigh:[.044,.26,.9],glow:.11},egypt:{sun:{side:-46,up:27},key:[2.68,1.83,1.18],fillUp:[.33,.42,.67],fillDown:[.48,.26,.15],front:[.48,.4,.38],rim:[2.37,1.87,1.43],haze:[.91,.54,.28],hazeKey:[1.62,1.06,.48],skyHigh:[.12,.41,.66],glow:.16},candy:{sun:{side:46,up:39},key:[2.39,1.97,1.81],fillUp:[.36,.42,.67],fillDown:[.48,.21,.33],front:[.48,.39,.46],rim:[2.43,1.65,1.78],haze:[.87,.49,.73],hazeKey:[1.39,.86,.69],skyHigh:[.24,.36,.89],glow:.15},storm:{sun:{side:-37,up:41},key:[1.88,1.99,2.65],fillUp:[.29,.42,.79],fillDown:[.26,.25,.44],front:[.49,.45,.57],rim:[1.57,2.19,2.87],haze:[.28,.38,.64],hazeKey:[.79,.74,.97],skyHigh:[.054,.065,.25],glow:.16},robot:{sun:{side:42,up:43},key:[2.37,1.85,1.46],fillUp:[.21,.49,.7],fillDown:[.21,.27,.37],front:[.51,.45,.45],rim:[1.64,2.23,2.42],haze:[.12,.35,.48],hazeKey:[.96,.58,.32],skyHigh:[.04,.11,.26],glow:.13},ghost:{sun:{side:-42,up:31},key:[2.21,1.54,1.32],fillUp:[.38,.39,.78],fillDown:[.31,.21,.32],front:[.54,.45,.52],rim:[1.77,1.85,2.79],haze:[.26,.18,.47],hazeKey:[.75,.44,.47],skyHigh:[.067,.038,.21],glow:.2},whale:{sun:{side:-30,up:62},key:[1.71,2.34,2.65],fillUp:[.19,.54,.82],fillDown:[.14,.36,.53],front:[.51,.52,.56],rim:[1.46,2.66,2.81],haze:[.06,.4,.64],hazeKey:[.28,.85,.89],skyHigh:[.17,.84,.86],glow:.18},turbo:{sun:{side:33,up:43},key:[2.49,2.18,1.83],fillUp:[.28,.44,.76],fillDown:[.26,.25,.34],front:[.47,.44,.45],rim:[2.36,1.97,1.54],haze:[.47,.66,.85],hazeKey:[1.4,.96,.64],skyHigh:[.055,.28,.92],glow:.12},dream:{sun:{side:-45,up:31},key:[1.98,1.68,2.41],fillUp:[.35,.38,.77],fillDown:[.31,.21,.44],front:[.49,.48,.55],rim:[2.39,1.66,2.78],haze:[.39,.22,.63],hazeKey:[.96,.56,.79],skyHigh:[.057,.039,.26],glow:.18},comet:{sun:{side:-32,up:31},key:[1.1,1.48,2.34],fillUp:[.25,.44,.77],fillDown:[.18,.21,.39],front:[.49,.49,.66],rim:[1.64,1.66,2.66],haze:[.075,.07,.23],hazeKey:[.27,.23,.65],skyHigh:[.022,.024,.14],glow:.19}},mx={dino:[.22,.46,.66],egypt:[.38,.35,.56],candy:[.34,.55,.82]};function hx({id:e,place:t}){let n=o(e),r=t4[t];if(!n)return{light:cx[t],lay:r};let i=px[n],a=e.endsWith(`-boss`)?4:Number(e.slice(-1))-1,s={side:i.sun.side+a*4,up:i.sun.up-a*1.8},c={...cx.pond,...i,sun:s,air:[.018,11,.92],grade:[1.09,1.07,.2,.97]};return a===4&&(c.haze=mx[n]??c.haze),{chapter:n,light:c,lay:r}}var gx=[.15,8.5,.97],_x=[.02,24,.9],vx=e=>({...e,key:[.42,.55,1.05],fillUp:[.26,.32,.78],fillDown:[.12,.14,.36],front:[.42,.4,.46],rim:[.75,.95,1.7],haze:[.055,.06,.24],hazeKey:[.09,.1,.34],skyHigh:[.02,.025,.16],shallow:[.03,.2,.36],deep:[.01,.05,.2],glow:e.glow*1.4});function yx(e){let t=0;return(n,r)=>{if(!e?.nights.length)return!1;let{dark:i,shows:a}=f(e,n);if(i===0&&t===0)return!1;t=i,fx(ux(r,vx(r),i));let o=e=>$(r.air[e],$(gx[e],_x[e],a),cv(i*1.15));return Q.uHaze.value.set(o(0),o(1),o(2)),!0}}function bx(e,t,n,r,i){let a=t.map(e=>({x:e.x,y:0,z:e.z,r:e.r})),o=e.falls,s=sv(r*11+5);if(o)for(let t of[-1,1])for(let[n,r,i]of[[2.05,.1,.95],[2,1.5,1.2],[3.35,.55,.66],[1.5,2.9,.75]]){let c=n*t*$(.95,1.08,s()),l=o.x+o.nx*r+o.nz*c,u=o.z+o.nz*r-o.nx*c;a.push({x:l,y:Math.max(0,e.height(l,u)-i*.35),z:u,r:i*$(.9,1.12,s())})}for(let e of n)e.kind===`stone`&&a.push({x:e.x,y:e.y-.05,z:e.z,r:.34*e.size});if(!a.length)return null;let c=[],l=[],u=[],d=(i===`low`?[1,1,2]:i===`middle`?[1,2,2]:[1,2,3]).map(e=>{let t=new sd(1,e),n=t.getAttribute(`position`),r=new Map,i=[],a=[];for(let e=0;e<n.count;e++){let t=`${n.getX(e).toFixed(3)} ${n.getY(e).toFixed(3)} ${n.getZ(e).toFixed(3)}`,o=r.get(t);o===void 0&&(o=i.length,r.set(t,o),i.push([n.getX(e),n.getY(e),n.getZ(e)])),a.push(o)}return t.dispose(),{shape:i,faces:a}});for(let e of a){let{shape:t,faces:n}=d[e.r<.36?0:e.r<.7?1:2],r=c.length/3,i=s()*6.283,a=Math.cos(i),o=Math.sin(i),f=$(.95,1.25,s()),p=$(.85,1.05,s()),m=$(.7,.95,s()),h=s()*9,g=s();for(let[n,r,i]of t){let t=Math.exp(-(n*n)*90)+Math.exp(-((r-.1-.15*n)**2)*90)*.7,s=e.r*(1+.13*Math.sin(n*2.6+h)*Math.cos(i*2.2-h)+.08*Math.sin(r*4+h*2+i*3)-.07*t),u=n*s*f,d=i*s*p;c.push(e.x+u*a+d*o,e.y+(r>0?r-.18*r*r:r*.75)*s*m*1.15+e.r*.12,-e.z+d*a-u*o),l.push(n,r,i,g)}for(let e of n)u.push(r+e)}let f=new os;f.setAttribute(`position`,new Y(new Float32Array(c),3)),f.setAttribute(`aOwn`,new Y(new Float32Array(l),4));let p=E4(f,u,c,75);f.computeVertexNormals();let m=E0(new Sd,{kind:`felt`,near:!0,extra:{name:`rock`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 aOwn; varying vec4 vOwn;
void main() { vOwn = aOwn;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec4 vOwn; uniform vec3 uGreen[5];
void main() {`).replace(`//@surface`,`
      vec4 pile = texture2D(uFibre, (abs(wN.y) > .6 ? vW.xz : vW.xy + vW.z) * 1.3); vec3 o = normalize(vOwn.xyz); wN = normalize(wN + (pile.rgr - .5) * .45);
      float a = abs(o.x), b = abs(o.y - .1 - .15 * o.x), line = min(a, b), soft = max(fwidth(line), .004), far = 1. - smoothstep(.02, .07, soft);
      albedo = mix(vec3(.23, .21, .25), vec3(.36, .31, .29), vOwn.w) * (.72 + .5 * pile.b);
      float moss = smoothstep(.35, .62, wN.y + .5 * o.y - .35 + .2 * sin(o.x * 5. + vOwn.w * 20.) * sin(o.z * 4.)); albedo = mix(albedo, .68 * mix(uGreen[2], uGreen[1], pile.a) * (.7 + .5 * pile.b), moss);
      albedo *= 1. - .5 * exp(-line * 26.) * far; float sewn = (1. - smoothstep(.016, .016 + soft, line)) * smoothstep(0., .25, sin((a < b ? atan(o.y, o.z) : atan(o.x, o.z)) * 26.)); albedo = mix(albedo, vec3(.72, .64, .5), sewn * far);
      albedo *= mix(.38, 1., smoothstep(.02, .2, vW.y + .05 * sin(vOwn.x * 9.)));`)}}}),h=new lc(f,m);return h.name=`rocks`,h.layers.enable(1),h.frustumCulled=!1,{root:h,frame:p.frame,dispose(){f.dispose(),m.dispose()}}}function xx(e,t,n,r){let i=Math.max(n[0]-t[0],n[1]-t[1],n[2]-t[2])/r,[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/i)+1),c=(e,t,n)=>e+a*(t+o*n),l=new Float32Array(a*o*s),u=new Int32Array(l.length).fill(-1);for(let n=0;n<s;n++)for(let r=0;r<o;r++)for(let o=0;o<a;o++)l[c(o,r,n)]=e(t[0]+o*i,t[1]+r*i,t[2]+n*i);let d=[],f=[],p=[],m=i*.4;for(let n=0;n<s-1;n++)for(let r=0;r<o-1;r++)for(let o=0;o<a-1;o++){let a=0,s=0,p=0,h=0;for(let e=0;e<8;e++)for(let t=0;t<3;t++){if(e&1<<t)continue;let i=e|1<<t,u=l[c(o+(e&1),r+(e>>1&1),n+(e>>2))],d=l[c(o+(i&1),r+(i>>1&1),n+(i>>2))];if(u<0==d<0)continue;let f=u/(u-d);a++,s+=(e&1)+(t===0?f:0),p+=(e>>1&1)+(t===1?f:0),h+=(e>>2)+(t===2?f:0)}if(!a)continue;let g=t[0]+(o+s/a)*i,_=t[1]+(r+p/a)*i,v=t[2]+(n+h/a)*i,y=e(g+m,_,v)-e(g-m,_,v),b=e(g,_+m,v)-e(g,_-m,v),x=e(g,_,v+m)-e(g,_,v-m),S=Math.hypot(y,b,x)||1;u[c(o,r,n)]=d.length/3,d.push(g,_,v),f.push(y/S,b/S,x/S)}let h=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?p.push(e,n,t,e,r,n):p.push(e,t,n,e,n,r))};for(let e=1;e<s-1;e++)for(let t=1;t<o-1;t++)for(let n=1;n<a-1;n++){let r=l[c(n,t,e)]<0;r!==l[c(n+1,t,e)]<0&&h(u[c(n,t-1,e-1)],u[c(n,t,e-1)],u[c(n,t,e)],u[c(n,t-1,e)],!r),r!==l[c(n,t+1,e)]<0&&h(u[c(n-1,t,e-1)],u[c(n-1,t,e)],u[c(n,t,e)],u[c(n,t,e-1)],!r),r!==l[c(n,t,e+1)]<0&&h(u[c(n-1,t-1,e)],u[c(n,t-1,e)],u[c(n,t,e)],u[c(n-1,t,e)],!r)}let g=new os;return g.setAttribute(`position`,new Y(new Float32Array(d),3)),g.setAttribute(`normal`,new Y(new Float32Array(f),3)),g.setIndex(p),g}var Sx=300,Cx=`(1. - smoothstep(.46, .66, uKeyColor.r))`;function wx(e,{sky:t,sea:n},r,i){let a=new ta,o=sv(r+5),s=[],c=e=>(s.push(e),e),l=new lc(c(new ud(Sx,24,14)),c(new bd({side:1,depthWrite:!1,uniforms:{...Q},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec3 vD;
      // Sewn stars: in some fields of a net over the sky a little cross of four points.
      float stars(vec3 d) { vec2 p = vec2(atan(d.x, -d.z) * 11., d.y * 13.), id = floor(p); float a = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453), b = fract(a * 57.3); vec2 q = abs(fract(p) - .3 - .4 * vec2(a, b)); return step(.45, b) * smoothstep(.1, .06, sqrt(q.x) * sqrt(q.y) * 1.6 + max(q.x, q.y) * (.45 + .5 * a)); }
      ${t.comet?`
      vec3 comet(vec3 d) {
        vec2 p = vec2(atan(d.x, -d.z), asin(d.y)), head = vec2(.15, .105), tail = vec2(.49, .20), axis = tail - head, q = p - head;
        float t = clamp(dot(q, axis) / dot(axis, axis), 0., 1.), spread = length(q - axis * t), taper = 1. - t;
        float ribbon = (1. - smoothstep(.002, .015 * taper + .004, spread)) * taper;
        float thread = (1. - smoothstep(.001, .0035, abs(spread - .007 * taper))) * smoothstep(.12, .48, sin(t * 104.)) * taper;
        float bead = 1. - smoothstep(.007, .018, length(q));
        return vec3(.47, .43, .82) * (ribbon * .52 + thread * .75) + vec3(.95, .89, 1.) * bead;
      }`:``}
      void main() { vec3 d = normalize(vD); float s = max(dot(d, uKey), 0.);
        vec3 c = shadeSky(d) + uHazeKey * .22 * pow(s, 24.) + vec3(.75, .8, 1.) * (stars(d) * smoothstep(.06, .2, d.y) * ${Cx});
        ${t.comet?`c += comet(d);`:``}
        gl_FragColor = vec4(shadeGrade(c) + (shadeGrain(gl_FragCoord.xy) - .5) / 200., 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));l.renderOrder=-10,l.frustumCulled=!1,a.add(l);let u=new dl,d=new Co,f=c(E0(new Sd({color:new J(.93,.95,1)}),{kind:`plush`,rim:.7,extra:{name:`cloud`,change(e){e.uniforms.uSilver={value:t.edge},e.fragmentShader=e.fragmentShader.replace(`//@lit`,`light = light * .52 + uFillUp * mix(.32, .12, uSilver) + uKeyColor * .12 * smoothstep(-.6, .8, wN.y); light += uKeyColor * uSilver * (.45 * smoothstep(.0, .9, sun) + 2.4 * graze * graze * pow(max(dot(-view, uKey), 0.), 2.));`).replace(`void main() {`,`uniform float uSilver;
void main() {`).replace(`shadeFinish(gl_FragColor.rgb, vW)`,`shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), .16))`)}}})),p=[0,1].map(e=>{let t=function(e,t){return(n,r,i)=>{let a=1e9;for(let[o,s,c,l]of e){let e=Math.hypot(n-o,r-s,i-c)-l,u=Math.max(t-Math.abs(a-e),0)/t;a=Math.min(a,e)-u*u*t*.25}return a}}(e?[[-1.5,0,0,.62],[-.72,.34,.1,.86],[.2,.55,0,1],[1.05,.2,.1,.78],[1.72,-.05,0,.52],[.3,.05,.4,.8]]:[[-1.2,0,0,.66],[-.35,.42,0,.92],[.62,.2,.15,.8],[1.35,-.02,0,.55],[0,0,.35,.75]],.42);return c(xx((e,n,r)=>Math.max(t(e,n,r),-.34-n+.05*Math.sin(e*3)),[-2.4,-.7,-1.3],[2.5,1.8,1.5],i===`high`?21:13))}),m=new Tr,h=new ir,g=new G(0,1,0),_=new G,v=new G,y=[[-37,15.5,7],[-19,11.5,4.2],[-58,11,6],[9,19,5],[44,18,7.5],[38,8.6,3.6],[62,11,6],[-8,25,6],[-95,17,8],[100,18,8],[180,14,9]],b=p.map((e,n)=>{let r=y.filter((e,t)=>t%2===n),i=new sl(e,f,r.length),s=[];return i.frustumCulled=!1,r.forEach(([e,r,a],c)=>{let l=1+(t.clouds-1)*(.6+.4*Math.sin(c*2.4+n));lx(e,r*(1+(l-1)*.25),_).multiplyScalar(235);let u=Math.tan(a*Math.PI/180)*235*l/2;m.compose(_,h.setFromAxisAngle(g,-e*Math.PI/180+(o()-.5)*.4),v.set(u,u*.86,u)),i.setMatrixAt(c,m),s.push({matrix:m.clone(),ball:new Co(_.clone(),u*2.7)})}),a.add(i),{mesh:i,all:s,seen:-1}}),x=Math.tan(e.toy.size*Math.PI/180)*225*.5,S=Math.PI*2/12,C=new lc(c(xx((e,n,r)=>{if(t.moon)return Math.hypot(e,n,r*1.4)-.8+.03*Math.exp(-((e+n*.35)**2)*160);let i=Math.round(Math.atan2(n,e)/S),a=Math.atan2(n,e)-i*S,o=Math.hypot(e,n),s=o*Math.cos(a),c=o*Math.sin(a),l=i&1?1.06:1.16,u=Math.min(1,Math.max(0,(s-.74)/(l-.74)));return Math.min(Math.hypot(o,r*1.5)-.62,Math.hypot(s-(.74+u*(l-.74)),c,r)-.115*(1-u*.45))},[-1.35,-1.35,-.55],[1.35,1.35,.55],i===`high`?34:22)),c(E0(new Sd({color:t.moon?new J(.95,.86,.72):new J(1,.62,.09)}),{kind:`plush`,extra:{name:`sun`,change(e){e.fragmentShader=e.fragmentShader.replace(`//@surface`,`albedo = mix(albedo, vec3(.62, .68, .86), ${Cx});`).replace(`//@lit`,`light = vec3(1.25, 1.2, 1.1) + vec3(.55) * wN.y + uKeyColor * .25;${t.moon?``:` light *= mix(vec3(.62, .42, .5), vec3(1.), smoothstep(.9, 2.6, uKeyColor.r));`}`).replace(`shadeFinish(gl_FragColor.rgb, vW)`,`shadeGrade(gl_FragColor.rgb)`)}}})));lx(e.toy.side,e.toy.up,C.position).multiplyScalar(225),C.scale.setScalar(x),C.lookAt(0,0,0);let w=new lc(c(new ld(1,1)),c(new bd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTint:Q.uHazeKey},vertexShader:`varying vec2 vP; void main() { vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform vec3 uTint; void main() { float k = max(1. - length(vP), 0.); gl_FragColor = vec4(uTint * (k * k * .34), 1.); }`})));return w.position.copy(C.position).multiplyScalar(1.03),w.scale.setScalar(x*7),w.lookAt(0,0,0),w.renderOrder=-9,a.add(w,C,function(e,t,n,r,i){let a=r(new os),o=[],s=[],c=[],l=[],u=[];[[118,9,0],[150,15,1.7],[186,23,3.9]].forEach(([r,a,d],f)=>{let p=o.length/3,m=e=>.5+.28*Math.sin(e*5+d+i)+.18*Math.sin(e*11+d*2.3)+.1*Math.sin(e*23+d);for(let i=0;i<=96;i++)for(let d=0;d<=5;d++){let h=i/96*Math.PI*2,g=n?Math.max(0,Math.min(1,1-Math.abs((h*180/Math.PI-270)/62))*1.6-.25):1,_=a*t*(.42+.58*m(h))*Math.min(1,g)-(g?0:9),v=d/5*Math.PI/2,y=r+(1-Math.cos(v))*13;o.push(Math.sin(h)*y,-5+(_+5)*Math.sin(v),-Math.cos(h)*y);let b=(m(h+.01)-m(h-.01))*a*.58/(.02*r),x=Math.sin(v)+.12,S=-Math.cos(v)-.15,C=Math.hypot(x,S,b);if(s.push((Math.sin(h)*S-Math.cos(h)*b)/C,x/C,(-Math.cos(h)*S-Math.sin(h)*b)/C),c.push(...e.greens[(f*2+Math.max(0,Math.floor(m(h*.7)*3)))%e.greens.length]),i<96&&d<5){let e=p+i*6+d;(i/96*360<80||i/96*360>280?l:u).push(e,e+5+1,e+1,e+1,e+5+1,e+5+2)}}});let d=l.length;l.push(...u),a.setAttribute(`position`,new Y(new Float32Array(o),3)),a.setAttribute(`normal`,new Y(new Float32Array(s),3)),a.setAttribute(`color`,new Y(new Float32Array(c),3)),a.setIndex(l);let f=new lc(a,r(E0(new Sd({vertexColors:!0,side:2}),{kind:`fabric`,rim:.4})));return f.frustumCulled=!1,f.renderOrder=-8,f.onBeforeRender=(e,t,n)=>{a.setDrawRange(0,n.matrixWorld.elements[10]>.85?d:1/0)},f}(e,t.hills,!!n,c,r)),t.stars&&a.add(function(e,t,n){let r=t(new os),i=[],a=[],o=[],s=new G,c=new J;for(let t=0;t<e;t++){let r=-66+132*(t+.5+(n()-.5)*.7)/e,l=8+17*(t*.618%1),u=2.6+n()*2.6,d=(n()-.5)*.7;lx(r,l,s).multiplyScalar(150);let f=r*Math.PI/180,p=Math.cos(f),m=Math.sin(f),h=-Math.sin(f),g=Math.cos(f);c.setHex([0xffd873,0xffb8c8,0xfff1cf,0xc9b6ff][t%4]);let _=(e,t,n,r)=>(i.push(s.x+p*e+h*n,s.y+t,s.z+m*e+g*n),a.push(c.r*r,c.g*r,c.b*r),i.length/3-1),v=_(0,0,u*.42,1.9),y=[];for(let e=0;e<=20;e++){let t=e/20*6.2832+d,n=u*(.48+.52*(.5+.5*Math.cos(e/20*6.2832*5))**1.2),r=[_(Math.sin(t)*n*.62,Math.cos(t)*n*.62,u*.27,1.7),_(Math.sin(t)*n,Math.cos(t)*n,0,1.4)];e&&o.push(v,y[0],r[0],y[0],y[1],r[0],r[0],y[1],r[1]),y=r}let b=i.length/3;for(let[e,t]of[[-.09,u*.8],[.09,u*.8],[.09,95],[-.09,95]])_(e,t,0,.5);o.push(b,b+1,b+2,b,b+2,b+3)}r.setAttribute(`position`,new Y(new Float32Array(i),3)),r.setAttribute(`color`,new Y(new Float32Array(a),3)),r.setIndex(o),r.computeVertexNormals();let l=new lc(r,Tx(t,`star`,`transformed.x += sin(uTime * .4 + position.x * .31) * .8;`));return l.frustumCulled=!1,l.renderOrder=-8,l}(t.stars,c,o)),t.cone&&a.add(function(e,t){let n=t(new os),r=[],i=[],a=[],o=lx(-15,0,new G).multiplyScalar(178),s=[[80,-6],[62,8],[47,21],[34,35],[24.5,47],[18,56],[15.5,60.5],[13,61.6],[9,58]],c=Math.atan2(-o.x,-o.z);s.forEach(([t,n],s)=>{for(let l=0;l<=72;l++){let u=l/72*6.2832,d=u-c,f=1+.05*Math.sin(u*5+s*.8)+.035*Math.sin(u*11+s*1.7),p=s/8,m=Math.atan2(Math.sin(d),Math.cos(d)),h=Math.max(0,...[[-.42,.55,.13],[.2,.2,.17],[.85,.5,.1]].map(([e,t,n])=>p>=t?1-Math.abs(m-e-.09*Math.sin(s*1.9+e*5))/n:0)),g=s>=7?1:+(h>0);if(r.push(o.x+Math.sin(u)*t*f,n+(s===6?1.2*Math.sin(u*7):0),o.z+Math.cos(u)*t*f),g)i.push(2,.72+.3*p,.12);else{let t=e.greens[(Math.floor(l/6)*2+Math.floor(s/2)*3)%5];i.push(t[0]*1.1,t[1]*1.1,t[2]*1.1)}if(s&&l){let e=s*73+l;a.push(e-72-2,e-1,e-72-1,e-72-1,e-1,e)}}});for(let[e,t,n,s]of[[1,68,0,8],[7,75,2,9.5],[0,80,-2,8],[13,84,0,10.5],[5,89,2,8],[21,93,0,11],[12,97,-2,8.5]]){let c=r.length/3;for(let l=0;l<=7;l++)for(let u=0;u<=12;u++){let d=u/12*6.2832,f=l/7*Math.PI,p=s*(1+.06*Math.sin(d*3+f*4));r.push(o.x+e+Math.sin(f)*Math.sin(d)*p,t-Math.cos(f)*p*.82,o.z+n+Math.sin(f)*Math.cos(d)*p);let m=Math.max(0,1-(t-66)/26)*(.5+.5*Math.cos(f));if(i.push(.62+.3*m,.4+.08*m,.62-.2*m),l&&u){let e=c+l*13+u;a.push(e-14,e-13,e-1,e-13,e,e-1)}}}n.setAttribute(`position`,new Y(new Float32Array(r),3)),n.setAttribute(`color`,new Y(new Float32Array(i),3)),n.setIndex(a),n.computeVertexNormals();let l=new lc(n,Tx(t,`cone`,``));return l.frustumCulled=!1,l.renderOrder=-8,l}(e,c)),{root:a,frame(e,t){let{x:n,z:r}=t.position;a.position.set(n,0,r),u.setFromProjectionMatrix(m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),b.forEach((t,n)=>{let r=Math.sin(e*.006+n)*.05;t.mesh.rotation.y=r;let i=0;if(t.all.forEach((e,t)=>{d.center.copy(e.ball.center).applyAxisAngle(g,r).add(a.position),d.radius=e.ball.radius,u.intersectsSphere(d)&&(i|=1<<t)}),i===t.seen)return;t.seen=i;let o=0;t.all.forEach((e,n)=>{i&1<<n&&t.mesh.setMatrixAt(o++,e.matrix)}),t.mesh.count=o,t.mesh.visible=o>0,t.mesh.instanceMatrix.needsUpdate=!0})},dispose(){for(let e of s)e.dispose();for(let e of b)e.mesh.dispose();a.clear()}}}var Tx=(e,t,n)=>e(E0(new Sd({vertexColors:!0,side:2}),{kind:`felt`,rim:.6,extra:{name:t,change(e){e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n}`),e.fragmentShader=e.fragmentShader.replace(`//@done`,`float hot = smoothstep(1., 1.3, max(diffuseColor.r, diffuseColor.g)); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.55 + .35 * face), hot);
//@done`).replace(`shadeFinish(gl_FragColor.rgb, vW)`,`shadeGrade(mix(gl_FragColor.rgb, hazeColor(vW), .3 * (1. - smoothstep(1., 1.3, max(diffuseColor.r, diffuseColor.g)))))`)}}}));function Ex(e,t,n){let{anchor:r,length:i}=t.vines[0],a=S(r.z),o=r.y-i;if(e===`title`)return{eye:{x:a-3.4,y:2.1,z:r.z-5.4},at:{x:a-1.2,y:4.1,z:r.z+6},fov:50};if(e===`pick`)return{eye:{x:a+.75,y:o-.55,z:r.z+3.1},at:{x:a+.75,y:o-.7,z:r.z},fov:40};if(e===`map`){let e=Math.max(1,Math.min(12,n));if(t.place===`pond`){let t=-20+(e-1)*2,n=S(t+20);return{eye:{x:n,y:35,z:t},at:{x:n,y:0,z:t+22},fov:38}}let r=(e-1)/11*t.goal.z*.6,i=S(r);return{eye:{x:i,y:24,z:r-17},at:{x:i,y:0,z:r+8},fov:46}}return null}var e5=9,t5=7;function n5(){let e=new tp,t=new Float32Array(252),n=new Float32Array(252),r=e=>{let t=Math.sin(e*91.7)*4373.13;return t-Math.floor(t)};for(let e=0;e<63;e++){let i=e*29%63,a=i%e5,o=Math.floor(i/e5),s=e/63;t.set([(a+.5+o%2*.5-.25+.3*(r(e)-.5))/e5*2-1,(o+.5+.3*(r(e+50)-.5))/t5*2-1,.36+.1*r(e+9),r(e+70)],e*4),n.set([.1+.17*s+.05*r(e+3),.28+.27*s,.05+.06*s,s],e*4)}e.setAttribute(`position`,new Y(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute(`aPlace`,new Ec(t,4)),e.setAttribute(`aTint`,new Ec(n,4)),e.instanceCount=63;let i={value:0},a={value:1.6},o=new bd({uniforms:{...Q,uShut:i,uAspect:a},transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 aPlace, aTint; uniform float uShut, uAspect, uTime; varying vec2 vP; varying vec4 vTint;
      void main() { vP = position.xy; vTint = aTint; float way = aPlace.x < 0. ? -1. : 1., late = .25 * aPlace.w, k = clamp((uShut * 1.25 - late), 0., 1.); k = k * k * (3. - 2. * k);
        vec2 at = aPlace.xy; at.x += way * (1. - k) * (1.5 - .4 * abs(aPlace.x)); at.y += (1. - k) * .5 * (aPlace.w - .3);
        float a = aPlace.w * 1.6 - .8 + (way > 0. ? 2.5 : .6) + (1. - k) * way * 1.4 + .05 * sin(uTime * 6. + aPlace.w * 9.), c = cos(a), s = sin(a);
        vec2 q = mat2(c, s, -s, c) * (vP * vec2(1.25, .8)) * aPlace.z; q.x /= uAspect; gl_Position = vec4(at + q, 0., 1.); }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec2 vP; varying vec4 vTint;
      void main() { float wide = .92 * pow(max(0., 1. - vP.x * vP.x), .62), gap = wide - abs(vP.y); if (gap < 0.) discard;
        float k = smoothstep(0., .03, gap), vein = smoothstep(.015, .035, abs(vP.y)) * smoothstep(.0, .022, abs(fract((vP.x + abs(vP.y) * .7) * 3.) - .5) + .012);
        float seam = (1. - smoothstep(.012, .028, abs(gap - .11))) * step(-.1, sin(vP.x * 60.)), lit = .82 + .3 * vP.y - .25 * (1. - smoothstep(0., .1, gap)) - .22 * (1. - vein);
        float wool = fract(sin(dot(floor(vP * vec2(150., 100.)), vec2(12.99, 78.2))) * 43758.5); vec3 c = vTint.rgb * lit * (.93 + .14 * wool) + vec3(.34, .42, .16) * seam * (.5 + .5 * vTint.w);
        gl_FragColor = vec4(c * (uKeyColor * .42 + uFillUp * .45) * k, k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new lc(e,o);return s.frustumCulled=!1,s.renderOrder=20,s.name=`veil`,s.visible=!1,{root:s,frame(e,t){s.visible=e>.002,i.value=e,a.value=t},dispose(){e.dispose(),o.dispose()}}}var r5=[0xffa53a,0xff7a3c,0xffc457,0xff6f73],i5=7029041,a5=140;function o5(e,t,n,r,i){let a=sv(r*29+2),o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=new J,h=0,g=0,_=(e,t,n,r,i)=>(o.push(e,t,-n),s.push(m.r*r,m.g*r,m.b*r),c.push(i,h,g),o.length/3-1),v=!!e.sections;v&&(n*=1.5,i*=.55);function y(e,t,n,r){h=a();let i=v?12:16,s=[[.34,-.98],[.78,-.72],[1,-.1],[.88,.5],[.42,.92]];m.setHex(r5[Math.floor(a()*4)]);let c=o.length/3;for(let[a,o]of s)for(let s=0;s<=i;s++){let c=s/i*6.2832,l=r*a*(s%2?.9:1.04);_(e+Math.sin(c)*l,t+o*r*1.05,n+Math.cos(c)*l,s%2?.55:1.1,1)}for(let e=0;e<s.length-1;e++)for(let t=0;t<i;t++){let n=c+e*(i+1)+t;l.push(n,n+1,n+i+1,n+1,n+i+2,n+i+1)}m.setHex(i5);for(let[i,a]of[[-1.04,.42],[.96,.5]]){let o=_(e,t+(i+.12)*r*1.05,n,1.2,0),s=-1;for(let c=0;c<=8;c++){let u=c/8*6.2832,d=_(e+Math.sin(u)*r*a,t+(i-.06)*r*1.05,n+Math.cos(u)*r*a,.9,0);s>=0&&l.push(o,s,d),s=d}}m.setHex(0xff9a3c);let y=u.length/3;for(let[i,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])u.push(e,t,-n),d.push(i*r*4.4,a*r*4.4,h,g),f.push(i,a,1);p.push(y,y+1,y+2,y,y+2,y+3)}let b=(t,n)=>e.vines.every(r=>Math.hypot(r.anchor.x-t,r.anchor.z-n)>2.6&&r.next.every(i=>{let a=e.vines[i].anchor,o=r.anchor,s=a.x-o.x,c=a.z-o.z,l=Math.max(0,Math.min(1,((t-o.x)*s+(n-o.z)*c)/(s*s+c*c||1)));return Math.hypot(t-o.x-s*l,n-o.z-c*l)>2.4}))&&e.hazards.every(e=>Math.hypot(e.from.x-t,e.from.z-n)>3&&Math.hypot(e.to.x-t,e.to.z-n)>3)&&e.blockers.every(e=>Math.hypot(e.pos.x-t,e.pos.z-n)>Math.hypot(e.size.x,e.size.z)/2+.8),{z0:x,z1:S}=t.box,C=1;for(let e=x+24;e<S-62;e+=n*$(.4,.65,a())){C=-C;let n=t.middle(e);for(;t.shore(n,e)<1.15&&Math.abs(n-t.middle(e))<30;)n+=C*.3;if(t.shore(n,e)<1||!b(n,e))continue;let r=t.height(n,e)-.1,i=$(2.1,2.9,a());m.setHex(i5),g=h=0;let o=[];for(let[t,a]of[[0,0],[.55,.02],[.82,.14],[.97,.42],[1,.8]]){let s=[0,1,2,3,4].map(o=>{let s=o/5*6.2832;return _(n-C*(a-Math.cos(s)*.075*(1-a)),r+t*i+Math.cos(s)*.075*a,e+Math.sin(s)*.075,.8+.3*t,0)});if(o.length)for(let e=0;e<5;e++){let t=(e+1)%5;l.push(o[e],o[t],s[e],o[t],s[t],s[e])}o=s}y(n-C*.8,r+i-.5,e,.33);let s=u.length/3,c=v?4:6,x=n-C*.45;for(let n=0;n<=c;n++)for(let r=0;r<=c;r++){let i=r/c*2-1,a=n/c*2-1,o=x+i*2.7,s=e+a*2.7;u.push(o,Math.max(t.height(o,s),0)+.1,-s),d.push(0,0,h,0),f.push(i,a,2.1)}for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=s+e*(c+1)+t;p.push(n,n+1,n+c+1,n+1,n+c+2,n+c+1)}}for(let e=0,n=Math.round((S-x)/9*i);e<n;e++){let e=$(x+20,S-30,a()),n=a()<.5?-1:1;g=1,y(t.middle(e)+n*$(9,26,a()),$(6,13,a()),e,$(.38,.6,a()))}let w=new os;for(let[e,t,n]of[[`position`,o,3],[`color`,s,3],[`aOwn`,c,3]])w.setAttribute(e,new Y(new Float32Array(t),n));let T=E4(w,l,o,a5,0,1/0);w.computeVertexNormals();let E=`transformed.y += aOwn.z * .5 * sin(uTime * .35 + aOwn.y * 40.); transformed.x += (.04 + .4 * aOwn.z) * sin(uTime * (.9 - .6 * aOwn.z) + aOwn.y * 30.) * step(.01, aOwn.y);`,D=E0(new Sd({vertexColors:!0,side:2}),{kind:`felt`,near:!0,extra:{name:`lantern`,change(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec3 aOwn; varying vec2 vHot;
void main() { vHot = aOwn.xy;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${E}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec2 vHot;
void main() {`).replace(`//@done`,`outgoingLight = mix(outgoingLight, albedo * (.3 + 1.05 * face * face) * (.75 + .35 * smoothstep(-.6, .5, wN.y * -1.)) * (.92 + .08 * sin(uTime * 2.3 + vHot.y * 40.)) + vec3(.3, .13, .02) * face * face * face, vHot.x);
//@done`)}}}),O=new os;O.setAttribute(`position`,new Y(new Float32Array(u),3)),O.setAttribute(`aForm`,new Y(new Float32Array(d),4)),O.setAttribute(`aDisc`,new Y(new Float32Array(f),3));let k=E4(O,p,u,a5,0,1/0),A=new bd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...Q},vertexShader:`${w0} attribute vec4 aForm; attribute vec3 aDisc; varying vec2 vP; varying vec3 vW; varying float vK;
      void main() { vec3 transformed = position; vec3 aOwn = vec3(1., aForm.zw); if (aDisc.z < 2.) { ${E} } vP = aDisc.xy; vK = aDisc.z * (.9 + .1 * sin(uTime * 2.3 + aForm.z * 40.)); vec4 v = viewMatrix * vec4(transformed, 1.); vW = transformed; v.xy += aForm.xy; v.z += aDisc.z < 2. ? .5 : .12; gl_Position = projectionMatrix * v; }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec2 vP; varying vec3 vW; varying float vK;
      void main() { float k = max(1. - length(vP), 0.); gl_FragColor = vec4(vec3(1., .42, .1) * k * k * .3 * vK * (1. - .7 * hazeAt(vW)), 1.); }`}),j=new ta,M=new lc(w,D),N=new lc(O,A);return M.frustumCulled=N.frustumCulled=!1,N.renderOrder=3,j.name=`lanterns`,j.add(M,N),{root:j,frame(e){T.frame(e),k.frame(e)},dispose(){w.dispose(),D.dispose(),O.dispose(),A.dispose()}}}function s5(e,t,n){let r=[],i=sv(e.seed*19+4);if(!n.sea)return r;let a=[...e.vines.flatMap(t=>t.next.map(n=>[t.anchor,e.vines[n].anchor,4.6])),...e.hazards.map(e=>[e.from,e.to,3.4])],o=e.shore.map(e=>e.z),s=Math.min(...o),c=Math.max(...o),l=(n,r,i)=>t.shore(n,r)<-1-i&&a.every(([e,t,a])=>{let o=t.x-e.x,s=t.z-e.z,c=Math.max(0,Math.min(1,((n-e.x)*o+(r-e.z)*s)/(o*o+s*s||1)));return Math.hypot(n-e.x-o*c,r-e.z-s*c)>a+i})&&!(e.arena&&Math.hypot(n-e.arena.center.x,r-e.arena.center.z)<15);for(let e=s+12,a=1;e<c-8;e+=$(11,18,i())/n.sea.reef,a=i()<.7?-a:a)for(let n=0;n<6;n++){let n=t.middle(e)+a*$(6.5,13,i());if(l(n,e,1)){for(let t=0,a=2+Math.floor(i()*3);t<a;t++){let a=i()*6.283,o=t?1.2+i()*.9:0,s=t?$(.45,.85,i()):$(.95,1.4,i()),c=n+Math.sin(a)*o,u=e+Math.cos(a)*o;l(c,u,s)&&r.push({x:c,z:u,r:s})}break}}return r}var c5=[0xe2622c,0xe8486e,0xf0a23a,0x9a5bd0],l5=[0xf6d9c4,0xf2a08c,0xfbeedd,0xcfa6e6],u5=[0xc9604f,0xd98a45,8020920,4037780];function d5(e,t,n,r,i){let a=[],o=[],s=[],c=sv(r*23+8),l=new J,u=0,d=0,f=0,p=1,m=0,h=0,g=0,_=(e,n,r,i)=>{let a=c()*6.283;u=e,d=r,f=n,p=Math.cos(a),m=Math.sin(a),h=i?(t.height(e+.3,n)-t.height(e-.3,n))/.6:0,g=i?(t.height(e,n+.3)-t.height(e,n-.3))/.6:0},v=(e,t,n,r=1)=>{let i=e*p+n*m,s=n*p-e*m;return a.push(u+i,d+t+i*h+s*g,-(f+s)),o.push(l.r*r,l.g*r,l.b*r),a.length/3-1};function y(e){l.setHex(c5[Math.floor(c()*4)]);let t=v(0,e*.34,0,1.25),n=[];for(let r=0;r<=20;r++){let i=r/20*6.2832,a=(.5+.5*Math.cos(i*5))**1.5,o=e*(.36+.64*a),c=[.45,.82,1].map((t,n)=>v(Math.sin(i)*o*t,e*[.27,.16,-.05][n]*(.75+.4*a),Math.cos(i)*o*t,n===0&&r%4==0?1.7:1-n*.12));if(r){s.push(t,n[0],c[0]);for(let e=0;e<2;e++)s.push(n[e],n[e+1],c[e],c[e],n[e+1],c[e+1])}n=c}}function b(e){l.setHex(l5[Math.floor(c()*4)]);let t=[];for(let n=0;n<=12;n++){let r=(n/12-.5)*2.5,i=n%2,a=[0,.4,.75,1].map(t=>{let n=e*t*(1+.06*i)*(.8+.2*Math.cos(r));return v(Math.sin(r)*n,e*(.05+.5*Math.sin(Math.min(1,t*1.05)*2.6)*Math.cos(r*.9))+i*.05*e*t,Math.cos(r)*n,i?1.12:.78)});if(n)for(let e=0;e<3;e++)s.push(t[e],t[e+1],a[e],a[e],t[e+1],a[e+1]);t=a}}function x(e,t,n,r,i,a,o,l){let u=Math.sin(r)*Math.sin(i),d=Math.cos(i),f=Math.cos(r)*Math.sin(i),p=Math.cos(r),m=-Math.sin(r),h=d*-m,g=u*m-f*p,_=d*p,y=[];for(let[r,i,s]of[[0,1,.7],[.55,.86,.95],[.9,.95,1.2],[1.06,.55,1.55]])y.push(Array.from({length:6},(c,l)=>{let y=l/6*6.2832,b=Math.sin(y)*o*i,x=Math.cos(y)*o*i;return v(e+u*a*r+p*b+h*x,t+d*a*r+g*x,n+f*a*r+m*b+_*x,s)}));let b=v(e+u*a*1.14,t+d*a*1.14,n+f*a*1.14,1.7);for(let e=0;e<3;e++)for(let t=0;t<6;t++){let n=(t+1)%6;s.push(y[e][t],y[e][n],y[e+1][t],y[e][n],y[e+1][n],y[e+1][t])}for(let e=0;e<6;e++)s.push(y[3][e],y[3][(e+1)%6],b);if(l)for(let s of[-1,1])x(e+u*a*.6,t+d*a*.6,n+f*a*.6,r+s*$(.9,1.6,c()),Math.min(1,i*.6+$(.35,.6,c())),a*.66,o*.76,l-1)}for(let e of n){if(e.r<.55&&c()<.5)continue;l.setHex(u5[Math.floor(c()*4)]);let t=c()*6.283,n=e.r*1.15;_(e.x+Math.sin(t)*n,e.z+Math.cos(t)*n,-.5,!1);for(let t=0,n=e.r>.9?3:2;t<n;t++)x(0,0,0,t/n*6.283+c(),$(.15,.5,c()),$(.8,1.15,c())*(.7+.4*e.r),.2,i<.6?0:1)}let{z0:S,z1:C}=t.box,w=[],T=Math.round((C-S)/3*i);for(let n=0;n<6e3&&w.length<T;n++){let n=$(S+20,C-50,c()),r=t.middle(n)+(c()-.5)*40,i=t.shore(r,n);i<.7||i>5.5||w.some(e=>Math.hypot(e.x-r,e.z-n)<.9)||e.blockers.some(e=>Math.hypot(e.pos.x-r,e.pos.z-n)<Math.hypot(e.size.x,e.size.z)/2+.4)||Math.hypot(e.goal.x-r,e.goal.z-n)<2.4||(w.push({x:r,z:n}),_(r,n,t.height(r,n)+.02,!0),c()<.45?y($(.26,.46,c())):b($(.2,.36,c())))}let E=new os;E.setAttribute(`position`,new Y(new Float32Array(a),3)),E.setAttribute(`color`,new Y(new Float32Array(o),3));let D=E4(E,s,a,60);E.computeVertexNormals();let O=E0(new Sd({vertexColors:!0,side:2}),{kind:`felt`,near:!0,extra:{name:`seaside`,change(e){e.fragmentShader=e.fragmentShader.replace(`//@surface`,`vec4 pile = texture2D(uFibre, (abs(wN.y) > .6 ? vW.xz : vW.xy + vW.z) * 2.2); wN = normalize(wN + (pile.rgr - .5) * .4); albedo *= .74 + .5 * pile.b;`)}}}),k=new lc(E,O);return k.name=`seaside`,k.frustumCulled=!1,k.layers.enable(1),{root:k,frame:D.frame,dispose(){E.dispose(),O.dispose()}}}var f5={front:1.25,glide:1.35},p5={front:0,glide:1},m5=.4,h5=.3,g5=1.5,_5=1.55,v5=4/h.row,y5=.52,b5=.42,x5=.62,S5=1.1,C5=2,w5=2.6,T5=7,E5=1.5,e7=42,t7=[[1,.6],[.2,.2],[0,.55],[0,.95]],n7=[1.4,2.3,.75,.3],r7=new G(0,1,0),i7=-1;function a7(e,t,n,r){let i=[],a=t=>e.vines.find(e=>e.id===t);for(let t=e.vines[0];t&&t.base===void 0&&!i.includes(t);t=t.next.map(a).find(e=>e?.way===`main`)??a(t.next[0]))i.push(t);let{course:o}=e;o&&i.splice(1,i.length,...o.good.slice(1).map((t,n)=>a([t+1,t-1,t,0,1,2,3,4].map(e=>o.vine[n+1][e]).find(e=>e!=null)??void 0)??{...e.vines[0],id:i7,anchor:{x:c(t)+S(wr(n+1)),y:h.top,z:wr(n+1)},next:[]}));let u=t7.map((e,t)=>({figure:null,at:0,wait:0,goal:hy(),follow:new by,alive:new fy(t*.27+.1),aside:[0,.3,1.5,-1.3][t],home:!0,stay:0,lift:0,sky:0,leads:!1,mine:new G,bank:new G})),d={x:0,y:0,z:0},f=new G,p=new G,m=new G,g=new G,_=new G,v=new G,b=new G,w=new Tr,T=new ir,E=new G,D=new G,O=-1,k=p5,A=0,j=0,M=!1,N=!1,P=!1;function F(e,t,n,r,a=0){let o=i[e],s=i[Math.min(i.length-1,e+1)],c=i[Math.max(0,e-1)],l=e>=i.length-1;_.set((l?o:s).anchor.x-(l?c:o).anchor.x,0,-((l?o:s).anchor.z-(l?c:o).anchor.z)).normalize(),tv(C(o,n,d),f),v.copy(_).multiplyScalar(Math.sin(t)).addScaledVector(r7,-Math.cos(t)),f.addScaledVector(v,o.length),f.y+=a,b.crossVectors(r7,_),r.under(f,v,b,1,p)}function I(e,n,r,a,c,l,u,y){let S=Math.min(i.length-1,Math.floor(e.at)),O=S+1;for(;S>0&&i[S].id===i7;)S--;for(;O<i.length-1&&i[O].id===i7;)O++;let k=e.at-S,A=S>=1&&k<b5,j=S===i.length-1,M=gy(e.goal),P=0,I=1,ee=0,L=!1;if(e.leads&&o?.gadgets?.chapter===`turbo`){let e=Sy(r.rush);tv(e,p),_.set(x(e.z),0,-1).normalize(),f.copy(p),v.set(0,-1,0),I=0,xy(M,a,_.x,!1)}else if(A){let t=k/b5,i=k===0?0:x5*(2*uv(0,1,t)-1);if(F(S,i,r.time,n,e.lift),k===0){if(pv(M,a,0,0),y&&(bv(M,a+S),M.headX=-.12+Math.sin(a*17+S)*.07,M.mouth=.65,M.frown=-.2,M.brow=1),u){let e=a*7;M.handRx=-.32-Math.sin(e)*.12,M.handRy=.52,M.handRz=.12,M.curlR=0,M.shrugR=.4,M.footLz=.05+Math.sin(a*3)*.1}ee=1}else hv(M,a,i/x5)}else{let o=S<1?k:(k-b5)/(O-S-b5);S<1?(tv(C(i[0],r.time,d),m),_.set(i[1].anchor.x-i[0].anchor.x,0,i[0].anchor.z-i[1].anchor.z).normalize(),b.crossVectors(r7,_),m.y-=i[0].length-4.2,m.addScaledVector(_,-4.5).addScaledVector(b,e.aside)):(F(S,x5,r.time,n,e.lift),m.copy(p)),j?g.copy(e.bank):(F(O,-.62,r.time,n),g.copy(p)),p.lerpVectors(m,g,o),p.y+=Math.sin(Math.PI*o)*(S<1?.2:Math.max(S5,m.distanceTo(g)*.2)),p.addScaledVector(b,(S<1||j?0:e.aside*.5)*Math.sin(Math.PI*o)),_.copy(g).sub(m).setY(0).normalize(),gv(M,a,1-2*o,uv(.65,1,o)),I=uv(.82,1,o),M.mouth=.8,e.aside>1&&!t.reducedMotion&&(P=uv(.1,.8,o)*Math.PI*2)}if(e.leads&&o?.gadgets?.chapter!==`turbo`){let e=r.rush.friend-r.rush.z/h.row,t=uv(s.touch+1.2,s.touch,e)*uv(0,s.touch,e);(function(e,t,n){let r=Math.sin(t*9);e.handRx=dv(e.handRx,-.39+r*.09,n),e.handRy=dv(e.handRy,.49+r*.06,n),e.handRz=dv(e.handRz,.16,n),e.curlR*=1-n,e.shrugR=dv(e.shrugR,.44,n),e.headZ+=n*.18,e.mouth=dv(e.mouth,.92,n),e.brow=dv(e.brow,1,n),e.ears+=n*.55})(M,a,t),L=t>.35,t>0&&_.applyAxisAngle(r7,-t*1.95)}p.y+=e.sky,f.y+=e.sky,n.distance(l.position.distanceToSquared(p)>90),n.shade(!1),n.holdL.at.copy(f),n.holdL.up.copy(v).negate(),n.holdL.power=I,n.root.position.copy(p),e.mine.copy(p),ee&&_.copy(ne()?l.position:D).sub(p).setY(0).normalize(),b.crossVectors(r7,_),n.root.quaternion.setFromRotationMatrix(w.makeBasis(b,r7,_)),P&&n.root.quaternion.multiply(T.setFromAxisAngle(E.set(1,0,0),P)),e.alive.face(M,c,a),e.follow.to(M,c,1.7),e.alive.look(ee?N?l.position:D:L?D:null),e.alive.frame(n,c),n.apply(e.follow.now)}function ee(e,t,n){let r=i[0].anchor,a=i[1].anchor,o=Math.hypot(a.x-r.x,a.z-r.z)||1,s=(a.x-r.x)/o,c=(a.z-r.z)/o,l=([e,t,n])=>({x:r.x+s*e+c*t,y:r.y-i[0].length+n,z:r.z+c*e-s*t});return{eye:l(e),at:l(t),fov:n}}let L=()=>ee([-8.4,.6,1.9],[9,0,-.4],50),te=()=>{O=-1,N=M=!1;for(let e of u)e.home=!0,e.figure&&(e.figure.holdL.power=0),e.figure=null},ne=()=>N&&!P&&k===f5;return{running:()=>N,front:ne,arm(e){e.time>0||(te(),M=!e.boss&&i.length>4)},start(e,t){M&&(M=!1,O=0,A=0,P=!1,k=e?f5:p5,N=!t,u.forEach((n,r)=>{[n.at,n.wait]=e?t7[r]:[n7[r],0],t?(n.at=C5,n.wait=0,n.home=r>0):n.home=!1,n.lift=n.sky=0,n.follow.jump(gy(n.goal)),n.alive.cut()}),N&&(n.cut(),n.rest(e?ee([5.6,4.3,-.55],[2.75,0,-.2],50):L())))},stop:()=>{N=!1,P||(P=!0,n.rest(null,h5))},home:te,leader(){let e=u.find(e=>!e.home&&e.leads);return e?{x:e.mine.x,y:e.mine.y,z:-e.mine.z}:null},begin(e){if(!N)return;let{here:t,due:i}=r();t.length<i&&A<m5?A+=e:(O+=e,!P&&O>=k.front&&(P=!0,k===f5&&n.rest(L()),n.rest(null,k.glide)),O>=k.front+k.glide&&(N=!1))},frame(e,n,a,o,s){if(O<0)return;let{here:c}=r();D.copy(o),N&&O===0&&(e=0);let f=0;for(let e=1;e<i.length;e++)i[e].anchor.z<=a.monkey.pos.z+2&&(f=e);for(let r=0;r<c.length&&r<u.length;r++){let o=a.rush&&!N&&a.phase!==`ready`?a.rush:null,p=!!o&&r===o.caught&&a.phase!==`arrive`&&a.phase!==`won`,m=u[r],h=(a.rush?c.find(e=>e.name===l[a.monkey.id][r]):c[c.length-1-r])?.figure;if(!h||(p&&m.home&&(m.home=!1,m.lift=g5,m.follow.jump(gy(m.goal)),m.alive.cut()),m.leads=p,m.home))continue;m.figure===h&&h.root.position.equals(m.mine)||m.bank.copy(h.root.position),m.figure=h;let g=r===0&&!o&&f<i.length-2?f+C5:1e9,_=m.wait>0||m.at>=g&&m.at===Math.floor(m.at);if(m.stay=_?m.stay+e:0,p||(m.lift+=((_&&m.wait<=0?E5:0)-m.lift)*(1-Math.exp(-5*e))),o&&p){let t=o.friend+v5/2,n=Math.floor(t),r=t-n;m.stay=0,m.lift+=(g5-m.lift)*(1-Math.exp(-2*e));let{high:i}=o;m.sky+=((i?.on===`sky`&&o.z<i.to?y.high:0)-m.sky)*(1-Math.exp(-2.5*e)),m.at=n+(r<v5?Math.max(.001,r/v5*b5):b5+(r-v5)/(1-v5)*.5800000000000001)}else if(m.wait>0)m.wait-=e;else if(!_){let n=Math.floor(m.at),o=m.at>=i.length-1+b5?Math.max(1,Math.hypot(i[i.length-1].anchor.x-m.bank.x,i[i.length-1].anchor.z+m.bank.z)/6):1;m.at+=e/y5/o,Math.floor(m.at)>n&&Math.floor(m.at)>=1&&(r===0&&m.at>=g&&(m.at=Math.floor(m.at)),tv(C(i[Math.min(i.length-1,Math.floor(m.at))],a.time,d),E),t.burst(`leaf`,{x:E.x,y:3.4,z:-E.z},3))}I(m,h,a,n,e,s,r===0&&m.stay%T5<w5,r>0||m.stay%T5<w5),p&&(h.root.visible=!0,h.root.scale.multiplyScalar(_5),h.root.updateMatrixWorld(!0),(j-=e)<=0&&(j=.16,t.burst(`gold`,{x:h.root.position.x,y:h.root.position.y,z:-h.root.position.z},1))),(!p&&m.at>=i.length||!p&&(r>0||o)&&s.position.distanceTo(h.root.position)>e7)&&(m.home=!0,h.holdL.power=0)}}}}var o7=.8,s7=1.2;function c7(){let e=new G,t=0,n=0;return(r,i,a,[o,s])=>{let c=!!i?.rush&&(i.phase===`caught`||i.monkey.safe>.1&&!((i.rush.foe?.struck??-1)>=0));n=c&&i.time<.1?1:n+(+!!c-n)*(1-Math.exp(-14*r)),Q.uClear.value=n>.02?n:0;let l=!!i?.queen.sees&&!i.queen.catching;t+=(+!!l-t)*(1-Math.exp(-(l?11:7)*r)),!i||t<.01?o.w=0:(tv(i.queen.pos,e).sub(a),o.set(e.x,e.y+.4,e.z,o7*t),s.set(e.x,e.y+.9,e.z,s7))}}var l7=e({bench:()=>p7,createScene:()=>m7}),u7=()=>new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(0)}),d7=[`pond`,`river`,`ocean`,`volcano`],f7=(e=>({...e,greens:[[.5,.31,.15],[.62,.4,.2],[.4,.3,.17],[.68,.45,.27],[.3,.33,.19]],leaf:[1.7,1.6,1.5]}))(cx.ocean),p7={};function m7(e,t){for(let e of[S8[w8],C8[T8]])e().catch(()=>{});let n=function(e,t){let n=new f0({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:`high-performance`});n.outputColorSpace=sn,n.toneMapping=5,n.autoClear=!0,n.info.autoReset=!1;let r=t,i=1,a=1,o=1,s=null,c=[],l=new W,u=new os;u.setAttribute(`position`,new Y(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let d=(e,t,n=!1)=>new bd({vertexShader:sx,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:n?2:0,transparent:n,toneMapped:!1}),f=d(`varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uStep;
    vec3 get(vec2 o) { vec3 c = min(texture2D(uMap, vUv + o * uStep).rgb, vec3(12.)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(1.3, 3., l) / (1. + l * .12); }
    void main() { gl_FragColor = vec4((get(vec2(-1., -1.)) + get(vec2(1., -1.)) + get(vec2(-1., 1.)) + get(vec2(1., 1.))) * .25, 1.); }`,{uMap:{value:null},uStep:{value:new W}}),p=d(`varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uStep;
    void main() { vec3 c = texture2D(uMap, vUv).rgb * 4.;
      c += texture2D(uMap, vUv + uStep * vec2(-1.5, -1.5)).rgb + texture2D(uMap, vUv + uStep * vec2(1.5, -1.5)).rgb
         + texture2D(uMap, vUv + uStep * vec2(-1.5, 1.5)).rgb + texture2D(uMap, vUv + uStep * vec2(1.5, 1.5)).rgb;
      gl_FragColor = vec4(c / 8., 1.); }`,{uMap:{value:null},uStep:{value:new W}}),m=d(`varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uStep; uniform float uGain;
    void main() { vec3 c = texture2D(uMap, vUv).rgb * 2.;
      c += texture2D(uMap, vUv + uStep * vec2(1., 0.)).rgb + texture2D(uMap, vUv - uStep * vec2(1., 0.)).rgb
         + texture2D(uMap, vUv + uStep * vec2(0., 1.)).rgb + texture2D(uMap, vUv - uStep * vec2(0., 1.)).rgb;
      gl_FragColor = vec4(c / 6. * uGain, 1.); }`,{uMap:{value:null},uStep:{value:new W},uGain:{value:1}},!0),h=d(`varying vec2 vUv; uniform sampler2D uMap, uGlow; uniform float uGlowGain; ${T0}
    float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
    void main() { vec3 c = texture2D(uMap, vUv).rgb + texture2D(uGlow, vUv).rgb * uGlowGain;
      c = filmCurve(c);
      c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
      gl_FragColor = vec4(c + (grain(gl_FragCoord.xy) - .5) / 255., 1.); }`,{uMap:{value:null},uGlow:{value:null},uGlowGain:{value:.12}}),g=new lc(u,h),_=new la,v=new Sf;g.frustumCulled=!1,_.add(g),_.matrixWorldAutoUpdate=!1;let y=(e,t)=>{g.material=e,n.setRenderTarget(t),n.render(_,v)},b=()=>{s?.dispose(),s=null;for(let e of c)e.dispose();c.length=0},x=()=>{let e=ev[r],t=Math.min(o,e.ratio,e.edge/Math.max(i,a));if(n.setPixelRatio(t),n.setSize(i,a,!1),n.getDrawingBufferSize(l),Q.uPixel.value.set(1/l.x,1/l.y),b(),!S.wide)return;s=new Sr(l.x,l.y,{type:re,samples:4,minFilter:j,magFilter:j});let u=l.x,d=l.y;for(let e=0;e<ox;e++)u=Math.max(2,u>>1),d=Math.max(2,d>>1),c.push(new Sr(u,d,{type:re,depthBuffer:!1,minFilter:j,magFilter:j}))},S={renderer:n,wide:t===`high`,glow:.12,target:()=>s,get ratio(){return o},resize(e,t,n){i=e,a=t,o=n,x()},setQuality(e,t){r=e,t&&(S.wide=e===`high`),x()},draw(e,t){if(!s){n.setRenderTarget(null),n.render(e,t);return}n.setRenderTarget(s),n.render(e,t);let i=n.toneMapping;n.toneMapping=0,n.autoClear=!1;let a=r===`high`&&S.glow>0;if(a){f.uniforms.uMap.value=s.texture,f.uniforms.uStep.value.set(.5/c[0].width,.5/c[0].height),y(f,c[0]);for(let e=1;e<ox;e++)p.uniforms.uMap.value=c[e-1].texture,p.uniforms.uStep.value.set(1/c[e-1].width,1/c[e-1].height),y(p,c[e]);for(let e=4;e>0;e--)m.uniforms.uMap.value=c[e].texture,m.uniforms.uGain.value=.85,m.uniforms.uStep.value.set(1/c[e].width,1/c[e].height),y(m,c[e-1])}h.uniforms.uMap.value=s.texture,h.uniforms.uGlow.value=c[0].texture,h.uniforms.uGlowGain.value=a?S.glow:0,y(h,null),n.autoClear=!0,n.toneMapping=i},dispose(){b();for(let e of[f,p,m,h])e.dispose();u.dispose(),n.dispose()}};return S}(e,t),{renderer:r}=n,i=function(){let e={pos:o2(),vel:o2()},t={pos:o2()},n=[],r=[],i=o2(),a={queens:[]},o=[],s=null,c=null;return(l,u,d)=>{let f=c=Object.assign(c??{},u),{pos:p,vel:m}=e,h=l.monkey.vine===u.monkey.vine&&l.phase===u.phase;Object.assign(e,u.monkey),e.pos=p,e.vel=m,a2(l.monkey.pos,u.monkey.pos,h?d:1,p),a2(l.monkey.vel,u.monkey.vel,d,m),h&&(e.swing=l.monkey.swing+(u.monkey.swing-l.monkey.swing)*d,Math.abs(u.monkey.heading-l.monkey.heading)<1&&(e.heading=l.monkey.heading+(u.monkey.heading-l.monkey.heading)*d)),f.monkey=e;let g=t.pos;if(Object.assign(t,u.queen),t.pos=g,a2(l.queen.pos,u.queen.pos,d,g),f.queen=t,u.rush&&l.rush){let e=l.rush,t=u.rush,n=Math.abs(t.z-e.z)>1?1:d;Object.assign(a,t),a.queens=o,f.rush=a,a.z=e.z+(t.z-e.z)*n,a.up=e.up+(t.up-e.up)*n,a.lift=e.lift+(t.lift-e.lift)*n,a.side=Math.abs(t.side-e.side)>1.5?t.side:e.side+(t.side-e.side)*n,a.friend=Math.abs(t.friend-e.friend)>1?t.friend:e.friend+(t.friend-e.friend)*n,t.queens.forEach((t,n)=>{let r=o[n]??={here:!0,pos:o2()};r.here=t.here,a2(e.queens[n].pos,t.pos,d,r.pos)})}return n.length=u.hazards.length,u.hazards.forEach((e,t)=>{let r=n[t]??(n[t]={pos:o2()}),i=r.pos,a=l.hazards[t];Object.assign(r,e),r.pos=i,a&&a.id===e.id?a2(a.pos,e.pos,d,i):a2(e.pos,e.pos,1,i)}),f.hazards=n,r.length=u.flying.length,u.flying.forEach((e,t)=>{let n=r[t]??(r[t]={pos:o2()}),i=n.pos,a=l.flying.find(t=>t.id===e.id);Object.assign(n,e),n.pos=i,a2(a?.pos??e.pos,e.pos,d,i)}),f.flying=r,u.boss&&(s=Object.assign(s??{},u.boss),a2(l.boss?.pos??u.boss.pos,u.boss.pos,d,i),s.pos=i,f.boss=s),f}}(),a=function(){let e=new tp,t=new Ec(new Float32Array(192),4),n=new Ec(new Float32Array(96),2),r=0;t.setUsage(pn),n.setUsage(pn),e.setAttribute(`position`,new Y(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),e.setIndex([0,2,1,0,3,2]),e.setAttribute(`aAt`,t),e.setAttribute(`aForm`,n);let i=new bd({uniforms:{...Q},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:`${w0} attribute vec4 aAt; attribute vec2 aForm; varying vec2 vP; varying float vK; varying vec3 vW;
      void main() { vP = position.xz; vK = aForm.y; vW = aAt.xyz + position * aForm.x; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,fragmentShader:`#define SHADE_FRAGMENT
      ${w0} varying vec2 vP; varying float vK; varying vec3 vW;
      void main() { float d = length(vP), a = (1. - smoothstep(.18, 1., d)) * vK;
        #ifndef TONE_MAPPING
        a = 1. - pow(1. - a, 1.6); // The wide picture is blended before the tone curve and needs more to look the same.
        #endif
        gl_FragColor = shadeBlend(vec4(vec3(.004, .02, .06) * a, a), vW);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new lc(e,i);return a.frustumCulled=!1,a.renderOrder=1,a.name=`contact`,{root:a,add(e,i,a,o,s,c){if(r>=v2)return;let l=Math.max(0,o);t.setXYZW(r,e,i+.1,-a,0),n.setXY(r++,s*(1.25+Math.min(l,6)*.09),c*Math.max(.3,.74-l*.075))},flush(){e.instanceCount=r,r=0,t.needsUpdate=n.needsUpdate=!0},dispose(){e.dispose(),i.dispose()}}}(),o=t,s=null,l=!1,u=0,d=1,f=1,h=!1,g=0,_=0,y=0,b=`play`,x=0,C=-1,w=0,T=!1,E={x:0,y:0,z:0},D=new G,O={dt:0,time:0,state:null,camera:null,planet:E},k=e=>{let t=new Set;return e.traverse(e=>{for(let n of[e.material??[]].flat())for(let e of[...Object.values(n),...Object.values(n.uniforms??{}).map(e=>e?.value)])e instanceof br&&t.add(e)}),t},A=new Set;async function M(e){let t=e.cast.friends(),n=p(e.level,e.setup.monkey),r=performance.now()+2500;for(;t.here.length<t.due&&performance.now()<r;)e.cast.frame({dt:.6,time:u,state:n,camera:e.follow.camera,planet:E}),await new Promise(e=>setTimeout(e,16))}let N=e=>{let{here:t}=e.cast.friends();e.met<t.length&&t[e.met++].figure.distance(!1)};function P(e){let t=[],n=[];return e.traverse(e=>{e.visible||=(t.push(e),!0),e.frustumCulled&&=(n.push(e),!1)}),()=>{for(let e of t)e.visible=!1;for(let e of n)e.frustumCulled=!0}}function F(e,t){let n=P(e);t(),n()}async function I(e){let{space:t,follow:{camera:i}}=e,a=P(t);for(let e of k(t))e.image&&!(`isRenderTargetTexture`in e&&e.isRenderTargetTexture)&&(r.initTexture(e),await u7());r.setRenderTarget(n.target());let o=r.compileAsync(t,i);r.setRenderTarget(null),await o,e.bake(),e.shade(i.position.x,i.position.z),n.draw(t,i),a()}async function ee(e,t,i,s){let{chapter:c,light:u,lay:p}=hx(e),m=[],h=new la,g=p.lighthouse,_=c?null:S4(e,p),y=_??{height:()=>0,box:{x0:-52,x1:52,z0:-20,z1:e.goal.z+68}};fx(u),Cy.uStillPower.value=1,n.glow=u.glow;let S=new Map;b0.begin(e);let C=null,w=null,T={quality:o,amount:ev[o].amount,get reducedMotion(){return l},loadModel(e){let t=S.get(e);return t||S.set(e,t=iv(e,o)),t},height:y.height,ripple:(e,t,n)=>C?.ripple(e,t,n),burst:(e,t,n)=>w?.at(e,t,n),shadeUnder(e,t,n=1){let r=Math.max(0,y.height(e.x,e.z));a.add(e.x,r,e.z,e.y-r,t,n)}},E=[],D=()=>{for(let e of E)e.clear();for(let e of m)e.dispose();for(let e of S.values())e.then(e=>e.dispose(),()=>{});h.remove(a.root)},O=T.loadModel(`models/world/toys`),{goal:k}=e,A=_?function(e,t,n,r){let i=sv(e.seed*13+1),a=[],o=Math.min(...e.shore.map(e=>e.z)),s=Math.max(e.goal.z,...e.shore.map(e=>e.z)),c=(e,n,r,o,s=i()*6.283)=>{a.push({kind:e,x:n,y:t.height(n,r),z:r,yaw:s,size:o,mix:i()})},l=(e,t,n,r)=>{for(let i of e)if((i.x-t)**2+(i.z-n)**2<r*r)return!0;return!1},u=e.blockers.map(e=>e.pos),d=e.hazards.flatMap(e=>[e.from,e.to]),f=e.vines[0].anchor,p=Math.atan2(e.goal.x+n.lighthouse.aside-f.x,e.goal.z+n.lighthouse.behind-f.z),m=(e,t)=>Math.abs(Math.atan2(e-f.x,t-f.z)-p)<.05&&t>f.z+25,h=e.vines.flatMap(t=>t.next.map(t=>e.vines.find(e=>e.id===t)).filter(e=>e!==void 0).map(e=>{let n=Math.atan2(e.anchor.x-t.anchor.x,e.anchor.z-t.anchor.z)*.6;return{x:t.anchor.x-Math.sin(n)*5.5+Math.cos(n)*1.6,z:t.anchor.z-Math.cos(n)*5.5-Math.sin(n)*1.6}})),{falls:g}=t,_=n.plants,v=(n,r,i,a)=>!(g&&Math.hypot(g.x+g.nx*2-n,g.z+g.nz*2-r)<1.6+i*1.5)&&(!e.bridges||t.road(n,r).aside>i*.7)&&!u.some((t,a)=>Math.hypot(t.x-n,t.z-r)<Math.hypot(e.blockers[a].size.x,e.blockers[a].size.z)/2+i)&&!l(d,n,r,a)&&Math.hypot(e.goal.x-n,e.goal.z-r)>a,y=[],b=[`treeRound`,`treeWide`,`treeTall`];for(let n=o-8;n<s+34;n+=6.4)for(let a of[-1,1])for(let o=0;o<3;o++){let s=t.middle(n),u=3.4+o*9.5+i()*4,d=s;for(let e=u-t.shore(d,n);e>0&&Math.abs(d-s)<80;e=u-t.shore(d,n))d+=a*.7*Math.max(1,Math.floor(e/.7));if(i()<1-_.trees+(r<.6?.2*o:0))continue;let f=1+Math.floor(i()*2.6),p=Math.floor(i()*3);for(let r=0;r<f;r++){let a=d+(i()-.5)*5.5,s=n+(i()-.5)*5.5;t.shore(a,s)<2.6||l(y,a,s,2.5)||l(h,a,s,5.6)||l(e.queenPath,a,s,2.6)||!v(a,s,2.4,4.2)||m(a,s)||(y.push({x:a,z:s}),c(b[(p+ +(r===2))%3],a,s,$(.85,1.45,i())*(1+.14*o)))}}if(!n.sea)for(let e of t.outlines)for(let n=0;n<e.length;n++){let a=e[n],o=e[(n+1)%e.length],s=Math.hypot(o.x-a.x,o.z-a.z)||1,l=Math.min(1,s/1.15);if(i()>l*(r<.6?.42:.62))continue;let u=(o.z-a.z)/s,d=-(o.x-a.x)/s;t.shore(a.x+u*.6,a.z+d*.6)<0&&(u=-u,d=-d);let f=(e,n,r,o)=>{let s=a.x+u*n+(i()-.5)*r,l=a.z+d*n+(i()-.5)*r;v(s,l,.3,2.2)&&(e===`reed`||t.shore(s,l)>.45)&&c(e,s,l,o)},p=i();if(p<_.reeds)for(let e=0;e<4;e++)f(`reed`,.12,.9,.8+i()*.55);else if(p<_.reeds+_.stones)f(`stone`,.9,.6,.6+i()*.9),f(`tuft`,1.3,1.4,.8+i()*.5),f(`flower`,1.5,1.6,.8+i()*.4);else for(let e=0;e<3;e++)f(e?`tuft`:`flower`,1.4+i()*1.4,1.6,.75+i()*.6)}let x=(t,n)=>.5+.5*Math.sin(t*.42+1.3*Math.sin(n*.23))*Math.sin(n*.37+e.seed),S=Math.round(1500*r*_.meadow);for(let e=0;e<S;e++){let e=$(o-8,s+16,i()),r=t.coast&&i()<.6?t.coast(e)-i()*24:t.middle(e)+(i()-.5)*56,a=t.shore(r,e);if(a<(t.coast?n.beach*.75:1)||i()>x(r,e)*(1-.7*lv(8,24,a))||!v(r,e,.4,2))continue;let l=i();c(l<.6?`tuft`:l<.88?`flower`:l<.95?`stone`:`bush`,r,e,.7+i()*.7)}for(let n of e.blockers){if(n.kind!==`farmhouse`&&n.kind!==`barn`)continue;let e=Math.max(n.size.x,n.size.z)/2;for(let r=0;r<6;r++){let i=n.pos.z-e-.9,a=n.pos.x-3+r*1.2;t.shore(a,i)>.6&&c(`fence`,a,i,1,0)}for(let r=0;r<3;r++){let a=2.2+r*.5,o=n.pos.x+Math.sin(a)*(e+1),s=n.pos.z+Math.cos(a)*(e+1);t.shore(o,s)>.8&&c(`hay`,o,s,.9+i()*.3)}}for(let e=0;e<3;e++){let n=$(o+14,s,(e+.5)/3),r=e%2?1:-1,i=t.middle(n);for(;t.shore(i,n)<8.5&&Math.abs(i)<70;)i+=r*.5;v(i,n,2,4)&&!l(y,i,n,2.4)&&c(`vehicle`,i,n,1,r*-1.2)}return a}(e,_,p,T.amount):[],j={level:e,monkey:t,hero:s,placements:A.filter(t=>(!p.flow&&!p.sea||t.kind!==`stone`)&&!(_&&e.sections&&l8(e.sections,t,_.shore(t.x,t.z)))),lighthouse:{x:k.x+(e.sections&&p.sea?-26:g.aside),y:0,z:k.z+g.behind,size:g.size},planet:{size:c===`comet`?10.1:7.5}};j.lighthouse.y=Math.min(...[0,1,2,3,4,5,6,7].map(e=>y.height(j.lighthouse.x+Math.sin(e*.785)*g.size*.15,j.lighthouse.z+Math.cos(e*.785)*g.size*.15)))-.4;let M=async e=>{let t=await e;return E.push(t),await t.prepare(j),t},N=Promise.all([M(E8(T)),M(ex(T)),O,ax(T,e).then(e=>e&&M(Promise.resolve(e)))]);N.catch(()=>{});try{await i(.05);let t=w4(o);Q.uFibre.value=t,m.push(t);let n,s=null,g=null,S=null,E=null,O=null,k=null;if(c){let{createChapter:t}=await v(async()=>{let{createChapter:e}=await import(`./chapters-Cf4B4XjC.js`);return{createChapter:e}},__vite__mapDeps([18,1,2,3,19]),import.meta.url);n=await t(c,e,T,u7)}else if(_){let t=p.sea?s5(e,_,p):n3(e,_,p);s=await w3(_,u,p,o,u7),m.push(s),h.add(s.root),await i(.4),C=m3(e,_,u,p,t,o),g=bx(_,t,p.flow||p.sea?A:[],e.seed,o),S=p.sea?d5(e,_,t,e.seed,T.amount):null,E=p.lanterns?o5(e,_,p.lanterns,e.seed,T.amount):null;let r=v3(_,C,p,t,e.seed,T.amount);for(let t of[C,C4(_,u,e.seed),g,S,E,r])t&&(m.push(t),h.add(t.root));(O=e.sections?await u8(x8(e,e.sections,_.middle),T,u7):null)&&(m.push(O),h.add(O.root)),(k=b8(e,o))&&(m.push(k),h.add(k.root)),await u7(),n=wx(u,p,e.seed,o)}else throw Error(`Missing scenery`);m.push(n),await u7();let M=b2(u),P=r2(r,o),I=e.course&&e.boss?n5():null,ee=p2();w=l2(ev[o].amount,()=>l),m.push(w,M,P),I&&(m.push(I),h.add(I.root)),await i(.55);let[L,te,ne,re]=await N;await i(.85),h.add(n.root,a.root,w.root,M.root,te.root,L.root),re&&h.add(re.root),b0.join(h,w.root),o!==`low`&&P.use(_2(h,ne));let{x0:ie,x1:ae,z0:oe,z1:se}=y.box,ce=()=>{for(let e of[g,S])e?.root.geometry.setDrawRange(0,1/0)},le=()=>{ce(),P.bake(h,ie+30,-se+34,ae-ie-60,se-oe-34)},ue=()=>P.steps(e=>{ce(),F(h,e)},h,ie+30,-se+34,ae-ie-60,se-oe-34),de=a7(e,T,ee,()=>L.friends());return ee.resize(d,f),x=d7.indexOf(e.place),ee.rest(Ex(b,e,e.number)),{level:e,light:u,late:dx(u),hour:0,drawn:0,land:y,space:h,setup:j,cast:L,things:te,den:re,follow:ee,clear:c7(),opening:de,met:0,ground:s,rocks:g,seaside:S,lanterns:E,jungle:O,stumps:k,night:yx(c?void 0:e.course?.ocean),water:C,sky:n,burst:w,crown:M,veil:I,bake:le,again:ue,baking:null,shade:(e,t)=>o===`low`?P.rest():P.follow(h,e,t),dispose:D}}catch(e){throw D(),e}}let L=()=>{s?.opening.running()&&s.opening.stop()};for(let e of[`pointerdown`,`keydown`])addEventListener(e,L,!0);function te(e){e.preventDefault(),h=!0}function ne(){let e=s;e?(n.resize(d,f,n.ratio),I(e).then(()=>{h=!1})):h=!1}return e.addEventListener(`webglcontextlost`,te),e.addEventListener(`webglcontextrestored`,ne),Object.assign(p7,{world:()=>s,picture:n,bytes:()=>{let e=0;if(s)for(let t of k(s.space)){let n=t.image;e+=(n?.width??0)*(n?.height??0)*4*(t.generateMipmaps?1.33:1)}return e}}),{async load(e,t,r,i){let a=++g,c=async e=>{if(a!==g)throw Error(`Another level was asked for`);r(e),await u7()};s?.baking?.return(void 0),s?.dispose(),s=null,E.y=0,n.setQuality(o,!0);let l=await ee(e,t,c,i);try{y++&&await M(l),await I(l),await c(1)}catch(e){throw l.dispose(),e}s=l},expect:ix,render(e,t,o,d){let f=s;if(!f||h)return;let p=performance.now(),g=i(e,t,o),v=Math.min(d,.1);u+=v,Q.uTime.value=u,r.info.reset(),T=!!g.rush?.last&&g.phase!==`arrive`&&g.phase!==`won`,O.state=g,function(e,t){let n=d7.indexOf(e.level.place),r=C<0?n:C,i=Math.abs(x-r)>.001;if(i&&(x+=(r-x)*(1-Math.exp(-3.5*t)),Math.abs(x-r)<.001&&(x=r)),x!==n){let t=Math.min(2,Math.floor(x)),r=t=>t===n?e.light:d7[t]===`ocean`?f7:cx[d7[t]];fx(ux(r(t),r(t+1),x-t));return}let a=C<0&&T?1:0,o=e.hour;e.hour+=(a-e.hour)*(1-Math.exp(-2.2*t)),Math.abs(e.hour-a)<.004&&(e.hour=a);let s=e.hour===0?e.light:e.hour===1?e.late:ux(e.light,e.late,e.hour);!(O.state?.rush&&C<0&&e.night(O.state.rush.z,s))&&(i||o!==e.hour)&&fx(s);let{uStillPower:c}=Cy,l=e.drawn!==a;l&&e.hour===a&&!e.baking&&c.value<.03&&(e.baking=e.again(),e.drawn=a),c.value=Math.max(0,Math.min(1,c.value+(l||e.baking&&c.value<.5?-t/.5:t/.7)))}(f,v),f.opening.begin(v),f.follow.frame(v,g,l),g.rush&&b0.frame(f.level,g.rush.free?g.rush.z:g.monkey.pos.z);let{camera:y}=f.follow;(function(e,t){let n=e.level.vines.find(e=>e.id===t.monkey.vine)??e.level.vines[0],r=n.next.find(t=>e.level.vines[t]?.way===`main`)??n.next[0],i=e.level.vines.find(e=>e.id===r)?.anchor??e.level.goal,a=e.follow.camera.position,o=Math.atan2(i.x-a.x,i.z+a.z),s=E.y===0?1:1-Math.exp(-.9*O.dt);E.x+=(a.x+Math.sin(o)*78-E.x)*s,E.z+=(-a.z+Math.cos(o)*78-E.z)*s,E.y=17.5})(f,g),f.sky.frame(u,y),f.ground?.frame(y),f.water&&(f.water.frame(v,y),p3(f.level,g.time)),f.rocks?.frame(y),f.seaside?.frame(y),f.lanterns?.frame(y),f.jungle?.frame(y),f.stumps?.frame(y,g),f.crown.frame(v),f.veil?.frame(g.rush?.foe?.veil??0,y.aspect),_+=((g.queen.sees||g.queen.catching?1:.25)-_)*(1-Math.exp(-3*v)),tv(g.queen.pos,D),Q.uQueen.value.set(D.x,D.y,D.z,8.5),Q.uQueenColor.value.w=_,Object.assign(O,{dt:v,time:u,state:g,camera:y,loot:g.rush&&g.phase!==`ready`?f.opening.leader():null}),f.things.frame(O),f.den?.frame(O),f.cast.frame(O),f.cast.body(D),f.opening.frame(v,u,g,D,y),N(f),function(e,t){let n=(t,n,r)=>{let i=Math.max(0,e.land.height(t.x,t.z));a.add(t.x,i,t.z,t.y-i,n,r)};if(e.cast.body(D),t.rush){let t=Math.max(0,e.land.height(D.x,-D.z)),n=Math.min(1,Math.max(0,(D.y-.5-t-.4)/4.2));a.add(D.x,t,-D.z,0,.32+.4*n,.1+.8*(1-n)**2)}else n({x:D.x,y:D.y-.5,z:-D.z},.62,1.15);if(t.rush){for(let e of t.hazards)if(e.phase===`sign`){let n=t.level.course.dangers[e.id],r=t.level.hazards[e.id].giant??1,i=m(n.row),o=(r>1?t.rush.side:c(n.path))+S(i),s=Math.min(1,e.phaseTime/.5);a.add(o,0,i,0,r*(1.5+.2*Math.sin(u*11))*s,.95)}}for(let e of t.hazards)(e.phase!==`away`||e.pos.y>.1)&&n(e.pos,e.kind===`ball`?.5:1.35*(t.level.hazards[e.id]?.giant??1),1.1);for(let e of t.flying)e.landed||n(e.pos,.22,.8)}(f,g),a.flush();let k=b===`play`&&!f.opening.front();f.cast.body(D),function(e,t,n){let r=t?t.distanceTo(n):0;!t||r<2?e.w=0:e.set((t.x-n.x)/r,(t.y-n.y)/r,(t.z-n.z)/r,r)}(Q.uHero.value,k?D:null,y.position),f.clear(v,k?g:null,y.position,Q.uShow.value),f.shade(D.x+1,D.z-7),n.draw(f.space,y),f.jungle?.grown()&&(f.baking?.return(void 0),f.baking=f.again()),f.baking?.next().done&&(f.baking=null),w+=(performance.now()-p-w)*.05},event(e,t){let n=s;if(!n)return;n.things.event(e,t),n.den?.event(e,t),n.cast.event(e,t);let{pos:r}=t.monkey;if(e.type===`splash`)n.water?.ripple(e.pos.x,e.pos.z,1.3),n.crown.at(e.pos,1.15),n.burst.at(`drop`,{...e.pos,y:.3},22),n.burst.at(`cotton`,{...e.pos,y:.1},9);else if(e.type===`bump`||e.type===`wall`){let i=t.rush?.free&&e.type===`bump`;n.burst.at(i?`gold`:`cotton`,{...r,z:r.z+.45},i?7:12),l||n.follow.kick(i?.35:.9)}else if(e.type===`restart`)n.follow.cut(),n.opening.arm(t);else if(e.type===`bend`)n.follow.cut();else if(e.type===`tear`){let{x:r,y:i,z:a}=t.level.vines[e.vine].anchor;n.burst.at(`leaf`,{x:r,y:i-1.6,z:a},16),n.burst.at(`cotton`,{x:r,y:i-1.9,z:a},7)}else if(e.type===`bossHit`){let e=t.boss.pos;n.burst.at(`cotton`,{...e,y:e.y+1.2},26),n.burst.at(`star`,{...e,y:e.y+1.4},16),n.burst.at(`drop`,e,20),n.water?.ripple(e.x,e.z,1.6),l||n.follow.kick(1)}else if(e.type===`bossNo`)n.burst.at(`cotton`,{...r,z:r.z+.6},10),l||n.follow.kick(.6);else if(e.type===`string`)n.burst.at(`gold`,{...r,y:r.y+1,z:r.z+2.5},e.good?12:4),l||n.follow.kick(.4);else if(e.type===`land`){let r=t.hazards.find(t=>t.id===e.hazard);r&&n.burst.at(`cotton`,{...r.pos,y:r.pos.y+.1},8)}else if(e.type===`snack`){let e=t.rush,i=e?.hero?.id===`wizard`&&e.hero.pulse===e.clock;n.burst.at(i?`banana`:`spark`,{...r,y:r.y+.3},i?8:4)}else if(e.type===`near`)n.burst.at(`gold`,{...r,y:r.y+.2,z:r.z+.45},7);else if(e.type===`fling`){let e={...r,y:.2};n.water?.ripple(e.x,e.z,1.8),n.burst.at(`drop`,e,20),n.burst.at(`petal`,e,18),n.burst.at(`star`,{...e,y:1},10),l||n.follow.kick(.5)}else if(e.type===`dive`||e.type===`rapids`)n.burst.at(`drop`,{...r,y:.4},24),l||n.follow.kick(.4);else if(e.type===`stomp`){let{x:t,z:r}=e.pos,i=e.power;n.water?.ripple(t,r,.5+1.1*i),n.burst.at(`drop`,{x:t,y:.25,z:r},Math.round(6+16*i)),i===1&&n.crown.at(e.pos,2.2),l||n.follow.kick(.12+.4*i*i)}else if(e.type===`surf`||e.type===`jelly`)l||n.follow.kick(.45);else if(e.type===`lift`)n.burst.at(`cotton`,{...r,y:1},20),l||n.follow.kick(.35);else if(e.type===`smash`)n.burst.at(`cotton`,e.pos,e.great?20:5),e.great&&(n.burst.at(`star`,e.pos,6),l||n.follow.kick(.45));else if(e.type===`lane`)n.burst.at(`leaf`,{...r,y:r.y+.5},2);else if(e.type===`crown`){let t={...r,z:r.z+.5};n.burst.at(`gold`,t,8),e.back&&n.burst.at(`petal`,t,12)}else if(e.type===`tag`){let e=n.opening.leader();e&&(n.burst.at(`star`,e,6),n.burst.at(`banana`,e,8)),l||n.follow.kick(.5)}else e.type===`catch`&&n.burst.at(`petal`,r,16)},spot(e){let t=s,n=O.state,r=n?.rush;if(!t||!n||!r)return null;let i=r.queens[r.queens.map(e=>e.here).lastIndexOf(!0)];return tv(e===`monkey`?n.monkey.pos:i?.pos??n.queen.pos,D),D.project(t.follow.camera),D.z>1?null:{x:(D.x+1)/2*d,y:(1-D.y)/2*f}},screen(e,t){let n=s,r=b;b=e===`pause`||e===`result`?b:e,C=t?.stop&&b===`map`?Math.floor((Math.max(1,Math.min(12,t.stop))-1)/3):b===`pick`?0:-1,n&&((b!==r||r===`map`)&&n.follow.rest(Ex(b,n.level,t?.stop??n.level.number)),n.cast.pick?.(b===`pick`?t?.monkey??`yaya`:null),e===`play`?(n.opening.start(!A.has(n.level.id),l),A.add(n.level.id)):b===`play`?L():n.opening.home())},opening:()=>s?.opening.running()??!1,resize(e,t,r){d=e,f=t,n.resize(e,t,r),s?.follow.resize(e,t)},setQuality(e){o=e,n.setQuality(e,!s)},setReducedMotion(e){l=e},stats:()=>({calls:r.info.render.calls,triangles:r.info.render.triangles,textures:r.info.memory.textures,frameMs:w}),dispose(){g++;for(let e of[`pointerdown`,`keydown`])removeEventListener(e,L,!0);e.removeEventListener(`webglcontextlost`,te),e.removeEventListener(`webglcontextrestored`,ne),s?.dispose(),s=null,a.dispose(),n.dispose()}}}export{xc as $,wv as A,vo as At,sv as B,vv as C,bd as Ct,yv as D,dd as Dt,pv as E,ud as Et,hv as F,nv as G,ov as H,xv as I,E0 as J,S0 as K,Ev as L,uv as M,G as Mt,ry as N,C as Nt,dv as O,fd as Ot,Cv as P,ou as Q,cv as R,Tv as S,ir as St,_v as T,bc as Tt,rv as U,lv as V,tv as W,x0 as X,Q as Y,b0 as Z,ay as _,Tr as _t,p4 as a,fu as at,Sv as b,p7 as bench,ea as bt,wy as c,m7 as createScene,ci as ct,Sy as d,ta as dt,du as et,by as f,sd as ft,iy as g,K as gt,fy as h,cd as ht,f4 as i,J as it,mv as j,W as jt,ny as k,_o as kt,Cy as l,yo as lt,gy as m,sl as mt,h4 as n,os as nt,m4 as o,Sc as ot,hy as p,Ec as pt,w0 as q,d4 as r,Cu as rt,s4 as s,pn as st,l7 as t,Y as tt,xy as u,ne as ut,sy as v,lc as vt,gv as w,Tc as wt,bv as x,ld as xt,ty as y,Sd as yt,$ as z};