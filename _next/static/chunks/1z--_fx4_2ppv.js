(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,10396,a=>{"use strict";let b,c,d;var e=a.i(43476),f=a.i(71645),g=a.i(18566),h=a.i(56866),i=a.i(60740),j=a.i(98008),k=a.i(58061);let l=(a,b=.08)=>a*(1+(2*Math.random()-1)*b),m=(a,c=!1)=>{let d=a.createBufferSource();return d.buffer=(a=>{if(b)return b;let c=(b=a.createBuffer(1,2*a.sampleRate,a.sampleRate)).getChannelData(0),d=0;for(let a=0;a<c.length;a++)c[a]=d=.86*d+.14*(2*Math.random()-1)*3.2;return b})(a),d.loop=c,c&&(d.loopEnd=2),d},n=(a,b,c,d=.7)=>{let e=a.createBiquadFilter();return e.type=b,e.frequency.value=c,e.Q.value=d,e},o=(a,b,c,d,e)=>{b.value=c;let f=a.createOscillator(),g=a.createGain();return f.frequency.value=e,g.gain.value=d,f.connect(g).connect(b),f.start(),f},p=[];function q(a){let b=(0,k.n)();if(!a){c&&b&&c.gain.setTargetAtTime(0,b.ctx.currentTime,.3);let a=p;p=[];let d=c;c=void 0,setTimeout(()=>{for(let b of a)b.stop();d?.disconnect()},1500);return}if(!b||c)return;let{ctx:d,master:e}=b,f=c=d.createGain();f.gain.value=0,f.connect(e),f.gain.setTargetAtTime(1,d.currentTime,.8);let g=a=>(p.push(a),a),h=g(m(d,!0)),i=d.createGain();h.connect(n(d,"lowpass",380,.4)).connect(i).connect(f),g(o(d,i.gain,.34,.14,.083)),g(o(d,i.gain,0,.08,.131)),h.start(0,2*Math.random());let j=g(m(d,!0)),l=d.createGain(),q=n(d,"bandpass",1500,.6);j.connect(q).connect(l).connect(f),g(o(d,l.gain,.05,.035,.17)),g(o(d,q.frequency,1500,500,.07)),j.start(0,2*Math.random());let r=g(m(d,!0)),s=n(d,"bandpass",620,4),t=d.createGain();r.connect(s).connect(t).connect(f),g(o(d,s.frequency,620,240,.045)),g(o(d,t.gain,.035,.02,.06)),r.start(0,2*Math.random());let u=d.createGain();u.gain.value=.05;let v=n(d,"lowpass",150,1.2);for(let a of(v.connect(u).connect(f),[44,44.9])){let b=g(d.createOscillator());b.type="sawtooth",b.frequency.value=a,b.connect(v),b.start()}}let r=(a,b,c,d,e)=>{let f=a.createGain();return f.gain.setValueAtTime(1e-4,b),f.gain.exponentialRampToValueAtTime(c,b+d),f.gain.exponentialRampToValueAtTime(1e-4,b+e),f},s=(a,b,c,d,e,f,g=.005)=>{let h=m(a),i=h;for(let a of e)i=i.connect(a);i.connect(r(a,c,f,g,d)).connect(b),h.start(c,1.4*Math.random()),h.stop(c+d+.05)},t=(a,b,c,d,e,f,g,h,i=.005)=>{let j=a.createOscillator();return j.type=d,j.frequency.setValueAtTime(e,c),j.frequency.exponentialRampToValueAtTime(f,c+g),j.connect(r(a,c,h,i,g)).connect(b),j.start(c),j.stop(c+g+.05),j};function u(a,b=0,c=0){let d=(0,k.n)();if(!d)return;let{ctx:e,master:f}=d,g=e.currentTime,h=e.createStereoPanner();h.pan.value=Math.max(-.9,Math.min(.9,b/14));let i=e.createGain();i.gain.value=1/(1+Math.hypot(b,c)/14),i.connect(h).connect(f);let j=(a,b)=>n(e,"lowpass",a,b),m=(a,b)=>n(e,"bandpass",a,b);if("lure"===a){t(e,i,g,"sine",l(260),80,.12,.22);let a=m(900,.9);a.frequency.setValueAtTime(l(1400,.15),g),a.frequency.exponentialRampToValueAtTime(300,g+.32),s(e,i,g,.35,[a],.5)}else if("leap"===a)s(e,i,g,l(.28,.2),[n(e,"highpass",l(900,.2),void 0),j(5e3)],.22,.015),t(e,i,g,"sine",l(180),70,.1,.06);else if("lured"===a){let a=l(85,.12),b=t(e,i,g,"sine",a,.8*a,.8,.3,.12);b.frequency.setValueAtTime(a,g),b.frequency.linearRampToValueAtTime(1.65*a,g+.3),b.frequency.exponentialRampToValueAtTime(.75*a,g+.8),t(e,i,g,"triangle",2*a,1.45*a,.75,.05,.15)}else if("blow"===a){let a=m(700,.8);a.frequency.setValueAtTime(l(500,.15),g),a.frequency.exponentialRampToValueAtTime(l(1300,.15),g+.2),a.frequency.exponentialRampToValueAtTime(600,g+.6),s(e,i,g,l(.6,.15),[a],.35,.08)}else if("hit"===a)t(e,i,g,"sine",l(90),32,.75,.7,.004),t(e,i,g,"triangle",l(210,.12),180,.6,.08,.004),s(e,i,g,.7,[j(900)],.6,.004),s(e,i,g+.06,.5,[n(e,"highpass",1200,void 0)],.18,.04);else if("fire"===a)s(e,i,g,.1,[n(e,"highpass",l(1800,.2),void 0)],.16,.002),t(e,i,g,"sine",l(170),48,.16,.24,.006);else if("dry"===a)t(e,i,g,"square",l(520),380,.05,.035,.002);else if("horn"===a)for(let a of[0,.85]){let b=j(620,2),c=e.createGain();for(let d of(c.gain.setValueAtTime(1e-4,g+a),c.gain.exponentialRampToValueAtTime(.16,g+a+.08),c.gain.setValueAtTime(.16,g+a+.5),c.gain.exponentialRampToValueAtTime(1e-4,g+a+.7),b.connect(c).connect(i),[98,123.5,147])){let c=e.createOscillator();c.type="sawtooth",c.frequency.value=d,c.connect(b),c.start(g+a),c.stop(g+a+.75)}}else if("tick"===a)t(e,i,g,"sine",l(2200,.05),1800,.035,.025,.002);else if("pick"===a)t(e,i,g,"triangle",660,660,.1,.05,.004),t(e,i,g+.06,"triangle",990,990,.16,.05,.004);else if("ammo"===a)for(let a of[0,.07])s(e,i,g+a,.04,[m(l(3200,.15),3)],.22,.001),t(e,i,g+a,"square",l(1400),900,.03,.02,.001);else if("score"===a){let a=l(880,.04);t(e,i,g,"sine",a,a,.18,.06,.003),t(e,i,g+.07,"sine",1.5*a,1.5*a,.26,.05,.003)}else"heat"===a?(t(e,i,g,"sine",300,1800,.14,.05,.004),s(e,i,g,.12,[m(4e3,2)],.03,.01)):"pause"===a?t(e,i,g,"triangle",520,390,.12,.05,.004):"start"===a?(t(e,i,g,"sine",700,1300,.22,.06,.02),s(e,i,g,.25,[m(1600,3)],.04,.03)):("win"===a||"record"===a)&&("record"===a?[523,659,784,1047]:[523,659,784]).forEach((a,b)=>t(e,i,g+.09*b,"triangle",a,a,.3,.06,.004));setTimeout(()=>i.disconnect(),4e3)}let v=!1,w=0;function x(a){w=a;let b=(0,k.n)();b&&(d?d.gain.gain.setTargetAtTime(.55*a,b.ctx.currentTime,a?.6:.3):!v&&a&&(v=!0,(0,k.b)("flight").then(a=>{let c=b.ctx.createBufferSource();c.buffer=a,c.loop=!0;let e=b.ctx.createGain();e.gain.value=0,c.connect(e).connect(b.master),c.start(),d={gain:e,src:c},x(w)},console.warn)))}var y=a.i(99802);let z=1.1;function A(a){let b=Math.hypot(...a)||1;return[a[0]/b,a[1]/b,a[2]/b]}let B=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],C=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>{let c=A(B(a,b)),d=A(C([0,1,0],c)),e=C(c,d),f=b=>-(b[0]*a[0]+b[1]*a[1]+b[2]*a[2]);return new Float32Array([d[0],e[0],c[0],0,d[1],e[1],c[1],0,d[2],e[2],c[2],0,f(d),f(e),f(c),1])},E=(a,b,c,d,e=1)=>[a[0]*b+a[4]*c+a[8]*d+a[12]*e,a[1]*b+a[5]*c+a[9]*d+a[13]*e,a[2]*b+a[6]*c+a[10]*d+a[14]*e,a[3]*b+a[7]*c+a[11]*d+a[15]*e],F=A([.582,.33,-.762]),G=Math.atan2(F[2],F[0]),H=[[.25,1,24,.3,.12],[-.55,.85,15,.19,.12],[.85,.5,9.5,.11,.1],[-.15,1,6.2,.055,.08],[.6,-.3,4.1,.03,.06],[-.9,.45,2.9,.018,.05]].map(([a,b,c,d,e])=>{let f=Math.hypot(a,b),g=2*Math.PI/c;return{dx:a/f,dz:b/f,k:g,A:d,S:e,w:Math.sqrt(4.6*g)}}),I=(a,b,c,d=c*z)=>{let e=b-d,f=0;for(let b of H)f+=b.A*Math.sin(b.k*(b.dx*a+b.dz*e)-b.w*c);return f},J=[53,13.7,3.7],K=a=>Number.isInteger(a)?a+".":a.toFixed(5),L=a=>`vec${a.length}(${a.map(K).join(", ")})`,M=`
const float TAU = 6.2831853;
uniform float uT, uTr, uHeat; // time; how far she has come (the sea slides by under her); heat vision
uniform vec3 uSun, uCam;
uniform sampler2D uSky, uFoam, uNoise;
const vec3 SUNC = ${L([2.75,1.84,1.06])};
const vec3 SH[9] = vec3[9](${[[1.2696,1.5047,1.7984],[.5427,.6219,.7909],[-.0817,-.0621,-.029],[.3711,.2779,.1626],[.1319,.1177,.0871],[-.0245,-.0185,-.008],[-.0594,-.061,-.0663],[-.0371,-.0274,-.0126],[.1204,.0936,.0541]].map(L).join(", ")});
const vec4 WD[6] = vec4[6](${H.map(a=>L([a.dx,a.dz,a.k,a.w])).join(", ")});
const vec2 WA[6] = vec2[6](${H.map(a=>L([a.A,a.S])).join(", ")});
const vec3 EXT = vec3(1.05, .235, .17); // what a metre of the water takes out of the light
const vec3 BODY = vec3(.004, .056, .078); // and what it gives back
// the sky along d; lod: how blurred
vec3 sky(vec3 d, float lod) {
  return textureLod(uSky, vec2((atan(d.z, d.x) - ${K(G)} + uT * .00035) / TAU, sqrt(clamp(d.y, 0., 1.))), lod).rgb;
}
// the light from all round on a face turned to n
vec3 amb(vec3 n) {
  float c = ${K(Math.cos(G))}, s = ${K(Math.sin(G))};
  n.xz = vec2(c * n.x + s * n.z, c * n.z - s * n.x);
  return max(SH[0] * .282095 + .488603 * (SH[1] * n.y + SH[2] * n.z + SH[3] * n.x) + 1.092548 * (SH[4] * n.x * n.y + SH[5] * n.y * n.z + SH[7] * n.x * n.z)
    + SH[6] * .315392 * (3. * n.z * n.z - 1.) + SH[8] * .546274 * (n.x * n.x - n.y * n.y), 0.);
}
// the air between: far things pale into the horizon behind them, warm toward the sun
vec3 air(vec3 c, vec3 w) {
  vec3 v = w - uCam;
  float d = length(v), h = max(abs(v.y), .01) / 14.; // it lies low on the water: looking down there is less of it
  return mix(c, sky(normalize(vec3(v.x, .035 * d + abs(v.y), v.z)), 5.5 + 5. * smoothstep(0., .4, abs(v.y) / d)), 1. - exp(-pow(d * (1. - exp(-h)) / h / 330., 1.35)));
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// noise from a table of random numbers (uNoise), blended by the texture unit: one look-up, where working out its four
// corners took four sines. Its green is its red (37, 17) further on, so one look-up gives two layers of 3D noise too
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  return textureLod(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r;
}
float fbm(vec2 p) { return noise(p) * .5 + noise(p * 2.07 + 5.3) * .3 + noise(p * 4.3 + 1.7) * .2; }
vec2 slope(vec2 p) { float h = noise(p); return vec2(noise(p + vec2(.1, 0.)) - h, noise(p + vec2(0., .1)) - h) * 10.; }
float n3(vec3 p) {
  vec3 i = floor(p), f = p - i;
  f = f * f * (3. - 2. * f);
  vec2 k = textureLod(uNoise, (i.xy + i.z * vec2(37., 17.) + f.xy + .5) / 256., 0.).rg;
  return mix(k.x, k.y, f.z);
}
float dither() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); }
// the swells' height at p
float seaH(vec2 p) {
  vec2 q = p - vec2(0., uTr);
  float h = 0.;
  for (int i = 0; i < 6; i++) h += WA[i].x * sin(WD[i].z * dot(WD[i].xy, q) - WD[i].w * uT);
  return h;
}
// heat vision: a thermal camera's palette (ironbow), cold black through blue, red, orange and yellow to white-hot,
// with the sensor's grain
vec3 ir(float k) {
  k = clamp(k + (hash(gl_FragCoord.xy + fract(uT * 7.3) * 91.) - .5) * .035, 0., 1.);
  vec3 c = mix(vec3(0., 0., .03), vec3(.12, .04, .42), smoothstep(0., .25, k));
  c = mix(c, vec3(.72, .08, .38), smoothstep(.22, .45, k));
  c = mix(c, vec3(.98, .42, .06), smoothstep(.42, .68, k));
  c = mix(c, vec3(1., .86, .3), smoothstep(.65, .85, k));
  return mix(c, vec3(1.), smoothstep(.84, 1., k));
}
float irAir(float k, vec3 w) { float d = length(w - uCam) / 170.; return mix(k, .1, 1. - exp(-d * d)); }
`,N=`
uniform highp sampler2DShadow uSh0, uSh1;
uniform highp sampler2DArray uWav;
uniform mat4 uL0, uL1;
uniform float uRef; // 1 while drawing what the sea mirrors
float tap(highp sampler2DShadow s, vec3 p, float r) {
  float a = dither() * TAU, k = 0.;
  vec2 d = vec2(cos(a), sin(a)); // turned by the golden angle each time
  for (int i = 0; i < SHADOW_TAPS; i++) {
    k += textureLod(s, vec3(p.xy + d * (sqrt((float(i) + .5) / float(SHADOW_TAPS)) * r), p.z), 0.);
    d = vec2(-.737369 * d.x - .67549 * d.y, .67549 * d.x - .737369 * d.y);
  }
  return k / float(SHADOW_TAPS);
}
// the sun's reach: a fine map close round the ship, a coarse one of all about her
float shadow(vec3 w, vec3 n) {
  vec3 p = (uL0 * vec4(w + n * .022, 1.)).xyz * .5 + .5;
  if (all(lessThan(abs(p - .5), vec3(.49)))) return tap(uSh0, p - vec3(0., 0., .0006), .0011);
  p = (uL1 * vec4(w + n * .08, 1.)).xyz * .5 + .5;
  if (all(lessThan(abs(p - .5), vec3(.49)))) return tap(uSh1, p - vec3(0., 0., .0007), .0008);
  return 1.;
}
// what is mirrored toward d by a surface this rough: the sky above, the sea below
vec3 env(vec3 d, float r) {
  float lod = log2(max(r * r * 2300., 1.));
  vec3 lo = vec3(.02, .06, .08) + sky(vec3(d.x, abs(d.y) * .8 + .05, d.z), lod + 2.) * (.05 + .6 * pow(1. - min(abs(d.y), 1.), 6.));
  return mix(lo, sky(d, lod), smoothstep(-.06 - r * .35, .06 + r * .35, d.y));
}
vec3 shade(vec3 alb, vec3 N, vec3 V, float r, float m, float ao, float lit) {
  float nv = clamp(dot(N, V), .001, 1.), nl = max(dot(N, uSun), 0.);
  vec3 f0 = mix(vec3(.04), alb, m), H = normalize(V + uSun);
  alb *= 1. - m;
  float nh = max(dot(N, H), 0.), a = max(r * r, .004), k = a * .5, d = nh * nh * (a * a - 1.) + 1.;
  float sp = min(a * a / (3.14159 * d * d) * .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)), 80.);
  vec3 c = SUNC * nl * lit * (alb + 3.14159 * sp * (f0 + (1. - f0) * pow(1. - max(dot(V, H), 0.), 5.)));
  vec4 q = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
  vec2 ab = vec2(-1.04, 1.04) * (min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y) + q.zw;
  float so = clamp(pow(nv + ao, exp2(-16. * r - 1.)) - 1. + ao, 0., 1.);
  return c + amb(N) * alb * ao + env(reflect(-V, N), r) * (f0 * ab.x + ab.y) * so;
}
// under the water: how much sun and sky still get down there, the waves overhead gathering the sun into bright threads
vec3 drowned(vec3 w, vec3 alb, vec3 N, float below, float ao, float lit) {
  vec2 q = w.xz - vec2(0., uTr) + uSun.xz / uSun.y * below * .35;
  const float e = .11;
  float div = 0.;
  for (int i = 0; i < 2; i++) {
    float L = i == 0 ? ${K(J[0])} : ${K(J[1])};
    vec2 u = q / L;
    float s = e / L;
    div += textureLod(uWav, vec3(u + vec2(s, 0.), i), 0.).x - textureLod(uWav, vec3(u - vec2(s, 0.), i), 0.).x + textureLod(uWav, vec3(u + vec2(0., s), i), 0.).y - textureLod(uWav, vec3(u - vec2(0., s), i), 0.).y;
  }
  float ca = clamp(1. / max(1. + div / (2. * e) * min(below, 2.) * .55, .16), .35, 5.);
  vec3 down = exp(-EXT * below * 1.15);
  return alb * down * (SUNC * max(dot(N, normalize(vec3(uSun.x * .6, 1., uSun.z * .6))), 0.) * .62 * lit * mix(1., ca, smoothstep(.05, .5, below)) + amb(vec3(0., 1., 0.)) * (.55 + .45 * N.y) * ao);
}
`,O=a=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
#define SHADOW_TAPS ${a?4:9}
`,P=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
layout(location=2) in vec3 aC;
layout(location=3) in vec2 aM;
uniform mat4 uVP, uM;
invariant gl_Position; // to the bit what the depths were laid down with (P.depth)
out vec3 vW, vN, vC, vO;
out vec2 vM;
void main() {
  vec4 w = uM * vec4(aPos, 1.);
  vW = w.xyz; vN = mat3(uM) * aN; vC = aC; vM = aM; vO = aPos;
  gl_Position = uVP * w;
}`,Q=`
in vec3 vW, vN, vC, vO;
in vec2 vM;
uniform float uGlow, uTemp;
out vec4 o;
// the islands, per pixel at their own scale (they drift by with the sea): kind 1 ground, picked by height and
// steepness; 2 leaves; 3 rock; 4 pine needles. v: how sheltered (r) the spot is, and a tree's own shade (g)
#if WHAT > 0
vec3 terrain(float kind, vec3 o, inout vec3 N, vec3 V, vec3 v, float aa, inout float gloss, inout float solid) {
#if WHAT == 2
    // foliage: clumps on clumps in 3D, dark in their hollows; each clump's edge is eaten into leaves (v.b: 1 in its
    // middle, 0 at its rim)
    vec3 q = o * 7.7 + 4.;
    float c0 = n3(q);
    float far = smoothstep(.03, .09, aa);
    float l = n3(o * 3.3) * .5 + c0 * .32 + mix(n3(o * 16.3 + 9.), .5, far) * .18;
    float leaf = v.b * 1.7 + mix(n3(o * vec3(15., kind > 3.5 ? 26. : 15., 15.)), .5, far) * 1.5 - 1.05;
    solid = clamp(leaf / max(fwidth(leaf), .02) + .5, 0., 1.);
    if (solid < (uRef > .5 ? .5 : .06)) discard;
    vec3 gr = vec3(n3(q + vec3(.1, 0., 0.)), n3(q + vec3(0., .1, 0.)), n3(q + vec3(0., 0., .1))) - c0;
    N = normalize(N + gr * 1.6);
    vec3 lo = kind > 3.5 ? vec3(.012, .026, .013) : mix(vec3(.02, .04, .012), vec3(.03, .045, .02), v.g);
    vec3 hi = kind > 3.5 ? mix(vec3(.045, .08, .036), vec3(.066, .086, .034), v.g) : mix(vec3(.075, .105, .03), vec3(.11, .115, .035), v.g);
    return mix(lo, hi, smoothstep(.3, .72, l)) * (.85 + .3 * v.g) * v.r;
#else
  vec2 p = o.xz;
  float n1 = fbm(p * .3), n2 = fbm(p * 1.4 + 4.), fine = noise(p * 6.1 + o.y * 3.);
  float afar = smoothstep(.05, .16, aa); // the smallest things blur together a long way off
  fine = mix(mix(fine, .5, afar), noise(p * 27.), .5 * smoothstep(.07, .02, aa)); // blades of it, close to
  float rock = kind > 2.5 ? 1. : max(smoothstep(.58, .4, N.y + (n1 - .5) * .3), smoothstep(.3, .7, v.b + (n2 - .5) * .5));
  float sand = (1. - rock) * smoothstep(.85, .6, o.y + (n2 - .5) * .45);
  // grass: gold where it is dry and open to the sun, green where it is damp, darker scrub in clumps; needles and moss
  // under the trees; it catches the light at a slant
  float bush = smoothstep(.5, .72, fbm(p * 1.9 + 9.) + (v.g - .5) * .4);
  float dry = smoothstep(.4, .75, n2 * .7 + (1. - v.g) * .45 + dot(N, uSun) * .3) * smoothstep(.62, .9, v.r);
  vec3 veg = mix(mix(vec3(.045, .085, .028), vec3(.1, .12, .045), n2), mix(vec3(.2, .16, .07), vec3(.13, .13, .055), n1) * (.8 + .4 * fine), dry);
  veg = mix(veg, vec3(.025, .045, .018), bush * (1. - dry * .6));
  veg = mix(veg, mix(vec3(.05, .036, .02), vec3(.03, .06, .02), n1), smoothstep(.75, .55, v.r));
  veg *= mix(1., .55 + .9 * noise(p * 11. + n1 * 3.), .7 * smoothstep(.12, .04, aa)); // in tussocks
  veg *= 1. + pow(1. - max(dot(N, V), 0.), 3.) * .7;
  // rock: granite, grey-brown and layered, cracked, crusted with pale and orange lichen; black and wet low down where
  // the sea reaches
  vec3 rk = mix(vec3(.07, .064, .058), vec3(.29, .26, .22), mix(n3(vec3(p * .25, o.y * 3.2 + n1 * 2.)), n3(vec3(p * .09, o.y * .5 + n1 * 2.)), afar)) * (.75 + .5 * fine);
  rk *= 1. - .6 * smoothstep(.03, 0., abs(noise(p * .9 + o.y * .7) - .5));
  float li = noise(p * 3.3 + o.y * 2.);
  rk = mix(rk, vec3(.4, .4, .33), smoothstep(.68, .76, li) * .55 * (1. - afar) * smoothstep(.5, 1.2, o.y));
  rk = mix(rk, vec3(.36, .17, .04), smoothstep(.8, .86, noise(p * 5.1 - o.y * 3.)) * .5 * (1. - afar) * smoothstep(.6, 1., o.y));
  float tide = smoothstep(.6, .2, o.y + (n2 - .5) * .2);
  rk = mix(rk, vec3(.02, .024, .018), tide * .85);
  // sand, coarsening into shingle up the beach: darker where the sea wets it, a line of dry weed along the top of the tide
  float stones = smoothstep(.05, .4, o.y + (n2 - .5) * .5) * smoothstep(.09, .03, aa), stone = noise(p * 13.) * .6 + noise(p * 31.) * .4;
  vec3 sd = mix(vec3(.4, .34, .24), vec3(.3, .28, .25), smoothstep(.3, .8, o.y)) * (.8 + .4 * fine) * mix(1., .3 + 2. * stone * stone + .25 * hash(floor(p * 15.)), stones) * mix(1., .55, smoothstep(.3, .05, o.y));
  sd = mix(sd, vec3(.1, .085, .05), (1. - smoothstep(0., .05, abs(o.y - .5 + (n2 - .5) * .12))) * .6);
  vec3 c = mix(mix(veg, rk, rock), sd, sand);
  c = mix(c, mix(vec3(.4, .36, .26), vec3(.1, .11, .07), smoothstep(.45, .7, n1 * .6 + n2 * .5)), smoothstep(.1, -.5, o.y)); // sand and weed under the water
  gloss = mix(.04, .45, max(tide * rock, smoothstep(.3, .05, o.y) * sand)); // wet rock and sand shine
  // the surface: rough rock, tufty scrub, smooth sand
  vec2 b = slope(p * 1.2 + o.y) * .06 + slope(p * 4.3 - o.y) * .035;
  N = normalize(N + vec3(b.x, 0., b.y) * mix(mix(.5 + bush * .8, 1.6, rock), .15, sand));
  return c * v.r;
#endif
}
#else
// surfaces by kind: 4 glass, 7 the port; anything else weathered a little
vec3 surface(float k, vec3 o, vec3 col, inout vec3 N, inout float gloss, float aa) {
  if (k < .5) return col * (.94 + .1 * noise(vec2((o.x + o.z) * 4., o.y * .7)));
  if (k < 4.5) return col; // glass: what it mirrors is worked out with the light
  if (k > 6.5 && k < 7.5) {
    // the port: rain streaks down its walls, grime and fading in patches, oil and wear darkening the level
    float wall = 1. - abs(N.y);
    col *= 1. - smoothstep(.55, .95, noise(vec2((o.x + o.z) * 6., o.y * .8))) * .22 * wall;
    col *= .8 + .32 * fbm(o.xz * .45 + o.y * .3);
    col = mix(col, col * .6, smoothstep(.62, .85, noise(o.xz * .35 + 3.)) * abs(N.y) * .6);
    return col;
  }
  // the town: across a wall (or along a roof's eaves) and up it; the smallest things fade out with distance
  float near = smoothstep(.11, .03, aa), up = max(length(N.xz), .2);
  if (k < 5.5) {
    // a roof of slates, or of clay tiles in waves, laid in courses; moss, lichen, streaks where the rain runs
    vec3 t = vec3(-N.z, 0., N.x) / up;
    vec2 q = vec2(dot(o, t), o.y / up);
    bool clay = col.r > col.b * 1.6;
    vec2 u = q / (clay ? vec2(.09, .13) : vec2(.1, .09));
    float row = floor(u.y);
    u.x += clay ? 0. : mod(row, 2.) * .5;
    float h = hash(vec2(floor(u.x), row)), f = fract(u.y);
    col *= mix(1., .7 + .55 * h, near) * (.7 + .55 * fbm(q * 1.6));
    col *= 1. - .2 * smoothstep(.5, .9, noise(vec2(q.x * 5., q.y * .7)));
    col = mix(col, vec3(.1, .1, .04), smoothstep(.56, .8, fbm(q * 2.1 + 7.)) * .55);
    col = mix(col, vec3(.32, .31, .26), smoothstep(.7, .85, noise(q * 5.7 + 3.)) * .18);
    col *= 1. - .6 * near * smoothstep(.2, 0., f);
    N = normalize(N + t * (clay ? cos(fract(u.x) * TAU) * .6 : (h - .5) * .16) * near);
    gloss = clay ? .12 : .42;
    return col;
  }
  vec2 q = abs(N.y) > .75 ? o.xz : vec2(abs(N.x) > abs(N.z) ? o.z : o.x, o.y);
  if (k < 6.5) {
    // stone: rough blocks in courses, each its own shade, in sunk mortar; setts and flags where it lies flat
    float qy = q.y + .012 * sin(q.x * 3.1), row = floor(qy / .085), w = .1 + .1 * hash(vec2(row, 3.)), cx = q.x / w + hash(vec2(row, 9.)) * 7.;
    vec2 f = vec2(fract(cx), fract(qy / .085));
    float h = hash(vec2(floor(cx), row)), joint = min(min(f.x, 1. - f.x) * w, min(f.y, 1. - f.y) * .085);
    col *= (.72 + .5 * fbm(q * .8 + o.y)) * mix(1., .68 + .62 * h, near);
    col = mix(col, col * vec3(1.1, .95, .8), step(.55, fract(h * 7.)) * near * .7);
    col *= mix(1., .45 + .55 * smoothstep(0., .013, joint), near);
    col = mix(col, vec3(.07, .085, .03), smoothstep(.6, .85, fbm(q * 1.3 + 11.)) * .5);
    N = normalize(N + (vec3(hash(vec2(h, 1.)), hash(vec2(h, 2.)), hash(vec2(h, 3.))) - .5) * .3 * near);
    gloss = .1;
    return col;
  }
  // limewash and paint: patchy, faintly run by the rain, uneven under a low sun
  col *= .86 + .22 * fbm(q * 1.2 + o.x * .5);
  col *= 1. - .17 * smoothstep(.55, .92, noise(vec2(q.x * 7., q.y * .6))) * (1. - abs(N.y));
  vec2 b = slope(q * 7.) * .012 * near;
  N = normalize(N + (abs(N.x) > abs(N.z) ? vec3(0., b.y, b.x) : vec3(b.x, b.y, 0.)));
  return col;
}
// a house's window, door or shopfront, each painted whole on one quad. v: across it, up it, and which one (its whole part:
// 0 a window, 1 a door, 2 a shop). Gives its paint, how much of it is glass, and what shines out through that
vec3 opening(vec3 v, out float glass, out vec3 room) {
  float what = floor(v.z), s = floor(fract(v.z) * 97. + .5) / 97., h1 = hash(vec2(s * 91., 3.)), h2 = hash(vec2(s * 57., 8.)), h3 = hash(vec2(s * 23., 5.));
  bool door = what == 1., shop = what > 1.5;
  vec2 e = fwidth(v.xy) * .8 + 1e-4, lo = shop ? vec2(.03, 0.) : door ? vec2(.13, 0.) : vec2(.12, .09), hi = shop ? vec2(.97, 1.) : door ? vec2(.87, .93) : vec2(.88, .92);
  vec2 g = (v.xy - lo) / (hi - lo), ge = e / (hi - lo), k = smoothstep(-ge, ge, g) * smoothstep(-ge, ge, 1. - g);
  float hole = k.x * k.y;
  vec3 dress = vec3(.62, .6, .54) * (.85 + .25 * h1); // the dressed stone round it
  // its panes
  vec2 n = shop ? vec2(5., 1.) : door ? vec2(2., 1.) : s < .5 ? vec2(2.) : s < .8 ? vec2(3., 4.) : vec2(1., 2.);
  vec2 p = shop ? vec2(g.x, (g.y - .24) / .76) : door ? vec2(g.x, (g.y - .8) / .2) : g, pe = ge * (shop ? vec2(1., 1.3) : door ? vec2(1., 5.) : vec2(1.));
  vec2 d = abs(fract(p * n + .5) - .5) / n, side = min(p, 1. - p), bar = shop ? vec2(.008, .03) : vec2(.028, .018), rim = shop ? vec2(.015, .07) : door ? vec2(.08, .16) : vec2(.085, .055);
  vec2 c = smoothstep(bar - pe, bar + pe, d) * smoothstep(rim - pe, rim + pe, side);
  glass = c.x * c.y * hole;
  vec3 wood = h2 < .3 ? vec3(.02, .05, .085) : h2 < .5 ? vec3(.17, .022, .018) : h2 < .7 ? vec3(.018, .075, .045) : h2 < .85 ? vec3(.3, .16, .03) : vec3(.03);
  vec3 paint = shop || door ? wood : h3 < .8 ? vec3(.68, .67, .62) : wood;
  if (door) {
    vec2 q = vec2(abs(fract(g.x * 2.) - .5), abs(fract(g.y / .8 * 2.) - .5)); // four sunk panels
    paint *= 1. - .4 * step(g.y, .8) * smoothstep(.05, 0., abs(max(q.x - .3, q.y - .36)));
  }
  paint *= 1. - .5 * smoothstep(.9, 1., g.y); // in the shade of its head
  // behind the glass: dark, or curtains drawn aside, a blind half down, a lamp lit in some
  float open = .1 + .32 * h1, fold = .75 + .25 * sin(g.x * 70.);
  float cloth = shop ? 0. : max(smoothstep(open + ge.x, open - ge.x, min(g.x, 1. - g.x)), step(.6, h2) * smoothstep(1. - h3 * .6 - ge.y, 1. - h3 * .6 + ge.y, g.y));
  vec3 in_ = mix(vec3(.012, .013, .015), mix(vec3(.34, .31, .25), vec3(.17, .12, .09), step(.7, h3)) * fold, cloth);
  float on = shop ? .5 : step(.7, hash(vec2(s * 37., 1.)));
  room = on * vec3(1., .5, .17) * (shop ? .3 + .5 * noise(g * vec2(26., 9.) + s * 40.) * step(g.y, .75) : (.5 + .5 * g.y) * mix(1., .55 * fold, cloth) * .7);
  return mix(dress, mix(paint, in_, glass), hole);
}
#endif
void main() {
  float below = seaH(vW.xz) - vW.y;
  if (uRef > .5 && below > .05) discard;
  const bool leafy = WHAT == 2;
  vec3 N = normalize(vN) * (gl_FrontFacing || leafy ? 1. : -1.); // a clump of leaves is lit as part of its crown, from both sides
  vec3 V = normalize(uCam - vW);
  float aa = length(fwidth(vO)) + 1e-4; // how much of it one pixel covers
  vec3 col = vC, room = vec3(0.);
  float gloss = vM.y, land = 0., kind = 0., solid = 1., pane = 0.;
#if WHAT > 0
  land = -gloss;
  gloss = .04;
  col = terrain(land, vO, N, V, vC, aa, gloss, solid);
#else
  if (gloss > 9.5) {
    kind = floor(gloss / 10.);
    gloss -= kind * 10.;
  }
  if (kind > 9.5) {
    col = opening(vC, pane, room);
    N = normalize(N + (vec3(hash(floor(vC.zz * 97. + .5)), hash(floor(vC.zz * 97. + 2.5)), hash(floor(vC.zz * 97. + 5.5))) - .5) * .05 * pane); // old glass, no two panes quite true
  } else col = surface(kind, vO, col, N, gloss, aa);
#endif
  bool glass = kind > 3.5 && kind < 4.5;
  float lit = shadow(vW, N), ndl = max(dot(N, uSun), 0.);
  float ao = land > 0. ? 1. : mix(.62, 1., smoothstep(-1., .4, N.y));
  // wet for a hand's breadth above the water
  float wet = smoothstep(.5, .05, -below);
  float r = glass ? .07 : mix(mix(.92, .32, clamp(gloss, 0., 1.)) * mix(1., .45, wet), .06, pane);
  col *= mix(1., .55, wet);
  vec3 c;
  if (below > 0.) c = drowned(vW, col, N, below, ao, lit);
  else {
    c = shade(glass ? vec3(.012, .016, .02) : col, N, V, r, 0., ao, lit);
    if (leafy) c += col * SUNC * pow(max(dot(-V, uSun), 0.), 3.) * lit * 1.4; // the sun through the leaves
    c = mix(c, vC * 7., vM.x * uGlow) + room * pane;
    c = air(c, vW);
  }
  o = vec4(min(c, 60.), uRef > .5 ? 1. : solid);
  if (uHeat == 0.) return;
  float k = uTemp + ndl * lit * (land > 0. ? (leafy ? .04 : .18) : .08) + vM.x * uGlow * .6;
  k = k * mix(.78, 1., max(dot(N, V), 0.)) - (glass ? .12 : pane * .1) + room.r * pane * .3;
  k = below > 0. ? mix(k, .12, 1. - exp(-below * 1.4)) : irAir(k, vW);
  o = vec4(min(mix(c, ir(k), uHeat), 60.), uRef > .5 ? 1. : solid);
}`,R=`
layout(location=0) in vec3 aP;
layout(location=1) in vec4 aN;
layout(location=2) in vec4 aT;
layout(location=3) in vec2 aUV;
layout(location=4) in vec2 aX;
uniform mat4 uVP, uM;
uniform vec3 uMin, uMax;
out vec3 vW, vN, vO;
out vec4 vT;
out vec2 vUV, vX;
#ifdef WHALE
uniform vec4 uSw; // the stroke's phase, its reach; how it bends to turn; how it arches
uniform vec2 uFl; // the flippers' beat; how far they are spread
/*@bend*/
#endif
void main() {
  vec3 p = mix(uMin, uMax, aP), n = aN.xyz, t = aT.xyz;
  vO = p;
#ifdef WHALE
  bend(p, n, t, aX);
#endif
  vec4 w = uM * vec4(p, 1.);
#ifndef DEPTH
  vW = w.xyz; vN = mat3(uM) * n; vT = vec4(mat3(uM) * t, aT.w); vUV = aUV; vX = aX;
#endif
  gl_Position = uVP * w;
}`,S=`
in vec3 vW, vN, vO;
in vec4 vT;
in vec2 vUV, vX;
uniform sampler2D uCol, uNor, uOrm;
uniform float uGlow, uTemp;
uniform vec4 uHot; // heat vision: a hot spot in the model's own space and how far its heat reaches
out vec4 o;
void main() {
  float below = seaH(vW.xz) - vW.y;
  if (uRef > .5 && below > .05) discard;
  vec3 V = normalize(uCam - vW), n0 = normalize(vN), T = normalize(vT.xyz - n0 * dot(vT.xyz, n0));
  vec3 tn = texture(uNor, vUV).xyz * 2. - 1.;
  vec3 N = normalize(T * tn.x + cross(n0, T) * vT.w * tn.y + n0 * tn.z);
  vec3 alb = texture(uCol, vUV).rgb, orm = texture(uOrm, vUV).rgb;
  float lit = shadow(vW, n0), ndl = max(dot(N, uSun), 0.);
  float wet = smoothstep(.34, .04, -below + (noise(vW.xz * 5.) - .5) * .12);
  vec3 c;
  float k = uTemp;
#ifdef WHALE
  // wet skin: smooth water over it, running off; thin fins let the sun through
  float r = clamp(orm.g * .62, .1, .6), m = 0.;
  // the sea washes over her as she breaks it: from the one light to the other across a ragged film of water, not at a line
  float film = smoothstep(-.03, .2, below + (noise(vW.xz * 4. + uT * .4) - .5) * .16 + (noise(vW.xz * 13.) - .5) * .06);
  c = vec3(0.);
  if (film > 0.) c = drowned(vW, alb * vec3(1., 1.14, 1.22), N, max(below, 0.), orm.r, lit) * film;
  if (film < 1.) {
    N = normalize(mix(N, n0, .35));
    alb *= vec3(.74, .84, .94);
    vec3 dry = shade(alb, N, V, r, 0., orm.r, lit);
    dry += alb * SUNC * vec3(1., .5, .35) * orm.b * max(dot(-N, uSun), 0.) * lit * .35;
    c += dry * (1. - film);
  }
  k += .1;
#else
  float r = mix(orm.g, orm.g * .4, wet), m = orm.b;
  alb *= mix(1., .62, wet);
  if (below > 0.) c = drowned(vW, alb, N, below, orm.r, lit);
  else {
    if (vX.y > .5) { alb = vec3(.01, .013, .016); r = .05; m = 0.; } // a window: the sky in it, a warm room behind
    c = shade(alb, N, V, r, m, orm.r, lit);
    if (vX.y > .5) c += vec3(1., .62, .28) * .14 * (.4 + .6 * noise(vO.zx * 3.1)) * max(dot(N, V), 0.);
    c = mix(c, texture(uCol, vUV).rgb * 9., vX.x * uGlow);
  }
  k += vX.x * uGlow * .6 - vX.y * .12;
#endif
  if (below < 0.) c = air(c, vW);
  o = vec4(min(c, 60.), 1.);
  if (uHeat == 0.) return;
  k += ndl * lit * .08;
  if (uHot.w > 0.) k += .6 * smoothstep(uHot.w, 0., distance(vO, uHot.xyz));
  k *= mix(.78, 1., max(dot(N, V), 0.));
  k = below > 0. ? mix(k, .12, 1. - exp(-below * 1.4)) : irAir(k, vW);
  o = vec4(min(mix(c, ir(k), uHeat), 60.), 1.);
}`,T=`
void turnX(inout vec3 v, float a) { v.yz = vec2(v.y * cos(a) + v.z * sin(a), v.z * cos(a) - v.y * sin(a)); }
void turnY(inout vec3 v, float a) { v.xz = vec2(v.x * cos(a) + v.z * sin(a), v.z * cos(a) - v.x * sin(a)); }
float pitch(float s) { // nose up, s along the body at rest
  return uSw.y * ((.04 + .96 * pow(clamp((1.97 - s) / 3.5, 0., 1.), 2.6)) * sin(uSw.x + 1.8 * (s + 1.5))
    + .662 * smoothstep(1.2, 1.45, -s) * sin(uSw.x - 2.25) + .0643 * sin(uSw.x - .57)) + uSw.w * (.75 - s);
}
void bend(inout vec3 p, inout vec3 n, inout vec3 t, vec2 wt) {
  float side = sign(p.x);
  if (wt.x > 0.) { // the flippers: rowing slowly from the shoulder, trimmed to the stroke, their tips a little behind
    float a = pow(wt.x, 1.3) * (uFl.x * .4 + uFl.y * .35 + .1 * uSw.y * sin(uSw.x - .9)) * side;
    vec3 s = vec3(.2273 * side, -.1298, .955), d = p - s;
    mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
    p = s + vec3(m * d.xy, d.z);
    n.xy = m * n.xy;
    t.xy = m * t.xy;
  }
  p.y -= .075 * uSw.y * wt.y * pow(p.x / .445, 2.) * cos(uSw.x - 2.36); // the flukes' tips give against the water
  const float Z0 = .35;
  vec3 c = vec3(0., .0446 * uSw.y * sin(uSw.x + 1.94), Z0), d = vec3(p.x, p.y, 0.);
  float ds = (p.z - Z0) / 10., th, ya;
  for (int i = 0; i < 10; i++) {
    float s = Z0 + ds * (float(i) + .5);
    th = pitch(s);
    ya = uSw.z * (.75 - s);
    c += ds * vec3(sin(ya) * cos(th), sin(th), cos(ya) * cos(th));
  }
  th = pitch(p.z);
  ya = uSw.z * (.75 - p.z);
  turnX(d, th); turnY(d, ya);
  turnX(n, th); turnY(n, ya);
  turnX(t, th); turnY(t, ya);
  p = c + d;
}`,U=`#version 300 es
out vec2 vP;
void main() { vP = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(vP, 0., 1.); }`,V=`
uniform sampler2D uA;
uniform float uT;
layout(location=0) out vec4 o0;
layout(location=1) out vec4 o1;
vec2 cm(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec2 im(vec2 a) { return vec2(-a.y, a.x); }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy), n = ivec2(c.x % N, c.y);
  float L = c.x < N ? ${K(J[0])} : c.x < 2 * N ? ${K(J[1])} : ${K(J[2])};
  vec2 k = vec2(n - N * ivec2(greaterThanEqual(n, ivec2(N / 2)))) * 6.2831853 / L;
  float kl = max(length(k), 1e-4), w = sqrt(${K(4.6)} * kl * (1. + kl * kl * 2e-4)) * uT;
  vec4 a = texelFetch(uA, c, 0);
  vec2 e = vec2(cos(w), sin(w)), h = cm(a.xy, e) + cm(a.zw, vec2(e.x, -e.y)), ih = im(h);
  o0 = vec4(ih * k.x / kl + im(ih * k.y / kl), h + im(-h * k.x * k.y / kl));
  o1 = vec4(ih * k.x + im(ih * k.y), -h * k.x * k.x / kl + im(-h * k.y * k.y / kl));
}`,W=`
uniform sampler2D uA, uB;
uniform int uS, uDown, uTwo; // this pass's span; along rows or columns; whether it does the step before too
layout(location=0) out vec4 o0;
layout(location=1) out vec4 o1;
vec4 cm(vec2 a, vec4 b) { return vec4(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x, a.x * b.z - a.y * b.w, a.x * b.w + a.y * b.z); }
// one step of the transform, at i along the line
void one(ivec2 c, int base, int i, int S, out vec4 a, out vec4 b) {
  int h = S / 2, e = i / S * h + i % h, d = e + N / 2;
  ivec2 ce = uDown == 1 ? ivec2(c.x, e) : ivec2(base + e, c.y), cd = uDown == 1 ? ivec2(c.x, d) : ivec2(base + d, c.y);
  float t = 6.2831853 * float(i % S) / float(S);
  vec2 w = vec2(cos(t), sin(t));
  a = texelFetch(uA, ce, 0) + cm(w, texelFetch(uA, cd, 0));
  b = texelFetch(uB, ce, 0) + cm(w, texelFetch(uB, cd, 0));
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int base = c.x / N * N, i = uDown == 1 ? c.y : c.x - base, h = uS / 2, e = i / uS * h + i % h;
  if (uTwo == 0) { one(c, base, i, uS, o0, o1); return; }
  vec4 a0, b0, a1, b1;
  one(c, base, e, h, a0, b0);
  one(c, base, e + N / 2, h, a1, b1);
  float t = 6.2831853 * float(i % uS) / float(uS);
  vec2 w = vec2(cos(t), sin(t));
  o0 = a0 + cm(w, a1);
  o1 = b0 + cm(w, b1);
}`,X=`
uniform sampler2D uA, uB;
uniform highp sampler2DArray uPrev;
uniform int uK;
uniform float uDt;
layout(location=0) out vec4 o0;
layout(location=1) out vec4 o1;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy), g = ivec2(c.x + uK * N, c.y);
  vec4 a = texelFetch(uA, g, 0), b = texelFetch(uB, g, 0);
  const float C = .8;
  vec2 s = b.xy / max(1. + C * b.zw, vec2(.35));
  float J = (1. + C * b.z) * (1. + C * b.w) - C * C * a.w * a.w;
  float f = max(texelFetch(uPrev, ivec3(c, uK), 0).w * exp(-uDt * .55), smoothstep(.72, .5, J));
  o0 = vec4(C * a.x, a.z, C * a.y, J);
  o1 = vec4(s, dot(s, s), f);
}`,Y=`
in vec2 vP;
uniform sampler2D uPrev;
uniform vec2 uC; // its middle, in the sea's own frame
uniform float uWake;
out vec4 o;
const float DT = 1. / 60.;
void main() {
  vec2 uv = vP * .5 + .5, e = vec2(1. / float(textureSize(uPrev, 0).x), 0.);
  vec2 rel = fract(uv - uC / ${K(96)} + .5) - .5, q = uC + rel * ${K(96)}, p = q + vec2(0., uTr);
  vec4 m = texture(uPrev, uv), l = texture(uPrev, uv - e), r = texture(uPrev, uv + e), u = texture(uPrev, uv + e.yx), d = texture(uPrev, uv - e.yx);
  float v = (m.y + (l.x + r.x + u.x + d.x - 4. * m.x) * .16) * .988, h = (m.x + v) * .9985;
  // what floats in it is stirred by eddies
  vec2 a = q * .021 + uT * .002;
  float n0 = texture(uFoam, a).b;
  vec2 cu = vec2(texture(uFoam, a + vec2(0., .006)).b - n0, n0 - texture(uFoam, a + vec2(.006, 0.)).b);
  a = q * .083 - uT * .004; n0 = texture(uFoam, a).b;
  cu += vec2(texture(uFoam, a + vec2(0., .008)).b - n0, n0 - texture(uFoam, a + vec2(.008, 0.)).b) * .6;
  vec4 s = texture(uPrev, uv - cu * 9. * DT / ${K(96)});
  float av = (l.z + r.z + u.z + d.z) * .25, foam = mix(s.z, av, .03) * exp(-DT * .24) - DT * .006;
  float dye = mix(s.w, (l.w + r.w + u.w + d.w) * .25, .05) * exp(-DT * .3);
  // the ship's own: white at her stem and along her sides, churned behind her screw
  float ax = abs(p.x), nz = texture(uFoam, q * .11 + vec2(0., uT * .03)).b;
  float half_ = 1.42 * sqrt(max(1. - pow(max(-p.y - .5, 0.) / 5., 2.), 0.)); // her half beam here
  float side = p.y > -5.4 && p.y < 4.8 ? exp(-pow((ax - half_ - .12) / .2, 2.)) * mix(1.2, .28, smoothstep(-5., -1., p.y)) : 0.;
  float wash = exp(-pow(ax / .75, 4.)) * smoothstep(4.2, 4.8, p.y) * smoothstep(6.4, 5., p.y) * 2.6;
  foam += (side + wash) * uWake * smoothstep(.36, .62, nz) * DT * 3.2;
  h += (exp(-pow(ax / 1., 2.)) * exp(-pow((p.y - 5.) / .7, 2.)) + side * .4) * uWake * (nz - .5) * .012;
  float edge = smoothstep(.5, .46, max(abs(rel.x), abs(rel.y)));
  o = vec4(clamp(h, -.8, .8), clamp(v, -.3, .3), clamp(foam, 0., 1.6), clamp(dye, 0., 2.)) * edge;
}`,Z=`#version 300 es
layout(location=0) in vec4 aA; // where on the map (0..1), its reach, a seed
layout(location=1) in vec3 aB; // push, foam, scent
out vec2 vP;
out vec4 vB;
void main() {
  vP = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vB = vec4(aB, aA.w);
  gl_Position = vec4((aA.xy + vP * aA.z) * 2. - 1., 0., 1.);
}`,$=`#version 300 es
precision highp float;
in vec2 vP;
in vec4 vB;
uniform sampler2D uFoam;
out vec4 o;
void main() {
  float n = texture(uFoam, vP * .11 + vB.w).b, d = length(vP) + (n - .5) * .9, s = smoothstep(1., .1, d) * smoothstep(1., .85, length(vP));
  o = vec4(vB.x * exp(-dot(vP, vP) * 4.), 0., vB.y * s * (.4 + 1.2 * n), vB.z * s);
}`,_=`
layout(location=0) in vec2 aUV;
uniform mat4 uVP, uInv;
uniform vec3 uGrid; // the screen heights it runs between, and a row's share of it
uniform highp sampler2DArray uDis;
uniform sampler2D uMap;
out vec3 vW;
out vec2 vP;
out float vF;
// where on the still water a spot on the screen lies
vec2 hit(vec2 s, out float far) {
  vec4 a = uInv * vec4(s, -1., 1.), b = uInv * vec4(s, 1., 1.);
  vec3 e = a.xyz / a.w, d = normalize(b.xyz / b.w - e);
  float t = d.y < -1e-4 ? -uCam.y / d.y : 1e5;
  t = min(t, 3500. / max(length(d.xz), .1));
  far = t;
  return uCam.xz + d.xz * t;
}
void main() {
  float t0, t1;
  vec2 s = vec2((aUV.x * 2. - 1.) * 1.3, mix(uGrid.x, uGrid.y, aUV.y)), p = hit(s, t0), p1 = hit(s + vec2(0., (uGrid.y - uGrid.x) * uGrid.z), t1);
  float sp = distance(p, p1) + 1e-3; // how far apart its points are here: waves too short for that fade out, not flicker
  vec2 q = p - vec2(0., uTr);
  vec3 w = vec3(p.x, 0., p.y);
  for (int i = 0; i < 6; i++) {
    float k = WD[i].z, f = k * dot(WD[i].xy, q) - WD[i].w * uT, a = 1. - smoothstep(.25, .5, sp * k / TAU);
    w.xz += WD[i].xy * (WA[i].y / k * cos(f) * a);
    w.y += WA[i].x * sin(f) * a;
  }
  for (int i = 0; i < 2; i++) {
    float L = i == 0 ? ${K(J[0])} : ${K(J[1])}, lod = log2(max(sp * float(textureSize(uDis, 0).x) / L, 1.));
    w += textureLod(uDis, vec3(q / L, i), lod).xyz * smoothstep(5., 2., lod);
  }
  vec2 rel = abs(q - vec2(0., -7. - uTr)) / ${K(96)};
  w.y += textureLod(uMap, q / ${K(96)}, 0.).x * step(max(rel.x, rel.y), .48);
  // the water heaped at her stem and thrown out along her bows
  float ax = abs(p.x), zb = p.y + 5.3;
  w.y += exp(-pow((ax - .12 - max(zb, 0.) * .42) / (.2 + max(zb, 0.) * .07), 2.)) * smoothstep(-.7, .3, zb) * exp(-max(zb, 0.) / 3.2) * .2;
  vW = w; vP = p; vF = sp;
  gl_Position = uVP * vec4(w, 1.);
}`,aa=`
in vec3 vW;
in vec2 vP;
in float vF;
uniform mat4 uInv;
uniform highp sampler2DArray uDis;
uniform sampler2D uMap, uRefl, uScene, uDepth;
uniform vec2 uRes;
uniform float uWake;
uniform vec4 uIs[4]; // the islands: x, z, scale, which (also their turn)
uniform vec4 uLure[4]; // x, z, how plain its ring is, its lamp
uniform vec4 uAim; // x, z, the ring, its reach
uniform vec4 uBad[8]; // whales bearing down: x, z, how near
out vec4 o;
/*@shore*/
// (Anything skipped where it doesn't show must not ask for a derivative or a mip level inside the if, or the compiler works
// it out everywhere: so rings take their pixel's size as \`a\`, and foam its gradients from q's, dx and dy)
float line(float r, float at, float w, float a) { return 1. - smoothstep(w, w + a, abs(r - at)); }
vec3 place(vec2 uv) {
  vec4 p = uInv * vec4(vec3(uv, texture(uDepth, uv).r) * 2. - 1., 1.);
  return p.xyz / p.w;
}
void main() {
  vec3 V = uCam - vW;
  float dist = length(V);
  V /= dist;
  vec2 q = vP - vec2(0., uTr), uv = gl_FragCoord.xy / uRes;
  float px = length(fwidth(vP));
  vec2 dx = dFdx(q), dy = dFdy(q), wx = dFdx(vW.xz), wy = dFdy(vW.xz);
  // its slope: the swells', then each layer's; what is too fine to see here is only known by how rough it is
  vec2 g = vec2(0.);
  float steep = 0., va = .0012;
  for (int i = 0; i < 6; i++) {
    float k = WD[i].z, f = k * dot(WD[i].xy, q) - WD[i].w * uT, a = 1. - smoothstep(.2, .5, px * k / TAU);
    g += WD[i].xy * (k * WA[i].x * cos(f) * a);
    va += .5 * k * k * WA[i].x * WA[i].x * (1. - a * a);
    steep += WA[i].y * sin(f);
  }
  // cat's-paws: the wind roughens some stretches more than others
  float gust = texture(uFoam, q * .0062 + vec2(uT * .0011, 0.)).b, puff = mix(.62, 1.35, smoothstep(.3, .7, gust));
  vec4 s0 = texture(uWav, vec3(q / ${K(J[0])}, 0)), s1 = texture(uWav, vec3(q / ${K(J[1])}, 1)), s2 = texture(uWav, vec3(q / ${K(J[2])}, 2));
  // the scar of smoothed, bubbly water she leaves
  float zs = vP.y - 4.6, zb = vP.y + 5.3, ax = abs(vP.x), ww = .95 + max(zs, 0.) * .07;
  float scar = 0.;
  if (zs > -.6 && ax < ww * 2.7) {
    float stir = textureGrad(uFoam, q * .045, dx * .045, dy * .045).b * .6 + textureGrad(uFoam, q * .16 + .4, dx * .16, dy * .16).b * .4; // eddies fray its edges
    scar = (1. - smoothstep(ww * .3, ww * 1.55, ax + (stir - .5) * ww * 2.2 * smoothstep(0., 5., zs))) * (.55 + .9 * stir) * exp(-max(zs, 0.) / 45.) * uWake;
  }
  float fine = puff * (1. - scar * .7);
  g += s0.xy * puff + (s1.xy + s2.xy) * fine;
  va += max(s0.z - dot(s0.xy, s0.xy), 0.) * puff * puff + (max(s1.z - dot(s1.xy, s1.xy), 0.) + max(s2.z - dot(s2.xy, s2.xy), 0.)) * fine * fine;
  // her Kelvin wedge: waves fanning from the bow, steepest along its two arms, shorter ones across her track astern
  float u = ax - .36 * zb - .5, kph = (ax * .57 - zb * .82) * 6.2;
  float kenv = zb > 0. ? exp(-zb / 20.) * smoothstep(-3.5, -.3, u) * (1. - smoothstep(-.3, .7, u)) * uWake : 0.;
  float tenv = zs > 0. ? exp(-zs / 18.) * smoothstep(0., 2.5, zs) * (1. - smoothstep(.3, .95, ax / (.36 * zb + .5))) * uWake : 0.;
  g += vec2(sign(vP.x) * .57, -.82) * cos(kph) * kenv * .24 + vec2(0., cos(zs * 7.1)) * tenv * .15;
  // ripples
  vec2 mu = q / ${K(96)}, rel = abs(q - vec2(0., -7. - uTr)) / ${K(96)}, me = vec2(1. / float(textureSize(uMap, 0).x), 0.);
  vec4 m = vec4(0.);
  if (max(rel.x, rel.y) < .49) {
    m = textureLod(uMap, mu, 0.);
    g += vec2(textureLod(uMap, mu + me, 0.).x - m.x, textureLod(uMap, mu + me.yx, 0.).x - m.x) / (me.x * ${K(96)});
  }
  vec3 N = normalize(vec3(-g.x, 1., -g.y));
  float nv = dot(N, V);
  if (nv < .02) { N = normalize(N + V * (.02 - nv)); nv = max(dot(N, V), .02); }
  float lit = shadow(vW, vec3(0., 1., 0.));
  float cl = mix(.72, 1.08, smoothstep(.35, .62, texture(uFoam, q * .0021 + uT * .0004).b)); // thin cloud passing over the sun
  vec3 sun = SUNC * lit * cl, all = amb(vec3(0., 1., 0.));

  // ---- foam: how much there is, then which spots of it are white ----
  float caps = smoothstep(.42, 1., s0.w * (.62 + steep * 1.5) * puff);
  float cov = max(caps * .8, min(m.z, 1.15));
  cov = max(cov, scar * (.42 * exp(-max(zs, 0.) / 7.) + .2 * exp(-max(zs, 0.) / 22.)));
  float arm = zb > 0. ? (1. - smoothstep(0., .22 + zb * .05, abs(u + .2))) * exp(-zb / 6.) * smoothstep(-.1, .8, sin(kph)) * uWake : 0.;
  cov = max(cov, arm * .75);
  float sd = shore(vP);
  if (sd < 7.) {
    float fr = textureGrad(uFoam, q * .06, dx * .06, dy * .06).b, band = sin(sd * 1.7 + uT * 1.5 + fr * 7.) * .5 + .5;
    cov = max(cov, (1. - smoothstep(-.2, 5.5, sd)) * smoothstep(.55, .95, band * .6 + fr * .55) + (1. - smoothstep(0., 1.2, abs(sd - .1))) * .75);
  }
  float foam = 0., fd = 0., froth = 0.;
  vec2 fu = q * .118 + g * .006, fx = dx * .118, fy = dy * .118;
  if (cov > 0.) {
    vec3 f1 = textureGrad(uFoam, fu, fx, fy).rgb, f2 = textureGrad(uFoam, q.yx * .37 + .3 + g * .01, dx.yx * .37, dy.yx * .37).rgb;
    vec3 f3 = textureGrad(uFoam, q * .97 + g * .02, dx * .97, dy * .97).rgb;
    float ft = mix(mix(f1.r, f2.r, .42), f3.r, .22 * (1. - smoothstep(.02, .1, px)));
    float fl = 1. - min(cov, 1.1) * .94, sf = clamp(.2 + px * .8, .2, .6);
    foam = smoothstep(fl - .06, fl + sf, ft) * smoothstep(0., .12, cov);
    fd = mix(f1.g, f2.g, .5) * .75 + f3.g * .25; // its bubbles, heaped and hollow
    foam *= .55 + .45 * smoothstep(.2, .5, fd + cov * .25);
    froth = smoothstep(.0, .9, cov) * (.35 + .65 * f1.g); // bubbles under it
  }

  // ---- looking down into it ----
  vec3 w0 = place(uv);
  float deep0 = distance(uCam, w0) - dist;
  vec2 ru = uv - (g - vec2(0.)) * vec2(1., -1.) * vec2(1., uRes.x / uRes.y) * clamp(deep0, 0., 2.) * .55 / (dist + 2.);
  vec3 w1 = place(ru);
  if (distance(uCam, w1) < dist - .05 || w1.y > vW.y + .15) { ru = uv; w1 = w0; }
  float path = max(distance(w1, uCam) - dist, 0.);
  vec3 T = exp(-EXT * path);
  // the water's own colour, brighter through a thin crest with the sun behind it, paler and greener with bubbles in it
  float up = clamp((vW.y + .15) / .75, 0., 1.);
  float thru = pow(clamp(dot(V, -normalize(uSun + N * .55)), 0., 1.), 3.) * up;
  vec3 in_ = BODY * (all * .85 + sun * (.18 + .22 * max(dot(N, uSun), 0.)));
  in_ += vec3(.012, .16, .13) * SUNC * lit * (thru * 1.1 + up * up * .1);
  in_ += vec3(.05, .235, .225) * (all * .5 + sun * .16) * (froth * .85 + scar * .55);
  // the scent, spreading through it: colourless really, shown green
  float dye = m.w;
  if (dye > .003) {
    float dn = textureGrad(uFoam, q * .09 + g * .02 - uT * .003, dx * .09, dy * .09).b, dd = dye * (.55 + .9 * dn);
    in_ = mix(in_, vec3(.05, .95, .34) * (all * .42 + sun * .16 + .1), 1. - exp(-dd * 1.5));
    T *= exp(-dd * .8);
  }
  vec3 c = texture(uScene, ru).rgb * T + in_ * (1. - T * .92);

  // ---- what it mirrors ----
  float sg = sqrt(va), F = .02 + .98 * pow(1. - nv, 5. * exp(-2.69 * sg)) / (1. + 22.7 * pow(sg, 1.5));
  vec3 R = reflect(-V, normalize(N + vec3(0., va * 2.5, 0.)));
  R.y = abs(R.y);
  vec3 en = sky(normalize(R + vec3(0., sg * .28, 0.)), log2(max(sg * 900., 1.)));
  vec2 mv = uv + vec2(-g.x, g.y) * vec2(1., .8) * .16 * min(1., 24. / dist);
  vec4 rf = textureLod(uRefl, mv, clamp(log2(max(sg * 60., 1.)), 0., 4.));
  en = mix(en, rf.rgb / max(rf.a, .001), clamp(rf.a, 0., 1.));
  // the sun's glitter: how many of the little faces too small to see are turned just so
  vec3 H = normalize(V + uSun);
  vec2 z = H.xz / H.y + g;
  float v1 = max(va * .5, .0009), glit = exp(-dot(z, z) / (2. * v1)) / (TAU * v1) * (.02 + .98 * pow(1. - max(dot(V, H), 0.), 5.)) / (4. * pow(H.y, 4.) * max(nv, .12));
  vec3 spec = sun * 3.14159 * min(glit, 34.) * (1. - clamp(rf.a, 0., 1.)) * mix(1., .3, smoothstep(.35, .7, V.y));
  c = mix(c, en, F) + spec * (1. - foam);

  // foam stands a little proud of the water, lit on the side turned to the sun
  if (foam > .002) {
    vec2 fe = vec2(.0035, 0.);
    float f0 = textureGrad(uFoam, fu, fx, fy).g;
    vec2 fg = vec2(textureGrad(uFoam, fu + fe, fx, fy).g, textureGrad(uFoam, fu + fe.yx, fx, fy).g) - f0;
    vec3 fn = normalize(N + vec3(-fg.x, 0., -fg.y) * 2.4 * (1. - smoothstep(.08, .4, px)));
    vec3 fc = vec3(.72, .765, .785) * (amb(fn) * .74 + sun * (max(dot(fn, uSun), 0.) * .8 + .12)) * (.55 + .85 * fd);
    c = mix(c, fc, foam * .96);
  }

  // ---- the game's marks: thin rings of light on the water ----
  vec3 mark = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec4 l = uLure[i];
    if (l.z + l.w <= 0.) continue;
    vec2 d = vW.xz - l.xy;
    float r = length(d);
    if (r > 9.) continue;
    float a = (abs(dot(d, wx)) + abs(dot(d, wy))) / max(r, .01) * 1.2;
    float dash = smoothstep(.36, .42, abs(fract(atan(d.y, d.x) / TAU * 48. - uT * .35) - .5));
    mark += vec3(1., .62, .26) * l.z * (line(r, 7., .022, a) * 1.5 + line(r, 6.68, .014, a) * dash * .8 + step(r, 7.) * pow(r / 7., 6.) * .07);
    c += vec3(1., .62, .25) * l.w * (exp(-r * r * .9) * 1.1 + exp(-r * r * .16) * .16) * (.35 + .65 * foam + .5 * dye);
  }
  if (uAim.z + uAim.w > 0.) {
    vec2 d = vW.xz - uAim.xy;
    float r = length(d), a = (abs(dot(d, wx)) + abs(dot(d, wy))) / max(r, .01) * 1.2, gap = smoothstep(.1, .14, abs(fract(atan(d.y, d.x) / 1.570796 + .5) - .5));
    mark += vec3(1., .97, .9) * uAim.z * 1.9 * max(line(r, .78, .026, a) * gap, 1. - smoothstep(.06, .1, r));
    mark += vec3(1., .72, .4) * uAim.w * (line(r, 7., .02, a) * 1.3 + step(r, 7.) * pow(r / 7., 6.) * .05);
  }
  for (int i = 0; i < 8; i++) {
    vec4 b = uBad[i];
    if (b.z <= 0.) continue;
    vec2 d = vW.xz - b.xy;
    float r = length(d);
    if (r < 7.) mark += vec3(1., .09, .045) * b.z * (line(r, 3.6, .035, (abs(dot(d, wx)) + abs(dot(d, wy))) / max(r, .01) * 1.2) * 2.6 + exp(-pow((r - 3.6) / .5, 2.)) * (.32 + .24 * sin(uT * 9.)));
  }
  c = air(c, vW) + mark;
  o = vec4(min(c, 60.), 1.);
  if (uHeat == 0.) return;
  float k = irAir(mix(.22, .07, F) + foam * .07 + scar * .1, vW);
  // what is warm under it still shows through a little
  k = mix(k, k + .25 * dot(texture(uScene, ru).rgb, vec3(.33)), exp(-path * 1.6) * (1. - F) * uHeat);
  o = vec4(min(mix(c, ir(k) + mark * .5, uHeat), 60.), 1.);
}`,ab=`
in vec2 vP;
uniform mat4 uInv;
out vec4 o;
void main() {
  vec4 q = uInv * vec4(vP, 1., 1.);
  vec3 d = normalize(q.xyz / q.w - uCam);
  o = vec4(min(sky(d, 0.), 60.), 1.);
  if (uHeat == 0.) return;
  float k = .02 + .1 * exp(-max(d.y, 0.) * 6.) + smoothstep(.9985, .9995, dot(d, uSun)) * .9;
  o = vec4(mix(o.rgb, ir(k), uHeat), 1.);
}`,ac=`
layout(location=0) in vec4 aA; // where, how big
layout(location=1) in vec4 aB; // the way it flies, how thick
layout(location=2) in vec2 aC; // what (0 to .45 drops, from thrown to falling; 1 mist, 2 smoke), a seed
uniform mat4 uVP;
uniform vec3 uRt, uUp;
out vec2 vQ;
out vec3 vW;
flat out vec3 vC;
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vQ = c;
  vec2 v = vec2(dot(aB.xyz, uRt), dot(aB.xyz, uUp));
  float l = length(v), st = aC.x < .5 ? 1. + min(l * .13, 1.4) : 1.;
  vec2 y = l > .01 && aC.x < .5 ? v / l : vec2(sin(aC.y * 7.), cos(aC.y * 7.)), x = vec2(y.y, -y.x);
  c = x * c.x / sqrt(st) + y * c.y * st;
  vW = aA.xyz + (uRt * c.x + uUp * c.y) * aA.w;
  vC = vec3(aB.w, aC);
  gl_Position = uVP * vec4(vW, 1.);
}`,ad=`
in vec2 vQ;
in vec3 vW;
flat in vec3 vC;
out vec4 o;
// round drops of every size, n across, strung out along their flight
float drops(vec2 q, float n) {
  vec2 g = q * n + vC.z * 31., i = floor(g);
  float h = hash(i), s = .06 + .36 * h * h, w = fwidth(g.x);
  return smoothstep(s + w * .5, s * .5 - w * .5, length((fract(g) - .5 - (vec2(hash(i + 3.1), hash(i + 7.7)) - .5) * (1. - 2. * s)) * vec2(1., .6)));
}
void main() {
  float r = length(vQ), a, k = .22;
  if (r > 1.) discard;
  vec3 V = normalize(uCam - vW), c;
  vec2 n = texture(uFoam, vQ * (vC.y < .5 ? .1 : .055) + vC.z * 1.7 + (vC.y > 1.5 ? vec2(0., -uT * .012) : vec2(0.))).rb;
  float mu = dot(-V, uSun), hg = .25 + 1.9 * pow(max(mu * .5 + .5, 0.), 9.); // it scatters the light onward
  if (vC.y < .5) {
    // thrown up as a torn sheet, it breaks into strings, then into drops
    float age = vC.y / .45, sheet = texture(uFoam, vQ * vec2(.2, .12) + vC.z * 5.3).r * .55 + n.x * .45;
    float d = smoothstep(.42, .8, sheet + .3 - r * .5 - age * 1.1) * .8;
    d = max(d, max(drops(vQ, 3.5) * step(hash(vec2(vC.z, 2.)), .8), drops(vQ * 1.07 + .3, 7.)) * smoothstep(1., .55, r));
    a = d * (1. - r * r) * .95;
    c = vec3(.86, .92, .95) * (amb(vec3(0., 1., 0.)) * .62 + SUNC * (.24 + .3 * hg));
  } else if (vC.y < 1.5) {
    vec2 n2 = texture(uFoam, vQ * .19 + vC.z * 3.1 + uT * .01).gb;
    a = smoothstep(1., .1, r) * smoothstep(.3, .95, n.y * .8 + n2.x * .45 + n2.y * .3 - r * .35) * .62;
    c = vec3(.88, .93, .96) * (amb(vec3(0., .8, 0.)) * .6 + SUNC * (.2 + .26 * hg));
  } else {
    a = smoothstep(1., 0., r) * smoothstep(.25, .8, n.y + (1. - r) * .3) * .5;
    c = vec3(.3, .29, .285) * (amb(vec3(0., .8, 0.)) + SUNC * .4 * hg);
    k = .26 + .6 * vC.x * vC.x;
  }
  a *= vC.x * smoothstep(-.12, .1, vW.y - seaH(vW.xz));
  c = air(c, vW);
  if (uHeat > 0.) c = mix(c, ir(k), uHeat);
  o = vec4(c * a, a);
}`,ae=`#version 300 es
precision highp float;
in vec2 vP;
uniform sampler2D uA;
out vec4 o;
void main() { vec3 e = texture(uA, vP * .5 + .5).rgb; e *= e; o = vec4(min(e / max(1. - e, .012), 60.), 1.); }`,af=`
in vec2 vP;
uniform sampler2D uDepth;
uniform mat4 uInv;
uniform float uF; // the lens
out vec4 o;
vec3 at(vec2 uv) { vec4 p = uInv * vec4(vec3(uv, texture(uDepth, uv).r) * 2. - 1., 1.); return p.xyz / p.w; }
void main() {
  vec2 uv = vP * .5 + .5, e = 1. / vec2(textureSize(uDepth, 0));
  if (texture(uDepth, uv).r > .99999) { o = vec4(1.); return; }
  vec3 p = at(uv), dx = at(uv + vec2(e.x, 0.)) - p, dx2 = p - at(uv - vec2(e.x, 0.)), dy = at(uv + vec2(0., e.y)) - p, dy2 = p - at(uv - vec2(0., e.y));
  if (dot(dx2, dx2) < dot(dx, dx)) dx = dx2;
  if (dot(dy2, dy2) < dot(dy, dy)) dy = dy2;
  vec3 n = normalize(cross(dx, dy));
  float dist = distance(p, uCam), R = .75, rad = min(R * uF / dist, .16), occ = 0., a = dither() * TAU;
  for (int i = 0; i < 12; i++) {
    float th = float(i) * 2.39996 + a, l = sqrt((float(i) + .5) / 12.) * rad;
    vec3 v = at(uv + vec2(cos(th) * e.x / e.y, sin(th)) * l) - p;
    float d2 = dot(v, v);
    occ += max(dot(v, n) - .012 * (1. + dist * .05), 0.) / (d2 + .012) * smoothstep(R * R * 2.4, 0., d2) * sqrt(d2 + .01);
  }
  o = vec4(clamp(1. - occ / 12. * 2.1, 0., 1.));
}`,ag=`
in vec2 vP;
uniform sampler2D uA, uDepth;
out vec4 o;
float ln(vec2 u) { return 1. / (1.0002 - texture(uDepth, u).r); }
void main() {
  vec2 uv = vP * .5 + .5, e = 1. / vec2(textureSize(uA, 0));
  float s = 0., w = 0., z = ln(uv);
  for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) {
    vec2 u = uv + (vec2(x, y) - .5) * e;
    float k = 1. / (.02 + abs(ln(u) / z - 1.));
    s += texture(uA, u).r * k; w += k;
  }
  float a = s / w;
  o = vec4(mix(vec3(a), vec3(1.), .12 + .1 * a) , 1.); // sunlight still gets into a corner
}`,ah=`
in vec2 vP;
uniform sampler2D uA;
uniform int uK;
out vec4 o;
vec3 s(vec2 u) { return min(texture(uA, u).rgb, 24.); }
void main() {
  vec2 u = vP * .5 + .5, e = 1. / vec2(textureSize(uA, 0));
  vec3 a = s(u) * .125 + (s(u + e * vec2(-2, 0)) + s(u + e * vec2(2, 0)) + s(u + e * vec2(0, 2)) + s(u + e * vec2(0, -2))) * .0625
    + (s(u + e * vec2(-2, -2)) + s(u + e * vec2(2, -2)) + s(u + e * vec2(-2, 2)) + s(u + e * vec2(2, 2))) * .03125
    + (s(u + e * vec2(-1, -1)) + s(u + e * vec2(1, -1)) + s(u + e * vec2(-1, 1)) + s(u + e * vec2(1, 1))) * .125;
  if (uK == 0) a /= 1. + max(a.r, max(a.g, a.b)) * .06; // one bright speck doesn't flash the whole picture
  o = vec4(a, 1.);
}`,ai=`
in vec2 vP;
uniform sampler2D uA;
out vec4 o;
void main() {
  vec2 u = vP * .5 + .5, e = 1. / vec2(textureSize(uA, 0));
  vec3 a = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += texture(uA, u + vec2(x, y) * e).rgb * float((2 - abs(x)) * (2 - abs(y)));
  o = vec4(a / 16., 1.);
}`,aj=`
in vec2 vP;
uniform sampler2D uA, uDepth;
uniform vec3 uAt; // the sun on the screen, and how much of it is in view
out vec4 o;
void main() {
  vec2 u = vP * .5 + .5, d = (uAt.xy - u) / 28.;
  vec3 s = vec3(0.);
  float w = 1.;
  u += d * dither();
  for (int i = 0; i < 28; i++) {
    s += min(texture(uA, u).rgb, 7.) * step(.9999, texture(uDepth, u).r) * w;
    w *= .955; u += d;
  }
  o = vec4(s / 28. * uAt.z, 1.);
}`,ak=`
in vec2 vP;
uniform sampler2D uA, uB, uRay;
uniform vec4 uGo; // rays or none, exposure, width over height
out vec4 o;
// film's own curve (a fit of the ACES one): highlights roll off and lose their colour, blacks hold
vec3 film(vec3 c) {
  c = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * c;
  c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .432951) + .238081);
  return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c, 0., 1.);
}
void main() {
  vec2 u = vP * .5 + .5;
  vec3 c = texture(uA, u).rgb, raw = c;
  c = mix(c, texture(uB, u).rgb, .055);
  if (uGo.x > .5) c += texture(uRay, u).rgb * vec3(1., .82, .6) * .22;
  vec2 v = vP * vec2(uGo.z, 1.) / length(vec2(uGo.z, 1.));
  c *= uGo.y * (1. - dot(v, v) * .3);
  // the grade: shadows a touch toward teal, highlights warm, colours a little richer
  float l = dot(c, vec3(.2126, .7152, .0722));
  c = max(mix(vec3(l), c, 1.15), 0.);
  c *= mix(vec3(.95, 1.01, 1.05), vec3(1.035, 1., .955), smoothstep(.02, .8, l));
  c = pow(film(c), vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .42);
  c = mix(c, raw, uHeat);
  c += (hash(gl_FragCoord.xy + fract(uT) * 61.) - .5) * .018 * (1. - uHeat);
  o = vec4(c, 1.);
}`,al={uSh0:0,uSh1:1,uSky:2,uFoam:3,uWav:4,uDis:5,uMap:6,uRefl:7,uScene:8,uDepth:9,uCol:10,uNor:11,uOrm:12,uA:13,uB:14,uPrev:15,uRay:15,uNoise:16},am=/intel(?!.*\barc\b)|radeon(\(tm\))? (r\d )?graphics|vega \d+ (mobile )?graphics|radeon (hd|r[2-7])\b|geforce (gt|mx) ?\d|mali|adreno|powervr|videocore|tegra|swiftshader|basic render|llvmpipe/i,an=(a,b=.3,c=0,d=0)=>({c:[(a>>16&255)/255,(a>>8&255)/255,(255&a)/255].map(a=>a**2.2),gloss:b+10*d,glow:c}),ao={glass:an(1713198,.95,0,4),steel:an(5923176,.4),dark:an(2237995,.35),yellow:an(0xe2b01f,.4,0,3),lamp:an(0xfff0a0,.6,1),portLamp:an(16724e3,.5,1),ground:an(8421504,-1),leaves:an(8421504,-2),stone:an(8421504,-3),needles:an(8421504,-4),bark:an(3812642,.05),concrete:an(9407620,.12,0,7),slime:an(2765606,.5),stain:an(5592394,.15,0,7),joint:an(4013112,.1),mark:an(0xd8d6cc,.15,0,7),asphalt:an(4737355,.1,0,7),galv:an(0x9aa0a2,.45),bollard:an(2895408,.3,0,7),rubber:an(1776670,.2),crane:an(0xb0352a,.4,0,7),craneDark:an(7219746,.35,0,7),grate:an(5265244,.3),post:an(3815992,.3,0,7),tractor:an(0xd9a521,.35,0,7),wood:an(0x9a7a50,.08,0,7),wrap:an(0xc8ccd0,.6),drum:an(2972295,.4,0,7),skip:an(3107391,.3,0,7),navy2:an(2765120,.2),hivis:an(0xff8a1c,.3),reflect:an(0xe8eadc,.6),skin2:an(0xc99a7a,.3),helmet:an(0xf2f2ee,.5),cab:an(0xe4e6e2,.4,0,7),shed:an(8360844,.3,0,7),shedRoof:an(5857382,.3,0,7),skylight:an(12109e3,.7),shedDoor:an(5134944,.35,0,7),slate:an(4080458,.25,0,7),ridge:an(5588799,.2),tower:an(0xe9ebe6,.35,0,7),sill:an(0xd8d4c8,.2),sign:an(0xf2efe6,.3)},ap=a=>Math.min(1,Math.max(0,a)),aq=(a,b,c)=>{let d=ap((c-a)/(b-a));return d*d*(3-2*d)};class ar{p=[];m=[];g=[];groups=0;smooth=0;vcol=[];tint=null;nrm=[];to=null;soft(a){this.smooth=++this.groups,a(),this.smooth=0}paint(a,b){this.tint=a,b(),this.tint=null}put(a,b,c,d,e,f=1){let[g,h]=[Math.cos(d)*f,Math.sin(d)*f];this.to=d=>[a+d[0]*g+d[2]*h,b+d[1]*f,c-d[0]*h+d[2]*g],e(),this.to=null}at(a){return this.to?this.to(a):a}tri(a,b,c,d,e,f){this.vcol.push(e??(this.tint?[...this.tint(a),...this.tint(b),...this.tint(c)]:null)),this.to&&([a,b,c]=[this.to(a),this.to(b),this.to(c)]),this.p.push(...a,...b,...c),this.m.push(d),this.g.push(this.smooth),this.nrm.push(f??null)}clump(a,b,c,d,e,f,g){let h=A(C(b,Math.abs(b[1])>.9?[1,0,0]:[0,1,0])),i=C(b,h),j=Array.from({length:6},(b,d)=>{let e=c*(d%2?1.2:.62),[f,g]=[Math.cos(1.0472*d)*e,Math.sin(1.0472*d)*e];return[a[0]+h[0]*f+i[0]*g,a[1]+h[1]*f+i[1]*g,a[2]+h[2]*f+i[2]*g]}),k=a=>A(B(a,d));for(let b=0;b<6;b++){let[c,d]=[j[b],j[(b+1)%6]];this.tri(a,c,d,e,[f,g,1,f,g,0,f,g,0],[...k(a),...k(c),...k(d)])}}quad(a,b,c,d,e){this.tri(a,b,c,e),this.tri(a,c,d,e)}loft(a,b,c=!1){for(let d=0;d<a.length-1;d++){let e=a[d].length;for(let f=0;f<(c?e-1:e);f++){let c=(f+1)%e,[g,h,i,j]=[a[d][f],a[d][c],a[d+1][c],a[d+1][f]];this.quad(g,h,i,j,b(d,f,[(g[0]+i[0])/2,(g[1]+i[1])/2,(g[2]+i[2])/2]))}}}box(a,b,c,d,e,f,g){let h=g=>[1&g?b:a,2&g?d:c,4&g?f:e];for(let a of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])this.quad(h(a[0]),h(a[1]),h(a[2]),h(a[3]),g)}beam(a,b,c,d){let e=A(B(b,a)),f=A(Math.abs(e[1])>.9?C(e,[1,0,0]):C(e,[0,1,0])),g=C(e,f),h=(a,b)=>{let[d,e]=[[1,1],[-1,1],[-1,-1],[1,-1]][b];return[a[0]+(f[0]*d+g[0]*e)*c,a[1]+(f[1]*d+g[1]*e)*c,a[2]+(f[2]*d+g[2]*e)*c]};for(let c=0;c<4;c++)this.quad(h(a,c),h(a,(c+1)%4),h(b,(c+1)%4),h(b,c),d)}rail(a,b,c,d=!1){let e=[],f=d?a.length:a.length-1;for(let b=0;b<f;b++){let[c,d]=[a[b],a[(b+1)%a.length]],f=Math.max(1,Math.round(Math.hypot(d[0]-c[0],d[2]-c[2])/.45));for(let a=0;a<f;a++)e.push([c[0]+(d[0]-c[0])*a/f,c[1]+(d[1]-c[1])*a/f,c[2]+(d[2]-c[2])*a/f])}d||e.push(a[a.length-1]);let g=(a,b)=>[a[0],a[1]+b,a[2]];for(let a of e)this.beam(a,g(a,b),.013,c);let h=d?[...e,e[0]]:e;for(let a=0;a<h.length-1;a++)this.beam(g(h[a],b),g(h[a+1],b),.016,c),this.beam(g(h[a],.5*b),g(h[a+1],.5*b),.009,c)}tube(a,b,c,d,e=8){let f=A(B(b,a)),g=A(Math.abs(f[1])>.9?C(f,[1,0,0]):C(f,[0,1,0])),h=C(f,g),i=a=>Array.from({length:e},(b,d)=>{let[f,i]=[Math.cos(d/e*Math.PI*2)*c,Math.sin(d/e*Math.PI*2)*c];return[a[0]+g[0]*f+h[0]*i,a[1]+g[1]*f+h[1]*i,a[2]+g[2]*f+h[2]*i]}),[j,k]=[i(a),i(b)];this.soft(()=>this.loft([j,k],()=>d));for(let a=1;a<e-1;a++)this.tri(j[0],j[a+1],j[a],d),this.tri(k[0],k[a],k[a+1],d)}drum(a,b,c,d,e,f,g,h=14,i=0){let j=f=>Array.from({length:h},(g,j)=>[a+Math.cos(j/h*Math.PI*2)*c,f,b+Math.sin(j/h*Math.PI*2)*d+(f-e)*i]),[k,l]=[j(e),j(f)];this.soft(()=>this.loft([k,l],()=>g));for(let a=1;a<h-1;a++)this.tri(l[0],l[a],l[a+1],g)}sphere(a,b,c,d=10){let e=Array.from({length:d/2+1},(c,e)=>{let f=e/(d/2)*Math.PI;return Array.from({length:d},(c,e)=>{let g=e/d*Math.PI*2;return[a[0]+Math.sin(f)*Math.cos(g)*b,a[1]+Math.cos(f)*b,a[2]+Math.sin(f)*Math.sin(g)*b]})});this.soft(()=>this.loft(e,()=>c))}blob(a,b,c,d,e,f=9,g=4,h=.18,i=!0){let j=Array.from({length:g+1},(d,i)=>{let j=i/g*Math.PI,k=0===i||i===g;return Array.from({length:f},(d,g)=>{let i=g/f*Math.PI*2,l=k?1:1+(e()-.5)*2*h;return[a[0]+Math.sin(j)*Math.cos(i)*b*l,a[1]+Math.cos(j)*c*(k?1:1+(e()-.5)*h),a[2]+Math.sin(j)*Math.sin(i)*b*l]})});i?this.soft(()=>this.loft(j,()=>d)):this.loft(j,()=>d)}cone(a,b,c,d,e,f=7){let g=6*e(),h=(b,c)=>Array.from({length:f},(d,h)=>{let i=h/f*Math.PI*2+g,j=c*(.8+.4*e());return[a[0]+Math.cos(i)*j,b,a[2]+Math.sin(i)*j]});this.soft(()=>this.loft([h(a[1]+c,.04*b),h(a[1]+.45*c,.62*b),h(a[1],b),h(a[1]-.08*c,.5*b)],()=>d))}build(){let{p:a,m:b,g:c,vcol:d,nrm:e}=this,f=3*b.length,g=new Float32Array(11*f),h=new Float64Array(3*f),i=new Int32Array(f),j=new Map,k=0;for(let b=0;b<f;b++){let d=b/3|0,e=9*d;c[d]!==k&&(k=c[d],j.clear());let f=e/3;if(k){let c=((Math.round(1e3*a[3*b])+131072)*262144+Math.round(1e3*a[3*b+2])+131072)*131072+Math.round(1e3*a[3*b+1])+65536;(f=j.get(c)??b)===b&&j.set(c,b)}i[b]=f;let g=a[e+3]-a[e],l=a[e+4]-a[e+1],m=a[e+5]-a[e+2],n=a[e+6]-a[e],o=a[e+7]-a[e+1],p=a[e+8]-a[e+2];h[3*f]+=l*p-m*o,h[3*f+1]+=m*n-g*p,h[3*f+2]+=g*o-l*n}for(let c=0,j=0;c<f;c++,j+=11){let f=c/3|0,k=c%3,l=3*i[c],m=d[f],n=e[f],o=Math.hypot(h[l],h[l+1],h[l+2])||1;for(let d=0;d<3;d++)g[j+d]=a[3*c+d],g[j+3+d]=n?n[3*k+d]:h[l+d]/o,g[j+6+d]=m?m[3*k+d]:b[f].c[d];g[j+9]=b[f].glow??0,g[j+10]=b[f].gloss??.3}return g}}let as=[11,23,37].map(a=>{let b=a,c=()=>(b=16807*b%0x7fffffff)/0x7fffffff,d=[2,3,5].map((a,b)=>[a,[.15,.08,.035][b]*(.7+.6*c()),6.283*c()]),e=6.283*c();return{seed:a,H:3+1.6*c(),cliff:e,beach:e+Math.PI*(.75+.5*c()),h:d}}),at=(a,b)=>8*(1+a.h.reduce((a,[c,d,e])=>a+d*Math.sin(c*b+e),0)),au=(a,b,c)=>{let d=43758.5453*Math.sin(127.1*a+311.7*b+74.7*c);return d-Math.floor(d)},av=(a,b,c,d=0)=>{let e=Math.floor(a),f=Math.floor(b),g=a-e,h=b-f;d&&(e=(e%d+d)%d);let i=d?(e+1)%d:e+1,j=g*g*(3-2*g),k=h*h*(3-2*h),l=au(e,f,c),m=au(i,f,c),n=au(e,f+1,c);return l+(m-l)*j+(n-l)*k+(l-m-n+au(i,f+1,c))*j*k},aw=(a,b,c)=>{let d=0;for(let e=0,f=.5;e<5;e++,a*=2.03,b*=2.03,f*=.5)d+=f*av(a,b,c+7*e);return d},ax=(a,b)=>aq(.55,.85,Math.cos(b-a.beach)),ay=(a,b,c)=>{let d=Math.atan2(c,b),e=Math.hypot(b,c)/at(a,d);if(e>=1)return-Math.min(3.5,(e-1)*8*.5);let f=aw(.15*b,.15*c,a.seed),g=1-Math.abs(2*av(.2*b,.2*c,a.seed+50)-1),h=a.H*aq(1,0,e)**1.3*(.6+.8*f)+.3*a.H*g*aq(.95,.35,e)+(aw(.7*b,.7*c,a.seed+70)-.5)*.4*aq(1,.75,e),i=(1-ax(a,d))*(.55+.9*av((d/6.2832+.5)*14,.5,a.seed+11,14)+(.75*a.H*(.75+.5*f)-1)*aq(.15,.75,Math.cos(d-a.cliff)))*aq(1,.93,e),j=(1-Math.abs(2*av((d/6.2832+.5)*16,2.4*e+1.5*f,a.seed+30,16)-1))**4*aq(.15,.45,e)*aq(.98,.7,e);return h+Math.max(0,i-h)+(1-e)*.6-.08*a.H*j};function az(a,b,c,d,e,f,g){let h=g();if(f){let f=1.4+2.2*g(),i=(g()-.5)*.22,j=(g()-.5)*.22;a.tube([b,d-.1,c],[b+i*f,d+.95*f,c+j*f],.03+.01*f,ao.bark,5);let k=.1+.12*g();a.paint(()=>[.22,h,1],()=>a.cone([b+i*f*.4,d+f*(k+.05),c+j*f*.4],.5*e,.7*f,ao.needles,g,6)),a.paint(()=>[.8,h,.8],()=>a.cone([b+i*f*.8,d+.8*f,c+j*f*.8],.05+.1*e,.25*f,ao.needles,g,5));let l=8+Math.round(f);for(let m=0;m<=l;m++){let n=m/l,o=k+(.97-k)*n**.8,[p,q]=[b+i*f*o,c+j*f*o],r=.05+e*(1-n)**.8*(.8+.45*g()),s=3+Math.round(3*(1-n)),t=6*g();for(let b=0;b<s;b++){let c=t+(b+.5*g())/s*6.2832,e=r*(.75+.5*g()),[i,j]=[Math.cos(c),Math.sin(c)];a.clump([p+i*e*.6,d+f*o-.25*e,q+j*e*.6],A([.8*i,.6,.8*j]),.62*e+.05,[p,d+f*o-.9*r,q],ao.needles,.5+.5*n,h)}}return}for(let f=0,i=1+Math.floor(3*g());f<i;f++){let i=e*(f?.72:1),j=i*(.85+.35*g()),k=[b+(f?(g()-.5)*e*1.5:0),d+.45*e+j+(f?(g()-.3)*e*.6:0),c+(f?(g()-.5)*e*1.5:0)];a.tube([b,d-.1,c],[k[0],k[1]-.4*j,k[2]],.025+.05*e,ao.bark,5),a.paint(()=>[.26,h,1],()=>a.blob(k,.72*i,.72*j,ao.leaves,g,6,3,.2));for(let b=0;b<20;b++){let c=1-.086*(b+.5),[d,e]=[Math.sqrt(1-c*c),2.4*b+6*h],f=[Math.cos(e)*d,c,Math.sin(e)*d],l=.78+.24*g();a.clump([k[0]+f[0]*i*l,k[1]+c*j*l,k[2]+f[2]*i*l],A([f[0]+(g()-.5)*.7,c+(g()-.3)*.7,f[2]+(g()-.5)*.7]),i*(.42+.14*g()),[k[0],k[1]-.3*j,k[2]],ao.leaves,.62+.38*aq(-.7,.6,c),h)}}}let aA=`
const vec4 IH[3] = vec4[3](${as.map(a=>`vec4(${[a.h[0][1],a.h[0][2],a.h[1][1],a.h[1][2]].map(a=>a.toFixed(4)).join(", ")})`).join(", ")});
const vec2 IH5[3] = vec2[3](${as.map(a=>`vec2(${a.h[2][1].toFixed(4)}, ${a.h[2][2].toFixed(4)})`).join(", ")});
// metres from the nearest island's shore (below 0 on land)
float shore(vec2 w) {
  float sd = 1e4;
  for (int i = 0; i < 4; i++) {
    vec2 r = w - uIs[i].xy;
    float s = uIs[i].z, y = uIs[i].w;
    if (dot(r, r) > 900. * s * s) continue;
    vec2 b = vec2(cos(y) * r.x - sin(y) * r.y, sin(y) * r.x + cos(y) * r.y) / s;
    int k = int(y + .5);
    float th = atan(b.y, b.x);
    float R = 8.0 * (1. + IH[k].x * sin(2. * th + IH[k].y) + IH[k].z * sin(3. * th + IH[k].w) + IH5[k].x * sin(5. * th + IH5[k].y));
    sd = min(sd, (length(b) - R) * s);
  }
  return sd;
}
`,aB=[-.75,1.05,3.11],aC={sea:-3,land:-7.4,top:7.6,park:-5.6,z:aB[2]},aD=a=>an(a,.12,0,9),aE={open:an(0xffffff,.3,0,10),walls:[0xdedad0,0xdad5c8,0xd6cbb0,0xbd9d68,0xb58a7a,9414066,0x9da690,8734782,6586494,5003880,0xc6a49c,0xb6b5ae].map(aD),white:aD(0xe8e5dc),stone:an(0xa89e8a,.1,0,6),rough:an(8222572,.1,0,6),slates:[5002076,5725023,4212559].map(a=>an(a,.4,0,5)),clays:[8278850,7359036,8805962].map(a=>an(a,.1,0,5)),setts:an(6775644,.15,0,6),flags:an(9670275,.12,0,6),coping:an(0xa9a498,.12,0,7),iron:an(2372666,.4),gutter:an(3356730,.4),board:an(0xe4e1d6,.3),pot:an(0xa2694a,.15),tar:an(3814704,.2,0,7),lead:an(6976118,.45,0,7),fronts:[2047314,8005152,2379834,2500138,9068318,4861002].map(a=>an(a,.4)),canvas:[0xb8433a,3104644,3107666,0xc78a2e].map(a=>an(a,.05)),pale:an(0xe9e4d6,.05),cars:[0xa9b0b4,2830132,9187114,3494766,0xd9d8d2,4938314,7170658].map(a=>an(a,.85)),wear:[3229276,8010548,0xc9b48a,5003848,9080724,0xb0563c,0xe0ddd2].map(a=>an(a,.1)),net:an(3107416,.05),buoy:an(0xe2622a,.4)},aF=[],aG=a=>{let b=Math.max(0,-20-a,a-24);return[b,-2.2-.6*b-b*b*.09]},aH=[[-20.7,2,-28,32],[-27.6,4.6,-30.5,34.5],[-34.4,7.2,-31.5,35.5],[-41,9.8,-31.5,35.5],[-47.6,12.2,-30,33]],aI=(a,b)=>aH[a][0]-Math.min(1,.5*a)*(1.1*Math.sin(.07*b+.4)+.5*Math.sin(.17*b+2)),aJ=(a,b)=>aH[a][1]*(a?1+.06*Math.sin(.06*b+1+.35*a):1),aK=[[-17.5,1.5,22],[-11,12,28.5],[-22,-3.5,19],[-8,14]],aL=(a,b)=>{let[c,d]=aG(b),e=d-a,f=1;if(a<aI(0,b)){let c=aH.length-1;for(;a>aI(c,b);)c--;let[d,e]=[aI(c,b),aJ(c,b)];f=c<aH.length-1?e+(aJ(c+1,b)-.9-e)*aq(4.2-.3,d-aI(c+1,b),d-a):e+5.5*aq(4.2,17,d-a)*(.55+.9*aw(.05*a,.05*b,5))}let g=1+14*aq(-20,-56,a)*(.6+.8*aw(.035*a,.045*b,5))+2.5*(aw(.12*a,.12*b,9)-.5)*aq(-22,-40,a),h=(g+(f-g)*aq(-37,-32,b)*aq(42,36,b))*aq(-92,-72,a);if(!c)return e>=0?h-.02:Math.max(-4,-.8+.6*e);let i=-.8+1.7*aq(-2.5,4.5,e)+.5*Math.min(0,e+2.5);return Math.max(-4,i+(h-.02-i)*aq(4,5.5+.5*h,e))},aM=(a,b)=>Math.hypot(aL(a+.4,b)-aL(a-.4,b),aL(a,b+.4)-aL(a,b-.4))/.8,aN=(a,b,c,d=[])=>{let e=Math.ceil((b-a)/c);return[...Array.from({length:e+1},(c,d)=>a+(b-a)*d/e),...d.filter(c=>c>a&&c<b)].sort((a,b)=>a-b)};function aO(a,b,c,d,e,f,g,h){let i=a=>[[c,a,d],[c,a,e],[b,a,e],[b,a,d]];a.paint(a=>{let b=(.6+.4*aq(f,f+.32,a[1]))*(1-.25*aq(g-.22,g,a[1]));return[h.c[0]*b,h.c[1]*b,h.c[2]*b]},()=>a.loft([f,f+.12,f+.32,g-.22,g].map(i),()=>h))}function aP(a,b,c,d,e,f,g,h,i){let j=h+.05+.9*i,k=(a,h)=>b?[c+(a-.5)*f,d+h*g,e+.012*b]:[c+.012,d+h*g,e+(a-.5)*f];if(a.tri(k(0,0),k(1,0),k(1,1),aE.open,[0,0,j,1,0,j,1,1,j]),a.tri(k(0,0),k(1,1),k(0,1),aE.open,[0,0,j,1,1,j,0,1,j]),h)return;let l=f/2+.02;b?a.box(c-l,c+l,d-.03,d+.01,e,e+.05*b,ao.sill):a.box(c,c+.05,d-.03,d+.01,e-l,e+l,ao.sill)}function aQ(a,b,c,d,e,f,g,h,i,j=!0,k=[!0,!0]){let l=(a,b,c)=>j?[a,c,b]:[b,c,a],[m,n,o,p]=j?[b,c,d,e]:[d,e,b,c],q=(m+n)/2,r=f-.1*g/(q-m),s=[o-.07*!!k[0],p+.07*!!k[1]];for(let b of[m-.1,n+.1])a.quad(l(b,s[0],r),l(q,s[0],f+g),l(q,s[1],f+g),l(b,s[1],r),i),a.quad(l(b,s[0],r+.005),l(b,s[1],r+.005),l(b,s[1],r-.06),l(b,s[0],r-.06),aE.gutter),s.forEach((c,d)=>k[d]&&a.quad(l(b,c,r+.005),l(q,c,f+g+.005),l(q,c,f+g-.09),l(b,c,r-.07),aE.board));for(let b of[o,p])a.tri(l(m,b,f-.01),l(n,b,f-.01),l(q,b,f+g-.01),h);let[t,u]=[l(q-.04,s[0],f+g-.02),l(q+.04,s[1],f+g+.035)];a.box(t[0],u[0],t[1],u[1],t[2],u[2],ao.ridge)}function aR(a,b,c,d,e,f,g){let h=.07+.05*f;a.box(b-h,b+h,d,e,c-.09,c+.09,g),a.box(b-h-.025,b+h+.025,e-.06,e,c-.115,c+.115,aE.coping),f>2&&aF.push(a.at([b,e+.13,c]));for(let d=0;d<f;d++)a.drum(b+(d-(f-1)/2)*.105,c,.034,.034,e,e+.13,aE.pot,6)}function aS(a,b,{x:c,y:d,z:e,yaw:f,w:g,d:h,fl:i,wall:j,tile:k,free:l,shop:m,across:n}){let o=.78+.12*b(),p=.12+i*o,[q,r]=[-g/2,g/2],s=n?g*(.38+.1*b()):h*(.3+.08*b());a.put(c,d,e,f,()=>{a.box(-h-.015,.02,-1.3,.1,q-.02*!!l[0],r+.02*!!l[1],aE.rough),aO(a,-h,0,q,r,.1,p,j),aQ(a,-h,0,q,r,p,s,j,k,!n,l);let c=Math.max(2,Math.round(g/.56)),d=Math.floor(b()*c),e=a=>q+(a+.5)*g/c,f=!m&&i>1&&g>1.35&&.35>b()?(d+1)%c:-1;for(let g=+!!m;g<i;g++)for(let h=0;h<c;h++)(g||h!==d)&&!(h===f&&g<2)&&aP(a,0,0,.12+g*o+.22,e(h),.33,g===i-1&&i>2?.42:.52,0,b());if(m){aP(a,0,0,.06,0,.92*g,.66,2,b());let c=aE.fronts[Math.floor(b()*aE.fronts.length)];if(a.box(0,.06,.72,.86,-(.47*g),.47*g,c),a.box(0,.085,.86,.885,-(.48*g),.48*g,c),.55>b()){let c=aE.canvas[Math.floor(b()*aE.canvas.length)],d=Math.round(g/.13);for(let b=0;b<d;b++){let[e,f]=[(b/d-.5)*g*.9,((b+1)/d-.5)*g*.9];a.quad([.06,.73,e],[.4,.58,e],[.4,.58,f],[.06,.73,f],b%2?aE.pale:c),a.quad([.4,.58,e],[.4,.53,e],[.4,.53,f],[.4,.58,f],b%2?aE.pale:c)}}}else aP(a,0,0,.1,e(d),.33,.72,1,b()),a.box(0,.16,-.2,.09,e(d)-.2,e(d)+.2,aE.coping),a.box(0,.07,.83,.86,e(d)-.19,e(d)+.19,aE.board);if(f>=0){let[c,d,g]=[e(f)-.24,e(f)+.24,.12+2*o-.04];aO(a,-.02,.17,c,d,.02,g,aE.white);for(let g=0;g<2;g++)aP(a,0,.17,.3+g*o,e(f),.42,.5,0,b()),aP(a,1,.08,.3+g*o,d,.15,.5,0,b()),aP(a,-1,.08,.3+g*o,c,.15,.5,0,b());a.box(0,.2,g,g+.05,c-.03,d+.03,aE.lead)}if(l.forEach((c,d)=>{if(!c)return;let[e,f]=d?[1,r]:[-1,q];for(let c=0;c<i;c++)for(let d of h>1.9?[-.3,-.7]:[-.5]).8>b()&&aP(a,e,d*h,.12+c*o+.22,f,.3,.48,0,b());!n&&s>.55&&aP(a,e,-h/2,p+.06,f,.2,.28,0,b())}),n)aP(a,0,0,p+.02,0,.26,.36,0,b()),aR(a,-(.6*h),q+.12,p-.1,p+s+.2,2,j);else{let c=.5>b()?aE.rough:j;if(aR(a,-h/2,q+.1,p+s-.4,p+s+.3+.12*b(),2+Math.floor(3*b()),c),l[1]&&aR(a,-h/2,r-.1,p+s-.4,p+s+.3,2,c),i>1&&.3>b())for(let c of g>1.55?[-g/4,g/4]:[0]){let[d,e]=[-.16,p+.12];a.box(-(.42*h),d,e-.14,e+.4,c-.17,c+.17,aE.board),aP(a,0,d,e,c,.28,.38,0,b()),aQ(a,-(.48*h),d,c-.17,c+.17,e+.4,.14,aE.board,k,!1)}}a.box(.005,.03,.1,p,r-.05,r-.025,aE.gutter)})}function aT(a,b,c,d,e,f,g){let h=Math.round((e-c)/(g?.16:.09));for(let g=0;g<h;g++){let i=b+(d-b)*g/h;a.box(i,i+(d-b)/h,c+(e-c)*g/h-.5,c+(e-c)*(g+1)/h,f-.3,f+.3,aE.flags)}for(let g of[-.36,.36]){let h=(a,b)=>[[a,b-1,f+g-.06],[a,b+.3,f+g-.06],[a,b+.3,f+g+.06],[a,b-1,f+g+.06]];a.loft([h(b,c),h(d,e)],(a,b)=>1===b?aE.coping:aE.rough),a.quad(...h(b,c),aE.rough)}}function aU(a,b,c,d,e,f,g){let h=f??aE.wear[Math.floor(b()*aE.wear.length)],i=.92+.14*b();a.put(c,d,e,6.28*b(),()=>{let c=.05*b();for(let b of[-1,1])a.beam([b*c,0,.035*b],[0,.29,.03*b],.024,ao.navy2),a.beam([.01,.49,.075*b],[.02-b*c,.31,.085*b],.017,h),f&&a.box(-.055,.055,.38+.03*b,.4+.03*b,-.07,.07,ao.reflect);a.tube([0,.27,0],[0,.51,0],.062,h,7),a.sphere([.005,.56,0],.042,ao.skin2,8),a.drum(-.006,0,.046,.046,.57,.605,g??ao.navy2,8)},i)}function aV(a,b,c,d,e,f,g,h){let i=(a,f,g)=>b?[c+a,d+f,e+g*b]:[c+g,d+f,e+a];for(let[b,c,d]of[[f/2+.05,.012,aE.coping],[f/2,.024,h]]){let e=g+(b-f/2);a.quad(i(-b,f/2-b,c),i(b,f/2-b,c),i(b,e,c),i(-b,e,c),d),a.tri(i(-b,e,c),i(b,e,c),i(0,e+1.7*b,c),d)}}function aW(a,b,c,d,e,f){let g=(a,f,g)=>b?[c+a,d+f,e+g]:[c+g,d+f,e-a];a.tube(g(0,0,0),g(0,0,.03),1.12*f,aE.gutter,18),a.tube(g(0,0,0),g(0,0,.036),f,ao.sign,18);for(let b=0;b<12;b++){let[c,d]=[Math.cos(.5236*b),Math.sin(.5236*b)];a.beam(g(c*f*.78,d*f*.78,.038),g(c*f*.92,d*f*.92,.038),.025*f,ao.dark)}a.beam(g(0,0,.042),g(.45*f,.25*f,.042),.04*f,ao.dark),a.beam(g(0,0,.044),g(-(.1*f),.8*f,.044),.03*f,ao.dark)}function aX(a,b,c=!1){let d=[[-1.2,.34,.36,-.1],[-.9,.41,.34,-.17],[-.3,.46,.33,-.2],[.4,.44,.37,-.2],[.9,.31,.46,-.15],[1.22,.13,.56,-.02],[1.4,.015,.63,.3]],e=([a,b,c,d])=>[[-b,c,a],[-(.96*b),.62*c+.1*d,a],[-(.82*b),.3*d,a],[-(.45*b),.8*d,a],[0,d,a],[.45*b,.8*d,a],[.82*b,.3*d,a],[.96*b,.62*c+.1*d,a],[b,c,a]];a.soft(()=>a.loft(d.map(e),(a,c)=>0===c||7===c?b:1===c||6===c?aE.white:aE.walls[7],!0));let f=e(d[0]);for(let c=1;c<8;c++)a.tri(f[0],f[c],f[c+1],b);for(let b=0;b<d.length-1;b++){let[e,f]=[d[b],d[b+1]];for(let b of(a.quad([-e[1],e[2]-.13,e[0]],[e[1],e[2]-.13,e[0]],[f[1],f[2]-.13,f[0]],[-f[1],f[2]-.13,f[0]],ao.wood),[-1,1]))a.beam([e[1]*b,e[2],e[0]],[f[1]*b,f[2],f[0]],.022,c?ao.wood:aE.white)}if(c){for(let b of[-.6,0,.55])a.box(-.4+.08*Math.abs(b),.4-.08*Math.abs(b),.28,.31,b-.09,b+.09,ao.wood);a.beam([-.2,.36,-.9],[-.12,.42,.8],.018,aE.pale);return}for(let b of(a.box(-.25,.25,.2,.78,.05,.6,aE.white),a.box(-.257,.257,.53,.71,.1,.55,ao.glass),a.box(-.21,.21,.53,.71,.043,.607,ao.glass),[-.07,.07]))a.box(b-.012,b+.012,.53,.71,.04,.61,aE.white);for(let c of(a.box(-.29,.29,.78,.82,0,.66,b),a.tube([0,.8,.12],[0,1.75,.05],.022,aE.pale,6),a.beam([0,1,.1],[0,1.5,-.85],.014,aE.pale),[-.42,.42]))a.beam([0,1.7,.05],[c,.34,-.2],.005,ao.dark);for(let b of(a.beam([0,1.7,.05],[0,.62,1.36],.005,ao.dark),[-.3,.3]))a.beam([b,.25,-1.05],[b,.85,-1.05],.02,ao.galv);for(let[b,c]of(a.beam([-.3,.85,-1.05],[.3,.85,-1.05],.02,ao.galv),a.box(-.03,.03,1.72,1.79,.02,.08,ao.lamp),a.blob([.02,.27,-.62],.24,.13,aE.net,()=>.35,8,4),[[-.3,-.25],[-.24,-.36],[.3,-.2]]))a.sphere([b,.29,c],.065,aE.buoy,8);for(let b of[-1,1])for(let c of[-.55,.15])a.tube([.45*b,.17,c],[.5*b,.17,c],.075,ao.rubber,8)}let aY=[[-5,27.6,.35,0],[-6.9,30.9,1.9,1],[-4.3,31.5,-.4,2]],aZ={T:["111","010","010","010","010"],I:["111","010","010","010","111"],D:["110","101","101","101","110"],E:["111","100","110","100","111"],W:["10001","10001","10101","10101","01010"],A:["010","101","111","101","101"],R:["110","101","110","101","101"],P:["110","101","110","100","100"],O:["010","101","101","101","010"],M:["10001","11011","10101","10001","10001"],L:["100","100","100","100","111"],N:["1001","1101","1011","1001","1001"],K:["101","101","110","101","101"],S:["011","100","010","001","110"]," ":["00","00","00","00","00"]};function a$(a,b,c,d,e,f=0,g=0,h=1){let i=Math.cos(e),j=Math.sin(e),k=Math.cos(-f),l=Math.sin(-f),m=Math.cos(g),n=Math.sin(g),o=[i,0,-j],p=[j*l,k,i*l],q=[j*k,-l,i*k];for(let b=0;b<3;b++)a[b]=(m*o[b]+n*p[b])*h,a[4+b]=(-n*o[b]+m*p[b])*h,a[8+b]=q[b]*h;return a[3]=a[7]=a[11]=0,a[12]=b,a[13]=c,a[14]=d,a[15]=1,a}let a_=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),a0=(a,b)=>a+Math.random()*(b-a),a1=(a,b)=>Math.floor(a*b+Math.random()),a2=["voyage","endless","how","sound","back"],a3={en:{cues:["Port Merrow, dead ahead","Coming alongside","The cargo goes ashore"],voyage:["Voyage",a=>`Turn the pod away ${a} times and bring the cargo into Port Merrow.`],endless:["Endless","No port at the end. Keep them off her hull for as long as you can."],how:["How to play","What the pod wants, and what the lures carry."],sound:["Sound","The lures, the hits and the sea."],back:["Back to the book","Close the game and return to the book."],on:"on",off:"off",best:"best",sea:"The sea, the ship and the whales",soundOff:"Turn the sound off",soundOn:"Turn the sound on",heat:"Heat vision",pause:"Pause",ir:"cold · hot",hint:"Click the water to fire a lure",touchHint:"Drag on the water to aim, lift to fire a lure",ready:a=>`${a} of 3 lures ready`,noGl:"No WebGL2",noGlText:"This browser can’t draw the sea. Try a recent Chrome, Edge, Firefox or Safari.",loading:"Loading",noLoad:"The sea didn’t load",noLoadText:"Check your connection and reload the page.",skip:"Skip",brief:"Before you sail",steps:["Blue whales are drawn to a ship’s bow wave. A pod will race in from either side, and one bump against the hull ends the voyage.",["Your lure capsules carry "," dimethyl sulfide: the smell plankton give off as they’re eaten. Seabirds follow it to food, and whales seem to notice it too. It’s colourless; here it spreads through the water in green."],a=>`A whale that reaches the green stays with it, out of the ship’s way. Turn 40 away, ${a} points, and you bring the cargo into Port Merrow.`],gotIt:"Got it",tag:"Keep the pod off the Planktons, all the way to Port Merrow.",mainMenu:"Main menu",choose:"choose",select:"select",paused:"Paused",resume:"Resume",menu:"Menu",won:"Cargo delivered",lost:"She’s been hit",wonBar:"port merrow",lostBar:"hull struck",score:"score",time:"time",record:"record",newBest:"new best",again:"Sail again",retry:"Try again",bars:{error:"error",briefing:"briefing",paused:"paused"}},he:{cues:["נמל מרו, ממש לפנינו","נצמדים לרציף","המטען יורד לחוף"],voyage:["מסע",a=>`הרחיקו את הלהקה ${a} פעמים והביאו את המטען לנמל מרו.`],endless:["אינסופי","אין נמל בסוף. הרחיקו אותם מגוף הספינה כמה שיותר זמן."],how:["איך משחקים","מה הלהקה רוצה, ומה הקפסולות נושאות."],sound:["סאונד","הקפסולות, הפגיעות והים."],back:["חזרה לספר","סגירת המשחק וחזרה לספר."],on:"פועל",off:"כבוי",best:"שיא",sea:"הים, הספינה והלווייתנים",soundOff:"כיבוי הסאונד",soundOn:"הפעלת הסאונד",heat:"ראיית חום",pause:"השהיה",ir:"קר · חם",hint:"לחצו על המים כדי לירות קפסולה",touchHint:"גררו על המים כדי לכוון, הרימו כדי לירות קפסולה",ready:a=>`${a} מתוך 3 קפסולות מוכנות`,noGl:"אין WebGL2",noGlText:"הדפדפן הזה לא יכול לצייר את הים. נסו Chrome, Edge, Firefox או Safari עדכניים.",loading:"טוען",noLoad:"הים לא נטען",noLoadText:"בדקו את החיבור לאינטרנט ורעננו את הדף.",skip:"דלגו",brief:"לפני שמפליגים",steps:["לווייתנים כחולים נמשכים לגל החרטום של ספינה. להקה תגיע במהירות משני הצדדים, ונגיעה אחת בגוף הספינה מסיימת את המסע.",["קפסולות הפיתיון שלכם נושאות "," דימתיל סולפיד: הריח שפלנקטון משחרר כשאוכלים אותו. עופות ים עוקבים אחריו אל האוכל, ונראה שגם לווייתנים מבחינים בו. אין לו צבע; כאן הוא מתפשט במים בירוק."],a=>`לווייתן שמגיע לירוק נשאר איתו, הרחק מדרכה של הספינה. הרחיקו 40, ${a} נקודות, ותביאו את המטען לנמל מרו.`],gotIt:"הבנתי",tag:"הרחיקו את הלהקה מהפלנקטונים, כל הדרך לנמל מרו.",mainMenu:"תפריט ראשי",choose:"בחירה",select:"אישור",paused:"השהיה",resume:"המשך",menu:"תפריט",won:"המטען נמסר",lost:"היא נפגעה",wonBar:"נמל מרו",lostBar:"פגיעה בגוף",score:"ניקוד",time:"זמן",record:"שיא",newBest:"שיא חדש",again:"להפליג שוב",retry:"לנסות שוב",bars:{error:"שגיאה",briefing:"תדריך",paused:"השהיה"}}},a4=a=>`${String(Math.floor(a/60)).padStart(2,"0")}:${String(Math.floor(a%60)).padStart(2,"0")}`,a5=a=>String(a).padStart(4,"0"),a6="box-btn wb-btn h-11 rounded-none border-transparent px-4 shadow-none hover:border-transparent active:border-transparent",a7="box-btn wb-btn rounded-none border-transparent shadow-none hover:border-transparent active:border-transparent";function a8({label:a,rtl:b,children:c}){return(0,e.jsxs)("section",{dir:b?"rtl":void 0,className:"os-win wb-win",children:[(0,e.jsxs)("p",{className:"os-bar wb-bar",children:[(0,e.jsx)("span",{children:"wide_berth.cpp"}),(0,e.jsx)("span",{children:a})]}),(0,e.jsx)("div",{className:"wb-body",children:c})]})}a.s(["Game",0,function(){let a=(0,g.useRouter)(),[b]=(0,j.f)(),c=a3[b],d="he"===b,l=(0,f.useRef)(null),m=(0,f.useRef)(null),n=(0,f.useRef)(null),o=(0,f.useRef)(null),[p,r]=(0,f.useState)("boot"),[s,t]=(0,f.useState)(-1),v=(0,f.useRef)("boot"),[w,G]=(0,f.useState)("voyage"),[H,K]=(0,f.useState)(0),[L,au]=(0,f.useState)(3),[aD,a9]=(0,f.useState)({score:0,seconds:0,record:!1}),[ba,bb]=(0,f.useState)({voyage:0,endless:0}),[bc,bd]=(0,f.useState)(k.p),[be,bf]=(0,f.useState)(!1),[bg,bh]=(0,f.useState)(!1),[bi,bj]=(0,f.useState)(!1),[bk,bl]=(0,f.useState)(0),bm=(0,f.useRef)(null),bn=(0,f.useRef)(()=>{});(0,f.useEffect)(()=>{let a=()=>({voyage:Number(localStorage.getItem("wb-voyage"))||0,endless:Number(localStorage.getItem("wb-endless"))||0}),b=requestAnimationFrame(()=>{bb(a()),r(localStorage.getItem("wb-briefed")?"menu":"intro")});(0,k.y)({deep:0,storm:0,cabin:0}),q(!0);let c={score:0,ammo:3},d=function(a,b,c){let d,e,f,g=function(a,b,c){let d=a.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!d)return null;let e=d.getExtension("EXT_color_buffer_float");if(!e&&!d.getExtension("EXT_color_buffer_half_float"))return null;let f=d.getExtension("WEBGL_debug_renderer_info"),g=b||am.test(String(d.getParameter(f?f.UNMASKED_RENDERER_WEBGL:d.RENDERER))),h=d.getExtension("EXT_texture_filter_anisotropic"),i=d.getExtension("KHR_parallel_shader_compile"),j=g?128:256,k=g?512:1024,l=g?1024:2048,m=[],n=(a,b,c="")=>{let e=O(g)+c,f=d.createProgram(),h=[[d.VERTEX_SHADER,a.startsWith("#version")?a:e+M.replaceAll(/^float dither.*$/gm,"").replace(/vec3 ir\([\s\S]*?\n}\n/,"")+a],[d.FRAGMENT_SHADER,b.startsWith("#version")?b:e+M+(b.includes("shadow(")||b.includes("uRef")?N:"")+b]].map(([a,b])=>{let c=d.createShader(a);return d.shaderSource(c,b),d.compileShader(c),d.attachShader(f,c),c});d.linkProgram(f);let i={p:f,u:{},s:h};return m.push(i),i},o=a=>O(g)+`#define N ${j}
`+a,p=aa.replace("/*@shore*/",c),q=R.replace("/*@bend*/",T),r={solid:[n(P,Q,"#define WHAT 0\n"),n(q,S),n(q,S,"#define WHALE\n")],land:[1,2].map(a=>n(P,Q,`#define WHAT ${a}
`)),depth:[n(o("layout(location=0) in vec3 aPos;\nuniform mat4 uVP, uM;\ninvariant gl_Position;\nvoid main() { vec4 w = uM * vec4(aPos, 1.); gl_Position = uVP * w; }"),o("void main() {}")),n(q,o("void main() {}"),"#define DEPTH\n"),n(q,o("void main() {}"),"#define DEPTH\n#define WHALE\n")],spec:n(U,o(V)),fft:n(U,o(W)),derive:n(U,o(X)),map:n(U,Y),splat:n(Z,$),sea:n(_,p),sky:n(U.replace("0., 1.)","1., 1.)"),ab),bits:n(ac,ad),decode:n(U,ae),ao:n(U,af),aoUse:n(U,ag),down:n(U,o(ah)),up:n(U,o(ai)),rays:n(U,aj),post:n(U,ak)},s=(a,b,c=d.TEXTURE_2D)=>{d.activeTexture(d.TEXTURE0+al[a]),d.bindTexture(c,b)},t=(a,b,c)=>{d.texParameteri(a,d.TEXTURE_MIN_FILTER,b),d.texParameteri(a,d.TEXTURE_MAG_FILTER,b===d.NEAREST?d.NEAREST:d.LINEAR),d.texParameteri(a,d.TEXTURE_WRAP_S,c),d.texParameteri(a,d.TEXTURE_WRAP_T,c)},u=d.RGBA16F,v=(a,b,c,e=d.LINEAR,f=d.CLAMP_TO_EDGE,i=0)=>{let j=d.createTexture(),k=i?d.TEXTURE_2D_ARRAY:d.TEXTURE_2D,l=e===d.LINEAR_MIPMAP_LINEAR?Math.floor(Math.log2(Math.max(b,c)))+1:1;return d.activeTexture(d.TEXTURE0+13),d.bindTexture(k,j),i?d.texStorage3D(k,l,a,b,c,i):d.texStorage2D(k,l,a,b,c),t(k,e,f),l>1&&h&&f===d.REPEAT&&d.texParameterf(k,h.TEXTURE_MAX_ANISOTROPY_EXT,g?2:8),j},w=(a,b,c,e=-1)=>{let f=d.createFramebuffer();return d.bindFramebuffer(d.FRAMEBUFFER,f),a.forEach((a,b)=>{e<0?d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0+b,d.TEXTURE_2D,a,0):d.framebufferTextureLayer(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0+b,a,0,e)}),d.drawBuffers(a.map((a,b)=>d.COLOR_ATTACHMENT0+b)),{fb:f,tex:a,w:b,h:c}},x=b=>{d.bindFramebuffer(d.FRAMEBUFFER,b&&b.fb),d.viewport(0,0,b?b.w:a.width,b?b.h:a.height)},z=d.createVertexArray(),G=()=>(d.bindVertexArray(z),d.drawArrays(d.TRIANGLES,0,3)),H=e?d.RGBA32F:d.RGBA16F,I=[0,1].map(()=>w([v(H,3*j,j,d.NEAREST),v(H,3*j,j,d.NEAREST)],3*j,j)),K=v(u,j,j,d.LINEAR_MIPMAP_LINEAR,d.REPEAT,3),L=[0,1].map(()=>v(u,j,j,d.LINEAR_MIPMAP_LINEAR,d.REPEAT,3)),an=L.map(a=>[0,1,2].map(b=>w([K,a],j,j,b))),ao=0,ap=d.createTexture();{let a=0x1352966,b=()=>((a=48271*a%0x7fffffff)-1)/0x7ffffffe*.999999+5e-7,c=()=>Math.sqrt(-2*Math.log(b()))*Math.cos(2*Math.PI*b()),e=new Float32Array(3*j*j*4),[f,g]=A([.45,0,1]).filter((a,b)=>1!==b),h=.75;J.forEach((a,b)=>{let d=.8*Math.PI*j/a,i=new Float32Array(j*j*2),k=0;for(let b=0;b<j;b++)for(let e=0;e<j;e++){let[l,m]=[e,b].map(b=>(b<j/2?b:b-j)*2*Math.PI/a),n=Math.hypot(l,m);if(n<h||n>=d)continue;let o=Math.sqrt((.5+.5*(l*f+m*g)/n)**3+.05)/(n*n);i[(b*j+e)*2]=o*c(),i[(b*j+e)*2+1]=o*c(),k+=(i[(b*j+e)*2]**2+i[(b*j+e)*2+1]**2)*n*n*2}let l=Math.sqrt([.0105,.0105,.0085][b]/k);for(let a=0;a<j;a++)for(let c=0;c<j;c++){let d=(a*j+c)*2,f=((j-a)%j*j+(j-c)%j)*2;e.set([i[d]*l,i[d+1]*l,i[f]*l,-i[f+1]*l],(3*a*j+b*j+c)*4)}h=d}),d.activeTexture(d.TEXTURE13),d.bindTexture(d.TEXTURE_2D,ap),d.texImage2D(d.TEXTURE_2D,0,d.RGBA32F,3*j,j,0,d.RGBA,d.FLOAT,e),t(d.TEXTURE_2D,d.NEAREST,d.CLAMP_TO_EDGE)}let aq=d.createTexture();{let a=7,b=Uint8Array.from({length:65536},()=>(a=48271*a%0x7fffffff)>>8&255),c=new Uint8Array(131072).map((a,c)=>1&c?b[((c>>9)+17&255)<<8|(c>>1)+37&255]:b[c>>1]);d.activeTexture(d.TEXTURE13),d.bindTexture(d.TEXTURE_2D,aq),d.texImage2D(d.TEXTURE_2D,0,d.RG8,256,256,0,d.RG,d.UNSIGNED_BYTE,c),t(d.TEXTURE_2D,d.LINEAR,d.REPEAT)}let ar=[0,1].map(()=>w([v(u,k,k,d.LINEAR,d.REPEAT)],k,k)),as=0,at=0,au=[],av=[0,1].map(()=>{let a=v(d.DEPTH_COMPONENT24,l,l,d.LINEAR);d.texParameteri(d.TEXTURE_2D,d.TEXTURE_COMPARE_MODE,d.COMPARE_REF_TO_TEXTURE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_COMPARE_FUNC,d.LEQUAL);let b=d.createFramebuffer();return d.bindFramebuffer(d.FRAMEBUFFER,b),d.framebufferTexture2D(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.TEXTURE_2D,a,0),d.drawBuffers([d.NONE]),d.readBuffer(d.NONE),{fb:b,tex:[a],w:l,h:l}}),aw=(a,b)=>{let c,d=D([F[0],F[1],F[2]],[0,0,0]),e=E(d,...a),f=2*b/l;return d[12]=-Math.round(e[0]/f)*f,d[13]=-Math.round(e[1]/f)*f,d[14]=-e[2]-90,(0,y.I)(((c=new Float32Array(16))[0]=c[5]=1/b,c[10]=-2/189,c[14]=-191/189,c[15]=1,c),d)},ax=null,ay=(a,b,c,e,f,g,h=0)=>{d.enableVertexAttribArray(a),d.vertexAttribPointer(a,b,c,e,f,g),d.vertexAttribDivisor(a,h)},az=(a,b,c)=>{let e=d.createVertexArray(),f=d.createBuffer();d.bindVertexArray(e),d.bindBuffer(d.ARRAY_BUFFER,f),d.bufferData(d.ARRAY_BUFFER,c*a*4,d.DYNAMIC_DRAW);let g=0;return b.forEach((b,c)=>(ay(c,b,d.FLOAT,!1,4*a,g,1),g+=4*b)),d.bindVertexArray(null),{vao:e,buf:f}},[aA,aB]=g?[16,8]:[12,6],aC=null,aD=az(7,[4,3],256),aE=az(10,[4,4,2],1400),aF=async(a,b=0,c=0)=>createImageBitmap(await (await fetch(a)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",...b?{resizeWidth:b,resizeHeight:c,resizeQuality:"high"}:{}}),aG=(a,b,c,e=d.LINEAR_MIPMAP_LINEAR)=>{let f=v(b,a.width,a.height,e,c);return h&&e!==d.LINEAR&&d.texParameterf(d.TEXTURE_2D,h.TEXTURE_MAX_ANISOTROPY_EXT,g?2:8),d.texSubImage2D(d.TEXTURE_2D,0,0,0,d.RGBA,d.UNSIGNED_BYTE,a),e!==d.LINEAR&&d.generateMipmap(d.TEXTURE_2D),a.close(),f},aH={},aI={},aJ=async(a,b)=>{let c=b=>`/tidewater/wb/${a}${b}`,[e,f,...h]=await Promise.all([fetch(c(".json")).then(a=>a.json()),fetch(c(".bin")).then(a=>a.arrayBuffer()),...["-color.jpg","-normal.jpg","-orm.jpg"].map(b=>g?aF(c(b),2048,"ship"===a?2048:1024):aF(c(b)))]),i=d.createVertexArray();for(let[c,[g,j]]of(d.bindVertexArray(i),d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,new Uint8Array(f,0,20*e.verts),d.STATIC_DRAW),ay(0,3,d.UNSIGNED_SHORT,!0,20,0),ay(4,2,d.UNSIGNED_BYTE,!0,20,6),ay(1,4,d.BYTE,!0,20,8),ay(2,4,d.BYTE,!0,20,12),ay(3,2,d.UNSIGNED_SHORT,!0,20,16),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ELEMENT_ARRAY_BUFFER,new Uint8Array(f,20*e.verts),d.STATIC_DRAW),d.bindVertexArray(null),aI[b]=h.map((a,b)=>aG(a,b?d.RGBA8:d.SRGB8_ALPHA8,d.CLAMP_TO_EDGE)),Object.entries(e.parts??{[a]:[0,e.indices]})))aH[c]={vao:i,n:j,first:g,kind:b,indexed:!0,min:e.min,max:e.max}},aK=null,aL=null,aM=null,aN=!1,aO=null;Promise.all([(!g&&d.getParameter(d.MAX_TEXTURE_SIZE)>=8192?aF("/tidewater/wb/sky.webp"):aF("/tidewater/wb/sky.webp",4096,704)).then(a=>aL=a),aF("/tidewater/wb/foam.jpg").then(a=>aM=aG(a,d.RGBA8,d.REPEAT)),aJ("ship",1),aJ("whale",2)]).then(()=>aN=!0,a=>aO=a);let aP=!1,aQ=(a,b,c)=>a.u[b]&&d.uniformMatrix4fv(a.u[b],!1,c),aR=(a,b,c)=>a.u[b]&&d.uniform1f(a.u[b],c),aS=new Float32Array(16),aT=aS,aU=(a,b,c=b.vp,e=b.eye)=>{d.useProgram(a.p),aQ(a,"uVP",c),aQ(a,"uInv",b.inv),aQ(a,"uL0",aS),aQ(a,"uL1",aT),aR(a,"uT",b.t),aR(a,"uTr",b.tr),aR(a,"uHeat",b.heat),aR(a,"uWake",b.wake),a.u.uCam&&d.uniform3fv(a.u.uCam,e)},aV=(a,b,c,e,f,g=0)=>{let h=(b,h,i=-1)=>{let j=a.filter(a=>{let c,d;return a.mesh.kind===b&&(i<0||a.mesh.runs[i])&&(!a.r||(c=a.m,d=a.r,[[0,1],[0,-1],[1,1],[1,-1]].every(([a,b])=>{let[f,g,h,i]=[0,4,8,12].map(c=>e[c+3]+b*e[c+a]);return f*c[12]+g*c[13]+h*c[14]+i>-d*Math.hypot(f,g,h)})))});if(j.length)for(let{mesh:a,m:k,glow:l=1,temp:m=.3,hot:n,bend:o}of(aU(h,c,e,f),aR(h,"uRef",g),b&&["uCol","uNor","uOrm"].forEach((a,c)=>s(a,aI[b][c])),j))aQ(h,"uM",k),aR(h,"uGlow",l),aR(h,"uTemp",m),h.u.uHot&&d.uniform4fv(h.u.uHot,n??[0,0,0,0]),h.u.uMin&&(d.uniform3fv(h.u.uMin,a.min),d.uniform3fv(h.u.uMax,a.max)),o&&h.u.uSw&&(d.uniform4f(h.u.uSw,o[0],o[1],o[2],o[3]),d.uniform2f(h.u.uFl,o[4],o[5])),d.bindVertexArray(a.vao),a.indexed?d.drawElements(d.TRIANGLES,a.n,d.UNSIGNED_INT,4*a.first):i<0?d.drawArrays(d.TRIANGLES,0,a.n):d.drawArrays(d.TRIANGLES,a.runs.slice(0,i).reduce((a,b)=>a+b,0),a.runs[i])};if(h(1,b[1]),h(2,b[2]),b===r.depth)return h(0,b[0]);let i=e===c.vp;i&&(d.colorMask(!1,!1,!1,!1),h(0,r.depth[0],0),h(0,r.depth[0],1),d.colorMask(!0,!0,!0,!0),d.depthMask(!1)),h(0,b[0],0),h(0,r.land[0],1),d.depthMask(!0),i&&d.enable(d.SAMPLE_ALPHA_TO_COVERAGE),h(0,r.land[1],2),d.disable(d.SAMPLE_ALPHA_TO_COVERAGE)},aW=1,aX=new Float32Array(1792),aY=new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1]),aZ=0,a$=-1,a_=null;return{mesh:a=>{let b=b=>a[b+10]>-.5?0:a[b+10]<-3.5||a[b+10]<-1.5&&a[b+10]>-2.5?2:1,c=new Float32Array(a.length),e=[0,0,0];for(let c=0;c<a.length;c+=33)e[b(c)]+=3;let f=[0,11*e[0],(e[0]+e[1])*11];for(let d=0;d<a.length;d+=33)for(let e=b(d),g=0;g<33;g++)c[f[e]++]=a[d+g];let g=d.createVertexArray();return d.bindVertexArray(g),d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,c,d.STATIC_DRAW),[[3,0],[3,12],[3,24],[2,36]].forEach(([a,b],c)=>ay(c,a,d.FLOAT,!1,44,b)),d.bindVertexArray(null),{vao:g,n:c.length/11,kind:0,runs:e}},parts:aH,ready:()=>{if(aP)return!0;if(aO)throw aO;if(!aN||i&&m.some(a=>!d.getProgramParameter(a.p,i.COMPLETION_STATUS_KHR)))return!1;for(let a of m){if(!d.getProgramParameter(a.p,d.LINK_STATUS))throw Error([d.getProgramInfoLog(a.p),...a.s.map(a=>d.getShaderInfoLog(a))].join("\n"));d.useProgram(a.p);for(let b=0;b<d.getProgramParameter(a.p,d.ACTIVE_UNIFORMS);b++){let c=d.getActiveUniform(a.p,b).name.replace("[0]","");a.u[c]=d.getUniformLocation(a.p,c),c in al&&d.uniform1i(a.u[c],al[c])}a.u.uSun&&d.uniform3fv(a.u.uSun,F),a.s.forEach(a=>d.deleteShader(a))}let{width:a,height:b}=aL,c=aG(aL,d.RGBA8,d.CLAMP_TO_EDGE,d.LINEAR);aK=v(e?d.R11F_G11F_B10F:u,a,b,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.REPEAT);let f=w([aK],a,b);return d.disable(d.DEPTH_TEST),x(f),d.useProgram(r.decode.p),s("uA",c),G(),s("uA",aK),d.generateMipmap(d.TEXTURE_2D),d.deleteTexture(c),d.deleteFramebuffer(f.fb),aP=!0},draw:b=>{let c=(()=>{let b=a.width,c=a.height;if(ax&&ax.ms.w===b&&ax.ms.h===c)return ax;if(ax){for(let a of[ax.res,ax.mir,ax.ao,ax.ray,...ax.bloom])d.deleteFramebuffer(a.fb),a.tex.forEach(a=>d.deleteTexture(a));d.deleteFramebuffer(ax.ms.fb),d.deleteTexture(ax.depth),ax.bufs.forEach(a=>d.deleteRenderbuffer(a))}let e=(a,b,c,e)=>{let f=d.createRenderbuffer();return d.bindRenderbuffer(d.RENDERBUFFER,f),d.renderbufferStorageMultisample(d.RENDERBUFFER,e,a,b,c),f},f=Math.min(d.getInternalformatParameter(d.RENDERBUFFER,u,d.SAMPLES)?.[0]??0,g?2:4),[h,i]=[e(u,b,c,f),e(d.DEPTH_COMPONENT24,b,c,f)],j=d.createFramebuffer();d.bindFramebuffer(d.FRAMEBUFFER,j),d.framebufferRenderbuffer(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.RENDERBUFFER,h),d.framebufferRenderbuffer(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.RENDERBUFFER,i);let k=v(d.DEPTH_COMPONENT24,b,c,d.NEAREST),l=w([v(u,b,c)],b,c);d.framebufferTexture2D(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.TEXTURE_2D,k,0);let[m,n]=[b,c].map(a=>Math.max(8,a>>(g?2:1))),o=w([v(u,m,n,d.LINEAR_MIPMAP_LINEAR)],m,n),p=e(d.DEPTH_COMPONENT24,m,n,0);d.framebufferRenderbuffer(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.RENDERBUFFER,p);let q=a=>[b,c].map(b=>Math.max(2,b>>a)),r=[1,2,3,4,5,6].map(a=>w([v(u,...q(a))],...q(a)));return ax={ms:{fb:j,tex:[],w:b,h:c},res:l,depth:k,mir:o,ao:w([v(d.R8,...q(1))],...q(1)),bloom:r,ray:w([v(u,...q(2))],...q(2)),bufs:[h,i,p]}})();s("uSky",aK),s("uFoam",aM),s("uNoise",aq),(aW+=b.dt)>1/75&&(a=>{d.disable(d.DEPTH_TEST),d.disable(d.BLEND),x(I[0]),d.useProgram(r.spec.p),d.uniform1f(r.spec.u.uT,a.t),s("uA",ap),G(),d.useProgram(r.fft.p);let b=0;for(let a of[0,1])for(let c=Math.log2(j)%2?2:4;c<=j;c*=4)x(I[1-b]),s("uA",I[b].tex[0]),s("uB",I[b].tex[1]),d.uniform1i(r.fft.u.uS,c),d.uniform1i(r.fft.u.uDown,a),d.uniform1i(r.fft.u.uTwo,+(c>2)),G(),b=1-b;for(let a of(d.useProgram(r.derive.p),s("uA",I[b].tex[0]),s("uB",I[b].tex[1]),s("uDis",null,d.TEXTURE_2D_ARRAY),s("uWav",null,d.TEXTURE_2D_ARRAY),s("uPrev",null),s("uPrev",L[ao],d.TEXTURE_2D_ARRAY),d.uniform1f(r.derive.u.uDt,aW),aW=0,ao=1-ao,[0,1,2]))x(an[ao][a]),d.uniform1i(r.derive.u.uK,a),G();s("uPrev",null,d.TEXTURE_2D_ARRAY),s("uDis",K,d.TEXTURE_2D_ARRAY),d.generateMipmap(d.TEXTURE_2D_ARRAY),s("uWav",L[ao],d.TEXTURE_2D_ARRAY),d.generateMipmap(d.TEXTURE_2D_ARRAY)})(b),(a=>{for(let b=0;b<a.splats.length;b+=6){let[c,d,e,f,g,h]=a.splats.slice(b,b+6),[i,j]=[c/96,(d-a.tr)/96].map(a=>a-Math.floor(a)),k=e/96,l=Math.random();for(let a of[-1,0,1])for(let b of[-1,0,1])i+a>-k&&i+a<1+k&&j+b>-k&&j+b<1+k&&au.length<1792&&au.push(i+a,j+b,k,l,f,g,h)}for(at=Math.min(at+60*a.dt,3);at>=1;at--)x(ar[1-as]),aU(r.map,a),d.uniform2f(r.map.u.uC,0,-7-a.tr),s("uMap",null),s("uPrev",ar[as].tex[0]),G(),as=1-as,au.length&&(d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE),d.useProgram(r.splat.p),aX.set(au),d.bindVertexArray(aD.vao),d.bindBuffer(d.ARRAY_BUFFER,aD.buf),d.bufferSubData(d.ARRAY_BUFFER,0,aX,0,au.length),d.drawArraysInstanced(d.TRIANGLE_STRIP,0,4,au.length/7),d.disable(d.BLEND),au.length=0);s("uPrev",null),s("uMap",ar[as].tex[0])})(b),s("uSh0",null),s("uSh1",null),aS=aw([0,1.9,-.3],7.6),aT=aw([0,0,-8],58),d.enable(d.DEPTH_TEST),d.depthFunc(d.LEQUAL),d.depthMask(!0),d.enable(d.POLYGON_OFFSET_FILL),d.polygonOffset(1.6,3);let e=a$<0||b.tr-a$>.05;if(a$=b.tr,aZ=1-aZ,[aS,aT].forEach((a,c)=>{(c===aZ||e)&&(x(av[c]),d.clear(d.DEPTH_BUFFER_BIT),aV(c?[...b.isles,...b.bodies.filter(a=>!a.own)]:b.bodies,r.depth,b,a,b.eye))}),d.disable(d.POLYGON_OFFSET_FILL),s("uSh0",av[0].tex[0]),s("uSh1",av[1].tex[0]),s("uRefl",null),x(c.mir),d.clearColor(0,0,0,0),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),b.heat<.995){d.frontFace(d.CW);let a=(0,y.I)(b.vp,aY),c=[b.eye[0],-b.eye[1],b.eye[2]];aV([...b.isles,...b.bodies],r.solid,b,a,c,1),d.frontFace(d.CCW)}s("uRefl",c.mir.tex[0]),d.generateMipmap(d.TEXTURE_2D);let f=a=>{s("uScene",null),s("uDepth",null),s("uA",null),d.bindFramebuffer(d.READ_FRAMEBUFFER,c.ms.fb),d.bindFramebuffer(d.DRAW_FRAMEBUFFER,c.res.fb),d.blitFramebuffer(0,0,c.ms.w,c.ms.h,0,0,c.ms.w,c.ms.h,a,d.NEAREST),s("uScene",c.res.tex[0]),s("uDepth",c.depth)};x(c.ms),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),aV([...b.isles,...b.bodies],r.solid,b,b.vp,b.eye);let h=!g&&b.heat<.5;h&&(f(d.DEPTH_BUFFER_BIT),d.disable(d.DEPTH_TEST),x(c.ao),aU(r.ao,b),d.uniform1f(r.ao.u.uF,.5/Math.tan(.4)),G(),x(c.ms),aU(r.aoUse,b),s("uA",c.ao.tex[0]),d.enable(d.BLEND),d.blendFunc(d.ZERO,d.SRC_COLOR),G(),d.disable(d.BLEND),d.enable(d.DEPTH_TEST)),f(h?d.COLOR_BUFFER_BIT:d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),x(c.ms);let i=((a,b)=>{let[c,e]=[1.3*a/aA,b/aB].map(a=>Math.min(384,Math.max(64,32*Math.ceil(a/32))));if(aC?.gx===c&&aC.gy===e)return aC;aC&&(d.deleteVertexArray(aC.vao),aC.bufs.forEach(a=>d.deleteBuffer(a)));let f=new Float32Array((c+1)*(e+1)*2),g=new Uint32Array(c*e*6);for(let a=0,b=0;a<=e;a++)for(let d=0;d<=c;d++,b+=2)f.set([d/c,a/e],b);for(let a=0,b=0;a<e;a++)for(let d=0;d<c;d++,b+=6){let e=a*(c+1)+d;g.set([e,e+1,e+c+2,e,e+c+2,e+c+1],b)}let h=d.createVertexArray(),i=[d.createBuffer(),d.createBuffer()];return d.bindVertexArray(h),d.bindBuffer(d.ARRAY_BUFFER,i[0]),d.bufferData(d.ARRAY_BUFFER,f,d.STATIC_DRAW),ay(0,2,d.FLOAT,!1,8,0),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,i[1]),d.bufferData(d.ELEMENT_ARRAY_BUFFER,g,d.STATIC_DRAW),d.bindVertexArray(null),aC={vao:h,bufs:i,n:g.length,gx:c,gy:e}})(c.ms.w,c.ms.h);aU(r.sea,b);let k=A([b.at[0]-b.eye[0],0,b.at[2]-b.eye[2]]),[,l,,m]=E(b.vp,b.eye[0]+1e4*k[0],0,b.eye[2]+1e4*k[2]);if(d.uniform3f(r.sea.u.uGrid,-1.15-2.4/Math.max(b.eye[1],1),Math.min(1.25,l/m-2e-4),1/i.gy),d.uniform2f(r.sea.u.uRes,c.ms.w,c.ms.h),d.uniform4fv(r.sea.u.uIs,b.isleAt),d.uniform4fv(r.sea.u.uLure,b.lures),d.uniform4fv(r.sea.u.uAim,b.aim),d.uniform4fv(r.sea.u.uBad,b.bad),d.bindVertexArray(i.vao),d.drawElements(d.TRIANGLES,i.n,d.UNSIGNED_INT,0),aU(r.sky,b),G(),b.nBits){let a=A(B(b.at,b.eye)),c=A(C(a,[0,1,0]));d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA),d.depthMask(!1),aU(r.bits,b),d.uniform3fv(r.bits.u.uRt,c),d.uniform3fv(r.bits.u.uUp,C(c,a)),d.bindVertexArray(aE.vao),d.bindBuffer(d.ARRAY_BUFFER,aE.buf);let e=Math.min(b.nBits,1400);d.bufferSubData(d.ARRAY_BUFFER,0,b.bits,0,10*e),d.drawArraysInstanced(d.TRIANGLE_STRIP,0,4,e),d.depthMask(!0),d.disable(d.BLEND)}let[n,o,,p]=E(b.vp,b.eye[0]+1e3*F[0],b.eye[1]+1e3*F[1]*.72,b.eye[2]+1e3*F[2]),[q,t]=[n/p*.5+.5,o/p*.5+.5],z=p>0&&!g?Math.max(0,1-2.5*Math.max(0,Math.abs(q-.5)-.5,Math.abs(t-.5)-.5))*(1-b.heat):0;f(z?d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT:d.COLOR_BUFFER_BIT),d.disable(d.DEPTH_TEST),d.useProgram(r.down.p),c.bloom.forEach((a,b)=>{x(a),s("uA",b?c.bloom[b-1].tex[0]:c.res.tex[0]),d.uniform1i(r.down.u.uK,b),G()}),z&&(x(c.ray),aU(r.rays,b),s("uA",c.bloom[0].tex[0]),d.uniform3f(r.rays.u.uAt,q,t,z),G()),d.useProgram(r.up.p),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE);for(let a=c.bloom.length-1;a;a--)x(c.bloom[a-1]),s("uA",c.bloom[a].tex[0]),G();d.disable(d.BLEND),x(null),aU(r.post,b),s("uA",c.res.tex[0]),s("uB",c.bloom[0].tex[0]),s("uRay",c.ray.tex[0]),d.uniform4f(r.post.u.uGo,+!!z,1.12,c.ms.w/c.ms.h,0),G(),s("uRay",null)},idle:()=>(a_??=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0),d.flush(),!a_||d.getSyncParameter(a_,d.SYNC_STATUS)===d.SIGNALED),free:()=>d.getExtension("WEBGL_lose_context")?.loseContext(),low:g,MAXB:1400}}(a,matchMedia("(pointer: coarse)").matches||4>=(navigator.hardwareConcurrency||8)||(navigator.deviceMemory??8)<=4,aA);if(!g)return null;let{low:h}=g,i=a=>g.mesh(a.build()),j={trolley:i(((d=new ar).box(-.45,.45,0,.32,-.75,.75,ao.dark),d.box(.55,.65,-1.3,0,-.08,.08,ao.dark),d.box(.4,.95,-1.85,-1.3,-.32,.32,ao.cab),d.box(.95,.96,-1.72,-1.45,-.26,.26,ao.glass),d)),spreader:i(((e=new ar).box(-.37,.37,0,.1,-.43,.43,ao.yellow),e.box(-.16,.16,.1,.25,-.16,.16,ao.dark),e)),rope:i(((f=new ar).beam([0,0,0],[0,1,0],.014,ao.dark),f)),gull:(function(){let[a,b,c]=[new ar,new ar,new ar],[d,e,f]=[an(0xf2f2ee,.2),an(0xa3adb4,.2),an(1908514,.2)];for(let[g,h]of(a.soft(()=>a.loft([[-.2,.008],[-.13,.028],[0,.045],[.1,.038],[.16,.028],[.19,.012]].map(([a,b])=>Array.from({length:7},(c,d)=>[Math.cos(.8976*d)*b,Math.sin(.8976*d)*b,a])),()=>d)),a.tri([0,0,-.14],[-.05,0,-.26],[.05,0,-.26],d),a.beam([0,-.002,.18],[0,-.008,.225],.006,ao.yellow),[[b,-1],[c,1]])){let a=[[[0,.02,.07],[0,.02,-.06]],[[.17,.06,.09],[.17,.06,-.05]],[[.33,.045,.04],[.33,.045,-.06]],[[.43,.03,-.03],[.43,.03,-.08]]];g.loft(a.map(a=>a.map(([a,b,c])=>[a*h,b,c])),a=>2===a?f:e,!0)}return[a,b,c]})().map(i),boats:[0,1,2].map(a=>{let b;return i((aX(b=new ar,[aE.fronts[0],aE.walls[7],aE.fronts[2]][a]),b))}),isles:as.map(a=>i(function(a){let b=new ar,c=7*a.seed+3,d=()=>(c=16807*c%0x7fffffff)/0x7fffffff,e=(b,c)=>Math.hypot(ay(a,b+.3,c)-ay(a,b-.3,c),ay(a,b,c+.3)-ay(a,b,c-.3))/.6,f=[];for(let b=0;b<4e3&&f.length<200;b++){let b=6.2832*d(),c=.93*Math.sqrt(d()),g=Math.cos(b)*c*at(a,b),h=Math.sin(b)*c*at(a,b),i=ay(a,g,h);if(i>.7&&1.3>e(g,h)&&(av(.2*g,.2*h,a.seed+90)>.42||.03>d())){let a=.82>d();f.push([g,h,i,a?.42+.3*d():.3+.3*d(),a])}}let g=new Map,h=b=>{let c=262144*Math.round(1e3*b[0])+Math.round(1e3*b[2]),d=g.get(c);if(d)return d;let[e,h,i]=b,j=Math.atan2(i,e),k=0;for(let b=0;b<6;b++)k+=ay(a,e+1.4*Math.cos(1.047*b),i+1.4*Math.sin(1.047*b))/6;let l=ap(1-.45*Math.max(0,k-h));for(let[a,b,,c]of f)l*=1-.4*aq(1.5*c,.4*c,Math.hypot(e-a,i-b));let m=[.45+.55*l,av(.12*e,.12*i,a.seed+5),(1-ax(a,j))*aq(.88,.95,Math.hypot(e,i)/at(a,j))];return g.set(c,m),m},i=[0,.06,.13,.2,.27,.34,.41,.48,.55,.61,.67,.72,.77,.81,.85,.88,.91,.935,.955,.97,.982,.992,1,1.015,1.035,1.06,1.1,1.16,1.25,1.38,1.6,1.9].map(b=>Array.from({length:176},(c,d)=>{let e=d/176*Math.PI*2,f=Math.cos(e)*b*at(a,e),g=Math.sin(e)*b*at(a,e);return[f,ay(a,f,g),g]}));for(let[a,c,e,g,j]of(b.soft(()=>b.paint(h,()=>b.loft(i,()=>ao.ground))),f))az(b,a,c,e,g,j,d);for(let c=0,f=0;c<600&&f<24;c++){let c=6.2832*d(),g=.25+.68*d(),h=Math.cos(c)*g*at(a,c),i=Math.sin(c)*g*at(a,c);if(.9>e(h,i))continue;f++;let j=.3+.5*d();b.paint(()=>[.7,.5,0],()=>b.blob([h,ay(a,h,i)-.2*j,i],1.4*j,.5*j,ao.stone,d,7,3,.45,!1))}for(let c=0,e=0;c<400&&e<90;c++){let c=6.2832*d();if(ax(a,c)>.3)continue;e++;let f=.92+.12*d(),g=Math.cos(c)*f*at(a,c),h=Math.sin(c)*f*at(a,c),i=.25+.65*d(),j=Math.max(ay(a,g,h),-.4);b.paint(()=>[.8,.5,0],()=>b.blob([g,j+.15*i,h],i,i*(.5+.4*d()),ao.stone,d,9,4,.35,!1)),.3>d()&&b.paint(()=>[.9,.5,0],()=>b.blob([g+(d()-.5)*i,j+.75*i,h+(d()-.5)*i],.6*i,.4*i,ao.stone,d,6,3,.4,!1))}for(let c=0;c<14;c++){let c=6.2832*d();if(ax(a,c)>.3)continue;let e=.86+.07*d(),f=Math.cos(c)*e*at(a,c),g=Math.sin(c)*e*at(a,c),h=.7+.6*d();b.paint(()=>[.85,.5,0],()=>b.blob([f,ay(a,f,g)-.12*h,g],h,.32*h,ao.stone,d,7,3,.35,!1))}return b}(a)))},k="menu",l="voyage",m=0,n=0,o=0,p=3,q=0,r=0,s=0,t=!1,u=null,v=Math.PI,w=0,x=0,G=[],H=[],K=[],L=[],au=0,aD=new Float32Array(16),a2=0,a3=!1,a4=0,a5=0,a6=z,a7=null,a8=null,a9=-1,ba=-1,bb=!1,bc=0,bd=document.createElement("i");bd.className="wb-veil",b.append(bd);let be=a=>null!==a7&&a.x<15,bf=[[-40,-36,0,1.1],[44,-6,1,1.3],[-46,34,2,.9],[40,-74,0,.8]].map(([a,b,c,d])=>({x:a,z:b,k:c,s:d})),bg=(a,b,c,d,e,f,h,i,j,k=1)=>{K.length<g.MAXB&&K.push({k:a,x:b,y:c,z:d,vx:e,vy:f,vz:h,t:0,life:i,s:j,a:k,seed:Math.random()})},bh=(a,b,c,d,e,f=0)=>L.push(a,b,c,d,e,f),bi=(a,b,c,d=1,e=0,f=0)=>{let g=I(a,b,m,a5),h=.35*d;for(let i=0;i<c;i++){let c=Math.random()*Math.PI*2,i=a0(.4,1.7)*Math.sqrt(d);bg(0,a+Math.cos(c)*h,g,b+Math.sin(c)*h,e+Math.cos(c)*i,a0(1.2,3.6)*Math.sqrt(d),f+Math.sin(c)*i,a0(.7,1.5),a0(.09,.26)*Math.sqrt(d),a0(.6,1))}for(let i=0;i<c/4;i++)bg(1,a+a0(-h,h),g+.2,b+a0(-h,h),e+a0(-.6,.6),a0(.5,1.8),f+a0(-.6,.6),a0(1.2,2.4),a0(.3,.6)*d,.5);bh(a,b,.8*d,-.32*Math.min(d,1.6),.9),bh(a,b,1.7*d,0,.6)},bj=1,bk=1,bl=[14,5,14],bm=[0,1,0],bn=bl,bo=new Float32Array(16),bp=new Float32Array(16),bq=[[1,1,0],[1.45,2.1,-.6],[.62,.72,.4],[.82,.3,.3],[1.9,3,-1]],br=0,bs=[0,0],bt=[0,0],bu=a=>"mouse"===a.pointerType&&(bt[0]=a.clientX/innerWidth*2-1,bt[1]=a.clientY/innerHeight*2-1);addEventListener("pointermove",bu);let bv=a=>{let b,c,d,e,f=bj/bk;if(a7&&("arrive"===k||"won"===k)){if("won"===k){let a=.3+.45*Math.sin(.07*m);b=[-3+23*Math.cos(a),8,1+23*Math.sin(a)],c=[-5,3.4,0]}else if(a9<10.5){let a=aq(1.5,10.5,a9);b=[5.5+4*a,3.2+.4*a,12.5-5*a],c=[-10+6*a,3.4-.2*a,-16+10*a]}else{let a=ap((a9-1.5-9)/8);b=[13.5+a,5.2+a,10.5-3*a],c=[-3.2,3.8,.8]}f<1&&(b=[c[0]+(b[0]-c[0])*1.8,c[1]+(b[1]-c[1])*1.5,c[2]+(b[2]-c[2])*1.8])}else if("menu"===k){let[a,d,e]=bq[br],g=.06*m+.6+.08*bs[0],h=(f<1?27:18)*a;if(b=[Math.sin(g)*h,(f<1?7:4)*d+.6*bs[1],Math.cos(g)*h],c=[0,(f<1?-6:1.7)+e,-1],f>=1){let[a,d]=[c[0]-b[0],c[2]-b[2]],e=Math.hypot(a,d)/("he"===document.documentElement.lang?-6.5:6.5);c=[c[0]+d/e,c[1],c[2]-a/e]}}else{let a=Math.min(84,Math.max(40,(f<1?13:22)/(Math.tan(.4)*f)));b=[0,.77*a,.64*a+(c=[0,0,f<1?-11:-7])[2]]}for(let b=0;b<2;b++)bs[b]+=(bt[b]-bs[b])*(1-Math.exp(-(1.5*a)));let g=bb?1:1-Math.exp(-(2.2*a));bb=!1;for(let a=0;a<3;a++)bl[a]+=(b[a]-bl[a])*g,bm[a]+=(c[a]-bm[a])*g;let h=.35*s,i="play"===k?.05:.035;bn=[bl[0]+a0(-h,h)+Math.sin(.61*m)*i,bl[1]+a0(-h,h)+Math.sin(.83*m+1)*i,bl[2]+Math.sin(.47*m+2)*i],bp=function(a){let[b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q]=a,r=b*g-c*f,s=b*h-d*f,t=b*i-e*f,u=c*h-d*g,v=c*i-e*g,w=d*i-e*h,x=j*o-k*n,y=j*p-l*n,z=j*q-m*n,A=k*p-l*o,B=k*q-m*o,C=l*q-m*p,D=1/(r*C-s*B+t*A+u*z-v*y+w*x);return new Float32Array([(g*C-h*B+i*A)*D,(d*B-c*C-e*A)*D,(o*w-p*v+q*u)*D,(l*v-k*w-m*u)*D,(h*z-f*C-i*y)*D,(b*C-d*z+e*y)*D,(p*t-n*w-q*s)*D,(j*w-l*t+m*s)*D,(f*B-g*z+i*x)*D,(c*z-b*B-e*x)*D,(n*v-o*t+q*r)*D,(k*t-j*v-m*r)*D,(g*y-f*A-h*x)*D,(b*A-c*y+d*x)*D,(o*s-n*u-p*r)*D,(j*u-k*s+l*r)*D])}(bo=(0,y.I)((d=1/Math.tan(.4),(e=new Float32Array(16))[0]=d/f,e[5]=d,e[10]=-900.3/899.7,e[11]=-1,e[14]=-540/899.7,e),D(bn,bm)))},bw=(b,c)=>{let d=b/a.clientWidth*2-1,e=1-c/a.clientHeight*2,[f,g,h,i]=E(bp,d,e,-1),[j,k,l,m]=E(bp,d,e,1),n=[f/i,g/i,h/i],o=[j/m,k/m,l/m];if(o[1]>=n[1])return null;let p=n[1]/(n[1]-o[1]);return[n[0]+(o[0]-n[0])*p,n[2]+(o[2]-n[2])*p]},bx=(c,d,e,f="")=>{let[g,h]=((b,c)=>{let[d,e,,f]=E(bo,b,1.4,c);return[(d/f+1)/2*a.clientWidth,(1-e/f)/2*a.clientHeight]})(c,d),i=document.createElement("span");i.className=`wb-pop ${f}`,i.textContent=e,i.style.translate=`${g.toFixed(0)}px ${h.toFixed(0)}px`,i.addEventListener("animationend",()=>i.remove()),b.append(i)},by=(a,b)=>{if("play"!==k||t)return;let d=bw(a,b);if(!d)return;if(!p)return c.dry();let[e,f]=d,g=Math.hypot(e-0,f- -3.1);if(g>16&&([e,f]=[0+(e-0)/g*16,-3.1+(f- -3.1)/g*16]),(e/1.6)**2+(f/5.2)**2<1.1)return;2==--p&&(q=1.3),c.ammo(p),v=Math.atan2(e-0,f- -3.1),w=1,c.fire();let h=0+.9*Math.sin(v),i=-3.1+.9*Math.cos(v),j=Math.hypot(e-h,f-i);H.push({x:e,z:f,sx:h,sy:1.698+.7,sz:i,t:0,fly:.45+.022*j,life:5,ripple:0,hgt:1.6+.16*j});for(let a=0;a<9;a++)bg(1,h,1.698+.7,i,Math.sin(v)*a0(1,5)+a0(-.4,.4),a0(.4,2.4),Math.cos(v)*a0(1,5)+a0(-.4,.4),a0(.5,1.1),a0(.06,.12),.7)},bz=(a,b,c,d,e,f,g)=>({x:a,z:b,yaw:c,speed:d,off:e,free:f,next:g,beat:6*Math.random(),act:"swim",at:0,y:-1.6,up:0,roll:0,arch:0,turn:0,spread:0,side:.5>Math.random()?1:-1}),bA=(a,b)=>{let[c,d,e]=[0,0,.35],f=(b-.35)/6;for(let b=0;b<6;b++){let g=.4-(b+.5)*f,h=a.arch*g,i=a.turn*g;c+=f*Math.sin(i)*Math.cos(h),d+=f*Math.sin(h),e+=f*Math.cos(i)*Math.cos(h)}let g=E(a$(new Float32Array(16),a.x,a.y,a.z,a.yaw,a.up,a.roll,2),c,d,e);return[g[0],g[1],g[2]]},bB=a=>34>Math.hypot(a.x,a.z),bC=a=>{let[b,d,e]=bA(a,1.3),f=Math.max(d+.36,I(b,e,m,a5)+.05),[g,h]=[Math.sin(a.yaw)*a.speed*.5,Math.cos(a.yaw)*a.speed*.5+a6];for(let a=0;a<34;a++){let c=a/34;bg(1,b,f,e,g+a0(-.3,.3),1.2+6.4*c**.8+a0(-.4,.4),h+a0(-.3,.3),a0(1.5,2.9),a0(.1,.18)+.12*c,a0(.5,.95)),a%2&&bg(0,b,f,e,g+a0(-.8,.8),a0(2.4,5.6),h+a0(-.8,.8),a0(.7,1.2),a0(.07,.15),.8)}bh(b,e,.7,.05,.5),bB(a)&&c.sound("blow",b,e)},bD=(a,b)=>{a.act=b,a.at=0},bE=()=>{a8??=i(function(a){let b,c=new ar,d=4242,e=()=>(d=16807*d%0x7fffffff)/0x7fffffff;aF.length=0,function(a){let b=a=>{let[b,c]=aG(a[2]);return[.86+.14*av(.3*a[0],.3*a[2],3),.25+.6*av(.12*a[0],.12*a[2],7),a[2]<0&&b>0?aq(4,.5,c-a[0]):0]},c=[];for(let a=-62;a<=66;a+=a>-38&&a<43?.8:2){let b=[7,5,3.4,...aN(-20.2,2,1).reverse()];aH.forEach((c,d)=>{let e=aI(d,a),f=e-4.2,g=d<aH.length-1?aI(d+1,a)+.03:e-4.2-3;b.push(e+.03,e-.03,e-.8,e-1.5,e-3,f);for(let a=1;a<5;a++)b.push(f+(g-f)*a/5)});let d=aI(aH.length-1,a)-4.2-3;for(let a=0;a<=22;a++)b.push(d+(-92-d)*a/22);c.push(b.map(b=>[b,aL(b,a),a]))}a.soft(()=>a.paint(b,()=>a.loft(c,()=>ao.ground,!0)));let d=(a,b)=>{let c=-105+95*aq(-150,-390,b);return -3+aq(0,150,c-a)*(18+95*aw(.0105*a,.0105*b,21)**1.6+16*(1-5*Math.abs(aw(.022*a,.022*b,4)-.5))+9*aw(.07*a,.07*b,6))*aq(330,120,b)},e=Array.from({length:46},(a,b)=>Array.from({length:115},(a,c)=>{var e,f;let g,h,i,j;return g=d(e=-330+7*b,f=-470+7*c),h=A([d(e-3,f)-d(e+3,f),6,d(e,f-3)-d(e,f+3)]),i=aq(.42,.56,aw(.03*e,.03*f,8)+.25*aq(34,8,g)-.12),j=ap(.5*aq(.8,.62,h[1])+.7*aq(30,62,g+24*(av(.09*e,.09*f,2)-.5))),{y:g,p:[e,Math.max(g,1.2),f],n:h,c:[.92-.42*i*(1-j),.35+.4*av(.05*e,.05*f,9),j]}}));for(let b=0;b<45;b++)for(let c=0;c<114;c++){let[d,f,g,h]=[e[b][c],e[b][c+1],e[b+1][c+1],e[b+1][c]];if(!(1>Math.max(d.y,f.y,g.y,h.y)))for(let b of[[d,f,g],[d,g,h]])a.tri(b[0].p,b[1].p,b[2].p,ao.ground,b.flatMap(a=>a.c),b.flatMap(a=>a.n))}}(c),c.box(-9.5,-2.2,-2.5,1,-20,24,ao.concrete),c.box(-2.6,-2.2,1,1.07,-20,24,ao.concrete),c.box(-2.2,-2.2+.01,-.35,.3,-20,24,ao.slime),c.box(-2.2+.002,-2.188,.3,.95,-20,24,ao.stain),c.box(-2.75,-2.67,1,1.006,-20,24,ao.yellow);for(let a=-17;a<24;a+=3)c.box(-9.5,-2.6,1,1.003,a-.012,a+.012,ao.joint);for(let a of[-6.2,-8.4])c.box(a-.012,a+.012,1,1.003,-20,24,ao.joint);for(let a of[aC.sea,aC.land])for(let b of[-.07,.07])c.box(a+b-.022,a+b+.022,1,1.035,-20,24,ao.steel);for(let a=-18.8;a<24;a+=2.5)c.box(-2.2+.01,-2.04,-.45,.9,a-.18,a+.18,ao.rubber),c.box(-2.04,-2,-.35,.8,a-.14,a+.14,ao.rubber);for(let a=-18.5;a<24;a+=3.5)c.drum(-2.48,a,.11,.11,1,1.22,ao.bollard,10),c.drum(-2.48,a,.15,.15,1.22,1.27,ao.bollard,10),c.box(-2.62,-2.34,1,1.03,a-.14,a+.14,ao.bollard);for(let a of(c.box(-20.6,-9.5,.98,1.004,-8.4,15.4,ao.asphalt),[-10.75,-11.65,-12.55,-14.25,-15.15,-16.05,-16.95]))c.box(a-.012,a+.012,1.004,1.007,-7.2,14.6,ao.mark);for(let a of[-7.8,4,15])for(let b of(c.drum(-9.9,a,.07,.07,1,9.5,ao.galv,8),c.box(-10.35,-9.45,9.5,9.58,a-.45,a+.45,ao.galv),[-.33,-.11,.11,.33]))c.box(-9.5,-9.38,9.36,9.5,a+b-.09,a+b+.09,ao.dark),c.box(-9.38,-9.375,9.38,9.48,a+b-.07,a+b+.07,ao.lamp);for(let a=-17;a<24;a+=7)2.5>Math.abs(a-aC.z)||(c.drum(-9,a,.035,.035,1,4,ao.galv,6),c.beam([-9,4,a],[-8.4,4.05,a],.022,ao.galv),c.box(-8.55,-8.2,3.95,4.04,a-.08,a+.08,ao.dark),c.box(-8.53,-8.22,3.945,3.95,a-.06,a+.06,ao.lamp));return!function(a){let{sea:b,land:c,top:d,z:e}=aC,f=[e-1.5,e+1.5],g=(b,c,d,e,f,g)=>{for(let h=0,i=f;i<g-.01;i+=.09,h++)a.box(b,c,d,e,i,Math.min(g,i+.09),h%2?ao.dark:ao.yellow)};for(let h of[b,c]){for(let b of(a.box(h-.17,h+.17,1.18,1.55,e-1.95,e+1.95,ao.crane),[e-1.955,e+1.595]))g(h-.175,h+.175,1.18,1.55,b,b+.36);for(let b of[e-1.7,e-1.3,e+1.3,e+1.7])for(let c of(a.box(h-.1,h+.1,1.05,1.2,b-.15,b+.15,ao.dark),[-.09,.09]))a.tube([h-.11,1.08,b+c],[h+.11,1.08,b+c],.065,ao.dark,10);for(let b of f)a.box(h-.13,h+.13,1.55,d,b-.13,b+.13,ao.crane),a.box(h-.135,h+.135,1.55,1.75,b-.135,b+.135,ao.craneDark);a.beam([h,1.75,f[0]+.1],[h,d-.6,f[1]-.1],.035,ao.crane),a.box(h-.09,h+.09,(1+d)/2-.05,(1+d)/2+.05,f[0],f[1],ao.crane)}for(let b=1.8;b<d-.3;b+=.22)a.box(c-.2,c-.19,b,b+.015,f[1]-.08,f[1]+.08,ao.galv);for(let b of[-.08,.08])a.beam([c-.2,1.8,f[1]+b],[c-.2,d-.3,f[1]+b],.008,ao.galv);for(let e of f)a.box(c-.13,b+.13,d-.45,d,e-.12,e+.12,ao.crane),a.box(c,b,4.4,4.62,e-.09,e+.09,ao.crane),a.beam([b,d,e],[-5.2,11.4,e],.07,ao.crane),a.beam([c,d,e],[-5.2,11.4,e],.07,ao.crane),a.beam([(b+c)/2,d,e],[-5.2,11.4,e],.035,ao.crane);for(let b of(a.box(-5.45,-4.95,11.2,11.6,f[0]-.15,f[1]+.15,ao.crane),[-.6,.6])){a.box(-11,3.4,d,d+.42,e+b-.1,e+b+.1,ao.crane),a.box(-11,3.4,d+.42,d+.46,e+b-.11,e+b+.11,ao.craneDark),a.beam([-5.2,11.4,e+2.5*b],[3.3,d+.46,e+b],.04,ao.crane),a.beam([-5.2,11.4,e+2.5*b],[-.6,d+.46,e+b],.032,ao.crane),a.beam([-5.2,11.4,e+2.5*b],[-10.8,d+.46,e+b],.04,ao.crane);let c=e+1.55*b;a.box(-10.6,3.2,d+.2,d+.23,Math.min(c,e+1.17*b),Math.max(c,e+1.17*b),ao.grate),a.rail([[-10.6,d+.23,c],[3.2,d+.23,c]],.36,ao.galv)}for(let b=-10.6,c=0;b<3.2;b+=.7,c++)a.box(b-.04,b+.04,d,d+.06,e-.6,e+.6,ao.crane),a.beam([b,d+.02,e+(c%2?-.6:.6)],[b+.7,d+.02,e+(c%2?.6:-.6)],.025,ao.crane);for(let b of[-1.6,1.6])a.box(b-.12,b+.12,d-.14,d,e-.15,e+.15,ao.dark),a.box(b-.1,b+.1,d-.145,d-.14,e-.12,e+.12,ao.lamp);a.box(-11.1,-8.5,d+.46,d+1.55,e-.95,e+.95,ao.cab),a.box(-11.12,-8.48,d+1.55,d+1.62,e-.97,e+.97,ao.craneDark);for(let b=-10.9;b<-8.6;b+=.12)a.box(b,b+.03,d+.5,d+1.5,e+.95,e+.962,ao.cab);for(let b of[e-.5,e+.4])a.box(-11.125,-11.1,d+.75,d+1.2,b-.18,b+.18,ao.dark);a.box(-9.7,-9.2,d+1.62,d+1.85,e-.3,e+.3,ao.galv),a.box(-5.3,-5.1,11.6,11.9,e-.1,e+.1,ao.portLamp),a.box(3.25,3.4,d+.46,d+.6,e-.1,e+.1,ao.portLamp)}(c),function(a,b,c){let d=[8208948,8208948,3824504,3824504,4677711,9855034,9343375,0xc4c1b6,2834520,3892326,7223859,0x9e8443].map(a=>an(a,.15,0,7)),e=(b,d,e,f,g=1)=>{a.box(b-.4,b+.4,d+.02,d+.84,e-g+.03,e+g-.03,f);for(let h=-g+.1;h<g-.12;h+=c?.4:.2){let[c,g,i,j,k]=[b+.4,b+.418,e+h,d+.07,d+.79];a.quad([g,j,i+.02],[g,j,i+.07],[g,k,i+.07],[g,k,i+.02],f),a.quad([c,j,i],[g,j,i+.02],[g,k,i+.02],[c,k,i],f),a.quad([g,j,i+.07],[c,j,i+.09],[c,k,i+.09],[g,k,i+.07],f)}for(let c of[-.41,.33])for(let f of[-g,g-.07])a.box(b+c,b+c+.08,d,d+.86,e+f,e+f+.07,ao.post);for(let c of[-.42,.39])for(let h of[d,d+.79])a.box(b+c,b+c+.03,h,h+.07,e-g,e+g,f);for(let c of(a.box(b-.38,b+.38,d+.06,d+.8,e+g-.03,e+g,f),a.box(b-.006,b+.006,d+.06,d+.8,e+g,e+g+.004,ao.post),[-.3,-.14,.14,.3]))a.box(b+c-.008,b+c+.008,d+.08,d+.78,e+g,e+g+.02,ao.galv),a.box(b+c-.008,b+c+.05,d+.4,d+.42,e+g+.01,e+g+.03,ao.galv)};for(let a of[-11.2,-12.1,-13,-14.7,-15.6,-16.5]){let c=1+1.4*b();for(let f=-6;f<14;f+=2.15){let g=Math.max(0,Math.min(a>-14?3:2,Math.floor(c+2*b()-.6)));for(let c=0;c<g;c++)e(a,1+.86*c,f,d[Math.floor(b()*d.length)])}}let f=(b,c,d,f)=>{a.put(b,1,c,d>0?0:Math.PI,()=>{for(let b of[1,1.5,-.8,-1.12])for(let c of[-.3,.3])a.tube([c-.06,.145,b],[c+.06,.145,b],.145,ao.rubber,14),a.tube([c-.066,.145,b],[c+.066,.145,b],.07,ao.galv,8);a.box(-.3,.3,.24,.3,-1.35,.65,ao.dark),a.box(-.16,.16,.18,.3,.6,1.7,ao.dark);let b=[[.98,.3],[1.78,.2],[1.83,.28],[1.82,.56],[1.66,1.02],[1.6,1.07],[1.08,1.07],[.98,1]].map(([a,b])=>[0,b,a]),[c,d]=[-.33,.33].map(a=>b.map(b=>[a,b[1],b[2]]));for(let b of(a.loft([c,d],()=>ao.tractor),[c,d]))for(let c=1;c<7;c++)a.tri(b[0],b[c],b[c+1],ao.tractor);for(let b of(a.quad([-.28,.6,1.815],[.28,.6,1.815],[.28,.98,1.683],[-.28,.98,1.683],ao.glass),[-.335,.335]))a.quad([b,.6,1.2],[b,.6,1.73],[b,.96,1.62],[b,.96,1.2],ao.glass),a.box(1.02*b-.004,1.02*b+.004,.36,1,1.13,1.142,ao.dark),a.box(1.12*b-.02,1.12*b+.02,.66,.88,1.74,1.78,ao.dark),a.box(.72*b-.06,.72*b+.06,.34,.42,1.81,1.84,aE.pale);a.box(-.2,.2,.3,.5,1.815,1.835,ao.dark),a.box(-.34,.34,.16,.26,1.76,1.86,ao.dark),a.box(-.1,.1,1.07,1.12,1.3,1.36,aE.buoy),a.drum(.27,.9,.035,.035,.3,1.2,ao.galv,8)}),e(b,1.3,c-.33*d,f)};f(-6.1,11.2,1,d[2]),f(-6.1,-9.5,-1,d[0]);{let[b,c]=[-8,-13.4];for(let d of[-.9,.6])for(let e of[-.43,.43])a.tube([b+e-.07,1.26,c+d],[b+e+.07,1.26,c+d],.26,ao.rubber,12);a.box(b-.42,b+.42,1.3,1.85,c-1.3,c+.9,ao.yellow),a.box(b-.4,b+.05,1.85,2.45,c-.3,c+.25,ao.yellow),a.box(b-.41,b+.06,2,2.38,c-.28,c+.23,ao.glass),a.beam([b+.2,1.9,c-1.1],[b+.2,4.2,c+1.4],.12,ao.yellow),a.box(b-.2,b+.6,4.05,4.25,c+1.2,c+1.6,ao.dark),a.box(b-.42,b+.42,1.3,1.9,c-1.55,c-1.3,ao.dark)}for(let c=0;c<9;c++){let c=-10.9+.9*b(),d=-17.6+7.6*b();if(.5>b())a.box(c-.22,c+.22,1,1.05,d-.18,d+.18,ao.wood),a.box(c-.2,c+.2,1.05,1.2+.25*b(),d-.16,d+.16,.5>b()?ao.wrap:ao.wood);else for(let[e,f]of[[0,0],[.16,.05],[.04,.17]])a.drum(c+e,d+f,.08,.08,1,1.29,.5>b()?ao.drum:ao.craneDark,10)}for(let[c,d]of(a.box(-10.6,-9.8,1,1.45,-19.6,-18.8,ao.skip),[[-2.9,-3.4],[-2.95,4.3],[-5.2,aC.z+2.3],[-5.5,aC.z+2.6],[-6.6,12.4],[-11.1,-14.5],[-3.1,8.6]]))aU(a,b,c,1,d,ao.hivis,ao.helmet)}(c,e,a),function(a){a.box(-18.5,-11.5,1,3.4,-18.5,-9,ao.shed),a.box(-18.52,-11.48,1,1.35,-18.52,-8.98,ao.concrete);for(let b=-18.4;b<-9.1;b+=.22)for(let c of[-11.5,-18.515])a.box(c,c+.015,1.35,3.4,b,b+.06,ao.shed);for(let b=-18.4;b<-11.6;b+=.22)for(let c of[-18.515,-9])a.box(b,b+.06,1.35,3.4,c,c+.015,ao.shed);aQ(a,-18.5,-11.5,-18.5,-9,3.4,.9,ao.shed,ao.shedRoof);for(let b=-17.8;b<-9.5;b+=1.6)a.quad([-12.6,3.7,b],[-14.6,4.215,b],[-14.6,4.215,b+.6],[-12.6,3.7,b+.6],ao.skylight);for(let b of(a.box(-11.42,-11.3,3.28,3.36,-18.66,-8.84,ao.galv),[-16.6,-13.75,-10.9])){a.box(-11.48,-11.44,1,2.6,b-.7,b+.7,ao.shedDoor);for(let c=1.08;c<2.6;c+=.09)a.box(-11.44,-11.43,c,c+.012,b-.7,b+.7,ao.slate);a.box(-11.5,-11.42,2.6,2.7,b-.78,b+.78,ao.slate),a.box(-11.5,-10.7,1+1.78,2.84,b-.95,b+.95,ao.shedRoof),a.box(-11.47,-11.4,1,1.35,b-.82,b-.75,ao.yellow),a.box(-11.47,-11.4,1,1.35,b+.75,b+.82,ao.yellow)}{let b=[],c=0;for(let a of"PORT MERROW")aZ[a].forEach((a,d)=>[...a].forEach((a,e)=>"1"===a&&b.push([c+e,4-d]))),c+=aZ[a][0].length+1;for(let[d,e]of b){let b=-13.75+(c-1)*.075/2-.075*d;a.box(-11.47,-11.44,2.92+.075*e,2.92+(e+1)*.075,b-.075,b,ao.sign)}}}(c),c.put(-12.5,1,18.25,0,()=>{aO(c,-4,0,-2.25,2.25,0,2.05,aE.white),c.box(-4.02,.03,0,.16,-2.28,2.28,aE.stone),c.box(-4.02,.03,1.02,1.07,-2.28,2.28,aE.coping),aQ(c,-4,0,-2.25,2.25,2.05,1.25,aE.white,aE.slates[0]);for(let a=0;a<7;a++){let b=-1.9+.635*a;3===a?(aP(c,0,0,.1,b,.44,.82,1,.21),c.box(0,.28,.96,1.01,b-.32,b+.32,aE.lead),c.box(0,.24,0,.09,b-.3,b+.3,aE.coping)):aP(c,0,0,.36,b,.32,.54,0,e()),aP(c,0,0,1.26,b,.32,.54,0,e())}for(let a of[-1.6,-2.5,-3.4])for(let b of[.36,1.26])for(let d of[-1,1])aP(c,d,a,b,2.25*d,.32,.54,0,e());for(let a of[-1.3,0,1.3])c.box(-1.4,-.32,2,2.72,a-.22,a+.22,aE.white),aP(c,0,-.32,2.26,a,.32,.4,0,e()),aQ(c,-1.6,-.32,a-.22,a+.22,2.72,.2,aE.white,aE.slates[0],!1);for(let a of[-2.1,2.05])aR(c,-2,a,2.6,3.75,4,aE.stone);let[a,b,d,f,g]=[-1.15,.25,2.3,3.7,4.9],[h,i]=[(a+b)/2,(d+f)/2];aO(c,a,b,d,f,0,g,aE.white),c.box(a-.03,b+.03,0,.3,d-.03,f+.03,aE.stone);for(let e=0;e<18;e++){let[g,h]=[.32+.255*e,e%2?.2:.13];for(let a of[d,f])c.box(b-h,b+.018,g,g+.225,a===d?d-.018:f-h,a===d?d+h:f+.018,aE.coping);c.box(a-.018,a+h,g,g+.225,f-h,f+.018,aE.coping)}for(let e of[2.2,3.35])c.box(a-.05,b+.05,e,e+.07,d-.05,f+.05,aE.coping);for(let a of(aP(c,1,h,.05,f,.42,.85,1,.33),[1.2,2.45]))aP(c,0,b,a,i,.3,.6,0,e()),aP(c,1,h,a,f,.3,.6,0,e());for(let[e,j]of(aW(c,0,b,3.92,i,.36),aW(c,1,h,3.92,f,.36),c.box(a-.12,b+.12,g-.1,g+.06,d-.12,f+.12,aE.coping),[[a,d],[b,d],[b,f],[a,f]]))c.box(e-.09,e+.09,g,g+.62,j-.09,j+.09,aE.white);c.box(a+.2,b-.2,g,g+.62,d+.2,f-.2,aE.tar),c.box(a-.14,b+.14,g+.62,g+.72,d-.14,f+.14,aE.coping);let j=(a,b)=>[[h-b,a,i-b],[h+b,a,i-b],[h+b,a,i+b],[h-b,a,i+b]];c.loft([j(g+.72,.8),j(g+.95,.58),j(g+1.3,.4),j(g+1.95,.02)],()=>aE.lead),c.beam([h,g+1.9,i],[h,g+2.6,i],.012,ao.dark),c.beam([h,g+2.35,i-.22],[h,g+2.35,i+.2],.012,ao.dark),c.sphere([h,g+2.6,i],.035,ao.yellow,8)}),function(a,b){a.box(-9.5,11,.3,1.3,-21.6,-20.4,ao.concrete),a.box(-9.5,11,1.3,1.75,-21.7,-21.4,ao.concrete);for(let b=-9.5;b<11.5;b+=2.5)a.box(b-.01,b+.01,1.3,1.302,-21.4,-20.4,ao.joint);for(let c=-9;c<12;c+=.55)for(let[d,e]of[[-22.5,.7],[-19.6,.5],[-23.3,.9]]){if(d<-23&&.4>b())continue;let f=.35+.5*b(),g=d+(b()-.5)*e,h=d<-23?-.5+.3*b():.05+.55*b();a.paint(()=>[.7+.25*b(),.5,0],()=>a.blob([c+(b()-.5)*.5,h,g],f,f*(.55+.3*b()),ao.stone,b,7,3,.35,!1))}for(let b of(a.drum(12.3,-21,1.25,1.25,-1,1.3,ao.concrete,18),a.drum(12.3,-21,.6,.6,1.3,5.6,ao.tower,16),[2.4,4]))a.drum(12.3,-21,.612,.612,b,b+.5,ao.crane,16);for(let b of[1.9,3.15,4.6])aP(a,1,12.3,b,-20.4,.15,.26,0,.3);a.box(11.65,11.71,1.3,1.85,-21.18,-20.82,ao.shedDoor),a.drum(12.3,-21,.85,.85,5.6,5.72,ao.dark,16),a.rail(Array.from({length:12},(a,b)=>[12.3+.82*Math.cos(b/12*6.2832),5.72,-21+.82*Math.sin(b/12*6.2832)]),.3,ao.dark,!0),a.drum(12.3,-21,.42,.42,5.72,6.4,ao.lamp,12),a.drum(12.3,-21,.5,.5,6.4,6.52,ao.crane,12),a.drum(12.3,-21,.22,.22,6.52,6.85,ao.crane,10)}(c,e),function(a,b){let c=(a,b)=>aG(a)[1]-b,d=a=>-.85*Math.atan(.6+.18*(a-24)),e=aN(23.8,32.6,.6);for(let[b,f]of(a.loft(e.map(a=>[[c(a,3.8),.2,a],[c(a,3.86),1.2,a],[c(a,4.02),1.2,a],[c(a,4.02),1,a]]),(a,b)=>1===b?aE.coping:aE.rough,!0),a.loft(e.map(a=>[[c(a,4),1.015,a],[c(a,5.9),1.02,a]]),()=>aE.flags,!0),[[30.9,1.7],[31.65,2],[32.4,1.6]]))a.put(c(b,4.75),1,b,d(b),()=>{a.box(-.8,0,0,f,-.32,.32,aE.tar);for(let b=0;b<9;b++)a.box(-.8,.008,b*f/9,b*f/9+.012,-.328,.328,ao.dark);aQ(a,-.8,0,-.32,.32,f,.36,aE.tar,aE.slates[2],!1),a.box(0,.015,0,.62,-.15,.15,aE.fronts[0]),a.box(0,.015,1,1.4,-.12,.12,aE.fronts[0])});[[25.1,1.5,1,11,0],[26.65,1.55,2,0,0],[28.1,1.35,2,5,1],[29.5,1.45,2,4,0]].forEach(([e,f,g,h,i],j)=>aS(a,b,{x:c(e,5.95),y:1,z:e,yaw:d(e),w:f,d:1.9,fl:g,wall:0===j?aE.stone:aE.walls[h],tile:i?aE.clays[0]:aE.slates[0],free:[!0,!0],across:2===j}));for(let d=0;d<90;d++){let d=24.6+16*b(),e=.5>b()?3.7-.8*b():-.6+4*b(),f=.04+.2*b()**4;a.paint(()=>[1.1,.4,0],()=>a.blob([c(d,e),aL(c(d,e),d)+.15*f,d],f,.6*f,ao.stone,b,7,3,.35))}for(let[b,e,f,g]of[[26.4,2.5,5,.3],[27.7,2.3,7,-.1],[29.3,2.7,8,.2]])a.put(c(b,e),aL(c(b,e),b)+.06,b,d(b)+Math.PI/2+g,()=>aX(a,aE.walls[f],!0),.62);for(let e=0;e<22;e++){let e=24.4+7.6*b(),f=1+Math.floor(3*b());a.put(c(e,4.2+.25*b()),1.02,e,d(e)+.3*b(),()=>{for(let b=0;b<f;b++)a.tube([0,.05+.13*b,-.1],[0,.05+.13*b,.1],.068,b%2?aE.net:ao.wood,7),a.box(-.075,.075,.13*b,.13*b+.02,-.11,.11,ao.wood)}),.25>b()&&a.sphere([c(e,4.6),1.08,e],.07,aE.buoy,8)}for(let d of[27.2,28.6,30.1])aU(a,b,c(d,4.5+.8*b()),1.02,d);for(let b of[26.9,30.4]){let d=c(b,4.25);a.drum(d,b,.015,.03,1,2.1,aE.iron,6),a.drum(d,b,.045,.045,2.1,2.23,ao.lamp,6),a.cone([d,2.23,b],.075,.07,aE.iron,()=>.5,6)}let[f,g]=[33.1,34.3];aO(a,-18,-6.2,f,g,-1.6,1,aE.rough),a.box(-18,-6.17,-.6,.28,f-.02,g+.02,ao.slime),a.box(-18.05,-6.12,.98,1.06,f-.05,g+.05,aE.flags),a.box(-18,-6.2,1.06,1.4,g-.22,g,aE.rough),a.box(-18,-6.17,1.4,1.45,g-.26,g+.03,aE.coping);for(let b=-14.5;b<-6.5;b+=1.9)a.drum(b,f+.2,.07,.07,1.06,1.24,ao.bollard,8);for(let b of[-.1,.1])a.beam([-9.4+b,-.4,f-.03],[-9.4+b,1.1,f-.03],.012,ao.galv);for(let b=-.3;b<1;b+=.14)a.box(-9.5,-9.3,b,b+.02,f-.045,f-.025,ao.galv);for(let c of(a.drum(-6.65,33.6,.2,.2,1.06,1.2,aE.coping,10),a.drum(-6.65,33.6,.09,.09,1.2,2.3,aE.white,10),a.drum(-6.65,33.6,.13,.13,2.3,2.34,ao.dark,10),a.drum(-6.65,33.6,.07,.07,2.34,2.5,ao.portLamp,8),a.cone([-6.65,2.5,33.6],.12,.1,ao.dark,()=>.5,8),[-8,-11.6]))aU(a,b,c,1.06,33.6)}(c,e),aH.forEach(([,,b,d],f)=>{let g=f?aK[f-1]:[4.1],h=aN(b,d,1.1,g.flatMap(a=>[a-.36,a-.34,a+.34,a+.36])).map(a=>({z:a,r:aI(f,a),y:aJ(f,a),gap:g.some(b=>.35>Math.abs(b-a))}));for(let[a,e]of(c.paint(a=>{let b=.6+.4*aq(aL(aI(f,a[2])+.1,a[2]),aJ(f,a[2]),a[1]),c=.7*aq(.55,.75,av(.7*a[2],9*f,31)),d=aE.rough.c;return[d[0]*b*(1-c)+.035*c,d[1]*b*(1-c)+.055*c,d[2]*b*(1-c)+.02*c]},()=>c.loft(h.map(({z:a,r:b,y:c})=>{let d=Math.min(aL(b+.06,a),c-.2)-.4;return[[b+.1,d,a],[b+.05,(d+c)/2,a],[b,c-.02,a]]}),()=>aE.rough,!0)),c.loft(h.map(({z:a,r:b,y:c,gap:d})=>{let e=c+(d||!f?.02:.3);return[[b,c-.05,a],[b,e-.05,a],[b+.04,e-.05,a],[b+.04,e,a],[b-.16,e,a],[b-.16,e-.05,a],[b-.13,e-.05,a],[b-.13,c-.05,a]]}),(a,b)=>b>0&&b<6?aE.coping:aE.rough,!0),[[b,-1],[d,1]])){let[b,d]=[aI(f,a),aJ(f,a)],g=Math.min(aL(b-1,a+e),aL(b-3,a+e),d-.2)-1;c.quad([b+.1,g,a+.02*e],[b-4.2-.4,g,a+.02*e],[b-4.2-.4,d,a],[b,d,a],aE.rough),c.rail([[b-.08,d,a],[b-4.2+.2,d,a]],.32,aE.iron)}if(!f)for(let[a,e]of[[b,4.1-.36],[4.46,d]])c.rail([[aI(0,a)-.06,aJ(0,a)+.02,a],[aI(0,e)-.06,aJ(0,e)+.02,e]],.34,aE.iron);c.loft(h.map(({z:a,r:b,y:c})=>[[b-.13,c+.01,a],[b-1.02,c+.012,a],[b-1.02,c+.045,a],[b-1.5-.05,c+.045,a]]),(a,b)=>b?aE.flags:aE.setts,!0);for(let a=b+1.2;a<d;a+=4.6){let[b,d]=[aI(f,a),aJ(f,a)],e=f?b-1.12:b-.24;c.drum(e,a,.03,.03,d,d+.16,aE.iron,6),c.drum(e,a,.015,.015,d,d+1.12,aE.iron,6),c.drum(e,a,.045,.045,d+1.13,d+1.26,ao.lamp,6),c.cone([e,d+1.26,a],.075,.07,aE.iron,()=>.5,6)}for(let h=b+2;h<d-2;h+=1.75){if(e()>(f?.3:.5)||a&&f>1||g.some(a=>1.2>Math.abs(a-h)))continue;let b=Math.atan((aI(f,h+.5)-aI(f,h-.5))/1)+(.5>e()?Math.PI:0);c.put(aI(f,h)-.5,aJ(f,h)+.01,h,b,()=>(function(a,b){let c=[[-.68,.23,.13,.25],[-.63,.275,.09,.31],[-.3,.29,.08,.315],[.2,.29,.08,.31],[.56,.275,.08,.275],[.67,.225,.12,.2]],d=([a,b,c,d])=>[[-(.9*b),c,a],[-b,c+.05,a],[-b,d-.06,a],[-(.86*b),d,a],[.86*b,d,a],[b,d-.06,a],[b,c+.05,a],[.9*b,c,a]];a.soft(()=>a.loft(c.map(d),()=>b)),a.quad(d(c[0])[0],d(c[0])[2],d(c[0])[5],d(c[0])[7],b),a.quad(d(c[5])[0],d(c[5])[2],d(c[5])[5],d(c[5])[7],b);let e=[[-.25,.3,-.56],[.25,.3,-.56],[.25,.3,.3],[-.25,.3,.3]],f=[[-.2,.47,-.42],[.2,.47,-.42],[.2,.47,.06],[-.2,.47,.06]];a.loft([e,f],()=>ao.glass),a.quad(f[0],f[1],f[2],f[3],b);for(let c=0;c<4;c++)a.beam(e[c],f[c],.014,b);for(let c of[-.245,.245])a.beam([.99*c,.3,-.14],[.83*c,.47,-.14],.013,b);for(let b of[-.42,.42])for(let c of[-.27,.27])a.tube([c-.035,.09,b],[c+.035,.09,b],.09,ao.rubber,9);for(let b of[-.18,.18])a.box(b-.05,b+.05,.19,.24,.63,.665,aE.pale),a.box(b-.05,b+.05,.22,.27,-.685,-.65,aE.fronts[1])})(c,aE.cars[Math.floor(e()*aE.cars.length)]))}for(let g=0;g<(f?5*!a:16);g++){let a=b+1+e()*(d-b-2);aU(c,e,aI(f,a)-(.5>e()?1.25:f?1.3:.2),aJ(f,a)+.04,a)}for(let b of aK[f]??[])aT(c,aI(f,b)-1.5-.1,aJ(f,b),aI(f+1,b)+.02,aJ(f+1,b),b,a)}),aT(c,aI(0,4.1)+2,1,aI(0,4.1)+.04,aJ(0,4.1),4.1,a),b=a=>a[Math.floor(e()*a.length)],aH.forEach(([,,d,f],g)=>{let h=(a,b)=>(aK[g]??[]).some(c=>b>c-.48&&a<c+.48)||3===g&&b>.4&&a<8.6,i=[],j=3;for(let a=d+.3;a<f-1.2;){let b=(g?1.2:1.3)+.75*e();h(a,a+b)?a+=.12:(i.push({a:a,b:a+b}),a+=b,j--||(j=g<4?2+Math.floor(5*e()):0,a+=g<4?.4+.9*e():1.3+1.6*e()))}let k=null,l=b(aE.slates);i.forEach(({a,b:d},f)=>{let h=(a+d)/2,j=[!(f&&a-i[f-1].b<.05),!(i[f+1]&&i[f+1].a-d<.05)],m=g&&.62>e()?[...aE.walls.slice(0,3),aE.walls[11],aE.stone]:aE.walls,n=b(m);for(;n===k;)n=b(m);k=n,(j[0]||.3>e())&&(l=b(.74>e()?aE.slates:aE.clays));let o=2+.45*e();aS(c,e,{x:aI(g,h)-1.5,y:aJ(g,h),z:h,yaw:Math.atan(aI(g,h+.5)-aI(g,h-.5)),w:d-a,d:o,tile:l,wall:n,free:j,fl:0===g?.7>e()?3:2:g<4&&.22>e()?3:2,shop:0===g&&.68>e(),across:j[0]&&j[1]?.4>e():.16>e()})});let m=a=>g<4?aI(g,a)-aI(g+1,a)-.5:4.2+2.6;for(let b=0;b<(a?9:34);b++){let a=d+.5+e()*(f-d-1),b=4.45+e()*(m(a)-4.2-.2);if((aK[g]??[]).some(b=>.9>Math.abs(b-a)))continue;let h=aI(g,a)-b;az(c,h,a,aL(h,a),.45>e()?.22+.15*e():.45+.4*e(),!1,e)}i.forEach(({b:a},d)=>{let f=i[d+1]?i[d+1].a-a:0;if(g&&f>.7&&!h(a+.1,a+f-.1)&&.4>e()){let[d,h]=[aI(g,a)-1.5-.7,aJ(g,a)];c.beam([d,h+.95,a],[d,h+.95,a+f],.005,aE.pale);for(let g=.12;g<f-.16;g+=.2)c.quad([d,h+.95,a+g],[d,h+.95,a+g+.15],[d+.03,h+.65+.08*e(),a+g+.15],[d+.03,h+.66,a+g],b([aE.pale,aE.pale,...aE.wear]))}})}),c.put(aI(3,4.5)-1.75,aJ(3,4.5),4,Math.atan(aI(3,5)-aI(3,4)),()=>{aO(c,-2.5,0,-3,1.6,-.6,2.2,aE.stone),aQ(c,-2.5,0,-3,1.6,2.2,1.55,aE.stone,aE.slates[0]);for(let a=0;a<6;a++){let b=-2.95+.89*a;c.box(0,.24,-.6,1.1,b-.09,b+.09,aE.stone),c.loft([[[.24,1.1,b-.09],[0,1.75,b-.09]],[[.24,1.1,b+.09],[0,1.75,b+.09]]],()=>aE.coping,!0),c.box(0,.11,1.1,1.5,b-.08,b+.08,aE.stone),a<5&&aV(c,0,0,.6,b+.445,.24,.85,ao.glass)}let[a,b,d,e,f]=[-2,-.4,1.6,3.2,5.3],[g,h]=[(a+b)/2,(d+e)/2];for(let g of(aO(c,a,b,d,e,-.6,f,aE.stone),[1.7,3.3,f-.08]))c.box(a-.05,b+.05,g,g+.08,d-.05,e+.05,aE.coping);for(let[g,h]of[[a,d],[b,d],[b,e],[a,e]])for(let[a,b]of(c.box(g-.13,g+.13,-.6,f+.2,h-.13,h+.13,aE.stone),[[1,1],[1,-1],[-1,-1],[-1,1]]))c.tri([g+.14*a,f+.2,h+.14*b],[g+.14*b,f+.2,h-.14*a],[g,f+.85,h],aE.coping);for(let g=0;g<4;g++){let h=d+.3+g*(e-d-.6)/3;c.box(b-.06,b+.02,f,f+.2,h-.09,h+.09,aE.stone);let i=a+.3+g*(b-a-.6)/3;c.box(i-.09,i+.09,f,f+.2,e-.06,e+.02,aE.stone)}for(let a of(aV(c,1,g,-.02,e,.4,.62,aE.tar),aV(c,0,b,1.95,h,.24,.7,ao.glass),aV(c,1,g,1.95,e,.24,.7,ao.glass),aW(c,0,b,3.78,h,.26),aW(c,1,g,3.78,e,.26),[-.25,.25]))aV(c,0,b,4.3,h+a,.24,.45,aE.tar),aV(c,1,g+a,4.3,e,.24,.45,aE.tar);let i=Array.from({length:8},(a,b)=>[g+.74*Math.cos((b+.5)*.7854),f,h+.74*Math.sin((b+.5)*.7854)]);i.forEach((a,b)=>c.tri(a,i[(b+1)%8],[g,f+3.5,h],aE.slates[1])),c.beam([g,f+3.4,h],[g,f+4,h],.016,ao.dark),c.beam([g,f+3.8,h-.13],[g,f+3.8,h+.13],.014,ao.dark)}),!function(a,b,c){let d=aH.length-1;for(let e=0,f=0;e<6e3&&f<(c?75:230);e++){let[c,e]=[-20-56*b(),-54+110*b()],g=aL(c,e);if(e>aH[d][2]-3&&e<aH[d][3]+3&&c>aI(d,e)-4.2-1.2||g<2||aM(c,e)>1.3||.4>av(.09*c,.09*e,77))continue;f++;let h=.62>b();az(a,c,e,g,h?.55+.4*b():.5+.45*b(),h,b)}for(let b of[[[-53,-29],[-60,-8],[-57,12],[-61,30]],[[-56,12],[-72,9]],[[-60,-8],[-74,-14]]])for(let c=0;c<b.length-1;c++){let[[d,e],[f,g]]=[b[c],b[c+1]],h=Math.ceil(Math.hypot(f-d,g-e)/.9),i=A([g-e,0,d-f]);a.loft(Array.from({length:h+1},(a,b)=>{let[c,j]=[d+(f-d)*b/h,e+(g-e)*b/h],k=aL(c,j);return[[.13,-.2],[.08,.36],[-.08,.36],[-.13,-.2]].map(([a,b])=>[c+i[0]*a,k+b,j+i[2]*a])}),()=>aE.stone,!0)}}(c,e,a),c}(h)),a7={x:-2.5,z:-40},bR=bP,G=[],H=[],K=[],bb=!0},bF=()=>{if("play"===k){for(let a of(k="arrive",a9=0,ba=-1,u=null,G))a.free=!0;c.arrive()}},bG=()=>{bR=bP,a7&&(bc=1),a7=null,a9=-1,a6=z},bH=a=>{if("play"===k||"arrive"===k){for(let b of(k=a?"won":"over",x=0,u=null,G))b.free=!0;c.end(a,o,n,l)}},bI=[0,3.55,1.66,1.15],bJ=(a,b,c,d=0,e=0,f=0,g=1)=>a$(new Float32Array(16),a,b,c,d,e,f,g),bK=new Float32Array(16),bL=new Float32Array(16),bM=new Float32Array(32),bN=new Float32Array(10*g.MAXB),bO=a=>{let b,c=[{mesh:g.parts.ship,m:aD,hot:bI,own:!0},{mesh:g.parts.radar,m:(0,y.I)(aD,bJ(0,4.13,-.2,2.6*m)),own:!0},{mesh:g.parts.gun,m:(0,y.I)(aD,bJ(0-.12*w*Math.sin(v),1.698,-3.1-.12*w*Math.cos(v),v)),own:!0}],d=(0,y.I)(aD,bJ(...aB));if(a7&&a8){let a,b=Math.max(-1,Math.min(8,a9-1.5-9)),e=E(d,0,.58,0)[1],f=aC.park+(aB[0]-aC.park)*(aq(.2,1.6,b)-aq(4.1,5.7,b)),g=5.4+(e-5.4)*aq(1.6,2.7,b)+(4.6-e)*aq(3,4.1,b)+(1.58-4.6)*aq(5.7,6.8,b)+(4.4-.58)*aq(7.1,7.9,b),[h,i]=[a7.x,a7.z+aC.z];b>=6.8?d=bJ(a7.x+aC.park,1,i):b>=2.8&&(d=bJ(h+f,g-.58,i));let k=(a,b)=>{let c=B(b,a),d=A(Math.abs(c[1])>.9*Math.hypot(...c)?C(c,[1,0,0]):C(c,[0,1,0])),e=A(C(d,c));return new Float32Array([...d,0,...c,0,...e,0,...a,1])};for(let[a,b]of(c.push({mesh:a8,m:bJ(a7.x,0,a7.z),temp:.25},{mesh:j.trolley,m:bJ(h+f,aC.top+.5,i)},{mesh:j.spreader,m:bJ(h+f,g,i)}),[[-.25,-.3],[.25,-.3],[-.25,.3],[.25,.3]]))c.push({mesh:j.rope,m:k([h+f+a,g+.25,i+b],[h+f+a,aC.top+.5,i+b])});for(let[a,b,d,e]of aY){let[f,g]=[a7.x+a,a7.z+b];c.push({mesh:j.boats[e],m:bJ(f,.6*I(f,g,m,a5)+.02,g,d+.08*Math.sin(.3*m+e),.03*Math.sin(.9*m+e),.06*Math.sin(1.3*m+2*e)),temp:.3})}for(let b of(a=m,[[-2,7.2,20,6,.5],[-6,9,27,8,-.38],[-3,7.6,3,7,.44],[-9,10.5,12,10,.3],[-4,8.2,-8,9,-.34],[-14,12.5,24,9,.33],[6,9.6,-16,11,-.27]].map(([b,c,d,e,f],g)=>{let h=a*f+2.1*g,i=e*(1+.18*Math.sin(.23*a+g)),j=aq(.1,.6,Math.sin(.7*a+1.7*g));return{x:b+Math.cos(h)*i,y:c+.7*Math.sin(.31*a+2*g),z:d+Math.sin(h)*i,yaw:f>0?-h:Math.PI-h,roll:f>0?.45:-.45,wing:.12+.5*j*Math.sin(9*a+g)}}))){let a=bJ(a7.x+b.x,b.y,a7.z+b.z,b.yaw,0,b.roll,1.3);j.gull.forEach((d,e)=>c.push({mesh:d,m:e?(0,y.I)(a,bJ(0,0,0,0,0,1===e?-b.wing:b.wing)):a,temp:.7}))}if(b>=0)for(let[a,b]of[[[-.85,1.6,-3.6],-8],[[-1.05,1.2,4.3],9.5]]){let[d,e,f]=E(aD,...a);c.push({mesh:j.rope,m:k([d,e,f],[a7.x-2.48,1.2,a7.z+b])})}}for(let a of(c.push({mesh:g.parts.cargo,m:d}),G)){let b="breach"===a.act?.3:"dive"===a.act?.2:(.3+Math.min(.3,.07*a.speed))*(.3+.7*aq(-.75,-.2,Math.sin(.17*a.beat)));c.push({mesh:g.parts.whale,m:bJ(a.x,a.y,a.z,a.yaw,a.up,a.roll,2),temp:.8,r:5,bend:[a.beat,b,a.turn,a.arch,Math.sin(.31*a.beat+1),a.spread]})}for(let a of H)if(a.t<a.fly){let b=a.t/a.fly,d=I(a.x,a.z,m,a5),[e,f]=[a.x-a.sx,a.z-a.sz],h=d-a.sy+4*a.hgt*(1-2*b);c.push({mesh:g.parts.capsule,m:bJ(a.sx+e*b,a.sy+(d-a.sy)*b+4*a.hgt*b*(1-b),a.sz+f*b,Math.atan2(e,f),Math.atan2(h,Math.hypot(e,f)),5*a.t,1.5),temp:.5,r:1.5})}else{let b=I(a.x,a.z,m,a5)-.12-(a.life<0?-(1.4*a.life):0)-.5*Math.exp(-(2.4*(a.t-a.fly)))*Math.cos((a.t-a.fly)*6);c.push({mesh:g.parts.capsule,m:bJ(a.x,b,a.z,.4*a.t,Math.PI/2-.25+.14*Math.sin(1.9*a.t),.15*Math.sin(1.4*a.t),1.5),glow:a.life>0?.55+.45*Math.sin(9*a.t):0,temp:.5,r:1.5})}bf.forEach((a,b)=>bK.set([a.x,a.z,be(a)?0:a.s,a.k],4*b)),bL.fill(0),H.filter(a=>a.t>=a.fly&&a.life>0).slice(-4).forEach((a,b)=>{let c=Math.min(1,a.life/.8,(a.t-a.fly)/.4);bL.set([a.x,a.z,.62*c,(.5+.5*Math.sin(9*a.t))*c],4*b)});let e=[0,0,0,0];if(bM.fill(0),"play"===k){if(u){let[a,b]=u,c=Math.max(1,Math.hypot(a-0,b- -3.1)/16);e.splice(0,4,0+(a-0)/c,-3.1+(b- -3.1)/c,p?.95:.35,p?.4:.12)}G.filter(a=>!a.free&&18>Math.hypot(a.x,a.z)).slice(0,8).forEach((a,b)=>bM.set([a.x,a.z,.95*(1-Math.hypot(a.x,a.z)/18)**.6,0],4*b))}let f=A(B(bm,bn)),h=a7,i=h?(b=m,aF.filter((a,b)=>b%8==3).flatMap(([a,c,d],e)=>Array.from({length:26},(f,g)=>{let[h,i]=[5.4,26*e+g],j=(b+1.7*e+g*h/26)%h;return{x:a+.12*j,y:c+.42*j-.02*j*j,z:d+.1*j*j,t:j,life:h,seed:.137*i}}))).map(a=>({...a,k:2,x:h.x+a.x,z:h.z+a.z,vx:0,vy:0,vz:0,s:.07,a:1.4})):[],l=[...K,...i].slice(0,g.MAXB).map(a=>[(a.x-bn[0])*f[0]+(a.y-bn[1])*f[1]+(a.z-bn[2])*f[2],a]).sort((a,b)=>b[0]-a[0]);l.forEach(([,a],b)=>{let c=a.t/a.life,d=0===a.k?a.s*(.75+.9*c):1===a.k?a.s*(1+5.5*Math.sqrt(c)):a.s+1.25*c,e=a.a*Math.min(1,a.t*(2===a.k?5:14))*(a.k?(1-c)**1.4:1-c*c);bN.set([a.x,a.y,a.z,d,a.vx,a.vy,a.vz,e,a.k||.45*c,a.seed],10*b)}),g.draw({t:m,dt:a,tr:a5,heat:a4,wake:("over"===k?Math.max(0,1-x/2):1)*Math.min(1,a6/z),vp:bo,inv:bp,eye:bn,at:bm,bodies:c,isleAt:bK,splats:L,bits:bN,nBits:l.length,lures:bL,aim:e,bad:bM,isles:bf.filter(a=>!be(a)&&(a=>{let b=12*a.s,[c,,,d]=E(bo,a.x,2,a.z);return d>-b&&Math.abs(c)-d<b*(2.4*bk/bj+1.5)})(a)).map(a=>({mesh:j.isles[a.k],m:bJ(a.x,0,a.z,a.k,0,0,a.s),temp:.2}))}),L=[]},bP=Math.min(devicePixelRatio||1,1.5),bQ=Math.max(.5,Math.min(bP,Number(localStorage.getItem("wb-res"))||(h?1:bP))),bR=bP,bS=null,bT=!1,bU=[],bV=!1,bW=()=>{bj=a.clientWidth,bk=a.clientHeight,a.width=Math.round(bj*bQ),a.height=Math.round(bk*bQ),bV=!1};bW();let bX=new ResizeObserver(bW);bX.observe(a);let bY=0,bZ=0,b$=0,b_=!1,b0=b=>{bY=requestAnimationFrame(b0);let d=b-(bZ||b),e=Math.min(.05,d/1e3);if(bZ=b,!b_){try{!b$&&g.ready()?(b$=b,G=[bz(0,12,0,0,0,!0,9)],bi(0,0,8),bv(0),bO(.02),G=[],K=[]):b$&&(g.idle()||b-b$>5e3)&&(b_=!0,bZ=0,c.ready())}catch(a){console.error(a),cancelAnimationFrame(bY),c.fail()}return}t&&bV&&.003>Math.abs(a4-!!a3)||(t||(a=>{if(a<=0||a>250||document.hidden||(bU.push(a),bU.length<30&&!(12===bU.length&&Math.min(...bU)>24)))return;let b=bU.sort((a,b)=>a-b).slice(0,-2),c=b.reduce((a,b)=>a+b)/b.length;bU=[];let d=bQ;(c<=20.5?bS=null:!bT&&(bS??=[bQ,c],bQ>.5?(bR=.96*bQ,bQ=Math.max(.5,bQ*Math.max(.7,Math.sqrt(16/c)))):c>.9*bS[1]&&(bT=!0,bQ=bR=bS[0],bS=null)),c<17.5&&(bQ=Math.min(bR,1.06*bQ)),.02>Math.abs(bQ-d))?bQ=d:(bS||localStorage.setItem("wb-res",bQ.toFixed(3)),bW())})(d),.003>Math.abs((a4+=(!!a3-a4)*(1-Math.exp(-(9*e))))-!!a3)&&(a4=+!!a3),t||(b=>{if(m+=b,"arrive"===k){a9+=b,!a7&&a9>=1.5&&bE();let a=ap((a9-1.5)/9);a7&&([a7.x,a7.z]=[-2.5*(1-a)**2,-40*(1-a)**2]),a6=a7?80*(1-a)/9:z,bc=a7?1-aq(1.6,2.4,a9):aq(.8,1.5,a9);let d=a9<2.2?-1:a9<9.3?0:a9<12.1?1:2;d!==ba&&c.cue(ba=d),a9>=18.5&&bH(!0)}else bc=Math.max(0,bc-1.6*b);for(let d of(a5+=a6*b,bd.style.opacity=bc.toFixed(3),s=Math.max(0,s-1.6*b),w=Math.max(0,w-4*b),"play"===k?(n+=b,p<3&&(q-=b)<=0&&(p++,c.ammo(p),q=1.3*(p<3)),(r-=b)<=0&&((()=>{let b=.5>Math.random()?-1:1,c=bw(b<0?-40:a.clientWidth+40,a.clientHeight*a0(.12,.5))??[40*b,-20],d=Math.atan2(c[0],-c[1]),e=Math.hypot(c[0],c[1])+4,f=n>70&&.25>Math.random()?3:n>25&&.4>Math.random()?2:1,g=3.4+Math.min(3,.028*n)+a0(0,.4);for(let a=0;a<f;a++){let b=(a-(f-1)/2)*3.4,c=Math.sin(d)*e+Math.cos(d)*b,h=-Math.cos(d)*e+Math.sin(d)*b-2.5*a;G.push(bz(c,h,Math.atan2(-c,-h),g,a0(-.8,.8),!1,a0(.2,1.8)))}})(),r=Math.max(.62,2.5-.017*n)*a0(.8,1.2))):"menu"===k&&G.length<5&&Math.random()<.5*b&&(()=>{let a=Math.random()*Math.PI*2,b=30*Math.sin(a),c=30*Math.cos(a),d=a0(7,11)*(.5>Math.random()?1:-1),e=Math.atan2(Math.cos(a)*d-b,-Math.sin(a)*d-c);for(let a=0;a<(.5>Math.random()?2:3);a++)G.push(bz(b+a0(-4,4),c+a0(-4,4),e,a0(2.6,3.4),0,!0,a0(.5,4)))})(),H))if(d.t+=b,d.t>=d.fly&&(d.t-b<d.fly&&(bi(d.x,d.z,26,.8),bh(d.x,d.z,1.6,0,0,.9),c.sound("lure",d.x,d.z),bx(d.x,d.z,"DMS","wb-dms")),d.life-=b,d.z+=a6*b,(d.ripple-=b)<=0&&d.life>0)){d.ripple=.07;let a=Math.random()*Math.PI*2,b=Math.sqrt(Math.random())*Math.min(5.6,.6+(d.t-d.fly)*1.7);bh(d.x+Math.cos(a)*b,d.z+Math.sin(a)*b,a0(1,2.1),0,0,.16),bh(d.x,d.z,.45,.03*Math.sin(7*d.t),.05,.05)}let d=(H=H.filter(a=>a.life>-.6)).filter(a=>a.t>=a.fly&&a.life>0);for(let a of G){let e,f=a.speed*("dive"===a.act?.7:"breach"===a.act?.75:1);if(a.at+=b,a.beat+=b*("breach"===a.act&&a.y>-.6?1.5:1.2+.45*f),a.stay){let c=a.stay;c.c&&H.includes(c.c)&&c.c.life>-.5?[c.x,c.z]=[c.c.x,c.c.z]:(c.c=null,c.z+=a6*b),c.a+=.35*b,e=[c.x+4.5*Math.sin(c.a),c.z+4.5*Math.cos(c.a)]}else if(a.free)e=[a.x+10*Math.sin(a.yaw),a.z+10*Math.cos(a.yaw)];else{let b=null,g=7;for(let c of d){let d=Math.hypot(c.x-a.x-3.7*Math.sin(a.yaw),c.z-a.z-3.7*Math.cos(a.yaw));d<g&&([b,g]=[c,d])}b&&g<2.6&&(a.free=!0,a.speed=1.6,a.stay={c:b,x:b.x,z:b.z,a:Math.atan2(a.x-b.x,a.z-b.z)},bD(a,"breathe"),c.sound("lured",a.x,a.z),"play"===k&&(o+=25,c.score(o),bx(a.x,a.z,"+25"),"voyage"===l&&o>=1e3&&bF())),!b&&a.z>.3&&(a.free=!0,a.yaw=Math.atan2(a.x,a.z)),e=b?[b.x,b.z]:[a.off,-3],b&&(f*=1.3)}let g=Math.atan2(e[0]-a.x,e[1]-a.z),h=Math.max(-1.7,Math.min(1.7,a_(a.yaw,g)/b));"breach"!==a.act&&(a.yaw+=h*b),a.x+=Math.sin(a.yaw)*f*b,a.z+=Math.cos(a.yaw)*f*b+a6*b;let i=I(a.x,a.z,m,a5),j=a.y,[n,p,q,r,t,u]=[-.72+.03*Math.sin(a.beat),0,-(.22*h),0,0,2.2];if("breathe"===a.act){let c=a.at/3.4;n=-.72+.56*Math.sin(Math.PI*ap(c))**2,p=.2*Math.sin(2*Math.PI*ap(1.05*c)),r=.17*aq(.35,.65,c)*(1-aq(.85,1,c)),u=5,c>=.3&&c-b/3.4<.3&&bC(a),c>=1&&(bD(a,"swim"),a.next=a0(1.6,4))}else if("breach"===a.act){let c=a.at-.9,d=ap(c/2.7);if(n=c<0?-2.2:-2.1+14.2*d*(1-d),p=c<0?.6*aq(-.6,0,c):1.12-1.2*d**2.2,q=2*a.side*aq(.12,.9,d),r=c<0?.1:-.16+.3*d,t=1.3*aq(.1,.4,d),u=c<0?2.6:16,c>0&&d<1)for(let c=a1(260,b);c>0;c--){let[b,c,d]=bA(a,a0(-1.4,1.7));c>i&&bg(0,b+a0(-.4,.4),c+a0(-.3,.2),d+a0(-.4,.4),Math.sin(a.yaw)*f*.8+a0(-.4,.4),a0(-.3,.6),Math.cos(a.yaw)*f*.8+a6+a0(-.4,.4),a0(.6,1.1),a0(.1,.26),.85)}c>=2.7&&(bD(a,"swim"),a.next=a0(2,4))}else if("dive"===a.act){let c=a.at;n=-.3-1.15*aq(.5,2.4,c)-4.6*aq(3,5,c),p=-1.2*aq(.3,2.3,c),r=.42*aq(0,1,c)*(1-aq(1.2,2.2,c))-.12*aq(2,3,c),u=4;let[d,e,g]=bA(a,-1.6);if(e>i+.25)for(let h=a1(210*(1-.75*aq(1.8,3.2,c)),b);h>0;h--){let b=a0(-.9,.9);bg(0,d+b*Math.cos(a.yaw),e-.05,g-b*Math.sin(a.yaw),Math.sin(a.yaw)*f+a0(-.12,.12),a0(-.4,.1),Math.cos(a.yaw)*f+a6+a0(-.12,.12),a0(.7,1.2),a0(.07,.17),.75)}}else if((a.next-=b)<=0){let b=Math.random(),c=a.free&&!a.stay;c&&b<.3?bD(a,"breach"):c&&b<.55&&"menu"!==k||c&&b<.4?bD(a,"dive"):bD(a,"breathe")}let v=1-Math.exp(-b*u);a.y+=(i+n-a.y)*v,a.up+=(p-a.up)*v,a.roll+=(q-a.roll)*Math.min(1,4*b),a.arch+=(r-a.arch)*v,a.turn+=(Math.max(-.34,Math.min(.34,-(2*h)/Math.max(f,2.5)))-a.turn)*Math.min(1,3*b),a.spread+=(t-a.spread)*Math.min(1,3*b);let[w,x,y]=bA(a,1.85);for(let[c,d]of[[1.7,.3],[1,.46],[.1,.48],[-.8,.28],[-1.5,.12]]){let[e,g,h]=1.7===c?[w,x,y]:bA(a,c),j=g+d-I(e,h,m,a5),k=ap(1-Math.abs(j-.05)/.5)*ap(-((g-d-i)*4));if(k&&bh(e,h,1.7*d,k*b*(c>1.5?.9:c<-1?-.7:.25)*Math.min(1.4,.3*f),k*b*(j>0?1.5:.35)*Math.min(1.3,.3*f)),1.7===c&&j>.08&&k>.3&&f>2.4&&Math.random()<22*b){let b=.5>Math.random()?1:-1;bg(0,e+b*Math.cos(a.yaw)*.35,i+.05,h-b*Math.sin(a.yaw)*.35,b*Math.cos(a.yaw)*a0(.5,1.2)+Math.sin(a.yaw)*f*.6,a0(.6,1.5),-b*Math.sin(a.yaw)*a0(.5,1.2)+Math.cos(a.yaw)*f*.6+a6,.6,a0(.07,.14),.8)}}if("breach"===a.act&&a.at>.9&&(j<i-.9&&a.y>=i-.9&&(bi(w,y,34,1.1,1.2*Math.sin(a.yaw),1.2*Math.cos(a.yaw)+a6),bB(a)&&c.sound("leap",a.x,a.z)),j>i-.1&&a.y<=i-.1)){for(let[b,c]of[[1.6,.9],[.8,1.7],[0,1.4],[-.8,.7]])bi(...bA(a,b).filter((a,b)=>1!==b),34*c,c,0,a6);let[b,d]=[a0(0,6),a0(0,6)];for(let c=0;c<130;c++){let c=.5>Math.random()?1:-1,e=.6+(a0(-1,1)+a0(-1,1))*1.05,f=a0(1.2,3.6),[g,,h]=bA(a,e),j=Math.exp(-(((e-.7)/1.1)**2))*(.72+.2*Math.sin(5.3*e+b+c)+.16*Math.sin(11*e+d)),k=c*f*.8,l=(e-.6)*a0(.4,1.1);bg(0,g+c*Math.cos(a.yaw)*.5,i+.05,h-c*Math.sin(a.yaw)*.5,Math.cos(a.yaw)*k+Math.sin(a.yaw)*l,a0(.8,6.2)*j+.6,-Math.sin(a.yaw)*k+Math.cos(a.yaw)*l+a6,a0(.9,1.7),a0(.16,.36)+.34*j,a0(.6,1))}bB(a)&&c.sound("leap",a.x,a.z)}!a.free&&"play"===k&&y<.3&&(w/1.6)**2+(y/5.2)**2<1&&(s=1,bi(w,y,40,1.4),bi(a.x,a.z,20,1),c.sound("hit",a.x,a.z),bH(!1))}G=G.filter(a=>Math.hypot(a.x,a.z)<(a.free?60:75)&&!("dive"===a.act&&a.at>5));{let a="over"===k?Math.min(1,x/3):0,c=.55*I(0,0,m,a5)-.2-.7*a,d=(I(0,-4,m,a5)-I(0,4,m,a5))/8*1.15-.12*a,e=(I(-1.3,0,m,a5)-I(1.3,0,m,a5))*.2+.012*Math.sin(.83*m)+.22*a;aD=a$(new Float32Array(16),0,c,0,.012*Math.sin(.19*m),-d,e),"menu"===k&&(v+=.05*a_(v,Math.PI));let f=c+5.1*d-I(0,-5.1,m,a5),g=ap((a2-f)/Math.max(b,.001)*2.2)*Math.min(1.4,a6/z);if(a2=f,"over"!==k&&Math.random()<b*(8+60*g))for(let a of[-1,1])for(let b=0;b<1+4*g;b++){let b=a0(0,1);bg(0,a*(.12+.55*b),.12,-5.25+1.3*b,a*a0(.5,1.3+g),a0(.4,1+1.6*g),a0(.2,.8)+.4*a6,a0(.4,.9),a0(.06,.13+.1*g),.75)}a&&a<1&&Math.random()<30*b&&bh(a0(-1.4,1.4),a0(-4.5,4.5),a0(.5,1.1),a0(-.05,.05),.5)}for(let a of K){a.t+=b;let[c,d,e,f]=0===a.k?[.35,4.9,0,0]:1===a.k?[2.6,.5,.35,.9]:[.75,0,.3,1.7],g=1-Math.exp(-b*c);a.vx+=(e-a.vx)*g,a.vz+=(f-a.vz)*g,a.vy+=(0-a.vy)*g-d*b,a.x+=a.vx*b,a.y+=a.vy*b,a.z+=a.vz*b,0===a.k&&a.vy<0&&a.y<I(a.x,a.z,m,a5)&&(a.t=a.life,L.length<600&&bh(a.x,a.z,1.6*a.s+.12,-(.12*a.s),1.1*a.s))}for(let a of(K=K.filter(a=>a.t<a.life),bf))(a.z+=a6*b)>70&&(a.z-=160);if((au-=b)<=0&&x<1.5)for(let a of(au=.09,[-.11,.11])){let[b,c,d]=E(aD,a,3.82,1.71);bg(2,b,c,d,a0(-.05,.2),a0(.9,1.4),a0(.2,.4),a0(2.2,3.4),a0(.07,.11),.2)}"over"===k&&(x+=b)})(e),bv(t?0:e),bO(t?0:e),bV=t)};bY=requestAnimationFrame(b0);let b1=()=>(cancelAnimationFrame(bY),c.fail());a.addEventListener("webglcontextlost",b1);let b2=-1,b3=a=>{("mouse"===a.pointerType||a.pointerId===b2)&&(u=bw(a.offsetX,a.offsetY))},b4=b=>{if(!b.button){if("mouse"===b.pointerType){by(b.offsetX,b.offsetY),u=bw(b.offsetX,b.offsetY);return}b2=b.pointerId,a.setPointerCapture(b.pointerId),u=bw(b.offsetX,b.offsetY)}},b5=b=>{b.pointerId===b2&&(b2=-1,u=null,b.offsetX>=0&&b.offsetY>=0&&b.offsetX<=a.clientWidth&&b.offsetY<=a.clientHeight&&by(b.offsetX,b.offsetY))},b6=a=>a.pointerId===b2&&(b2=-1,u=null),b7=a=>"mouse"===a.pointerType&&(u=null);return a.addEventListener("pointermove",b3),a.addEventListener("pointerdown",b4),a.addEventListener("pointerup",b5),a.addEventListener("pointercancel",b6),a.addEventListener("pointerleave",b7),{start(a){l=a,k="play",n=o=0,p=3,q=0,r=1.2,t=!1,G=[],H=[],bG(),c.score(0),c.ammo(p)},menu(){bG(),k="menu",t=!1,G=[],H=[]},shot(a){br=Math.max(0,Math.min(bq.length-1,a))},skip(){"arrive"===k&&(a7||bE(),a7={x:0,z:0},a9=18.5,a6=0,bc=1,bb=!0,bH(!0))},heat(a){a3=a},pause(a){"play"===k&&(t=a),bZ=0,bV=!1},dispose(){cancelAnimationFrame(bY),bX.disconnect(),bd.remove(),a.removeEventListener("pointermove",b3),a.removeEventListener("pointerdown",b4),a.removeEventListener("pointerleave",b7),a.removeEventListener("pointerup",b5),a.removeEventListener("pointercancel",b6),removeEventListener("pointermove",bu),a.removeEventListener("webglcontextlost",b1),setTimeout(()=>a.isConnected||g.free())}}}(l.current,m.current,{ready:()=>bh(!0),fail:()=>bf("load"),score:a=>{a>c.score&&u("score"),c.score=a,K(a)},ammo:a=>{a>c.ammo&&u("ammo"),c.ammo=a,au(a)},fire:()=>u("fire"),sound:u,arrive:()=>{u("horn"),t(-1),bj(!1),r("cut")},cue:t,dry:()=>(u("dry"),n.current)?.animate({translate:["0","-6px","5px","-3px","0"]},{duration:320,easing:"ease-out"}),end:(b,c,d,e)=>{let f=a(),g="endless"===e?c>f.endless:b&&(!f.voyage||d<f.voyage);g&&localStorage.setItem(`wb-${e}`,String("endless"===e?c:d.toFixed(1))),bb(a()),a9({score:c,seconds:d,record:g}),b?u(g?"record":"win"):(0,k.t)("crack",.5),setTimeout(()=>r(b?"won":"over"),b?600:1500)}});if(!d)return requestAnimationFrame(()=>bf("gl")),()=>cancelAnimationFrame(b);o.current=d;let e=a=>{if("cut"===v.current&&("Escape"===a.key||"Enter"===a.key))return d.skip();("Escape"===a.key||"p"===a.key)&&("play"===v.current||"paused"===v.current)&&u("pause"),("Escape"===a.key||"p"===a.key)&&r(a=>"play"===a?"paused":"paused"===a?"play":a),("h"===a.key||"H"===a.key)&&"cut"!==v.current&&bj(a=>!a)},f=()=>document.hidden&&r(a=>"play"===a?"paused":a);return addEventListener("keydown",e),document.addEventListener("visibilitychange",f),()=>{cancelAnimationFrame(b),removeEventListener("keydown",e),document.removeEventListener("visibilitychange",f),q(!1),d.dispose()}},[]),(0,f.useEffect)(()=>{x(bc?"play"===p?1:.45*("paused"!==p):0)},[p,bc]),(0,f.useEffect)(()=>()=>x(0),[]),(0,f.useEffect)(()=>{v.current=p,o.current?.pause("paused"===p)},[p]),(0,f.useEffect)(()=>o.current?.heat(bi),[bi]);let bo=(0,f.useRef)(!1);(0,f.useEffect)(()=>{bo.current&&u("heat"),bo.current=!0},[bi]);let bp=a=>{u("start"),G(a),r("play"),o.current?.start(a)},bq=()=>{o.current?.menu(),bj(!1),r("menu")},br=()=>{(0,k.u)(!bc),bd(!bc),q(!bc)},bs="play"===p||"paused"===p,bt={voyage:{name:c.voyage[0],sub:c.voyage[1](40),meta:ba.voyage?`${c.best} ${a4(ba.voyage)}`:"",go:()=>bp("voyage")},endless:{name:c.endless[0],sub:c.endless[1],meta:ba.endless?`${c.best} ${a5(ba.endless)}`:"",go:()=>bp("endless")},how:{name:c.how[0],sub:c.how[1],go:()=>r("intro")},sound:{name:c.sound[0],sub:c.sound[1],meta:bc?c.on:c.off,go:br},back:{name:c.back[0],sub:c.back[1],go:()=>a.push("/",{scroll:!1})}},bu=a2.map(a=>({id:a,...bt[a]})),bv=a=>(0,e.jsx)("li",{style:{"--i":a},children:(0,e.jsxs)(i.K,{variant:"secondary",className:"wb-item","data-on":bk===a||void 0,"aria-describedby":bk===a?"wb-desc":void 0,onPointerEnter:()=>bl(a),onFocus:()=>bl(a),onClick:()=>(u("pick"),bu[a].go()),children:[(0,e.jsx)("span",{className:"wb-item-n",children:String(a+1).padStart(2,"0")}),(0,e.jsx)("span",{className:"wb-item-name",children:bu[a].name}),bu[a].meta&&(0,e.jsx)("span",{className:"wb-item-meta",children:bu[a].meta})]})},bu[a].id);(0,f.useEffect)(()=>{bn.current=()=>(u("pick"),bu[bk].go())});let bw=(0,f.useRef)(null),bx=(0,f.useRef)(!1);return(0,f.useEffect)(()=>{if("menu"!==p)return;o.current?.shot(bk),bx.current&&u("tick"),bx.current=!0;let a=()=>{let a=bm.current?.querySelectorAll("button")[bk];if(!a||!bw.current||!bm.current)return;let[b,c]=[a.getBoundingClientRect(),bm.current.getBoundingClientRect()];bw.current.style.translate=`0 ${b.top-c.top}px`,bw.current.style.height=`${b.height}px`};return a(),addEventListener("resize",a),()=>removeEventListener("resize",a)},[bk,p]),(0,f.useEffect)(()=>{if("menu"!==p)return;let a=a=>{let b="ArrowDown"===a.key||"s"===a.key?1:"ArrowUp"===a.key||"w"===a.key?-1:0;b?(a.preventDefault(),bl(a=>{let c=(a+b+a2.length)%a2.length;return bm.current?.querySelectorAll("button")[c]?.focus(),c})):"Enter"!==a.key||bm.current?.contains(document.activeElement)||bn.current()};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[p]),(0,e.jsxs)("div",{className:"wb","data-screen":p,children:[(0,e.jsx)("canvas",{ref:l,className:"wb-sea","data-ready":bg&&!be||void 0,"aria-label":c.sea,onContextMenu:a=>{a.preventDefault(),"cut"!==v.current&&bj(a=>!a)}}),(0,e.jsx)("div",{ref:m,"aria-hidden":!0,className:"wb-pops"}),(0,e.jsxs)("header",{className:"wb-top",children:[(0,e.jsx)(i.K,{variant:"secondary",className:a7,iconOnly:!0,leadingIcon:h.J,"aria-label":c.back[0],onClick:()=>a.push("/",{scroll:!1})}),bs&&(0,e.jsxs)("div",{className:"wb-score","aria-live":"polite",children:[(0,e.jsxs)("span",{children:[a5(H),"voyage"===w&&(0,e.jsxs)("span",{className:"wb-dim",children:[" / ",1e3]})]}),"voyage"===w?(0,e.jsx)("i",{className:"wb-track",style:{"--p":Math.min(1,H/1e3)}}):(0,e.jsxs)("span",{className:"wb-dim wb-small",children:[c.best," ",a5(Math.max(ba.endless,H))]})]}),(0,e.jsxs)("div",{className:"wb-tools",children:[(0,e.jsx)(i.K,{variant:"secondary",className:a7,iconOnly:!0,leadingIcon:bc?h.L:h.$,"aria-label":bc?c.soundOff:c.soundOn,onClick:br}),(0,e.jsx)(i.K,{variant:"secondary",className:a7,iconOnly:!0,leadingIcon:h.i,"aria-label":c.heat,"aria-pressed":bi,onClick:()=>bj(a=>!a)}),"play"===p&&(0,e.jsx)(i.K,{variant:"secondary",className:a7,iconOnly:!0,leadingIcon:h.m,"aria-label":c.pause,onClick:()=>r("paused")})]})]}),bi&&(0,e.jsxs)("p",{className:"wb-ir","aria-live":"polite",children:[(0,e.jsx)("span",{children:"IR"}),(0,e.jsx)("i",{"aria-hidden":!0}),(0,e.jsx)("span",{className:"wb-dim",children:c.ir})]}),bs&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-foot",children:[0===H&&(0,e.jsxs)("p",{className:"wb-hint",children:[(0,e.jsx)("span",{className:"wb-hint-mouse",children:c.hint}),(0,e.jsx)("span",{className:"wb-hint-touch",children:c.touchHint})]}),(0,e.jsx)("div",{ref:n,className:"wb-rack","aria-label":c.ready(L),children:[0,1,2].map(a=>(0,e.jsx)("i",{"data-on":a<L||void 0},a))})]}),be&&(0,e.jsxs)(a8,{label:c.bars.error,rtl:d,children:[(0,e.jsx)("h1",{className:"wb-title",children:"gl"===be?c.noGl:c.noLoad}),(0,e.jsx)("p",{className:"wb-text",children:"gl"===be?c.noGlText:c.noLoadText})]}),!bg&&!be&&(0,e.jsx)("p",{className:"wb-load",role:"status",children:c.loading}),"cut"===p&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-cine",children:[s>=0&&(0,e.jsx)("p",{className:"wb-cue","aria-live":"polite",children:c.cues[s]},s),(0,e.jsx)(i.K,{variant:"secondary",className:`${a6} wb-skip`,trailingIcon:h.g,onClick:()=>o.current?.skip(),children:c.skip})]}),"intro"===p&&!be&&(0,e.jsxs)(a8,{label:c.bars.briefing,rtl:d,children:[(0,e.jsx)("h1",{className:"wb-title",children:c.brief}),(0,e.jsxs)("ol",{className:"wb-steps",children:[(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"01"}),(0,e.jsx)("p",{children:c.steps[0]})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"02"}),(0,e.jsxs)("p",{children:[c.steps[1][0],(0,e.jsx)("b",{className:"wb-green",children:"DMS"}),",",c.steps[1][1]]})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"03"}),(0,e.jsx)("p",{children:c.steps[2](1e3)})]})]}),(0,e.jsx)("div",{className:"wb-row",children:(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:()=>{localStorage.setItem("wb-briefed","1"),r("menu")},children:c.gotIt})})]}),"menu"===p&&!be&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-menu",children:[(0,e.jsxs)("div",{className:"wb-brand",children:[(0,e.jsxs)("h1",{className:"wb-logo",children:["Wide ",(0,e.jsx)("br",{}),"Berth"]}),(0,e.jsx)("p",{className:"wb-tag",children:c.tag})]}),(0,e.jsxs)("nav",{ref:bm,className:"wb-nav","aria-label":c.mainMenu,children:[(0,e.jsx)("span",{ref:bw,className:"wb-mark","aria-hidden":!0}),(0,e.jsx)("ul",{className:"wb-list","data-tier":"1",children:[0,1].map(bv)}),(0,e.jsx)("ul",{className:"wb-list","data-tier":"2",children:[2,3,4].map(bv)}),(0,e.jsx)("p",{id:"wb-desc",className:"wb-desc",children:bu[bk].sub},bk)]}),(0,e.jsxs)("p",{className:"wb-legend","aria-hidden":!0,children:[(0,e.jsx)("kbd",{children:"↑"}),(0,e.jsx)("kbd",{children:"↓"}),(0,e.jsx)("span",{children:c.choose}),(0,e.jsx)("kbd",{children:"Enter"}),(0,e.jsx)("span",{children:c.select})]})]}),"paused"===p&&(0,e.jsxs)(a8,{label:c.bars.paused,rtl:d,children:[(0,e.jsx)("h2",{className:"wb-title",children:c.paused}),(0,e.jsxs)("div",{className:"wb-row",children:[(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:()=>r("play"),children:c.resume}),(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:bq,children:c.menu})]})]}),("over"===p||"won"===p)&&(0,e.jsxs)(a8,{label:"won"===p?c.wonBar:c.lostBar,rtl:d,children:[(0,e.jsx)("h2",{className:"wb-title",children:"won"===p?c.won:c.lost}),(0,e.jsxs)("dl",{className:"wb-stats",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.score}),(0,e.jsx)("dd",{children:a5(aD.score)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.time}),(0,e.jsx)("dd",{children:a4(aD.seconds)})]}),aD.record&&(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.record}),(0,e.jsx)("dd",{children:c.newBest})]})]}),(0,e.jsxs)("div",{className:"wb-row",children:[(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:()=>bp(w),children:"won"===p?c.again:c.retry}),"won"===p&&(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:()=>bp("endless"),children:c.endless[0]}),(0,e.jsx)(i.K,{variant:"secondary",className:a6,onClick:bq,children:c.menu})]})]})]})}],10396)}]);