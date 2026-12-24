(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98008,99802,a=>{"use strict";var b=a.i(71645);let c="lang";a.s(["f",0,function(){let[a,d]=(0,b.useState)("en");return(0,b.useEffect)(()=>{let a;return d("en"===(a=localStorage.getItem(c))||"he"===a?a:navigator.languages.some(a=>a.toLowerCase().startsWith("he")||a.toLowerCase().startsWith("iw"))?"he":"en")},[]),(0,b.useEffect)(()=>{document.documentElement.lang=a},[a]),[a,a=>{localStorage.setItem(c,a),d(a)}]}],98008);let d={HUE:.616,POW:17.6,APOW:1.16,GAIN:.364,WRAP:.323,SHEEN:.969,SHINE:10.2,THROUGH:2.76,SHADOW:.808,TUFT:.233,RADIUS:8,AMB:1.5,EDGE:2.91,HORIZON:.279,LENGTH:1.01},e=.9*(1-1.3/d.RADIUS),f=a=>Number.isInteger(a)?a.toFixed(1):String(a),g=`#version 300 es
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
}`;function i(a,b,c){let d=a.createShader(b);if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(d)??"shader");return d}let j=(a,b)=>{let c=new Float32Array(16);for(let d=0;d<4;d++)for(let e=0;e<4;e++)for(let f=0;f<4;f++)c[4*e+d]+=a[4*f+d]*b[4*e+f];return c},k=(a,b,c)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,a,b,c,1]),l=(a,b,c)=>new Float32Array([a,0,0,0,0,b,0,0,0,0,c,0,0,0,0,1]),m=(a,b)=>{let c=b*Math.PI/180,d=Math.cos(c),e=Math.sin(c),f=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),[g,h]=0===a?[1,2]:1===a?[2,0]:[0,1];return f[4*g+g]=d,f[4*h+g]=-e,f[4*g+h]=e,f[4*h+h]=d,f},n=[0,-2.3,.66],o=Math.hypot(n[0]-0,n[1]-.04,n[2]-.28);function p(a){let b=[0-n[0],.02-n[1],.28-n[2]],c=Math.hypot(...b),d=b.map(a=>a/c),e=[d[1]-0*d[2],0*d[2]-d[0],0],f=Math.hypot(...e),g=e.map(a=>a/f),h=[g[1]*d[2]-g[2]*d[1],g[2]*d[0]-g[0]*d[2],g[0]*d[1]-g[1]*d[0]],i=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],k=new Float32Array([g[0],h[0],-d[0],0,g[1],h[1],-d[1],0,g[2],h[2],-d[2],0,-i(g,n),-i(h,n),i(d,n),1]),l=1/Math.tan(27*Math.PI/360);return j(new Float32Array([l/a,0,0,0,0,l,0,0,0,0,-5.5/4.5,-1,0,0,-5/4.5,0]),k)}let q=(a,b,c)=>[a,-c,b],r={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},s={5126:Float32Array,5123:Uint16Array,5121:Uint8Array,5125:Uint32Array};a.s(["$",0,m,"I",0,j,"V",0,k,"Z",0,l,"k",0,async function(a){let b=a.getContext("webgl2",{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!b)return null;let[c,d]=await Promise.all([fetch("/tidewater/sea/pip.glb").then(a=>a.ok?a.arrayBuffer():null),fetch("/tidewater/sea/agx.png").then(a=>a.ok?a.blob():null).then(a=>a&&createImageBitmap(a,{colorSpaceConversion:"none",premultiplyAlpha:"none"}))]);if(!c||!d)return null;for(let a of(b.bindTexture(b.TEXTURE_3D,b.createTexture()),b.texImage3D(b.TEXTURE_3D,0,b.RGB8,33,33,33,0,b.RGB,b.UNSIGNED_BYTE,d),b.texParameteri(b.TEXTURE_3D,b.TEXTURE_MIN_FILTER,b.LINEAR),[b.TEXTURE_WRAP_S,b.TEXTURE_WRAP_T,b.TEXTURE_WRAP_R]))b.texParameteri(b.TEXTURE_3D,a,b.CLAMP_TO_EDGE);let f=b.createProgram();if(b.attachShader(f,i(b,b.VERTEX_SHADER,g)),b.attachShader(f,i(b,b.FRAGMENT_SHADER,h)),b.linkProgram(f),!b.getProgramParameter(f,b.LINK_STATUS))return null;let t=new DataView(c).getUint32(12,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(c,20,t))),v=20+t+8,w=a=>{let b=u.accessors[a];return new s[b.componentType](c,v+(u.bufferViews[b.bufferView].byteOffset??0)+(b.byteOffset??0),b.count*r[b.type])},x=JSON.parse(u.scenes[0].extras?.pip??"{}"),y=[],z=(a,b)=>{y[a]=j(b,(({translation:[a,b,c]=[0,0,0],rotation:[d,e,f,g]=[0,0,0,1],scale:[h,i,j]=[1,1,1]})=>new Float32Array([(1-2*(e*e+f*f))*h,2*(d*e+f*g)*h,2*(d*f-e*g)*h,0,2*(d*e-f*g)*i,(1-2*(d*d+f*f))*i,2*(e*f+d*g)*i,0,2*(d*f+e*g)*j,2*(e*f-d*g)*j,(1-2*(d*d+e*e))*j,0,a,b,c,1]))(u.nodes[a])),u.nodes[a].children?.forEach(b=>z(b,y[a]))},A=new Set(u.nodes.flatMap(a=>a.children??[]));u.nodes.forEach((a,b)=>A.has(b)||z(b,k(0,0,0)));let B=(a,c)=>{let d=b.createVertexArray();b.bindVertexArray(d);let e=Float32Array.from(w(a.attributes.POSITION)),f=Float32Array.from(w(a.attributes.NORMAL));for(let a=0;a<e.length;a+=3){let[b,d,g]=[e[a],e[a+1],e[a+2]],[h,i,j]=[f[a],f[a+1],f[a+2]];if(c){[b,d,g]=[0,1,2].map(a=>c[a]*b+c[4+a]*d+c[8+a]*g+c[12+a]);let a=a=>[c[4*a],c[4*a+1],c[4*a+2]],e=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],[f,k,l]=[e(a(1),a(2)),e(a(2),a(0)),e(a(0),a(1))];[h,i,j]=[0,1,2].map(a=>f[a]*h+k[a]*i+l[a]*j)}e.set(q(b,d,g),a),f.set(q(h,i,j),a)}let g=(a,c,d,e,f=!1)=>{b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,c,b.STATIC_DRAW),b.enableVertexAttribArray(a),b.vertexAttribPointer(a,d,e,f,0,0)};g(0,e,3,b.FLOAT),g(1,f,3,b.FLOAT);let h=(b,c,d=!1)=>{let e=a.attributes[c];void 0!==e&&g(b,w(e),r[u.accessors[e].type],u.accessors[e].componentType,d)};h(2,"COLOR_0",!0),h(3,"_FUR"),h(4,"JOINTS_0"),h(5,"WEIGHTS_0"),void 0!==a.attributes._FUR&&g(6,((a,b,c)=>{let d=new Map,e=Int32Array.from({length:a.length/3},(b,c)=>{let e=`${a[3*c].toFixed(5)} ${a[3*c+1].toFixed(5)} ${a[3*c+2].toFixed(5)}`;return d.has(e)||d.set(e,d.size),d.get(e)}),f=new Float32Array(3*d.size);e.forEach((a,c)=>[0,1,2].forEach(d=>f[3*a+d]+=b[3*c+d]));let g=(a,b)=>{for(let c=0;c<a.length;c+=3){let d=Math.hypot(a[c],a[c+1],a[c+2]);if(d>1e-6)for(let b=0;b<3;b++)a[c+b]/=d;else for(let d=0;d<3;d++)a[c+d]=b[c+d]}return a};f=g(f,f);for(let a=0;a<20;a++){let a=f.slice();for(let b=0;b<c.length;b+=3){let[d,g,h]=[e[c[b]],e[c[b+1]],e[c[b+2]]];for(let b=0;b<3;b++)a[3*d+b]+=f[3*g+b]+f[3*h+b],a[3*g+b]+=f[3*d+b]+f[3*h+b],a[3*h+b]+=f[3*d+b]+f[3*g+b]}f=g(a,f)}return Float32Array.from({length:a.length},(a,b)=>f[3*e[b/3|0]+b%3])})(e,f,w(a.indices)),3,b.FLOAT);let i=u.accessors[a.indices];return b.bindBuffer(b.ELEMENT_ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ELEMENT_ARRAY_BUFFER,w(a.indices),b.STATIC_DRAW),b.bindVertexArray(null),{vao:d,count:i.count,type:i.componentType}},C=u.nodes.find(a=>void 0!==a.skin),D=u.meshes[C.mesh].primitives[0],E=B(D),F=w(D.attributes._FUR),G=w(D.indices),H=a=>.7>Math.min(F[3*a+1],F[3*a+2]),I=[];for(let a=0;a<G.length;a+=3)(H(G[a])||H(G[a+1])||H(G[a+2]))&&I.push(G[a],G[a+1],G[a+2]);let J=new G.constructor(G.length+I.length);J.set(G),J.set(I,G.length),b.bindVertexArray(E.vao),b.bufferData(b.ELEMENT_ARRAY_BUFFER,J,b.STATIC_DRAW),b.bindVertexArray(null);let K=G.length*G.BYTES_PER_ELEMENT,L={eye:1,sparkle:2,smile:3,blowhole:3,lid:4},M=a=>L[u.nodes[a].name.split(".")[0]]??3,N=u.nodes.flatMap((a,b)=>{if(1!==M(b))return[];let c=y[b],d=Math.hypot(c[8],c[9],c[10]);return[{at:q(c[12],c[13],c[14]),up:q(-c[8]/d,-c[9]/d,-c[10]/d)}]}),O=u.nodes.flatMap((a,b)=>{if(void 0===a.mesh||void 0!==a.skin)return[];let c=u.meshes[a.mesh].primitives[0],d=u.materials[c.material??0]?.pbrMetallicRoughness?.baseColorFactor??[1,1,1],e=q(y[b][12],y[b][13],y[b][14]),f=N.reduce((a,b)=>Math.hypot(...b.at.map((a,b)=>a-e[b]))<Math.hypot(...a.at.map((a,b)=>a-e[b]))?b:a);return[{...B(c,y[b]),kind:M(b),colour:d.slice(0,3),eye:f}]}),P=u.skins[0],Q=w(P.inverseBindMatrices),R=P.joints.map((a,b)=>{let c=Q.subarray(16*b,16*b+16),d=[0,1,2].map(a=>-(c[4*a]*c[12]+c[4*a+1]*c[13]+c[4*a+2]*c[14]));return{name:u.nodes[a].name,head:q(d[0],d[1],d[2])}}),S=(a,b)=>j(k(a[0],a[1],a[2]),j(m(0,b),k(-a[0],-a[1],-a[2])));b.useProgram(f);let T=x.lights.map(a=>({at:q(a.at[0],a.at[1],a.at[2]),aim:q(a.aim[0],a.aim[1],a.aim[2]),col:a.colour.map(b=>b*a.watts)}));b.uniform3fv(b.getUniformLocation(f,"uLightAt"),T.flatMap(a=>a.at)),b.uniform3fv(b.getUniformLocation(f,"uLightAim"),T.flatMap(a=>a.aim)),b.uniform3fv(b.getUniformLocation(f,"uLightCol"),T.flatMap(a=>a.col)),b.uniform1fv(b.getUniformLocation(f,"uLightSize"),x.lights.map(a=>a.size)),b.uniform3fv(b.getUniformLocation(f,"uSea"),x.sea),b.uniform1f(b.getUniformLocation(f,"uFur"),x.fur.length),b.uniform1f(b.getUniformLocation(f,"uFrizz"),x.fur.frizz),b.uniform1f(b.getUniformLocation(f,"uFrizzTips"),x.fur.frizzTips),b.uniform1f(b.getUniformLocation(f,"uExposure"),1),b.uniform3fv(b.getUniformLocation(f,"uEye"),n);let U={shell:b.getUniformLocation(f,"uShell"),shut:b.getUniformLocation(f,"uShut"),part:b.getUniformLocation(f,"uPart"),kind:b.getUniformLocation(f,"uKind"),model:b.getUniformLocation(f,"uModel"),viewProj:b.getUniformLocation(f,"uViewProj"),bones:b.getUniformLocation(f,"uBones"),sway:b.getUniformLocation(f,"uSway"),centre:b.getUniformLocation(f,"uCentre"),up:b.getUniformLocation(f,"uUp")},V=p(1),W=40;return{resize(b,c){a.width=b,a.height=c,V=p(b/c),W=Math.min(40,Math.max(8,Math.ceil(1.25*(x.fur.length*c/(2*o*Math.tan(27*Math.PI/360))))))},draw(c){b.viewport(0,0,a.width,a.height),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT|b.DEPTH_BUFFER_BIT),b.enable(b.DEPTH_TEST),b.enable(b.CULL_FACE),b.useProgram(f);let d=1+c.squish,g=k(0,.04,.28+c.bob);g=j(g,m(2,c.yaw)),g=j(g,m(1,c.roll)),g=j(g,m(0,-c.pitch)),g=j(g,l(c.breath*Math.sqrt(d),c.breath*Math.sqrt(d),c.breath/d)),g=j(g,k(-0,-.04,-.28));let h={},i=k(0,0,0);for(let a of R)a.name.startsWith("tail")?h[a.name]=i=j(i,S(a.head,-c.tail[Number(a.name.slice(5))-1])):a.name.startsWith("flipper")?h[a.name]=S(a.head,a.head[0]<0?c.paddleL:c.paddleR):h[a.name]=k(0,0,0);let n=new Float32Array(16*R.length);for(let a of(R.forEach((a,b)=>n.set(h[a.name],16*b)),b.uniformMatrix4fv(U.bones,!1,n),b.uniformMatrix4fv(U.model,!1,g),b.uniformMatrix4fv(U.viewProj,!1,V),b.uniform1f(U.shut,c.shut),b.uniform3fv(U.sway,c.sway),b.uniform1f(U.part,1),b.uniform1f(U.shell,0),b.vertexAttrib4f(2,0,0,0,1),O))b.uniform1i(U.kind,a.kind),b.uniform3fv(U.centre,a.eye.at),b.uniform3fv(U.up,a.eye.up),b.vertexAttrib4f(2,a.colour[0],a.colour[1],a.colour[2],1),b.bindVertexArray(a.vao),b.drawElements(b.TRIANGLES,a.count,a.type,0);b.uniform1f(U.part,0),b.bindVertexArray(E.vao),b.enable(b.BLEND),b.blendFunc(b.ONE,b.ONE_MINUS_SRC_ALPHA);for(let a=0;a<=W;a++)b.uniform1f(U.shell,a/W),(a+1)/W<=e?b.drawElements(b.TRIANGLES,I.length,E.type,K):b.drawElements(b.TRIANGLES,E.count,E.type,0);b.disable(b.BLEND)},dispose(){b.getExtension("WEBGL_lose_context")?.loseContext()}}},"n",0,i],99802)},58061,a=>{"use strict";let b,c,d,e=["deep","storm","cabin"],f=["page1","page2","page3","page4","page5","page6","page7","page8"],g=["creak1","creak2","creak3"],h=["thunder1","thunder2","thunder3","thunder4","sash",...f,...g,"crack","shatter"],i={crack:.35,shatter:.3,sash:.25,thunder2:.15,thunder4:.15,creak1:.4,creak2:.4,creak3:.4},j=a=>a[Math.floor(Math.random()*a.length)],k=!1,l={},m={},n={deep:0,storm:0,cabin:0},o=async a=>b.decodeAudioData(await (await fetch(`/tidewater/sound/${a}.mp3`)).arrayBuffer());function p(a,e=1,f=!1,g=0,h=0,j=1){let l=m[a];if(!b||!k||!l)return;let n=b.createBufferSource(),o=b.createGain();n.buffer=l,n.playbackRate.value=j,o.gain.value=e;let q=n;if(f){let a=b.createBiquadFilter();a.frequency.value=380,q=n.connect(a)}if(q=q.connect(o),h){let a=b.createStereoPanner();a.pan.value=h,q=q.connect(a)}q.connect(c);let r=i[a];if(r){let a=b.createGain();a.gain.value=r,q.connect(a).connect(d)}n.start(b.currentTime+g)}let q=0;a.s(["B",0,function(a=!0){q=(q+1+Math.floor(Math.random()*(f.length-1)))%f.length,p(f[q],.85+.3*Math.random(),!1,0,a?.3:-.3,.93+.14*Math.random())},"T",0,function(){if(!b||!k)return;let a=b.currentTime,d=620+260*Math.random(),e=.16+.1*Math.random(),f=b.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.exponentialRampToValueAtTime(.09,a+.02),f.gain.setTargetAtTime(1e-4,a+.55*e,.18*e);let g=b.createBiquadFilter();g.type="bandpass",g.frequency.value=2.2*d,g.Q.value=2.5;let h=b.createStereoPanner();h.pan.value=.35,f.connect(g).connect(h).connect(c);let i=b.createOscillator(),j=b.createGain();for(let[c,g,h]of(i.frequency.value=22+10*Math.random(),j.gain.value=.03*d,i.connect(j),[["triangle",1,1],["sine",2,.35]])){let i=b.createOscillator(),k=b.createGain();i.type=c,i.frequency.setValueAtTime(d*g,a),i.frequency.exponentialRampToValueAtTime(1.65*d*g,a+.35*e),i.frequency.exponentialRampToValueAtTime(1.2*d*g,a+e),j.connect(i.frequency),k.gain.value=h,i.connect(k).connect(f),i.start(a),i.stop(a+e+.15)}i.start(a),i.stop(a+e+.15);let l=b.createBufferSource(),m=b.createBuffer(1,Math.round(.05*b.sampleRate),b.sampleRate),n=m.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(2*Math.random()-1)*(1-a/n.length)**2;l.buffer=m;let o=b.createBiquadFilter();o.type="highpass",o.frequency.value=3e3;let p=b.createGain();p.gain.value=.025,l.connect(o).connect(p).connect(h),l.start(a)},"b",0,o,"e",0,function(a,b,c,d){p(a?j(["thunder1","thunder3"]):j(["thunder2","thunder4"]),b,c,d,.8*Math.random()-.4)},"n",0,()=>b&&k?{ctx:b,master:c}:null,"p",0,()=>k,"t",0,p,"u",0,function(a){if(k=a,!b){if(!k)return;let a=navigator.audioSession;a&&(a.type="playback");let f=(b=new AudioContext).createDynamicsCompressor();for(let a of(f.threshold.value=-8,f.knee.value=6,f.ratio.value=12,f.attack.value=.003,f.release.value=.25,f.connect(b.destination),(c=b.createGain()).gain.value=0,c.connect(f),(d=b.createGain()).connect(function(a){let b=Math.round(1.8*a.sampleRate),c=a.createBuffer(2,b,a.sampleRate);for(let d=0;d<2;d++){let e=c.getChannelData(d),f=0;for(let c=0;c<b;c++){let b=c/a.sampleRate,d=.08+.6*Math.exp(-(2.2*b));f+=d*(2*Math.random()-1-f),e[c]=f*Math.exp(-(3.6*b))*(b<.012?b/.012:1)}}let d=a.createConvolver();return d.buffer=c,d}(b)).connect(c),e)){let d=l[a]=b.createGain();d.gain.value=n[a],d.connect(c),o(a).then(a=>{let c=b.createBufferSource();c.buffer=a,c.loop=!0,c.loopStart=.25,c.loopEnd=24.25,c.connect(d),c.start(0,.25)},console.warn)}for(let a of h)o(a).then(b=>m[a]=b,console.warn);setInterval(()=>{k&&!document.hidden&&(n.deep>.3&&.4>Math.random()&&function(a){if(!b)return;let e=1+Math.floor(3*Math.random());for(let f=0;f<e;f++){let e=b.currentTime+f*(.06+.12*Math.random()),g=500+900*Math.random(),h=.04+.05*Math.random(),i=b.createOscillator();i.frequency.setValueAtTime(g,e),i.frequency.exponentialRampToValueAtTime(2.2*g,e+h);let j=b.createGain();j.gain.setValueAtTime(1e-4,e),j.gain.exponentialRampToValueAtTime(.05*a,e+.005),j.gain.exponentialRampToValueAtTime(1e-4,e+h);let k=b.createStereoPanner();k.pan.value=1.2*Math.random()-.6,i.connect(j).connect(k).connect(c),j.connect(d),i.start(e),i.stop(e+h+.02)}}(n.deep),n.cabin>.2&&.22>Math.random()&&p(j(g),.6+.6*n.cabin,!1,0,1.4*Math.random()-.7,.88+.24*Math.random()))},1200),document.addEventListener("click",a=>a.target.closest?.(".nav-link, .box-btn")&&function(){if(!b||!k)return;let a=b.currentTime,d=b.createBuffer(1,Math.round(.03*b.sampleRate),b.sampleRate),e=d.getChannelData(0);for(let a=0;a<e.length;a++)e[a]=(2*Math.random()-1)*Math.exp(-a/(.004*b.sampleRate));let f=b.createBufferSource();f.buffer=d;let g=b.createBiquadFilter();g.type="bandpass",g.frequency.value=1800+600*Math.random(),g.Q.value=1.4;let h=b.createGain();h.gain.value=.35,f.connect(g).connect(h).connect(c),f.start(a)}()),document.addEventListener("visibilitychange",()=>document.hidden||!k?b.suspend():b.resume())}k&&b.resume(),c.gain.setTargetAtTime(1.1*!!k,b.currentTime,.15),k||setTimeout(()=>k||b.suspend(),700)},"y",0,function(a){for(let c of e)!(.01>Math.abs(a[c]-n[c]))&&(n[c]=a[c],b&&l[c].gain.setTargetAtTime(a[c],b.currentTime,.25))}])},18566,(a,b,c)=>{b.exports=a.r(76562)}]);