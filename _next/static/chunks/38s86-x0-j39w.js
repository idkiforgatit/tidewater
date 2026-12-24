(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56618,a=>{"use strict";let b,c,d,e=2*Math.PI,f=[.012,.012,.014],g=[.9,.9,.88],h=[.76,.82,.85],i=(a,b,c)=>[...[-1,1].map(d=>[a,d*b,c,c,f]),...[-1,1].map(d=>[a+.3*c,d*b+.3*c,.3*c,.3*c,g])],j={four:{base:[.8,.8,.77],rough:.2},zero:{base:[.08,.32,.62],under:h,rough:.24,spots:[[-.13,.6,.055,.055,f],[.13,.6,.055,.055,f],[-.115,.615,.017,.017,g],[.145,.615,.017,.017,g],[0,.47,.17,.05,h]]},whale:{base:[.09,.34,.62],under:h,rough:.24,spots:i(.86,.24,.05)},orca:{base:[.015,.016,.02],under:[.82,.82,.8],rough:.24,spots:[...[-1,1].map(a=>[.55,.3*a,.13,.05,[.82,.82,.8]]),...i(.92,.22,.035),[-.25,0,.3,.14,[.28,.29,.31]]]},buoy:{base:[.72,.71,.66],under:[.55,.06,.03],rough:.55,buoy:!0},rope:{base:[.7,.66,.55],rough:.5}},k={desk:{box:[9.6,6],toys:[["four",-1.75,.15,-6,.1,0,1],["zero",0,0,8,.1,1.7,1],["four",1.75,.15,5,.1,3.1,1],["whale",-3,1.75,-16,.18,.6,1],["orca",3,-1.75,162,.18,2.4,1],["buoy",3.55,1.9,0,.12,4,1]]},phone:{box:[4.43,9.6],toys:[["four",-1.2,.15,-6,.06,0,.7],["zero",0,0,8,.06,1.7,.7],["four",1.2,.15,5,.06,3.1,.7],["whale",-.6,3.3,-24,.12,.6,.82],["orca",.5,-2.75,168,.12,2.4,.82],["buoy",1.35,3.85,0,.1,4,.82]]}},l={four:.8,zero:.8,whale:1.2,orca:1.2,buoy:.6},m={four:.42,zero:.42,whale:.42,orca:.42,buoy:.45},n=8*Math.PI/180,o=[0,Math.sin(n),-Math.cos(n)],p=[0,Math.cos(n),Math.sin(n)],q=(b=34*Math.PI/180,c=-140*Math.PI/180,[-(d=Math.sin(b))*Math.sin(c),d*Math.cos(c),-Math.cos(b)]),r=`#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow;
`,s=`
uniform vec3 uToSun; uniform vec3 uToEye; uniform float uTime;
uniform sampler2D uSky; uniform sampler2DShadow uShadow; uniform mat4 uSunVP;
const float PI = 3.14159265;
const vec3 SIGMA = 0.55 * (1. - vec3(0.3, 0.78, 0.86)); // the water's absorption per metre (scene.py)
vec3 sky(vec3 d, float lod) { // Blender's equirect lookup; stored at half (sky.webp), world strength 0.8
  float u = -atan(d.y, d.x) / (2. * PI) + .5, v = atan(d.z, length(d.xy)) / PI + .5;
  return textureLod(uSky, vec2(u, 1. - v), lod).rgb * 1.6;
}
float lit(vec3 p, vec3 n) { // the sun's depth map, four taps
  vec4 s = uSunVP * vec4(p + n * .02, 1.); vec3 q = s.xyz / s.w * .5 + .5;
  if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.;
  vec2 t = vec2(1. / 2048.); float b = .0012;
  return .25 * (texture(uShadow, vec3(q.xy + vec2(-t.x, -t.y), q.z - b)) + texture(uShadow, vec3(q.xy + vec2(t.x, -t.y), q.z - b))
    + texture(uShadow, vec3(q.xy + vec2(-t.x, t.y), q.z - b)) + texture(uShadow, vec3(q.xy + t, q.z - b)));
}
float wl(vec2 p) { return .012 * (sin(.9 * p.x + .7 * uTime) + sin(1.1 * p.y - .6 * uTime)); } // the swell
// AgX, "Medium High Contrast" (scene.py's view): Wrensch's fit, a little look on top
vec3 agx(vec3 v) {
  v = mat3(.842479, .042328, .042376, .078434, .878469, .078434, .079224, .079166, .879143) * max(v * 1.5, 1e-6);
  v = clamp((log2(v) + 12.47393) / 16.5, 0., 1.);
  vec3 v2 = v * v, v4 = v2 * v2;
  v = 15.5 * v4 * v2 - 40.14 * v4 * v + 31.96 * v4 - 6.868 * v2 * v + .4298 * v2 + .1191 * v - .00232;
  v = mat3(1.196879, -.052897, -.052972, -.098021, 1.151903, -.098043, -.099030, -.098961, 1.151074) * v;
  v = pow(max(v, 0.), vec3(1.18));
  float l = dot(v, vec3(.2126, .7152, .0722));
  return clamp(l + 1.08 * (v - l), 0., 1.);
}
`,t=`${r}
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec2 aFlat; layout(location=3) in float aAo;
uniform mat4 uModel, uVP; uniform float uQ;
out vec3 vObj, vObjN, vW, vN; out vec2 vFlat; out float vAo;
void main() {
  vec3 p = aPos / uQ; vObj = p; vObjN = aNor; vFlat = aFlat / uQ; vAo = aAo;
  vec4 w = uModel * vec4(p, 1.); vW = w.xyz; vN = mat3(uModel) * aNor;
  gl_Position = uVP * w;
}`,u=`${r}${s}
in vec3 vObj, vObjN, vW, vN; in vec2 vFlat; in float vAo;
uniform vec3 uBase, uUnder; uniform float uHasUnder, uRough, uBuoy, uSunk; uniform int uN;
uniform vec4 uSpot[12]; uniform vec3 uSpotC[12];
out vec4 o;
float hash(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + 1.), f.x), f.y), f.z);
}
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
void main() {
  float dz = vW.z - wl(vW.xy);
  if (uSunk > .5 ? dz > 0. : dz < 0.) discard;
  vec3 c = uBase;
  if (uBuoy > .5) c = mix(uBase, uUnder, mod(floor(atan(vObj.y, vObj.x) / (PI / 4.)), 2.));
  else if (uHasUnder > .5) c = mix(c, uUnder, clamp((vObjN.z - .1) / -.35, 0., 1.));
  for (int k = 0; k < 12; k++) {
    if (k >= uN) break;
    float e = clamp((length((vFlat - uSpot[k].xy) / uSpot[k].zw) - 1.) / -.08, 0., 1.);
    c = mix(c, uSpotC[k], e);
  }
  float rough = uRough * mix(.6, 1.4, vnoise(vObj * 6.));
  float wet = 1. - smoothstep(0., .035, dz); // just above the water: wetted, darker and glassier
  c *= 1. - .18 * wet; rough = mix(rough, .06, wet);
  vec3 n = normalize(vN); if (dot(n, uToEye) < 0.) n = -n;
  vec3 v = uToEye, l = uToSun, h = normalize(l + v);
  float nl = max(dot(n, l), 0.), nv = max(dot(n, v), 1e-3), nh = max(dot(n, h), 0.), sh = lit(vW, n);
  float ao = mix(.35, 1., vAo);
  vec3 r = reflect(-v, n);
  float f = .04 + .96 * pow(1. - nv, 5.), fc = .04 + .96 * pow(1. - nv, 5.);
  vec3 sunE = vec3(4.) * nl * sh; // a sun of 4 W/m\xb2 (scene.py)
  vec3 diff = c / PI * sunE + c * sky(n, 7.) * ao + c * .06 * vec3(1., .5, .4) * 4. / PI * max(0., (dot(n, l) + .5) / 1.5) * sh;
  float a = rough * rough, vis = .25 / max(nl * nv, .05);
  vec3 spec = sky(r, rough * 7.) * f * ao + sunE * f * ggx(nh, a) * vis;
  vec3 coat = (sky(r, .6) * ao + sunE * ggx(nh, .0064) * vis) * fc * .45; // the clear coat (scene.py: .45, roughness .08)
  vec3 col = (diff * (1. - f) + spec) * (1. - .45 * fc) + coat;
  if (uSunk > .5) col *= exp(-SIGMA * -dz * 2.2); // the sunk half: seen, and lit, through the water
  o = vec4(agx(col), 1.);
}`,v=`${r} out vec4 o; void main() { o = vec4(1.); }`,w=`${r}
layout(location=0) in vec3 aPos; uniform mat4 uModel, uVP; uniform float uQ;
void main() { gl_Position = uVP * uModel * vec4(aPos / uQ, 1.); }`,x=`${r}
layout(location=0) in vec2 aXY; uniform mat4 uVP; uniform float uZ; out vec3 vW;
void main() { vW = vec3(aXY * 25., uZ); gl_Position = uVP * vec4(vW, 1.); }`,y=`${r}${s}
in vec3 vW; uniform sampler2D uCaus, uNoise; out vec4 o;
void main() {
  vec2 p = vW.xy;
  vec4 nz = texture(uNoise, p * .06);
  vec2 cp = p / 2.3 + (texture(uNoise, p * .11).gb - .5) * .16 + (texture(uNoise, p * .37 + .3).gb - .5) * .055 + (texture(uNoise, p * 1.3 + .6).gb - .5) * .014;
  // each line twice, a hair apart: the light comes through two neighbouring wave crests
  float caus = max(texture(uCaus, cp).r, .75 * texture(uCaus, cp * 1.004 + .006 + (texture(uNoise, p * .8).gb - .5) * .012).r)
    * mix(.15, 1.35, smoothstep(.25, .75, nz.r));
  float band = sin(dot(p, vec2(5.2, 2.1)) + nz.r * 9.);
  vec3 n = normalize(vec3(-.05 * band * vec2(5.2, 2.1) * .2, 1.));
  vec3 sand = vec3(.62, .55, .42) * mix(.9, 1.06, texture(uNoise, p * .9).r) + caus * vec3(.42, .42, .36);
  float sh = lit(vW, n), nl = max(dot(n, uToSun), 0.);
  vec3 sun = sand / PI * 5.2 * nl * sh * exp(-SIGMA * (-FLOOR_Z) / uToSun.z);
  vec3 amb = sand * vec3(.5, .66, .78) * 1.15 * exp(-SIGMA * -FLOOR_Z * 1.3);
  o = vec4(agx((sun + amb) * exp(-SIGMA * -FLOOR_Z / .99)), 1.);
}`.replace(/FLOOR_Z/g,"(-1.95)"),z=`${r} layout(location=0) in vec2 aXY; out vec2 vUv; void main() { vUv = aXY * .5 + .5; gl_Position = vec4(aXY, 0., 1.); }`,A=`${r}
in vec2 vUv; uniform float uTime; out vec4 o;
const float N = 8.5;
vec2 h2(vec2 c) { c = mod(c, 8.); return fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)))) * 43758.5453); }
vec2 pt(vec2 c) { vec2 h = h2(c); return c + .5 + .38 * vec2(sin(uTime * (.5 + .4 * h.x) + 6.28 * h.y), cos(uTime * (.4 + .5 * h.y) + 6.28 * h.x)); }
void main() {
  vec2 x = vUv * 8., ic = floor(x), mr; float md = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 r = pt(ic + vec2(i, j)) - x; float d = dot(r, r); if (d < md) { md = d; mr = r; } }
  float e = 9.;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 r = pt(ic + vec2(i, j)) - x;
    if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(.5 * (mr + r), normalize(r - mr)));
  }
  o = vec4(vec3(pow(clamp(1. - e / .06, 0., 1.), 1.6)), 1.);
}`,B=`${r}${s}
in vec3 vW; uniform sampler2D uBelow, uNoise; uniform vec2 uRes, uHalf; uniform vec4 uRing[8]; out vec4 o;
void main() {
  vec2 p = vW.xy;
  vec2 g = (texture(uNoise, p * .07 + uTime * vec2(.011, .007)).gb - .5) * .35 + (texture(uNoise, p * .23 - uTime * vec2(.018, -.012)).gb - .5) * .3
    + (texture(uNoise, p * .61 + uTime * vec2(-.02, .03)).gb - .5) * .16 + (texture(uNoise, p * 1.7 - uTime * vec2(.05, .035)).gb - .5) * .1;
  for (int k = 0; k < 8; k++) {
    vec4 r = uRing[k]; float age = uTime - r.z; if (r.w <= 0. || age < 0. || age > 5.) continue;
    vec2 d = p - r.xy; float dist = length(d) + 1e-4, front = dist - .55 * age - .05;
    g += d / dist * r.w * exp(-age * .8) * cos(front * 22.) * exp(-front * front * 9.) / (1. + dist * 2.);
  }
  vec3 n = normalize(vec3(-g, 1.));
  vec2 uv = gl_FragCoord.xy / uRes + n.xy * .6 / (2. * uHalf);
  vec3 under = texture(uBelow, uv).rgb;
  vec3 v = uToEye, r = reflect(-v, n);
  float f = .02 + .98 * pow(1. - max(dot(n, v), 0.), 5.);
  vec3 glint = vec3(4.) * pow(max(dot(r, uToSun), 0.), 900.) * 90.;
  o = vec4(mix(under, agx(sky(r, 1.) + glint), f), 1.);
}`,C=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b,c,d,e,f)=>{var g;let h,i=(h=Math.hypot(...g=C(a,b)),[g[0]/h,g[1]/h,g[2]/h]),j=C(i,a),k=new Float32Array(16);for(let b=0;b<3;b++)k[4*b]=i[b]/c,k[4*b+1]=j[b]/d,k[4*b+2]=2*a[b]/f;return k[14]=2*e/f-1,k[15]=1,k},E=(a,b,c,d,e,f,g)=>{let[h,i,j,k,l,m]=[Math.cos(d),Math.sin(d),Math.cos(e),Math.sin(e),Math.cos(f),Math.sin(f)];return new Float32Array([l*j*g,m*j*g,-(g*k),0,g*(l*k*i-m*h),g*(m*k*i+l*h),j*i*g,0,g*(l*k*h+m*i),g*(m*k*h-l*i),j*h*g,0,a,b,c,1])};a.s(["sea",0,async function(a,b){let c=a.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!c)throw Error("no webgl2");let[d,f,g]=await Promise.all([fetch("/tidewater/lost/toys.json").then(a=>a.json()),fetch("/tidewater/lost/toys.bin").then(a=>a.arrayBuffer()),fetch("/tidewater/lost/sky.webp").then(a=>a.blob()).then(a=>createImageBitmap(a))]),h=(a,b)=>{let d=c.createProgram();for(let[e,f]of[[c.VERTEX_SHADER,a],[c.FRAGMENT_SHADER,b]]){let a=c.createShader(e);if(c.shaderSource(a,f),c.compileShader(a),!c.getShaderParameter(a,c.COMPILE_STATUS))throw Error(c.getShaderInfoLog(a)??"shader");c.attachShader(d,a)}if(c.linkProgram(d),!c.getProgramParameter(d,c.LINK_STATUS))throw Error(c.getProgramInfoLog(d)??"link");let e={};return{p:d,u:a=>a in e?e[a]:e[a]=c.getUniformLocation(d,a)}},i=h(t,u),n=h(w,v),r=h(x,y),s=h(x,B),C=h(z,A),F=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,F),c.bufferData(c.ARRAY_BUFFER,f,c.STATIC_DRAW);let G={};for(let[a,b]of Object.entries(d.meshes)){let d=c.createVertexArray();c.bindVertexArray(d),c.bindBuffer(c.ARRAY_BUFFER,F),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,3,c.SHORT,!1,16,b.v),c.enableVertexAttribArray(1),c.vertexAttribPointer(1,3,c.BYTE,!0,16,b.v+6),c.enableVertexAttribArray(2),c.vertexAttribPointer(2,2,c.SHORT,!1,16,b.v+10),c.enableVertexAttribArray(3),c.vertexAttribPointer(3,1,c.UNSIGNED_BYTE,!0,16,b.v+14);let e=c.createBuffer();c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,e),c.bufferData(c.ELEMENT_ARRAY_BUFFER,new Uint16Array(f,b.i,b.ni),c.STATIC_DRAW),G[a]={vao:d,n:b.ni}}let H=c.createVertexArray();c.bindVertexArray(H),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.bindVertexArray(null);let I=(a,b)=>{let d=c.createTexture();return c.activeTexture(c.TEXTURE0+a),c.bindTexture(c.TEXTURE_2D,d),b(),d};I(0,()=>{c.texImage2D(c.TEXTURE_2D,0,c.SRGB8_ALPHA8,c.RGBA,c.UNSIGNED_BYTE,g),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.REPEAT),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)});let J=I(1,()=>{c.texStorage2D(c.TEXTURE_2D,1,c.DEPTH_COMPONENT24,2048,2048),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}),K=c.createFramebuffer();c.bindFramebuffer(c.FRAMEBUFFER,K),c.framebufferTexture2D(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.TEXTURE_2D,J,0);let L=I(2,()=>{c.texStorage2D(c.TEXTURE_2D,1,c.RGBA8,512,512),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.REPEAT),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.REPEAT)}),M=c.createFramebuffer();c.bindFramebuffer(c.FRAMEBUFFER,M),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,L,0),I(3,()=>{c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,256,256,0,c.RGBA,c.UNSIGNED_BYTE,function(a=256){let b=Float32Array.from({length:256},()=>Math.random()),c=new Float32Array(a*a);for(let d=0,e=1;d<3;d++,e*=.5){let f=16>>2-d||4;for(let g=0;g<a;g++)for(let h=0;h<a;h++){let i=h/a*f,j=g/a*f,k=Math.floor(i),l=Math.floor(j),m=(i-k)**2*(3-2*(i-k)),n=(j-l)**2*(3-2*(j-l)),o=(a,c)=>b[(c%f*16+a%f+37*d)%256],p=o(k,l)+(o(k+1,l)-o(k,l))*m,q=o(k,l+1)+(o(k+1,l+1)-o(k,l+1))*m;c[g*a+h]+=(p+(q-p)*n)*e}}let d=new Uint8Array(a*a*4);for(let b=0;b<a;b++)for(let e=0;e<a;e++){let f=(b,d)=>c[(d+a)%a*a+(b+a)%a],g=(b*a+e)*4;d[g]=f(e,b)/1.75*255,d[g+1]=Math.max(0,Math.min(255,128+(f(e+1,b)-f(e-1,b))*a*1.4)),d[g+2]=Math.max(0,Math.min(255,128+(f(e,b+1)-f(e,b-1))*a*1.4)),d[g+3]=255}return d}()),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.REPEAT),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.REPEAT)});let N=I(4,()=>{c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}),O=c.createRenderbuffer(),P=c.createFramebuffer(),Q="desk",R=[],S=4>=(navigator.hardwareConcurrency||8)||(navigator.deviceMemory??8)<=4,T=0,U=0,V=1,W=1,X=Math.min(devicePixelRatio||1,S?1:1.5),Y=X,Z=new Float32Array(16),$=()=>{let b=a.clientWidth,d=a.clientHeight,e=b/d,f=e<=1?"phone":"desk";if(f!==Q||!R.length)for(let a of R=k[Q=f].toys.map(([a,...b])=>({mesh:a,mat:j[a],rest:0,reach:l[a],place:b,size:b[5],off:[0,0],vel:[0,0]}))){let b={four:.169,zero:.138,whale:.351,orca:.351,buoy:.129}[a.mesh];a.rest=-(-b+2*m[a.mesh]*b)}let[g,h]=k[Q].box;V=(W=Math.max(h/2,g/2/e))*e,T=Math.round(b*X),U=Math.round(d*X),a.width=T,a.height=U,Z=D(o,p,V,W,30,60),c.activeTexture(c.TEXTURE4),c.bindTexture(c.TEXTURE_2D,N),c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,T,U,0,c.RGBA,c.UNSIGNED_BYTE,null),c.bindRenderbuffer(c.RENDERBUFFER,O),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT24,T,U),c.bindFramebuffer(c.FRAMEBUFFER,P),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,N,0),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,O)},_=D(q,[0,1,0],9,9,30,60),aa=[-o[0],-o[1],-o[2]],ab=[-q[0],-q[1],-q[2]],ac=(a,b)=>{c.useProgram(a.p),c.uniform3fv(a.u("uToSun"),ab),c.uniform3fv(a.u("uToEye"),aa),c.uniform1f(a.u("uTime"),b),c.uniform1i(a.u("uSky"),0),c.uniform1i(a.u("uShadow"),1),c.uniformMatrix4fv(a.u("uSunVP"),!1,_),c.uniform1i(a.u("uCaus"),2),c.uniform1i(a.u("uNoise"),3),c.uniform1i(a.u("uBelow"),4),c.uniform1f(a.u("uQ"),d.q)},ad=new Float32Array(32),ae=0,af=(a,b,c,d)=>{ad.set([a,b,c,d],ae++%8*4)},ag=null,ah=b=>{let c=a.getBoundingClientRect(),d=(b.clientX-c.left)/c.width*2-1,e=1-(b.clientY-c.top)/c.height*2,f=[d*V,e*W*p[1],e*W*p[2]],g=-f[2]/o[2];return[f[0]+o[0]*g,f[1]+o[1]*g]},ai=(a,b)=>{let[c,d,,f,g]=a.place,h=e*b/10;return[c+f*Math.cos(h+g)+a.off[0],d+.7*f*Math.sin(h+g)+a.off[1]]},aj=0,ak=b=>{let[c,d]=ah(b),e=null,f=1e9;for(let a of R){let[b,g]=ai(a,aj),h=Math.hypot(c-b,d-g);h<a.reach*a.size&&h<f&&(e=a,f=h)}if(af(c,d,aj,e?.22:.3),!e)return;let[g,h]=ai(e,aj);ag={toy:e,dx:c-g,dy:d-h,x:c,y:d,ring:aj},a.setPointerCapture(b.pointerId),a.style.cursor="grabbing"},al=b=>{ag?[ag.x,ag.y]=ah(b):a.style.cursor=R.some(a=>{let[c,d]=ah(b),[e,f]=ai(a,aj);return Math.hypot(c-e,d-f)<a.reach*a.size})?"grab":""},am=()=>{ag=null,a.style.cursor=""};a.addEventListener("pointerdown",ak),a.addEventListener("pointermove",al),a.addEventListener("pointerup",am),a.addEventListener("pointercancel",am),$();let an=new ResizeObserver($);an.observe(a);let ao=0,ap=0,aq=0,ar=0,as=performance.now(),at=a=>{let f=Math.min(.05,(a-(ap||a))/1e3);if(ap=a,aj=b?3:(a-as)/1e3+3,aq+=f,30==++ar){let a=aq/30,b=Math.max(.5,Math.min(Y,a>.0205?.85*X:a<.0175?1.06*X:X));aq=ar=0,Math.abs(b-X)>.02&&(X=b,$())}((a,b)=>{let f=e*a/10;for(let b=0;b<R.length;b++)for(let c=b+1;c<R.length;c++){let d=R[b],e=R[c],[f,g]=ai(d,a),[h,i]=ai(e,a),j=h-f,k=i-g,l=Math.hypot(j,k)||.001,m=.85*(d.reach*d.size+e.reach*e.size)-l;if(m<=0)continue;let n=ag?.toy===d?0:ag?.toy===e?1:.5,o=1-n,p=j/l,q=k/l;d.off[0]-=p*m*n,d.off[1]-=q*m*n,e.off[0]+=p*m*o,e.off[1]+=q*m*o,d.vel[0]-=p*m*n*8,d.vel[1]-=q*m*n*8,e.vel[0]+=p*m*o*8,e.vel[1]+=q*m*o*8}let g=[];for(let c of R){let d,e,[h,i,j,k,l]=c.place,m=c.size;if(ag?.toy===c){let[b,g]=[ag.x-ag.dx-(h+k*Math.cos(f+l)),ag.y-ag.dy-(i+.7*k*Math.sin(f+l))];if(d=(b-c.off[0])*60-14*c.vel[0],e=(g-c.off[1])*60-14*c.vel[1],a-ag.ring>.14&&Math.hypot(...c.vel)>.25){ag.ring=a;let[b,d]=ai(c,a);af(b,d,a,.12)}}else d=-(2.2*c.off[0])-1.6*c.vel[0],e=-(2.2*c.off[1])-1.6*c.vel[1];c.vel[0]+=d*b,c.vel[1]+=e*b,c.off[0]+=c.vel[0]*b,c.off[1]+=c.vel[1]*b;let[n,o]=ai(c,a);g.push([c,E(n,o,c.rest*m+.025*Math.sin(2*f+l),.038*Math.sin(2*f+l)-.06*c.vel[1],.038*Math.cos(3*f+l)+.06*c.vel[0],(j+5*Math.sin(f+l))*Math.PI/180,m)])}let h=g.flatMap(([a,b])=>"buoy"===a.mesh?[[a,b,"buoy"],[a,b,"rope"]]:[[a,b,a.mesh]]);for(let[,a,b]of(c.enable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,K),c.viewport(0,0,2048,2048),c.clear(c.DEPTH_BUFFER_BIT),c.useProgram(n.p),c.uniformMatrix4fv(n.u("uVP"),!1,_),c.uniform1f(n.u("uQ"),d.q),h))c.uniformMatrix4fv(n.u("uModel"),!1,a),c.bindVertexArray(G[b].vao),c.drawElements(c.TRIANGLES,G[b].n,c.UNSIGNED_SHORT,0);c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,M),c.viewport(0,0,512,512),c.useProgram(C.p),c.uniform1f(C.u("uTime"),.7*a),c.bindVertexArray(H),c.drawArrays(c.TRIANGLE_STRIP,0,4),c.bindFramebuffer(c.FRAMEBUFFER,P),c.viewport(0,0,T,U),c.clear(c.DEPTH_BUFFER_BIT),c.enable(c.DEPTH_TEST),ac(r,a),c.uniformMatrix4fv(r.u("uVP"),!1,Z),c.uniform1f(r.u("uZ"),-1.95),c.bindVertexArray(H),c.drawArrays(c.TRIANGLE_STRIP,0,4);let k=b=>{for(let[,d,e]of(ac(i,a),c.uniformMatrix4fv(i.u("uVP"),!1,Z),c.uniform1f(i.u("uSunk"),b),h)){let a=j[e],b=a.spots??[];c.uniformMatrix4fv(i.u("uModel"),!1,d),c.uniform3fv(i.u("uBase"),a.base),c.uniform3fv(i.u("uUnder"),a.under??a.base),c.uniform1f(i.u("uHasUnder"),+!!a.under),c.uniform1f(i.u("uBuoy"),+!!a.buoy),c.uniform1f(i.u("uRough"),a.rough),c.uniform1i(i.u("uN"),b.length),b.length&&(c.uniform4fv(i.u("uSpot"),b.flatMap(a=>[a[0],a[1],a[2],a[3]])),c.uniform3fv(i.u("uSpotC"),b.flatMap(a=>a[4]))),c.bindVertexArray(G[e].vao),c.drawElements(c.TRIANGLES,G[e].n,c.UNSIGNED_SHORT,0)}};k(1),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,T,U),c.clear(c.DEPTH_BUFFER_BIT),c.disable(c.DEPTH_TEST),ac(s,a),c.uniformMatrix4fv(s.u("uVP"),!1,Z),c.uniform1f(s.u("uZ"),0),c.uniform2f(s.u("uRes"),T,U),c.uniform2f(s.u("uHalf"),V,W),c.uniform4fv(s.u("uRing"),ad),c.bindVertexArray(H),c.drawArrays(c.TRIANGLE_STRIP,0,4),c.enable(c.DEPTH_TEST),k(0)})(aj,f),ao=requestAnimationFrame(at)};return ao=requestAnimationFrame(at),()=>{cancelAnimationFrame(ao),an.disconnect(),a.removeEventListener("pointerdown",ak),a.removeEventListener("pointermove",al),a.removeEventListener("pointerup",am),a.removeEventListener("pointercancel",am),c.getExtension("WEBGL_lose_context")?.loseContext()}}])}]);