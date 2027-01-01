(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98008,99802,a=>{var b=a.i(71645);let c="lang";a.s(["f",0,function(a,d){let[e,f]=(0,b.useState)("en");return(0,b.useEffect)(()=>{let a;return f("en"===(a=localStorage.getItem(c))||"he"===a?a:navigator.languages.some(a=>a.toLowerCase().startsWith("he")||a.toLowerCase().startsWith("iw"))?"he":"en")},[]),(0,b.useEffect)(()=>{document.documentElement.lang=e;let b="he"===e?d:a,c=()=>{document.title!==b&&(document.title=b)};c();let f=new MutationObserver(c);return f.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),()=>f.disconnect()},[e,a,d]),[e,a=>{localStorage.setItem(c,a),f(a)}]}],98008);let d={HUE:.616,POW:17.6,APOW:1.16,GAIN:.364,WRAP:.323,SHEEN:.969,SHINE:10.2,THROUGH:2.76,SHADOW:.808,TUFT:.233,RADIUS:8,AMB:1.5,EDGE:2.91,HORIZON:.279,LENGTH:1.01},e=.9*(1-1.3/d.RADIUS),f=a=>Number.isInteger(a)?a.toFixed(1):String(a),g=`#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec4 aCol;
layout(location=3) in vec3 aFur; // length, density with eyes open, with eyes shut (calf.py's fur weights)
layout(location=4) in vec4 aJoint;
layout(location=5) in vec4 aWeight;
layout(location=6) in vec3 aDir; // the way his fur stands: his normals, smoothed (COMB)
uniform float uShell, uShut, uPart, uFur;
uniform highp int uKind;
uniform mat4 uModel, uViewProj, uBones[6];
uniform vec3 uSway, uEye, uCentre, uUp;
out vec3 vRest, vNrm, vCol, vWorld;
out float vDens, vLen;
// the .blend's skin colour (calf.py's skin shader): periwinkle above, cream below, pink round his two cheek points
float ease(float t) { t = clamp(t, 0., 1.); return t * t * (3. - 2. * t); }
vec3 skin(vec3 q) {
  vec3 two = mix(vec3(1., .85, .84), vec3(.1, .25, 1.), ease((q.y * .12 + q.z - .19) / .03));
  // ponytail: calf.py's CHEEKS, copied; move them into the glb's extras if his face is ever remade
  float cheek = ease((min(distance(q, vec3(.02088, -.27288, .26054)), distance(q, vec3(.20439, -.19002, .21624))) - .015) / .065);
  return two * mix(vec3(1., .38, .55), vec3(1.), cheek);
}
void main() {
  vec3 p = aPos, n = aNrm, dir = aDir;
  // a blink: his eyes and their sparkles squash shut, toward the line across each eye's middle
  if (uPart > .5 && uKind <= 2) p -= uUp * dot(p - uCentre, uUp) * min(uShut, .95);
  vRest = p;
  if (uPart < .5) { // his skeleton: the .blend's bones bend his tail and swing his flippers
    mat4 skin = uBones[int(aJoint.x)] * aWeight.x + uBones[int(aJoint.y)] * aWeight.y + uBones[int(aJoint.z)] * aWeight.z + uBones[int(aJoint.w)] * aWeight.w;
    p = (skin * vec4(p, 1.)).xyz;
    n = mat3(skin) * n;
    dir = mat3(skin) * dir;
  }
  // his fur: this shell's height up the strands, combed a little back toward his tail as in the .blend; the strands
  // trail behind as he moves
  float len = uPart > .5 ? 0. : aFur.x * uFur;
  if (uPart < .5) p += normalize(dir) * len * uShell + vec3(0., .15, 0.) * len * uShell * uShell;
  vec4 wp = uModel * vec4(p, 1.);
  wp.xyz += uSway * uShell * uShell * aFur.x;
  // his smile, blowhole and lids float ~1cm off his skin in the .blend, over the short fur round them: they keep
  // that centimetre against his fur here
  if (uPart > .5 && uKind >= 3) wp.xyz += normalize(uEye - wp.xyz) * .01;
  vWorld = wp.xyz;
  vNrm = mat3(uModel) * (uPart > .5 ? n : dir);
  // his fur takes that colour where each strand is, as the .blend's hair does: strands reaching out of his cheeks' pink
  // turn blue
  vCol = uPart > .5 ? aCol.rgb : skin(vRest + normalize(aDir) * len * uShell + vec3(0., .15, 0.) * len * uShell * uShell);
  vDens = mix(aFur.y, aFur.z, uShut);
  vLen = aFur.x;
  gl_Position = uViewProj * wp;
}`,h=`#version 300 es
precision highp float;
in vec3 vRest, vNrm, vCol, vWorld;
in float vDens, vLen;
uniform float uShell, uShut, uPart, uFur, uFrizz, uFrizzTips, uExposure;
uniform highp int uKind;
uniform vec3 uEye, uSea, uLightAt[4], uLightAim[4], uLightCol[4];
uniform float uLightSize[4];
uniform mediump sampler3D uAgx;
out vec4 o;
const float PI = 3.14159265, SOLID = ${f(e)};
// his fur, fitted lamp by lamp to Cycles renders of pip.blend: its strands show their colour C as Cycles' Principled
// Hair does, each channel exp(-HUE ln(C)^2) (so his cream stays cream and the pink in his blue cheeks goes deep blue),
// deeper still (^POW) where light wraps into the pile and ^APOW in the sea's light all round; a white sheen runs across
// the strands, their tips glow from behind, the pile shades itself, a deep pile gives back more light than a short one
// (LENGTH), the tufts part, and the strands are thick enough at the root (RADIUS, in strand spacings) to make a solid
// pile out to most of their length
const float ${Object.entries(d).map(([a,b])=>`${a} = ${f(b)}`).join(", ")};
float hash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// AgX as the .blend's own Blender forms it: its view transform baked into a 33^3 table over AgX's log range
// (scripts/art/agx_lut.py), so his colours roll off exactly as in its renders
vec3 agx(vec3 v) {
  return texture(uAgx, ((clamp(log2(max(v, 1e-10)), -12.47393, 4.026069) + 12.47393) / 16.499999 * 32. + .5) / 33.).rgb;
}
// the .blend's lights: its sea all round, and four area lights (a warm key, two cool rims behind, a soft fill)
vec3 lit(vec3 c, vec3 N, vec3 V, float hair, float h, float tip) {
  vec3 lc = log(max(c, 1e-4)), near = mix(c, exp(-HUE * lc * lc), hair), deep = mix(c, pow(near, vec3(POW)), hair);
  vec3 sum = mix(c, pow(near, vec3(APOW)), hair) * uSea * AMB;
  for (int i = 0; i < 4; i++) {
    vec3 d = uLightAt[i] - vWorld;
    float r2 = dot(d, d);
    vec3 L = d * inversesqrt(r2);
    vec3 E = uLightCol[i] * max(dot(uLightAim[i], -L), 0.) / (PI * r2);
    float nl = dot(N, L), w = WRAP * hair;
    float direct = max(nl, 0.), wrapped = max((nl + w) / (1. + w), 0.);
    // his body hides a lamp below this height's horizon: a tip 5cm out on his 20cm head sees ~37 degrees round him
    float seen = mix(1., smoothstep(-HORIZON * h - .05, -HORIZON * h + .05, nl), hair);
    // and the fur above this height shades light on its way in, as the .blend's strands shade each other: little when
    // it comes down along them, a lot when it crosses them (so a lamp behind him lights only his tips at the edge)
    float shade = seen * mix(1., exp(-SHADOW * (1. - h) * sqrt(max(1. - nl * nl, 0.)) / max(nl, .05)), hair);
    float across = dot(N, normalize(L + V)); // Kajiya-Kay: his strands stand out along N
    float sheen = hair * h * SHEEN * pow(sqrt(max(1. - across * across, 0.)), SHINE);
    float through = hair * tip * pow(max(dot(-V, L), 0.), 2.) * pow(1. - abs(dot(N, V)), EDGE) * THROUGH;
    sum += E * ((near * direct + deep * (wrapped - direct)) / PI + near * through + sheen / PI) * shade;
  }
  return sum * GAIN;
}
void main() {
  vec3 N = normalize(vNrm), V = normalize(uEye - vWorld);
  vec3 col;
  if (uPart > .5) {
    if (uKind == 4 && uShut < .85) discard; // his closed eyes, once his eyes have squashed shut
    if ((uKind == 1 || uKind == 2) && uShut > .95) discard;
    if (uKind == 2) col = vec3(3.); // a sparkle: the .blend's glint glows at 3
    else if (uKind == 1) {
      // the .blend's lamps don't light his eyes, but their glossy coat still mirrors the lamps' glowing discs (the
      // big soft fill below them shows as a grey disc), and the sea, and his blue fur all round them
      vec3 R = reflect(-V, N), lamps = vec3(0.);
      for (int i = 0; i < 4; i++) {
        float t = dot(uLightAt[i] - vWorld, uLightAim[i]) / dot(R, uLightAim[i]);
        float r = uLightSize[i] * .5;
        if (t > 0.) lamps += uLightCol[i] / (PI * PI * r * r) * (1. - smoothstep(r * .97, r, length(vWorld + R * t - uLightAt[i])));
      }
      vec3 fur = vec3(.03, .1, .4);
      float f = min(2. * (.04 + .96 * pow(1. - max(dot(N, V), 0.), 5.)), 1.); // a coat over a glossy eye: two layers of shine
      col = vCol * uSea + .05 * fur + f * (uSea + fur + lamps);
    } else col = lit(vCol, N, V, 0., 0., 0.);
    o = vec4(agx(col * uExposure), 1.);
    return;
  }
  float h = uShell, tip = h, a = 1., tuft = 1.;
  if (h > 0.) {
    if (vDens < .1) discard; // bare round his eyes and mouth
    if (h > SOLID) {
      // strands every ~1.6mm, 90% of full length or (three in ten) full length as the .blend's children are, each
      // frizzed as its are: wandering a little all along, more at the tip
      vec3 frizz = vec3(noise(vRest * 160. + 3.1), noise(vRest * 160. + 7.7), noise(vRest * 160. + 11.3)) - .5;
      vec3 q = (vRest + frizz * (uFrizz * h + uFrizzTips * h * h * h) * 2.) * 620.;
      vec3 cell = floor(q);
      float strand = hash(cell) < .3 ? 1. : .9;
      if (h > strand) discard;
      vec3 at = (vec3(hash(cell + 1.7), hash(cell + 3.1), hash(cell + 5.3)) - .5) * .5;
      float d = length(fract(q) - .5 - at);
      tip = h / strand;
      a = clamp((RADIUS * (1. - tip) - d) / max(fwidth(d), 1e-4) + .5, 0., 1.); // a tapering strand, its edge soft
    }
    a *= smoothstep(.1, .7, vDens); // thinner round his face, as the .blend's density map thins its strands
    if (a < .01) discard;
    tuft = mix(1. - TUFT, 1., noise(vRest * 140.)); // his shading parts in tufts ~7mm across
  }
  col = lit(vCol, N, V, 1., h, tip) * tuft * exp2(LENGTH * (vLen - .75));
  o = vec4(agx(col * uExposure) * a, a);
}`;function i(a,b,c){let d=a.createShader(b);if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(d)??"shader");return d}let j=(a,b)=>{let c=new Float32Array(16);for(let d=0;d<4;d++)for(let e=0;e<4;e++)for(let f=0;f<4;f++)c[4*e+d]+=a[4*f+d]*b[4*e+f];return c},k=(a,b,c)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,a,b,c,1]),l=(a,b,c)=>new Float32Array([a,0,0,0,0,b,0,0,0,0,c,0,0,0,0,1]),m=(a,b)=>{let c=b*Math.PI/180,d=Math.cos(c),e=Math.sin(c),f=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),[g,h]=0===a?[1,2]:1===a?[2,0]:[0,1];return f[4*g+g]=d,f[4*h+g]=-e,f[4*g+h]=e,f[4*h+h]=d,f},n=[0,-2.3,.66],o=Math.hypot(n[0]-0,n[1]-.04,n[2]-.28);function p(a){let b=[0-n[0],.02-n[1],.28-n[2]],c=Math.hypot(...b),d=b.map(a=>a/c),e=[d[1]-0*d[2],0*d[2]-d[0],0],f=Math.hypot(...e),g=e.map(a=>a/f),h=[g[1]*d[2]-g[2]*d[1],g[2]*d[0]-g[0]*d[2],g[0]*d[1]-g[1]*d[0]],i=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],k=new Float32Array([g[0],h[0],-d[0],0,g[1],h[1],-d[1],0,g[2],h[2],-d[2],0,-i(g,n),-i(h,n),i(d,n),1]),l=1/Math.tan(27*Math.PI/360);return j(new Float32Array([l/a,0,0,0,0,l,0,0,0,0,-5.5/4.5,-1,0,0,-5/4.5,0]),k)}let q=(a,b,c)=>[a,-c,b],r={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},s={5126:Float32Array,5123:Uint16Array,5121:Uint8Array,5125:Uint32Array};a.s(["$",0,m,"I",0,j,"V",0,k,"Z",0,l,"k",0,async function(a){let b=a.getContext("webgl2",{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!b)return null;let[c,d]=await Promise.all([fetch("/tidewater/sea/pip.glb").then(a=>a.ok?a.arrayBuffer():null),fetch("/tidewater/sea/agx.png").then(a=>a.ok?a.blob():null).then(a=>a&&createImageBitmap(a,{colorSpaceConversion:"none",premultiplyAlpha:"none"}))]);if(!c||!d)return null;for(let a of(b.bindTexture(b.TEXTURE_3D,b.createTexture()),b.texImage3D(b.TEXTURE_3D,0,b.RGB8,33,33,33,0,b.RGB,b.UNSIGNED_BYTE,d),b.texParameteri(b.TEXTURE_3D,b.TEXTURE_MIN_FILTER,b.LINEAR),[b.TEXTURE_WRAP_S,b.TEXTURE_WRAP_T,b.TEXTURE_WRAP_R]))b.texParameteri(b.TEXTURE_3D,a,b.CLAMP_TO_EDGE);let f=b.createProgram();if(b.attachShader(f,i(b,b.VERTEX_SHADER,g)),b.attachShader(f,i(b,b.FRAGMENT_SHADER,h)),b.linkProgram(f),!b.getProgramParameter(f,b.LINK_STATUS))return null;let t=new DataView(c).getUint32(12,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(c,20,t))),v=20+t+8,w=a=>{let b=u.accessors[a];return new s[b.componentType](c,v+(u.bufferViews[b.bufferView].byteOffset??0)+(b.byteOffset??0),b.count*r[b.type])},x=JSON.parse(u.scenes[0].extras?.pip??"{}"),y=[],z=(a,b)=>{y[a]=j(b,(({translation:[a,b,c]=[0,0,0],rotation:[d,e,f,g]=[0,0,0,1],scale:[h,i,j]=[1,1,1]})=>new Float32Array([(1-2*(e*e+f*f))*h,2*(d*e+f*g)*h,2*(d*f-e*g)*h,0,2*(d*e-f*g)*i,(1-2*(d*d+f*f))*i,2*(e*f+d*g)*i,0,2*(d*f+e*g)*j,2*(e*f-d*g)*j,(1-2*(d*d+e*e))*j,0,a,b,c,1]))(u.nodes[a])),u.nodes[a].children?.forEach(b=>z(b,y[a]))},A=new Set(u.nodes.flatMap(a=>a.children??[]));u.nodes.forEach((a,b)=>A.has(b)||z(b,k(0,0,0)));let B=(a,c)=>{let d=b.createVertexArray();b.bindVertexArray(d);let e=Float32Array.from(w(a.attributes.POSITION)),f=Float32Array.from(w(a.attributes.NORMAL));for(let a=0;a<e.length;a+=3){let[b,d,g]=[e[a],e[a+1],e[a+2]],[h,i,j]=[f[a],f[a+1],f[a+2]];if(c){[b,d,g]=[0,1,2].map(a=>c[a]*b+c[4+a]*d+c[8+a]*g+c[12+a]);let a=a=>[c[4*a],c[4*a+1],c[4*a+2]],e=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],[f,k,l]=[e(a(1),a(2)),e(a(2),a(0)),e(a(0),a(1))];[h,i,j]=[0,1,2].map(a=>f[a]*h+k[a]*i+l[a]*j)}e.set(q(b,d,g),a),f.set(q(h,i,j),a)}let g=(a,c,d,e,f=!1)=>{b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,c,b.STATIC_DRAW),b.enableVertexAttribArray(a),b.vertexAttribPointer(a,d,e,f,0,0)};g(0,e,3,b.FLOAT),g(1,f,3,b.FLOAT);let h=(b,c,d=!1)=>{let e=a.attributes[c];void 0!==e&&g(b,w(e),r[u.accessors[e].type],u.accessors[e].componentType,d)};h(2,"COLOR_0",!0),h(3,"_FUR"),h(4,"JOINTS_0"),h(5,"WEIGHTS_0"),void 0!==a.attributes._FUR&&g(6,((a,b,c)=>{let d=new Map,e=Int32Array.from({length:a.length/3},(b,c)=>{let e=`${a[3*c].toFixed(5)} ${a[3*c+1].toFixed(5)} ${a[3*c+2].toFixed(5)}`;return d.has(e)||d.set(e,d.size),d.get(e)}),f=new Float32Array(3*d.size);e.forEach((a,c)=>[0,1,2].forEach(d=>f[3*a+d]+=b[3*c+d]));let g=(a,b)=>{for(let c=0;c<a.length;c+=3){let d=Math.hypot(a[c],a[c+1],a[c+2]);if(d>1e-6)for(let b=0;b<3;b++)a[c+b]/=d;else for(let d=0;d<3;d++)a[c+d]=b[c+d]}return a};f=g(f,f);for(let a=0;a<20;a++){let a=f.slice();for(let b=0;b<c.length;b+=3){let[d,g,h]=[e[c[b]],e[c[b+1]],e[c[b+2]]];for(let b=0;b<3;b++)a[3*d+b]+=f[3*g+b]+f[3*h+b],a[3*g+b]+=f[3*d+b]+f[3*h+b],a[3*h+b]+=f[3*d+b]+f[3*g+b]}f=g(a,f)}return Float32Array.from({length:a.length},(a,b)=>f[3*e[b/3|0]+b%3])})(e,f,w(a.indices)),3,b.FLOAT);let i=u.accessors[a.indices];return b.bindBuffer(b.ELEMENT_ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ELEMENT_ARRAY_BUFFER,w(a.indices),b.STATIC_DRAW),b.bindVertexArray(null),{vao:d,count:i.count,type:i.componentType}},C=u.nodes.find(a=>void 0!==a.skin),D=u.meshes[C.mesh].primitives[0],E=B(D),F=w(D.attributes._FUR),G=w(D.indices),H=a=>.7>Math.min(F[3*a+1],F[3*a+2]),I=[];for(let a=0;a<G.length;a+=3)(H(G[a])||H(G[a+1])||H(G[a+2]))&&I.push(G[a],G[a+1],G[a+2]);let J=new G.constructor(G.length+I.length);J.set(G),J.set(I,G.length),b.bindVertexArray(E.vao),b.bufferData(b.ELEMENT_ARRAY_BUFFER,J,b.STATIC_DRAW),b.bindVertexArray(null);let K=G.length*G.BYTES_PER_ELEMENT,L={eye:1,sparkle:2,smile:3,blowhole:3,lid:4},M=a=>L[u.nodes[a].name.split(".")[0]]??3,N=u.nodes.flatMap((a,b)=>{if(1!==M(b))return[];let c=y[b],d=Math.hypot(c[8],c[9],c[10]);return[{at:q(c[12],c[13],c[14]),up:q(-c[8]/d,-c[9]/d,-c[10]/d)}]}),O=u.nodes.flatMap((a,b)=>{if(void 0===a.mesh||void 0!==a.skin)return[];let c=u.meshes[a.mesh].primitives[0],d=u.materials[c.material??0]?.pbrMetallicRoughness?.baseColorFactor??[1,1,1],e=q(y[b][12],y[b][13],y[b][14]),f=N.reduce((a,b)=>Math.hypot(...b.at.map((a,b)=>a-e[b]))<Math.hypot(...a.at.map((a,b)=>a-e[b]))?b:a);return[{...B(c,y[b]),kind:M(b),colour:d.slice(0,3),eye:f}]}),P=u.skins[0],Q=w(P.inverseBindMatrices),R=P.joints.map((a,b)=>{let c=Q.subarray(16*b,16*b+16),d=[0,1,2].map(a=>-(c[4*a]*c[12]+c[4*a+1]*c[13]+c[4*a+2]*c[14]));return{name:u.nodes[a].name,head:q(d[0],d[1],d[2])}}),S=(a,b)=>j(k(a[0],a[1],a[2]),j(m(0,b),k(-a[0],-a[1],-a[2])));b.useProgram(f);let T=x.lights.map(a=>({at:q(a.at[0],a.at[1],a.at[2]),aim:q(a.aim[0],a.aim[1],a.aim[2]),col:a.colour.map(b=>b*a.watts)}));b.uniform3fv(b.getUniformLocation(f,"uLightAt"),T.flatMap(a=>a.at)),b.uniform3fv(b.getUniformLocation(f,"uLightAim"),T.flatMap(a=>a.aim)),b.uniform3fv(b.getUniformLocation(f,"uLightCol"),T.flatMap(a=>a.col)),b.uniform1fv(b.getUniformLocation(f,"uLightSize"),x.lights.map(a=>a.size)),b.uniform3fv(b.getUniformLocation(f,"uSea"),x.sea),b.uniform1f(b.getUniformLocation(f,"uFur"),x.fur.length),b.uniform1f(b.getUniformLocation(f,"uFrizz"),x.fur.frizz),b.uniform1f(b.getUniformLocation(f,"uFrizzTips"),x.fur.frizzTips),b.uniform1f(b.getUniformLocation(f,"uExposure"),1),b.uniform3fv(b.getUniformLocation(f,"uEye"),n);let U={shell:b.getUniformLocation(f,"uShell"),shut:b.getUniformLocation(f,"uShut"),part:b.getUniformLocation(f,"uPart"),kind:b.getUniformLocation(f,"uKind"),model:b.getUniformLocation(f,"uModel"),viewProj:b.getUniformLocation(f,"uViewProj"),bones:b.getUniformLocation(f,"uBones"),sway:b.getUniformLocation(f,"uSway"),centre:b.getUniformLocation(f,"uCentre"),up:b.getUniformLocation(f,"uUp")},V=p(1),W=40;return{resize(b,c){a.width=b,a.height=c,V=p(b/c),W=Math.min(40,Math.max(8,Math.ceil(1.25*(x.fur.length*c/(2*o*Math.tan(27*Math.PI/360))))))},draw(c){b.viewport(0,0,a.width,a.height),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT|b.DEPTH_BUFFER_BIT),b.enable(b.DEPTH_TEST),b.enable(b.CULL_FACE),b.useProgram(f);let d=1+c.squish,g=k(0,.04,.28+c.bob);g=j(g,m(2,c.yaw)),g=j(g,m(1,c.roll)),g=j(g,m(0,-c.pitch)),g=j(g,l(c.breath*Math.sqrt(d),c.breath*Math.sqrt(d),c.breath/d)),g=j(g,k(-0,-.04,-.28));let h={},i=k(0,0,0);for(let a of R)a.name.startsWith("tail")?h[a.name]=i=j(i,S(a.head,-c.tail[Number(a.name.slice(5))-1])):a.name.startsWith("flipper")?h[a.name]=S(a.head,a.head[0]<0?c.paddleL:c.paddleR):h[a.name]=k(0,0,0);let n=new Float32Array(16*R.length);for(let a of(R.forEach((a,b)=>n.set(h[a.name],16*b)),b.uniformMatrix4fv(U.bones,!1,n),b.uniformMatrix4fv(U.model,!1,g),b.uniformMatrix4fv(U.viewProj,!1,V),b.uniform1f(U.shut,c.shut),b.uniform3fv(U.sway,c.sway),b.uniform1f(U.part,1),b.uniform1f(U.shell,0),b.vertexAttrib4f(2,0,0,0,1),O))b.uniform1i(U.kind,a.kind),b.uniform3fv(U.centre,a.eye.at),b.uniform3fv(U.up,a.eye.up),b.vertexAttrib4f(2,a.colour[0],a.colour[1],a.colour[2],1),b.bindVertexArray(a.vao),b.drawElements(b.TRIANGLES,a.count,a.type,0);b.uniform1f(U.part,0),b.bindVertexArray(E.vao),b.enable(b.BLEND),b.blendFunc(b.ONE,b.ONE_MINUS_SRC_ALPHA);for(let a=0;a<=W;a++)b.uniform1f(U.shell,a/W),(a+1)/W<=e?b.drawElements(b.TRIANGLES,I.length,E.type,K):b.drawElements(b.TRIANGLES,E.count,E.type,0);b.disable(b.BLEND)},dispose(){b.getExtension("WEBGL_lose_context")?.loseContext()}}},"n",0,i],99802)},88958,a=>{var b=a.i(43476),c=a.i(22016),d=a.i(71645),e=a.i(98008),f=a.i(75588),g=a.i(56369);a.s(["Lost",0,function(){let[h]=(0,e.f)("Lost at sea · AntiStrike · The Planktons","אבודים בים · AntiStrike · הפלנקטונים"),i=(0,d.useRef)(null),[j,k]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{let b,c=!1;return a.A(15631).then(a=>a.sea(i.current,(0,g.c)())).then(a=>c?a():(b=a,requestAnimationFrame(()=>k(!0)))).catch(()=>void 0),()=>{c=!0,b?.()}},[]),(0,b.jsxs)("main",{className:"lost relative min-h-svh overflow-hidden",children:[(0,b.jsxs)("picture",{children:[(0,b.jsx)("source",{media:"(max-aspect-ratio: 1/1)",srcSet:"/tidewater/lost/phone.webp"}),(0,b.jsx)("img",{className:"lost-sea",src:"/tidewater/lost/desk.webp",alt:""})]}),(0,b.jsx)("canvas",{ref:i,className:"lost-sea lost-live","data-on":j||void 0,"aria-hidden":!0}),(0,b.jsx)("h1",{className:"sr-only",children:"he"===h?"404: העמוד לא נמצא":"404: page not found"}),(0,b.jsx)(c.default,{href:"/",className:"box-btn lost-home h-11 items-center px-5 font-ui text-voyage-ui outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",children:(0,b.jsx)(f.J,{text:"he"===h?"חזרה לדף הבית":"Return home"})})]})}])},22016,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={default:function(){return r},useLinkStatus:function(){return t}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809),g=a.r(43476),h=f._(a.r(71645)),i=a.r(95057),j=a.r(8372),k=a.r(18581),l=a.r(18967),m=a.r(5550),n=a.r(88540),o=a.r(91949),p=a.r(73668),q=a.r(9396);function r(b){var c;let d,e,f,r,[t,u]=(0,h.useOptimistic)(o.IDLE_LINK_STATUS),v=(0,h.useRef)(null),{href:w,as:x,children:y,prefetch:z=null,passHref:A,replace:B,shallow:C,scroll:D,onClick:E,onMouseEnter:F,onTouchStart:G,legacyBehavior:H=!1,onNavigate:I,transitionTypes:J,ref:K,unstable_dynamicOnHover:L,...M}=b;d=y,H&&("string"==typeof d||"number"==typeof d)&&(d=(0,g.jsx)("a",{children:d}));let N=h.default.useContext(j.AppRouterContext),O=!1!==z;switch(z){case!0:case"prefetch":e=q.AppStage.Prefetch;break;case"navigation":e=q.AppStage.Navigation;break;default:e=q.AppStage.Shell}let P="string"==typeof(c=x||w)?c:(0,i.formatUrl)(c);if(H){if(d?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");f=h.default.Children.only(d)}let Q=H?f&&"object"==typeof f&&f.ref:K,R,S=h.default.useCallback(a=>(null!==N&&(v.current=(0,o.mountLinkInstance)(a,P,N,e,O,u,R)),()=>{v.current&&((0,o.unmountLinkForCurrentNavigation)(v.current),v.current=null),(0,o.unmountPrefetchableInstance)(a)}),[O,P,N,e,u,R]),T={ref:(0,k.useMergedRef)(S,Q),onClick(b){H||"function"!=typeof E||E(b),H&&f.props&&"function"==typeof f.props.onClick&&f.props.onClick(b),!N||b.defaultPrevented||function(b,c,d,e,f,g,h,i="none"){if("u">typeof window){let j,{nodeName:k}=b.currentTarget;if("A"===k.toUpperCase()&&((j=b.currentTarget.getAttribute("target"))&&"_self"!==j||b.metaKey||b.ctrlKey||b.shiftKey||b.altKey||b.nativeEvent&&2===b.nativeEvent.which)||b.currentTarget.hasAttribute("download"))return;if(!(0,p.isLocalURL)(c)){e&&(b.preventDefault(),location.replace(c));return}if(b.preventDefault(),g){let a=!1;if(g({preventDefault:()=>{a=!0}}),a)return}let{navigate:l}=a.r(32916);l(c,e?"replace":"push",!1===f?n.ScrollBehavior.NoScroll:n.ScrollBehavior.Default,d.current,h,i)}}(b,P,v,B,D,I,J,!1===z?"none":!0===z||"prefetch"===z||"navigation"===z?"full":"auto")},onMouseEnter(a){H||"function"!=typeof F||F(a),H&&f.props&&"function"==typeof f.props.onMouseEnter&&f.props.onMouseEnter(a),N&&O&&(0,o.onNavigationIntent)(a.currentTarget,!0===L)},onTouchStart:function(a){H||"function"!=typeof G||G(a),H&&f.props&&"function"==typeof f.props.onTouchStart&&f.props.onTouchStart(a),N&&O&&(0,o.onNavigationIntent)(a.currentTarget,!0===L)}};return(0,l.isAbsoluteUrl)(P)?T.href=P:H&&!A&&("a"!==f.type||"href"in f.props)||(T.href=(0,m.addBasePath)(P)),r=H?h.default.cloneElement(f,T):(0,g.jsx)("a",{...M,...T,children:d}),(0,g.jsx)(s.Provider,{value:t,children:r})}let s=(0,h.createContext)(o.IDLE_LINK_STATUS),t=()=>(0,h.useContext)(s);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},95057,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={formatUrl:function(){return h},formatWithValidation:function(){return j},urlObjectKeys:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809)._(a.r(98183)),g=/https?|ftp|gopher|file/;function h(a){let{auth:b,hostname:c}=a,d=a.protocol||"",e=a.pathname||"",h=a.hash||"",i=a.query||"",j=!1;b=b?encodeURIComponent(b).replace(/%3A/i,":")+"@":"",a.host?j=b+a.host:c&&(j=b+(~c.indexOf(":")?`[${c}]`:c),a.port&&(j+=":"+a.port)),i&&"object"==typeof i&&(i=String(f.urlQueryToSearchParams(i)));let k=a.search||i&&`?${i}`||"";return d&&!d.endsWith(":")&&(d+=":"),a.slashes||(!d||g.test(d))&&!1!==j?(j="//"+(j||""),e&&"/"!==e[0]&&(e="/"+e)):j||(j=""),h&&"#"!==h[0]&&(h="#"+h),k&&"?"!==k[0]&&(k="?"+k),e=e.replace(/[?#]/g,encodeURIComponent),k=k.replace("#","%23"),`${d}${j}${e}${k}${h}`}let i=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function j(a){return h(a)}},73668,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"isLocalURL",{enumerable:!0,get:function(){return f}});let d=a.r(18967),e=a.r(52817);function f(a){if(!(0,d.isAbsoluteUrl)(a))return!0;try{let b=(0,d.getLocationOrigin)(),c=new URL(a,b);return c.origin===b&&(0,e.hasBasePath)(c.pathname)}catch(a){return!1}}},18967,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={DecodeError:function(){return q},MiddlewareNotFoundError:function(){return u},MissingStaticPage:function(){return t},NormalizeError:function(){return r},PageNotFoundError:function(){return s},SP:function(){return o},ST:function(){return p},WEB_VITALS:function(){return f},execOnce:function(){return g},getDisplayName:function(){return l},getLocationOrigin:function(){return j},getURL:function(){return k},isAbsoluteUrl:function(){return i},isResSent:function(){return m},loadGetInitialProps:function(){return async function a(b,c){let d=c.res||c.ctx&&c.ctx.res;if(!b.getInitialProps)return c.ctx&&c.Component?{pageProps:await a(c.Component,c.ctx)}:{};let e=await b.getInitialProps(c);if(d&&m(d))return e;if(!e)throw Error(`"${l(b)}.getInitialProps()" should resolve to an object. But found "${e}" instead.`);return e}},normalizeRepeatedSlashes:function(){return n},stringifyError:function(){return v}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=["CLS","FCP","INP","LCP","TTFB"];function g(a){let b,c=!1;return(...d)=>(c||(c=!0,b=a(...d)),b)}let h=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,i=a=>{let b=a.charCodeAt(0);return!!(b>=65&&b<=90||b>=97&&b<=122)&&h.test(a)};function j(){let{protocol:a,hostname:b,port:c}=window.location;return`${a}//${b}${c?":"+c:""}`}function k(){let{href:a}=window.location,b=j();return a.substring(b.length)}function l(a){return"string"==typeof a?a:a.displayName||a.name||"Unknown"}function m(a){return a.finished||a.headersSent}function n(a){let b=a.split("?");return b[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(b[1]?`?${b.slice(1).join("?")}`:"")}let o="u">typeof performance,p=o&&["mark","measure","getEntriesByName"].every(a=>"function"==typeof performance[a]);class q extends Error{}class r extends Error{}class s extends Error{constructor(a){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${a}`}}class t extends Error{constructor(a,b){super(),this.message=`Failed to load static file for page: ${a} ${b}`}}class u extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function v(a){return JSON.stringify({message:a.message,stack:a.stack})}}]);})()