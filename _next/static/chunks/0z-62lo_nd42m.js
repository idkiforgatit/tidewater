(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56369,a=>{let b="tw-motion";a.s(["L",0,b,"c",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches&&"on"!==localStorage.getItem(b)])},75588,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(56866),e=a.i(60740),f=a.i(32768),g=a.i(35184);let h=(0,f.k)({base:"inline-flex items-center justify-center gap-1 whitespace-nowrap font-sans select-none cursor-pointer rounded-sm underline-offset-3 hover:underline transition-colors duration-150 ease outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring disabled:cursor-not-allowed disabled:no-underline aria-disabled:cursor-not-allowed aria-disabled:no-underline",size:{medium:"text-body-medium",small:"text-body-medium",xs:"text-caption-1-semibold"},icon:{medium:"size-5 shrink-0",small:"size-[18px] shrink-0",xs:"size-3.5 shrink-0"},variant:{primary:"text-accent-600 active:text-accent-800 disabled:text-text-tertiary aria-disabled:text-text-tertiary",secondary:"text-text-secondary active:text-text-primary disabled:text-text-tertiary aria-disabled:text-text-tertiary"}});function i({variant:a="primary",size:c="medium",leadingIcon:d,trailingIcon:e,children:j,className:k,disabled:l=!1,...m}){let n=(0,f.P)(h.base,h.size[c],h.variant[a],k),o=(0,b.jsxs)(b.Fragment,{children:[d?(0,b.jsx)(d,{className:(0,f.P)(h.icon[c],(0,g.f)(d)),"aria-hidden":!0}):null,null!=j&&(0,b.jsx)("span",{children:j}),e?(0,b.jsx)(e,{className:(0,f.P)(h.icon[c],(0,g.f)(e)),"aria-hidden":!0}):null]});if(void 0!==m.href){let{ref:a,href:c,...d}=m;return(0,b.jsx)("a",{ref:a,href:l?void 0:c,"aria-disabled":l||void 0,className:n,...d,children:o})}let{ref:p,type:q="button",...r}=m;return(0,b.jsx)("button",{ref:p,type:q,disabled:l,className:n,...r,children:o})}var j=a.i(56369),k=a.i(99802);let l=a=>void(a.target.style.visibility="hidden"),m=a=>a.closest("[data-scene]")?.getAttribute("data-scene"),n=a=>Math.min(1,Math.max(0,a)),o=(a,b,c)=>{let d=n((c-a)/(b-a));return d*d*(3-2*d)},p=(a,b,c)=>{let d=0;for(;d<a.length-2&&c>a[d+1];)d++;let e=a[d+1]-a[d],f=n((c-a[d])/e),g=c=>0===c?(b[1]-b[0])/(a[1]-a[0]):c===a.length-1?(b[c]-b[c-1])/(a[c]-a[c-1]):(b[c+1]-b[c-1])/(a[c+1]-a[c-1]),h=f*f,i=h*f;return(2*i-3*h+1)*b[d]+(i-2*h+f)*e*g(d)+(-2*i+3*h)*b[d+1]+(i-h)*e*g(d+1)},q=[0,.005,.015,.03,.05,.08,.15,.25,.35,.45,.55,.65,.75,.84,.91,.96,1],r=[0,.018,.031,.044,.056,.07,.093,.112,.12,.116,.102,.08,.055,.034,.02,.015,.011],s=[0,.013,.023,.033,.043,.055,.08,.1,.11,.108,.096,.078,.06,.043,.031,.023,.016],t=[-.012,-.012,-.012,-.012,-.013,-.012,-.008,-.004,0,.003,.006,.008,.008,.006,.004,.002,0],u=(a,b)=>{let c=b*Math.PI*2,d=Math.sin(c),e=p(q,r,a),f=.022*Math.exp(-(((a-.64)/.022)**2))*Math.max(d,0)**40+.006*Math.exp(-(((a-.61)/.06)**2))*Math.max(d,0)**2,g=p(q,s,a)*(d<0?1.04:1);return[.5-a,p(q,t,a)+g*d+f,e*Math.cos(c)]},v=(a,b)=>{let c=b*Math.PI*2,d=.072*(1-.55*a)*Math.sqrt(Math.max(0,1-a**8))+.004,e=Math.cos(c)>0?.0045*Math.max(0,Math.sin(a*Math.PI*9))**2*o(.12,.3,a)*Math.cos(c):0,f=.012*(1-.7*a)+.0015;return[-.11*a**2+d/2*Math.cos(c)+e,f*Math.sin(c)-.03*a*a,.3*a]},w=(a,b)=>{let c=2*a-1,d=Math.abs(c),e=b*Math.PI*2,f=.068*Math.sqrt(Math.max(0,1-d**2.2))+.003,g=0>Math.cos(e)?-Math.cos(e)*(.014*Math.exp(-((c/.07)**2))+.0025*Math.sin(40*d)*o(.2,.9,d)):0,h=.01*(1-.8*d)+.0012;return[-.06*d**1.4-f/2+f/2*Math.cos(e)+g,h*Math.sin(e)+.008*d*d,.17*c]};function x(a,b,c,d,e,f=0){let g=[],h=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],i=a=>{let b=Math.hypot(...a)||1;return[a[0]/b,a[1]/b,a[2]/b]};for(let a=0;a<=c;a++)for(let j=0;j<=d;j++){let k=f+(1-f)*(a/c)**(0===e?1.25:1),l=j/d,m=Math.max(k,.004),n=h(b(Math.min(m+1e-4,1),l),b(m-1e-4,l)),o=i(h(b(m,l+1e-4),b(m,l-1e-4))),p=i([o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]]);g.push(...b(k,l),...p,...o,k,l,e)}let j=[];for(let a=0;a<c;a++)for(let b=0;b<d;b++){let c=a*(d+1)+b,e=c+d+1;j.push(c,e,c+1,c+1,e,e+1)}let k=a.createVertexArray();a.bindVertexArray(k),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array(g),a.STATIC_DRAW);for(let b=0;b<4;b++)a.enableVertexAttribArray(b),a.vertexAttribPointer(b,3,a.FLOAT,!1,48,12*b);return a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,new Uint16Array(j),a.STATIC_DRAW),{vao:k,count:j.length}}let y=`
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return .5 * noise(p) + .25 * noise(p * 2.03) + .125 * noise(p * 4.01) + .0625 * noise(p * 8.1); }
// the surface's light on things below it: bright threads where the cells of a slowly shifting pattern meet
float caustic(vec2 p, float t) {
  p += .4 * vec2(noise(vec3(p * .7, t * .1)), noise(vec3(p * .7 + 9., t * .1)));
  vec2 i = floor(p), f = fract(p);
  float d1 = 8., d2 = 8.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y);
    vec2 h = vec2(hash(vec3(i + g, 1.)), hash(vec3(i + g, 7.)));
    vec2 c = g + .5 + .4 * sin(t * .5 + 6.2831 * h) - f;
    float d = dot(c, c);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return 1. - smoothstep(0., .14, sqrt(d2) - sqrt(d1));
}
vec3 tone(vec3 c) { c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
`,z=`#version 300 es
layout(location = 0) in vec3 aP;
layout(location = 1) in vec3 aN;
layout(location = 2) in vec3 aT;
layout(location = 3) in vec3 aA;
uniform mat4 uVP, uWorld, uPart;
uniform float uPhase;
out vec3 vPos, vN, vT, vA, vObj;
float wave(float s) { float k = smoothstep(.3, 1., s); return .028 * k * sqrt(k) * sin(uPhase - 4.2 * s); }
void main() {
  vec3 p = aP, n = aN, t = aT;
  if (aA.z < .5) { // the body: the wave runs down him to the tail, and the skin turns with it
    p.y += wave(aA.x);
    float a = atan(-(wave(aA.x + .01) - wave(aA.x - .01)) / .02), c = cos(a), s = sin(a);
    n = vec3(n.x * c - n.y * s, n.x * s + n.y * c, n.z);
    t = vec3(t.x * c - t.y * s, t.x * s + t.y * c, t.z);
  }
  mat4 m = uWorld * uPart;
  vec4 w = m * vec4(p, 1.);
  vPos = w.xyz; vN = mat3(m) * n; vT = mat3(m) * t; vA = aA; vObj = aP;
  gl_Position = uVP * w;
}`,A=`#version 300 es
precision highp float;
in vec3 vPos, vN, vT, vA, vObj;
uniform vec3 uEye, uWater;
uniform float uT, uNear;
out vec4 o;
${y}
void main() {
  vec3 n = normalize(vN), V = normalize(uEye - vPos);
  if (dot(n, V) < 0.) n = -n;
  float part = vA.z, s = vA.x, th = vA.y * 6.2831853, up = sin(th);
  float mott = fbm(vObj * vec3(30., 40., 40.));
  float white, dots = 0.;
  if (part < .5) {
    // the belly and throat pale, the edge of it mottled into the dark of his back; the tail stock dark all round
    float edge = up + .42 + (fbm(vObj * vec3(22., 70., 70.)) - .5) * .45;
    white = smoothstep(.03, -.03, edge) * (1. - smoothstep(.5, .72, s));
    // the pleats under his throat, chin to navel
    float g = smoothstep(-.3, -.6, up) * smoothstep(.01, .05, s) * (1. - smoothstep(.4, .5, s));
    float pleat = sin(th * 76. + sin(s * 38.) * .7);
    n = normalize(n + normalize(vT) * pleat * g * .3);
    white *= 1. - g * .45 * smoothstep(.3, 1., -pleat);
    // the mouth's long line, and the eye just above its end
    float vm = -.12 - .42 * pow(clamp(s / .21, 0., 1.), 1.3);
    float side = smoothstep(.25, .6, abs(cos(th)));
    float lip = (1. - smoothstep(.0, .04, abs(up - vm))) * smoothstep(.225, .18, s) * side;
    float eye = (1. - smoothstep(.6, 1., length(vec2((s - .205) / .0045, (up + .36) / .045)))) * side;
    white *= 1. - lip;
    // knobs over the snout and the chin, and barnacles about the chin and throat
    vec3 c = vObj * 110.;
    vec3 jit = vec3(hash(floor(c)), hash(floor(c) + 3.1), hash(floor(c) + 7.3));
    float knob = 1. - smoothstep(.12, .3, length(fract(c) - jit * .5 - .25));
    dots = knob * (smoothstep(.17, .05, s) * (smoothstep(.2, .5, up) + smoothstep(-.4, -.75, up)) + .6 * smoothstep(.12, .02, s)) * step(.55, hash(floor(c) + 1.7));
    dots = max(dots, eye * 2.);
  } else {
    float below = smoothstep(.15, -.15, sin(th)); // flippers and flukes: their undersides pale
    white = part < 1.5 ? mix(smoothstep(.35, .7, mott + .25), 1., below) // the flippers: white, a few dark blots on top
                       : below * smoothstep(.3, .62, mott + .15 * sin(s * 30.)); // the flukes: dark above, pale beneath with black marks
    vec3 c = vObj * 160.;
    dots = (1. - smoothstep(.1, .28, length(fract(c) - .5))) * step(.8, hash(floor(c))) * (part < 1.5 ? smoothstep(.0, .6, cos(th)) : 1.);
  }
  vec3 albedo = mix(vec3(.016, .022, .032), vec3(.58, .64, .69), white);
  albedo = mix(albedo, vec3(.38, .38, .36), clamp(dots, 0., 1.) * .7);
  albedo = mix(albedo, vec3(.008, .01, .012), clamp(dots - 1., 0., 1.));
  // the light: from the surface above, the bright water overhead, the dark below, and the sheen of wet skin
  vec3 L = normalize(vec3(.25, 1., .4)), Hh = normalize(L + V);
  float ndl = dot(n, L);
  vec3 amb = mix(vec3(.004, .018, .05), vec3(.09, .27, .45), n.y * .5 + .5);
  float cau = caustic(vPos.xz * 7.5 + vPos.y * 2., uT) * smoothstep(-.2, .7, n.y);
  vec3 sun = vec3(1., .96, .88) * 2.1;
  vec3 col = albedo * (amb + sun * max(mix(ndl, (ndl + .4) / 1.4, white), 0.) * (.6 + .9 * cau));
  col += sun * pow(max(dot(n, Hh), 0.), 50.) * (.28 - .18 * white);
  col += vec3(.2, .48, .75) * pow(1. - max(dot(n, V), 0.), 3.) * (.35 + .65 * smoothstep(-.4, .7, n.y)) * .55;
  // the water between: it takes the reds first, and hazes him the further off he is
  col *= vec3(.8, .93, 1.);
  col = mix(col, uWater, clamp((length(uEye - vPos) - uNear) * 1.1, 0., .6));
  o = vec4(tone(col), 1.);
}`,B=`#version 300 es
layout(location = 0) in vec2 aUV;
uniform mat4 uVP;
uniform vec4 uFish, uSwim; // where (x, y, z) and how long; facing (-1..1), head side in the picture, beat phase, beat size
uniform float uTall;
out vec2 vUV;
out float vShade;
out vec3 vPos;
void main() {
  float head = uSwim.y > 0. ? 1. : 0.;
  float u = abs(aUV.x - head); // 0 at the head, 1 at the tail
  float bend = uSwim.w * u * u * sin(uSwim.z - u * 3.);
  // the tail beating across the line of sight: seen from the side it shortens as it swings, and its far face turns darker
  float x = (head - .5) + (aUV.x - head) * (1. - .28 * abs(bend));
  float y = (aUV.y - .5) * uTall + .05 * bend;
  vec3 p = uFish.xyz + vec3(x * uSwim.x, y, 0.) * uFish.w;
  vUV = vec2(aUV.x, 1. - aUV.y);
  vShade = 1. - .35 * abs(bend);
  vPos = p;
  gl_Position = uVP * vec4(p, 1.);
}`,C=`#version 300 es
precision highp float;
in vec2 vUV;
in float vShade;
in vec3 vPos;
uniform vec3 uEye, uWater;
uniform float uT, uNear;
out vec4 o;
${y}
void main() {
  // a slim silver fish: a body pointed at both ends, fullest ahead of the middle, and a forked tail
  float x = vUV.x, y = 1. - 2. * vUV.y;
  float t = clamp((x - .17) / .83, 0., 1.);
  float body = 1.75 * pow(t, .95) * pow(1. - t, .6) - abs(y);
  float fork = x > .3 ? -1. : min((.3 - x) * 2.9 - abs(y), abs(y) - (.15 - x) * 4.);
  float d = max(body, fork);
  float a = smoothstep(0., max(fwidth(d), .001) * 1.5, d);
  vec3 col = mix(vec3(.78, .9, .96), vec3(.1, .22, .33), smoothstep(-.05, .5, y)) * vShade;
  col += vec3(.5, .6, .62) * caustic(vPos.xy * 9., uT) * smoothstep(.5, 0., abs(y + .1));
  col = mix(col, vec3(.02, .05, .08), smoothstep(.035, .02, length(vec2(x - .87, (y - .08) * .17))));
  col = mix(col, tone(uWater), clamp((length(uEye - vPos) - uNear) * .9, 0., .6));
  o = vec4(col, 1.) * a;
}`,D=Math.tan(30*Math.PI/360),E=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`,F=`#version 300 es
precision highp float;
uniform vec2 uRes, uP;
uniform float uT;
out vec4 o;
${y}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y, depth = 1. - uv.y;
  vec2 p = vec2((uv.x - .5) * asp, uv.y);
  vec3 col = mix(vec3(.30, .68, .84), vec3(.10, .42, .64), smoothstep(0., .14, depth));
  col = mix(col, vec3(.05, .29, .52), smoothstep(.1, .5, depth));
  col = mix(col, vec3(.015, .09, .21), smoothstep(.45, 1., depth));
  // where the sun comes through, a little toward the pointer
  vec2 sun = vec2(-.08 * asp + uP.x * .05, 1.25);
  vec2 d = p - sun;
  col += vec3(.5, .82, .95) * exp(-length(d * vec2(1., 1.5)) * 2.4) * .5;
  // the shafts: fanning down from it, a slow noise across their angle, fading with depth and toward their edges
  float a = atan(d.x, -d.y);
  float rays = smoothstep(.5, .95, noise(vec3(a * 9., uT * .06, 0.))) * .6 + smoothstep(.55, 1., noise(vec3(a * 23. + 4., uT * .09, 3.))) * .4;
  col += vec3(.55, .85, .98) * rays * (1. - smoothstep(.05, .8, depth)) * (.75 + .25 * sin(uT * .4 + a * 5.)) * .3;
  // the underside of the surface: bright threads, foreshortened as it runs off into the distance
  float s = smoothstep(.86, .99, uv.y);
  vec2 q = vec2(p.x * 3., 2.2 / (1.1 - uv.y));
  col += vec3(.75, .95, 1.) * caustic(q, uT * .8) * s * .35 + vec3(.3, .6, .75) * s * .25;
  // light moving through the open water, and the dark closing in at the sides
  col *= .94 + .12 * fbm(vec3(p * 2.2, uT * .05));
  col *= 1. - .3 * pow(abs(uv.x - .5) * 1.5, 2.);
  col += (hash(vec3(gl_FragCoord.xy, fract(uT))) - .5) / 160.; // no banding
  o = vec4(col, 1.);
}`,G=[{from:0,num:"I",big:"20,000",title:"whales a year",line:"Ships kill about 20,000 whales every year. Most sink, so nobody ever finds them.",he:["לווייתנים בשנה","ספינות הורגות כ־20,000 לווייתנים בכל שנה. רובם שוקעים, ואף אחד לא מוצא אותם."]},{from:128,num:"II",big:"500",unit:["m","מטר"],title:"A light that keeps watch",line:"Like a lighthouse, our heat camera watches the sea day and night, 500 m out.",he:["אור ששומר","כמו מגדלור, מצלמת החום שלנו שומרת על הים ביום ובלילה, עד 500 מטר."]},{from:220,num:"III",big:"92%",title:"Where they meet",line:"Ships cross 92% of the places big whales live.",he:["איפה שהם נפגשים","ספינות חוצות 92% מהאזורים שבהם חיים לווייתנים גדולים."]},{from:300,num:"IV",big:"84%",title:"Too fast",line:"84% of big ships sped through areas where they were supposed to slow down.",he:["מהר מדי","84% מהספינות הגדולות האיצו באזורים שבהם היו אמורות להאט."]},{from:342,num:"V",title:"Our answer",line:"AntiStrike, and everything we found, is in the book.",he:["התשובה שלנו","AntiStrike, וכל מה שמצאנו, נמצאים בספר."]}],H=a=>-14+a/407*13.4,I={tank:H(0)+.05,light:H(128)+.02,wreck:H(278),book:.1},J="box-btn h-12 rounded-none border-transparent px-5 font-ui text-voyage-nav shadow-none hover:border-transparent active:border-transparent";function K({text:a}){return(0,b.jsxs)("span",{className:"roll",dir:"auto",children:[(0,b.jsx)("span",{className:"sr-only",children:a}),(0,b.jsx)("span",{"aria-hidden":!0,className:"roll-chars",children:[...a].map((a,c)=>(0,b.jsx)("span",{style:{"--i":c},children:" "===a?" ":a},c))})]})}let L=({text:a,from:c})=>[...a].map((a,d)=>(0,b.jsx)("span",{"aria-hidden":!0,className:"hero-ch",style:{"--c":c+d,"--r":(c+d)*7919%97/97},children:" "===a?" ":a},d)),M=[["The Tank","המיכל",I.tank],["The Light","המגדלור",I.light],["The Wreck","הספינה",I.wreck],["The Book","הספר",I.book]];a.s(["A",0,function({sound:a,onSound:c,he:f}){return(0,b.jsx)(e.K,{iconOnly:!0,variant:"secondary","aria-label":f?a?"כיבוי הסאונד":"הפעלת הסאונד":a?"Turn the sound off":"Turn the sound on","aria-pressed":a,leadingIcon:a?d.L:d.$,onClick:c,className:"tool size-11 rounded-none"})},"J",0,K,"K",0,14,"S",0,1.3,"X",0,128,"_",0,function({still:a=!1,onSound:f,lang:g="en"}){let h="he"===g,n=(0,c.useRef)(null),r=(0,c.useRef)(null),s=(0,c.useRef)(null);return(0,c.useEffect)(()=>r.current?function(a,b){let c=a.getContext("webgl2",{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!c)return()=>{};a.addEventListener("webglcontextlost",l,{once:!0}),b||=(0,j.c)();let d=(a,b)=>{let d=c.createProgram();return c.attachShader(d,(0,k.n)(c,c.VERTEX_SHADER,a)),c.attachShader(d,(0,k.n)(c,c.FRAGMENT_SHADER,b)),c.linkProgram(d),{p:d,u:a=>c.getUniformLocation(d,a)}},e=d(z,A),f=d(B,C),g=x(c,u,140,64,0),h=x(c,v,48,24,1),i=x(c,w,64,24,2),n=c.createVertexArray();c.bindVertexArray(n);let r=[];for(let a=0;a<=20;a++)r.push(a/20,0,a/20,1);c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array(r),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let s=[.009,.058,.15],y=(a,b)=>a+Math.random()*(b-a),E=1,F=1.5,G=0,H=a=>D*(F-a),I=()=>{let b=Math.min(devicePixelRatio,1.25);a.width=Math.round(a.clientWidth*b),a.height=Math.round(a.clientHeight*b),E=a.width/Math.max(a.height,1);let c=a.clientHeight||1;F=Math.max(c<480?1.6:1.25,.95/((E>1?.64:1.05)*E*2*D));let d=a.parentElement?.querySelector(".hero-title");G=(2*Math.min(d?(d.offsetTop+.88*d.offsetHeight)/c+.11875/(2*D*F):.5,.58)-1)*H(0)};I();let J={x:-.25,y:G-.36*H(0),dir:1,wait:0},K=Array.from({length:34},()=>{let a=y(0,2*Math.PI),b=Math.sqrt(Math.random());return{len:y(.024,.038),ox:Math.cos(a)*b*.2,oy:Math.sin(a)*b*.055,z:y(-.35,.1),dx:0,dy:0,phase:y(0,6)}}),L=new ResizeObserver(()=>{I(),b&&T(0)});L.observe(a);let M=0,N=0,O=0,P=0,Q=!1,R=b=>{let c=a.getBoundingClientRect();O=(b.clientX-c.left)/c.width*2-1,P=1-(b.clientY-c.top)/c.height*2,Q=!0};b||addEventListener("pointermove",R,{passive:!0});let S=(a,b)=>{let c=o(.3,1,a);return .028*c*Math.sqrt(c)*Math.sin(b-4.2*a)};function T(b){let d,j;c.viewport(0,0,a.width,a.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT),c.enable(c.DEPTH_TEST),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);let l=(j=new Float32Array([(d=1/D)/E,0,0,0,0,d,0,0,0,0,-10.05/9.95,-1,0,0,-1/9.95,0]),(0,k.I)(j,(0,k.V)(0,-G,-F))),m=[0,G,F],o=b/1e3,r=o/3.6*Math.PI*2,v=(0,k.I)((0,k.V)(.015*Math.sin(o/7),.012*Math.sin(o/9),0),(0,k.I)((0,k.$)(1,-16+3*Math.sin(o/13)+4*M),(0,k.I)((0,k.$)(2,9+1.2*Math.sin(r+2.5)-3*N),(0,k.$)(0,-24+4*Math.sin(o/11)+5*M))));c.useProgram(e.p),c.uniformMatrix4fv(e.u("uVP"),!1,l),c.uniformMatrix4fv(e.u("uWorld"),!1,v),c.uniform1f(e.u("uPhase"),r),c.uniform1f(e.u("uT"),o),c.uniform1f(e.u("uNear"),F-.3),c.uniform3fv(e.u("uEye"),m),c.uniform3fv(e.u("uWater"),s);let w=(a,b)=>{c.uniformMatrix4fv(e.u("uPart"),!1,a),c.bindVertexArray(b.vao),c.drawElements(c.TRIANGLES,b.count,c.UNSIGNED_SHORT,0)};w((0,k.Z)(1,1,1),g);let x=u(.28,-35/360),y=22+7*Math.sin(.5*r+.8),z=(0,k.I)((0,k.V)(x[0],x[1]+S(.28,r),.82*x[2]),(0,k.I)((0,k.$)(1,-52),(0,k.I)((0,k.$)(0,y),(0,k.$)(2,-40))));w(z,h),w((0,k.I)((0,k.Z)(1,1,-1),z),h);let A=-(S(1.01,r)-S(.99,r))/.02;for(let a of(w((0,k.I)((0,k.V)(-.49,p(q,t,1)+S(1,r),0),(0,k.$)(2,180*Math.atan(A)/Math.PI*1.7)),i),c.useProgram(f.p),c.depthMask(!1),c.uniformMatrix4fv(f.u("uVP"),!1,l),c.uniform3fv(f.u("uEye"),m),c.uniform3fv(f.u("uWater"),s),c.uniform1f(f.u("uT"),o),c.uniform1f(f.u("uNear"),F-.2),c.bindVertexArray(n),c.uniform1f(f.u("uTall"),.24),K))c.uniform4f(f.u("uFish"),J.x+a.ox+a.dx,J.y+a.oy+a.dy,a.z,a.len),c.uniform4f(f.u("uSwim"),J.dir,1,a.phase,.6),c.drawArrays(c.TRIANGLE_STRIP,0,42);c.depthMask(!0)}let U=0,V=0,W=b=>{let c=Math.min(.05,(b-(V||b))/1e3);V=b,"hero"===m(a)&&((a=>{for(let b of(M+=(O-M)*Math.min(1,2*a),N+=(P-N)*Math.min(1,2*a),J.wait>0?J.wait-=a:J.x+=.035*J.dir*a,J.x*J.dir>H(-.35)*E+.25&&(J.dir*=-1,J.y=G+y(-.5,-.2)*H(0),J.wait=y(2,8)),K)){let c=H(b.z),d=(J.x+b.ox+b.dx)/(c*E)-O,e=(J.y+b.oy+b.dy-G)/c-P,f=Math.hypot(d*E,e),g=Q?Math.max(0,.3-f)*a*1.6:0;b.dx+=d*E/(f||1)*g-b.dx*Math.min(1,.9*a),b.dy+=e/(f||1)*g-b.dy*Math.min(1,.9*a),b.oy+=.004*a*Math.sin(.21*b.phase),b.phase+=a*(9+900*g)}})(c),T(b)),U=requestAnimationFrame(W)};return b?T(0):U=requestAnimationFrame(W),()=>{cancelAnimationFrame(U),removeEventListener("pointermove",R),L.disconnect()}}(r.current,a):void 0,[a]),(0,c.useEffect)(()=>s.current?function(a){let b=a.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1});if(!b)return()=>{};a.addEventListener("webglcontextlost",l,{once:!0});let c=(0,j.c)(),d=b.createProgram();b.attachShader(d,(0,k.n)(b,b.VERTEX_SHADER,E)),b.attachShader(d,(0,k.n)(b,b.FRAGMENT_SHADER,F)),b.linkProgram(d),b.useProgram(d);let[e,f,g]=["uRes","uP","uT"].map(a=>b.getUniformLocation(d,a)),h=()=>{a.width=Math.round(.5*a.clientWidth),a.height=Math.round(.5*a.clientHeight),b.viewport(0,0,a.width,a.height),b.uniform2f(e,a.width,a.height)},i=0,n=0,o=a=>{b.uniform2f(f,i,0),b.uniform1f(g,a),b.drawArrays(b.TRIANGLES,0,3)},p=new ResizeObserver(()=>{h(),c&&o(20)});p.observe(a),h();let q=a=>void(n=a.clientX/innerWidth*2-1),r=0,s=b=>{"hero"===m(a)&&(i+=(n-i)*.04,o(b/1e3)),r=requestAnimationFrame(s)};return c?o(20):(addEventListener("pointermove",q,{passive:!0}),r=requestAnimationFrame(s)),()=>{cancelAnimationFrame(r),removeEventListener("pointermove",q),p.disconnect()}}(s.current):void 0,[a]),(0,c.useEffect)(()=>{let b=n.current?.querySelector(".box-btn");if(a||!b||!matchMedia("(hover: hover) and (pointer: fine)").matches||(0,j.c)())return;let c=a=>{let c=b.getBoundingClientRect(),d=a.clientX-c.left-c.width/2,e=a.clientY-c.top-c.height/2,f=Math.abs(d)<c.width/2+48&&Math.abs(e)<c.height/2+48;b.style.setProperty("--mx",`${f?(.22*d).toFixed(1):0}px`),b.style.setProperty("--my",`${f?(.3*e).toFixed(1):0}px`)};return addEventListener("pointermove",c,{passive:!0}),()=>removeEventListener("pointermove",c)},[a]),(0,b.jsxs)("section",{ref:n,className:"hero","data-still":a||void 0,"aria-label":h?"AntiStrike, מאת הפלנקטונים":"AntiStrike, by the Planktons",children:[(0,b.jsx)("div",{"aria-hidden":!0,"data-dive":!0,className:"hero-water"}),!a&&(0,b.jsx)("canvas",{ref:s,"aria-hidden":!0,"data-dive":!0,className:"hero-deep"}),(0,b.jsx)("div",{"aria-hidden":!0,"data-dive":!0,className:"hero-snow"}),(0,b.jsx)("h2",{"aria-label":"AntiStrike",className:"hero-title font-modern text-foam",children:["base","lit"].map(a=>(0,b.jsx)("span",{"aria-hidden":!0,className:"hero-words","data-layer":a,children:(0,b.jsx)(L,{text:"AntiStrike",from:0})},a))}),(0,b.jsx)("canvas",{ref:r,"aria-hidden":!0,"data-dive":!0,className:"hero-sea"}),(0,b.jsxs)("div",{"data-dive":!0,dir:h?"rtl":void 0,className:"hero-act foot flex flex-col gap-5",children:[(0,b.jsx)("p",{className:"hero-in font-ui text-voyage-ui text-foam/85",style:{"--i":0},children:h?"הפלנקטונים, קבוצת FLL":"The Planktons, an FLL team"}),(0,b.jsx)("p",{className:"hero-in -mt-4 font-modern text-voyage-lede text-pretty text-foam",style:{"--i":0},children:h?a?"הרעיון שלנו לעצור ספינות מלפגוע בלווייתנים. הספר מחכה למטה.":"הרעיון שלנו לעצור ספינות מלפגוע בלווייתנים.":a?"Our idea to stop ships from hitting whales. The book lies below.":"Our idea to stop ships from hitting whales."}),(0,b.jsx)("div",{className:"hero-in flex flex-wrap items-center gap-6",style:{"--i":1},children:a?(0,b.jsx)(e.L,{href:"#face-0",variant:"secondary",className:J,trailingIcon:d.D,children:h?"קראו את הספר":"Read the book"}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(e.K,{"data-at":I.tank,onClick:()=>f?.(!0),variant:"secondary",className:J,children:(0,b.jsx)(K,{text:h?"התחילו את המסע":"Begin the voyage"})}),(0,b.jsx)(i,{variant:"secondary","data-at":I.tank,onClick:()=>f?.(!1),className:"line-draw min-h-11 font-ui text-voyage-ui text-foam/75 no-underline hover:text-foam hover:no-underline active:text-foam",children:h?"בלי סאונד":"Without sound"})]})})]}),!a&&(0,b.jsxs)("p",{"data-dive":!0,className:"hero-cue hero-in font-ui text-voyage-ui text-foam/80",style:{"--i":3},children:[h?"גללו כדי לצלול":"Scroll to dive",(0,b.jsx)("span",{"aria-hidden":!0,className:"hero-cue-line"})]})]})},"d",0,function({lang:a="en"}){let c="he"===a;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{"aria-hidden":!0,className:"nav-mark flex h-11 items-center font-modern text-voyage-nav text-foam",children:"AntiStrike"}),(0,b.jsxs)("nav",{"aria-label":c?"המסע":"The voyage",dir:c?"rtl":void 0,className:"hud-nav",children:[M.map(([a,d,e],f)=>(0,b.jsx)(i,{variant:"secondary","aria-label":c?d:a,"data-at":e,"data-n":f,className:"nav-link h-11 justify-start rounded-none px-0 font-ui text-voyage-ui no-underline hover:no-underline",children:(0,b.jsx)(K,{text:c?d:a})},a)),(0,b.jsx)("i",{"aria-hidden":!0,className:"hud-route"})]}),(0,b.jsx)("div",{className:"hud-film",children:G.map((a,d)=>(0,b.jsxs)("div",{"data-n":d,dir:c?"rtl":void 0,className:"hud-cap foot flex flex-col gap-2",children:[(0,b.jsx)("p",{className:(0,f.P)("hud-cap-title font-modern text-voyage-title text-foam",!a.big&&"sr-only"),children:(0,b.jsx)("span",{children:c?a.he[0]:a.title})}),(0,b.jsx)("p",{className:"font-ui text-voyage-line text-pretty text-foam/90",children:c?a.he[1]:a.line})]},a.num))})]})},"l",0,function({lang:a="en"}){let c="he"===a;return G.map((a,d)=>(0,b.jsxs)("p",{"aria-hidden":!0,"data-n":d,dir:c&&0!==d?"rtl":void 0,className:(0,f.P)("fig font-modern text-foam",!a.big&&"fig-words"),children:[(0,b.jsx)("span",{dir:a.big?"ltr":void 0,children:a.big??(c?a.he[0]:a.title)}),a.unit&&(0,b.jsx)("span",{className:c?"fig-he":void 0,children:a.unit[+!!c]})]},a.num))},"q",0,408,"r",0,function(){return(0,b.jsxs)("div",{"aria-hidden":!0,className:"loader",children:[(0,b.jsxs)("svg",{viewBox:"-60 -60 120 120",className:"loader-port",children:[(0,b.jsx)("circle",{r:"50",className:"loader-rim"}),(0,b.jsx)("circle",{r:"50",pathLength:100,className:"loader-arc"}),Array.from({length:8},(a,c)=>(0,b.jsx)("circle",{r:"0.9",cx:(56*Math.cos(c*Math.PI/4)).toFixed(2),cy:(56*Math.sin(c*Math.PI/4)).toFixed(2),className:"loader-bolt"},c))]}),(0,b.jsx)("span",{className:"loader-count font-modern text-voyage-ui text-foam tabular-nums"})]})},"z",0,G],75588)},18581,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useMergedRef",{enumerable:!0,get:function(){return e}});let d=a.r(71645);function e(a,b){let c=(0,d.useRef)(null),e=(0,d.useRef)(null);return(0,d.useCallback)(d=>{if(null===d){let a=c.current;a&&(c.current=null,a());let b=e.current;b&&(e.current=null,b())}else a&&(c.current=f(a,d)),b&&(e.current=f(b,d))},[a,b])}function f(a,b){if("function"!=typeof a)return a.current=b,()=>{a.current=null};{let c=a(b);return"function"==typeof c?c:()=>a(null)}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)}]);})()