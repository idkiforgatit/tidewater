(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56369,a=>{let b="tw-motion";a.s(["L",0,b,"c",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches&&"on"!==localStorage.getItem(b)])},75588,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(56866),e=a.i(60740),f=a.i(32768),g=a.i(35184);let h=(0,f.k)({base:"inline-flex items-center justify-center gap-1 whitespace-nowrap font-sans select-none cursor-pointer rounded-sm underline-offset-3 hover:underline transition-colors duration-150 ease outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring disabled:cursor-not-allowed disabled:no-underline aria-disabled:cursor-not-allowed aria-disabled:no-underline",size:{medium:"text-body-medium",small:"text-body-medium",xs:"text-caption-1-semibold"},icon:{medium:"size-5 shrink-0",small:"size-[18px] shrink-0",xs:"size-3.5 shrink-0"},variant:{primary:"text-accent-600 active:text-accent-800 disabled:text-text-tertiary aria-disabled:text-text-tertiary",secondary:"text-text-secondary active:text-text-primary disabled:text-text-tertiary aria-disabled:text-text-tertiary"}});function i({variant:a="primary",size:c="medium",leadingIcon:d,trailingIcon:e,children:j,className:k,disabled:l=!1,...m}){let n=(0,f.P)(h.base,h.size[c],h.variant[a],k),o=(0,b.jsxs)(b.Fragment,{children:[d?(0,b.jsx)(d,{className:(0,f.P)(h.icon[c],(0,g.f)(d)),"aria-hidden":!0}):null,null!=j&&(0,b.jsx)("span",{children:j}),e?(0,b.jsx)(e,{className:(0,f.P)(h.icon[c],(0,g.f)(e)),"aria-hidden":!0}):null]});if(void 0!==m.href){let{ref:a,href:c,...d}=m;return(0,b.jsx)("a",{ref:a,href:l?void 0:c,"aria-disabled":l||void 0,className:n,...d,children:o})}let{ref:p,type:q="button",...r}=m;return(0,b.jsx)("button",{ref:p,type:q,disabled:l,className:n,...r,children:o})}var j=a.i(56369);let k=a=>a.closest("[data-scene]")?.getAttribute("data-scene"),l=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(a=>(a+.5)/16),m=(a,b)=>l[(3&a)+((3&b)<<2)];var n=a.i(99802);let o=a=>Math.min(1,Math.max(0,a)),p=(a,b,c)=>{let d=o((c-a)/(b-a));return d*d*(3-2*d)},q=(a,b,c)=>{let d=0;for(;d<a.length-2&&c>a[d+1];)d++;let e=a[d+1]-a[d],f=o((c-a[d])/e),g=c=>0===c?(b[1]-b[0])/(a[1]-a[0]):c===a.length-1?(b[c]-b[c-1])/(a[c]-a[c-1]):(b[c+1]-b[c-1])/(a[c+1]-a[c-1]),h=f*f,i=h*f;return(2*i-3*h+1)*b[d]+(i-2*h+f)*e*g(d)+(-2*i+3*h)*b[d+1]+(i-h)*e*g(d+1)},r=[0,.005,.015,.03,.05,.08,.15,.25,.35,.45,.55,.65,.75,.84,.91,.96,1],s=[0,.018,.031,.044,.056,.07,.093,.112,.12,.116,.102,.08,.055,.034,.02,.015,.011],t=[0,.013,.023,.033,.043,.055,.08,.1,.11,.108,.096,.078,.06,.043,.031,.023,.016],u=[-.012,-.012,-.012,-.012,-.013,-.012,-.008,-.004,0,.003,.006,.008,.008,.006,.004,.002,0],v=(a,b)=>{let c=b*Math.PI*2,d=Math.sin(c),e=q(r,s,a),f=.022*Math.exp(-(((a-.64)/.022)**2))*Math.max(d,0)**40+.006*Math.exp(-(((a-.61)/.06)**2))*Math.max(d,0)**2,g=q(r,t,a)*(d<0?1.04:1);return[.5-a,q(r,u,a)+g*d+f,e*Math.cos(c)]},w=(a,b)=>{let c=b*Math.PI*2,d=.072*(1-.55*a)*Math.sqrt(Math.max(0,1-a**8))+.004,e=Math.cos(c)>0?.0045*Math.max(0,Math.sin(a*Math.PI*9))**2*p(.12,.3,a)*Math.cos(c):0,f=.012*(1-.7*a)+.0015;return[-.11*a**2+d/2*Math.cos(c)+e,f*Math.sin(c)-.03*a*a,.3*a]},x=(a,b)=>{let c=2*a-1,d=Math.abs(c),e=b*Math.PI*2,f=.068*Math.sqrt(Math.max(0,1-d**2.2))+.003,g=0>Math.cos(e)?-Math.cos(e)*(.014*Math.exp(-((c/.07)**2))+.0025*Math.sin(40*d)*p(.2,.9,d)):0,h=.01*(1-.8*d)+.0012;return[-.06*d**1.4-f/2+f/2*Math.cos(e)+g,h*Math.sin(e)+.008*d*d,.17*c]};function y(a,b,c,d,e,f=0){let g=[],h=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],i=a=>{let b=Math.hypot(...a)||1;return[a[0]/b,a[1]/b,a[2]/b]};for(let a=0;a<=c;a++)for(let j=0;j<=d;j++){let k=f+(1-f)*(a/c)**(0===e?1.25:1),l=j/d,m=Math.max(k,.004),n=h(b(Math.min(m+1e-4,1),l),b(m-1e-4,l)),o=i(h(b(m,l+1e-4),b(m,l-1e-4))),p=i([o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]]);g.push(...b(k,l),...p,...o,k,l,e)}let j=[];for(let a=0;a<c;a++)for(let b=0;b<d;b++){let c=a*(d+1)+b,e=c+d+1;j.push(c,e,c+1,c+1,e,e+1)}let k=a.createVertexArray();a.bindVertexArray(k),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array(g),a.STATIC_DRAW);for(let b=0;b<4;b++)a.enableVertexAttribArray(b),a.vertexAttribPointer(b,3,a.FLOAT,!1,48,12*b);return a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,new Uint16Array(j),a.STATIC_DRAW),{vao:k,count:j.length}}let z=`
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
`,A=`#version 300 es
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
}`,B=`#version 300 es
precision highp float;
in vec3 vPos, vN, vT, vA, vObj;
uniform vec3 uEye, uWater;
uniform float uT, uNear;
out vec4 o;
${z}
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
}`,C=`#version 300 es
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
}`,D=`#version 300 es
precision highp float;
in vec2 vUV;
in float vShade;
in vec3 vPos;
uniform sampler2D uTex;
uniform vec3 uEye, uWater;
uniform float uT, uNear, uFade;
out vec4 o;
${z}
void main() {
  vec4 c = texture(uTex, vUV);
  vec3 col = c.rgb * vShade * (.82 + .35 * caustic(vPos.xy * 9., uT)) * vec3(.86, .95, 1.);
  float fog = clamp((length(uEye - vPos) - uNear) * .9, 0., .75);
  col = mix(col, tone(uWater) * c.a, fog);
  o = vec4(col, c.a) * uFade;
}`,E=[["/tidewater/sea/fish-blue.webp",-1,.075],["/tidewater/sea/fish-tang.webp",-1,.08],["/tidewater/sea/fish-angel.webp",1,.085],["/tidewater/sea/fish-idol.webp",-1,.07],["/tidewater/sea/fish-powder.webp",1,.08],["/tidewater/sea/fish-butterfly.webp",-1,.075],["/tidewater/sea/fish-neon.webp",1,.04],["/tidewater/sea/fish-neon.webp",1,.045]],F=Math.tan(30*Math.PI/360),G=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`,H=`#version 300 es
precision highp float;
uniform vec2 uRes, uP;
uniform float uT;
out vec4 o;
${z}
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
}`,I=[{from:0,num:"I",title:"20,000 a year",line:"Ships kill about 20,000 whales every year. Most sink, so nobody ever finds them.",he:["20,000 בשנה","ספינות הורגות כ־20,000 לווייתנים בכל שנה. רובם שוקעים, ואף אחד לא מוצא אותם."]},{from:128,num:"II",title:"A light that keeps watch",line:"Like a lighthouse, our heat camera watches the sea day and night, 500 m out.",he:["אור ששומר","כמו מגדלור, מצלמת החום שלנו שומרת על הים ביום ובלילה, עד 500 מטר."]},{from:220,num:"III",title:"Where they meet",line:"Ships cross 92% of the places big whales live.",he:["איפה שהם נפגשים","ספינות חוצות 92% מהאזורים שבהם חיים לווייתנים גדולים."]},{from:300,num:"IV",title:"Too fast",line:"84% of big ships sped through areas where they were supposed to slow down.",he:["מהר מדי","84% מהספינות הגדולות האיצו באזורים שבהם היו אמורות להאט."]},{from:342,num:"V",title:"Our answer",line:"AntiStrike, and everything we found, is in the book.",he:["התשובה שלנו","AntiStrike, וכל מה שמצאנו, נמצאים בספר."]}],J=a=>-14+a/407*13.4,K={tank:J(0)+.05,light:J(128)+.02,wreck:J(278),book:.1},L="box-btn h-12 rounded-none border-transparent px-5 font-ui text-voyage-nav shadow-none hover:border-transparent active:border-transparent";function M({text:a}){return(0,b.jsxs)("span",{className:"roll",dir:"auto",children:[(0,b.jsx)("span",{className:"sr-only",children:a}),(0,b.jsx)("span",{"aria-hidden":!0,className:"roll-chars",children:[...a].map((a,c)=>(0,b.jsx)("span",{style:{"--i":c},children:" "===a?" ":a},c))})]})}let N=({text:a,from:c})=>[...a].map((a,d)=>(0,b.jsx)("span",{"aria-hidden":!0,className:"hero-ch",style:{"--c":c+d,"--r":(c+d)*7919%97/97},children:" "===a?" ":a},d)),O=a=>(43758.5453*Math.sin(127.1*a)%1+1)%1,P=a=>a.toFixed(1),Q=[[70,570,-.1,.022],[150,470,.06,-.018],[235,590,-.03,.026],[320,420,.12,-.03]].map(([a,b,c,d],e)=>{let f=[[a,600,c]];for(let a=0;a<13;a++){let[c,g,h]=f[a],i=h+d+(O(e+a)-.5)*.08;f.push([c+b/13*Math.sin(i),g-b/13*Math.cos(i),i])}let g=f.slice(1).map(([a,b,c],d)=>{let f=(d+e)%2?1:-1,g=c+f*(.5+.35*O(3*e+d)),h=(92+46*O(5*e+d))*(1-d/13*.45),i=17+8*O(7*e+d),j=[],k=[];for(let c=0;c<=10;c++){let d=c/10,e=g-.55*f*d,l=a+Math.sin(e)*h*d,m=b-Math.cos(e)*h*d,n=i*Math.sin(Math.PI*d**.75)*(1+.16*Math.sin(d*Math.PI*7))/2;j.push(`${P(l+Math.cos(e)*n)} ${P(m+Math.sin(e)*n)}`),k.unshift(`${P(l-Math.cos(e)*n)} ${P(m-Math.sin(e)*n)}`)}return{d:`M${j.join("L")}L${k.join("L")}Z`,float:[a+4*Math.sin(g),b-4*Math.cos(g)]}});return{joints:f,blades:g}}),R=({f:a,j:c})=>{if(c>=13)return null;let[d,e]=a.joints[c],[f,g]=a.joints[c+1],h=a.blades[c];return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:`M${P(d)} ${P(e)}L${P(f)} ${P(g)}`,className:"kelp-stipe",style:{strokeWidth:4-.22*c}}),(0,b.jsx)("path",{d:h.d,className:"kelp-blade"}),(0,b.jsx)("circle",{cx:P(h.float[0]),cy:P(h.float[1]),r:4.2-.15*c,className:"kelp-float"}),(0,b.jsx)(R,{f:a,j:c+1})]})};function S(){return(0,b.jsxs)("div",{"aria-hidden":!0,"data-dive":!0,className:"hero-floor",children:[["kelp-back","kelp-front"].map(a=>(0,b.jsxs)("div",{className:a,style:{"--kelp-fill":`url(#${a}-lit)`},children:[(0,b.jsx)("svg",{className:"absolute size-0",children:(0,b.jsxs)("linearGradient",{id:`${a}-lit`,x1:"0",y1:"1",x2:"0",y2:"0",children:[(0,b.jsx)("stop",{offset:"0",style:{stopColor:"var(--color-kelp-dark)"}}),(0,b.jsx)("stop",{offset:"0.55",style:{stopColor:"var(--color-kelp)"}}),(0,b.jsx)("stop",{offset:"1",style:{stopColor:"var(--color-kelp-lit)"}})]})}),Q.map((a,c)=>(0,b.jsx)("svg",{viewBox:"0 0 400 600",className:"kelp",style:{"--p":O(c+9),transformOrigin:`${a.joints[0][0]/4}% 100%`},children:(0,b.jsx)(R,{f:a,j:0})},c))]},a)),(0,b.jsx)("img",{src:"/tidewater/sea/reef.webp",alt:"",className:"hero-reef",draggable:!1,decoding:"async"}),(0,b.jsx)("div",{className:"hero-bubbles",children:Array.from({length:9},(a,c)=>(0,b.jsx)("i",{style:{"--k":7919*c%9/9,"--b":c}},c))})]})}let T=[["The Tank","המיכל",K.tank],["The Light","המגדלור",K.light],["The Wreck","הספינה הטרופה",K.wreck],["The Book","הספר",K.book]];a.s(["J",0,M,"K",0,14,"S",0,1.3,"X",0,128,"_",0,function({still:a=!1,onSound:f,lang:g="en"}){let h="he"===g,l=(0,c.useRef)(null),m=(0,c.useRef)(null),o=(0,c.useRef)(null);return(0,c.useEffect)(()=>m.current?function(a,b){let c=a.getContext("webgl2",{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!c)return()=>{};b||=(0,j.c)();let d=(a,b)=>{let d=c.createProgram();return c.attachShader(d,(0,n.n)(c,c.VERTEX_SHADER,a)),c.attachShader(d,(0,n.n)(c,c.FRAGMENT_SHADER,b)),c.linkProgram(d),{p:d,u:a=>c.getUniformLocation(d,a)}},e=d(A,B),f=d(C,D),g=y(c,v,140,64,0),h=y(c,w,48,24,1),i=y(c,x,64,24,2),l=c.createVertexArray();c.bindVertexArray(l);let m=[];for(let a=0;a<=20;a++)m.push(a/20,0,a/20,1);c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array(m),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let o=[.009,.058,.15],s=(a,b)=>a+Math.random()*(b-a),t=1,z=1.5,G=0,H=()=>{let b=Math.min(devicePixelRatio,1.25);a.width=Math.round(a.clientWidth*b),a.height=Math.round(a.clientHeight*b),z=Math.max(1.25,.95/(((t=a.width/Math.max(a.height,1))>1?.64:1.05)*t*2*F)),G=F*(z-0)*(t>1?.24:-.2)};function I(a,b,c){let d;a.z=b%3==0?s(.2,.4):s(-1,-.2),a.dir=.5>Math.random()?1:-1;let e=(d=a.z,F*(z-d));a.ty=a.y=G+e*(b%4==1?s(-.1,.35):s(-.6,-.15)),a.x=c?e*t*s(-.9,.9):-a.dir*e*t*1.25,a.base=a.speed=s(.025,.05)*(a.len/.09),a.face=a.dir*a.head,a.wait=c?0:s(1,8)}H();let J=E.map(([a,d,e],f)=>{let g={tex:null,tall:1,head:d,len:e,x:0,y:0,z:0,ty:0,dir:1,base:0,speed:0,face:0,phase:s(0,6),turn:s(4,14),wait:0,fade:1},h=new Image;return h.src=a,h.decode().then(()=>{!V&&(g.tall=h.naturalHeight/h.naturalWidth,g.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,g.tex),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,h),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),b&&S(0))},()=>{}),I(g,f,!0),g}),K=new ResizeObserver(()=>{H(),b&&S(0)});K.observe(a);let L=0,M=0,N=0,O=0,P=!1,Q=b=>{let c=a.getBoundingClientRect();N=(b.clientX-c.left)/c.width*2-1,O=1-(b.clientY-c.top)/c.height*2,P=!0};b||addEventListener("pointermove",Q,{passive:!0});let R=(a,b)=>{let c=p(.3,1,a);return .028*c*Math.sqrt(c)*Math.sin(b-4.2*a)};function S(b){let d,j;c.viewport(0,0,a.width,a.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT),c.enable(c.DEPTH_TEST),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);let k=(j=new Float32Array([(d=1/F)/t,0,0,0,0,d,0,0,0,0,-10.05/9.95,-1,0,0,-1/9.95,0]),(0,n.I)(j,(0,n.V)(0,-G,-z))),m=[0,G,z],p=b/1e3,s=p/3.6*Math.PI*2,w=(0,n.I)((0,n.V)(.015*Math.sin(p/7),.012*Math.sin(p/9),0),(0,n.I)((0,n.$)(1,-16+3*Math.sin(p/13)+4*L),(0,n.I)((0,n.$)(2,9+1.2*Math.sin(s+2.5)-3*M),(0,n.$)(0,-24+4*Math.sin(p/11)+5*L))));c.useProgram(e.p),c.uniformMatrix4fv(e.u("uVP"),!1,k),c.uniformMatrix4fv(e.u("uWorld"),!1,w),c.uniform1f(e.u("uPhase"),s),c.uniform1f(e.u("uT"),p),c.uniform1f(e.u("uNear"),z-.3),c.uniform3fv(e.u("uEye"),m),c.uniform3fv(e.u("uWater"),o);let x=(a,b)=>{c.uniformMatrix4fv(e.u("uPart"),!1,a),c.bindVertexArray(b.vao),c.drawElements(c.TRIANGLES,b.count,c.UNSIGNED_SHORT,0)};x((0,n.Z)(1,1,1),g);let y=v(.28,-35/360),A=22+7*Math.sin(.5*s+.8),B=(0,n.I)((0,n.V)(y[0],y[1]+R(.28,s),.82*y[2]),(0,n.I)((0,n.$)(1,-52),(0,n.I)((0,n.$)(0,A),(0,n.$)(2,-40))));x(B,h),x((0,n.I)((0,n.Z)(1,1,-1),B),h);let C=-(R(1.01,s)-R(.99,s))/.02;for(let a of(x((0,n.I)((0,n.V)(-.49,q(r,u,1)+R(1,s),0),(0,n.$)(2,180*Math.atan(C)/Math.PI*1.7)),i),c.useProgram(f.p),c.depthMask(!1),c.uniformMatrix4fv(f.u("uVP"),!1,k),c.uniform3fv(f.u("uEye"),m),c.uniform3fv(f.u("uWater"),o),c.uniform1f(f.u("uT"),p),c.uniform1f(f.u("uNear"),z-.2),c.bindVertexArray(l),[...J].sort((a,b)=>a.z-b.z)))a.tex&&!(a.wait>0)&&(c.bindTexture(c.TEXTURE_2D,a.tex),c.uniform4f(f.u("uFish"),a.x,a.y,a.z,a.len),c.uniform4f(f.u("uSwim"),a.face,a.head,a.phase,.55*Math.min(1.6,a.speed/a.base)),c.uniform1f(f.u("uTall"),a.tall),c.uniform1f(f.u("uFade"),a.fade),c.drawArrays(c.TRIANGLE_STRIP,0,42));c.depthMask(!0)}let T=0,U=0,V=!1,W=b=>{let c=Math.min(.05,(b-(U||b))/1e3);(U=b,"hero"===k(a))&&(L+=(N-L)*Math.min(1,2*c),M+=(O-M)*Math.min(1,2*c),J.forEach((a,b)=>{let d;if(a.wait>0)return void(a.wait-=c);let e=(d=a.z,F*(z-d)),f=a.x/(e*t),g=(a.y-G)/e;P&&((f-N)*t)**2+(g-O)**2<.03&&(a.dir=f>N?1:-1,a.speed=4*a.base),a.speed+=(a.base-a.speed)*Math.min(1,.8*c),a.face+=(a.dir*a.head-a.face)*Math.min(1,4*c),a.x+=a.dir*a.speed*c*(.3+.7*Math.abs(a.face)),a.y+=(a.ty-a.y)*Math.min(1,.25*c)+.009*c*Math.sin(.21*a.phase),a.phase+=c*(5+a.speed/a.base*4),a.fade=Math.min(1,a.fade+c),(a.turn-=c)<0&&(a.turn=s(7,18),.8>Math.abs(f)&&.45>Math.random()&&(a.dir*=-1),a.ty=G+e*(b%4==1?s(-.1,.35):s(-.6,-.15))),f*a.dir>1.3&&(I(a,b,!1),a.fade=0)}),S(b));T=requestAnimationFrame(W)};return b?S(0):T=requestAnimationFrame(W),()=>{V=!0,cancelAnimationFrame(T),removeEventListener("pointermove",Q),K.disconnect()}}(m.current,a):void 0,[a]),(0,c.useEffect)(()=>o.current?function(a){let b=a.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1});if(!b)return()=>{};let c=(0,j.c)(),d=b.createProgram();b.attachShader(d,(0,n.n)(b,b.VERTEX_SHADER,G)),b.attachShader(d,(0,n.n)(b,b.FRAGMENT_SHADER,H)),b.linkProgram(d),b.useProgram(d);let[e,f,g]=["uRes","uP","uT"].map(a=>b.getUniformLocation(d,a)),h=()=>{a.width=Math.round(.5*a.clientWidth),a.height=Math.round(.5*a.clientHeight),b.viewport(0,0,a.width,a.height),b.uniform2f(e,a.width,a.height)},i=0,l=0,m=a=>{b.uniform2f(f,i,0),b.uniform1f(g,a),b.drawArrays(b.TRIANGLES,0,3)},o=new ResizeObserver(()=>{h(),c&&m(20)});o.observe(a),h();let p=a=>void(l=a.clientX/innerWidth*2-1),q=0,r=b=>{"hero"===k(a)&&(i+=(l-i)*.04,m(b/1e3)),q=requestAnimationFrame(r)};return c?m(20):(addEventListener("pointermove",p,{passive:!0}),q=requestAnimationFrame(r)),()=>{cancelAnimationFrame(q),removeEventListener("pointermove",p),o.disconnect()}}(o.current):void 0,[a]),(0,c.useEffect)(()=>{let b=l.current,c=b?.querySelector(".hero-floor");if(a||!b||!c||!matchMedia("(hover: hover) and (pointer: fine)").matches||(0,j.c)())return;let d=0,e=0,f=0,g=0,h=a=>{e+=(f-e)*(1-Math.exp(-3*Math.min(.05,(a-(g||a-16))/1e3))),g=a,c.style.translate=`${(.6*e).toFixed(3)}% calc(var(--hero) * 30svh)`,d=Math.abs(f-e)>.002?requestAnimationFrame(h):(g=0,0)},i=b.querySelector(".box-btn"),k=a=>{if(f=a.clientX/innerWidth*2-1,d||=requestAnimationFrame(h),!i)return;let b=i.getBoundingClientRect(),c=a.clientX-b.left-b.width/2,e=a.clientY-b.top-b.height/2,g=Math.abs(c)<b.width/2+48&&Math.abs(e)<b.height/2+48;i.style.setProperty("--mx",`${g?(.22*c).toFixed(1):0}px`),i.style.setProperty("--my",`${g?(.3*e).toFixed(1):0}px`)};return addEventListener("pointermove",k,{passive:!0}),()=>{removeEventListener("pointermove",k),cancelAnimationFrame(d)}},[a]),(0,b.jsxs)("section",{ref:l,className:"hero","data-still":a||void 0,"aria-label":h?"AntiStrike, מאת הפלנקטונים":"AntiStrike, by the Planktons",children:[(0,b.jsx)("div",{"aria-hidden":!0,"data-dive":!0,className:"hero-water"}),!a&&(0,b.jsx)("canvas",{ref:o,"aria-hidden":!0,"data-dive":!0,className:"hero-deep"}),(0,b.jsx)("div",{"aria-hidden":!0,"data-dive":!0,className:"hero-snow"}),(0,b.jsx)("canvas",{ref:m,"aria-hidden":!0,"data-dive":!0,className:"hero-sea"}),(0,b.jsx)(S,{}),(0,b.jsxs)("div",{className:"hero-head",children:[(0,b.jsx)("h2",{"aria-label":"AntiStrike",className:"hero-title font-modern text-book-giant text-foam",children:["base","lit"].map(a=>(0,b.jsxs)("span",{"aria-hidden":!0,className:"hero-words","data-layer":a,children:[(0,b.jsx)("span",{className:"hero-word",children:(0,b.jsx)(N,{text:"Anti",from:0})}),(0,b.jsx)("span",{className:"hero-word",children:(0,b.jsx)(N,{text:"Strike",from:4})})]},a))}),(0,b.jsxs)("div",{"data-dive":!0,dir:h?"rtl":void 0,className:"hero-act flex flex-col gap-7",children:[(0,b.jsxs)("p",{className:"hero-in hero-leader font-ui text-voyage-ui text-foam/90 portrait:hidden",style:{"--i":0},children:[(0,b.jsx)("span",{children:h?"הפלנקטונים · קבוצת FLL":"The Planktons · FLL team"}),(0,b.jsx)("i",{"aria-hidden":!0}),(0,b.jsx)("span",{children:h?"פרויקט חדשנות":"Innovation Project"})]}),(0,b.jsx)("p",{className:"hero-in -mt-3 font-modern text-voyage-lede font-normal text-pretty text-foam portrait:hidden",style:{"--i":0},children:h?a?"הרעיון שלנו לעצור ספינות מלפגוע בלווייתנים. הספר מחכה למטה.":"הרעיון שלנו לעצור ספינות מלפגוע בלווייתנים, והמסע אליו.":a?"Our idea to stop ships from hitting whales. The book lies below.":"Our idea to stop ships from hitting whales, and the voyage to it."}),(0,b.jsx)("div",{className:"hero-in flex flex-wrap items-center gap-6",style:{"--i":1},children:a?(0,b.jsx)(e.L,{href:"#face-0",variant:"secondary",className:L,trailingIcon:d.D,children:h?"קראו את הספר":"Read the book"}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(e.K,{"data-at":K.tank,onClick:()=>f?.(!0),variant:"secondary",className:L,children:(0,b.jsx)(M,{text:h?"התחילו את המסע":"Begin the voyage"})}),(0,b.jsx)(i,{variant:"secondary","data-at":K.tank,onClick:()=>f?.(!1),className:"line-draw min-h-11 font-ui text-voyage-ui text-foam/75 no-underline hover:text-foam hover:no-underline active:text-foam",children:h?"בלי סאונד":"Without sound"})]})})]})]}),!a&&(0,b.jsx)(b.Fragment,{children:(0,b.jsxs)("p",{"data-dive":!0,className:"hero-cue hero-in flex items-center gap-3 font-ui text-voyage-ui text-foam/70",style:{"--i":3},children:[(0,b.jsx)("span",{"aria-hidden":!0,className:"hero-cue-line"}),h?"גללו כדי לצלול":"Scroll to dive"]})})]})},"d",0,function({sound:a,onSound:c,lang:f="en"}){let g="he"===f;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("nav",{"aria-label":g?"המסע":"The voyage",className:"hud-nav absolute inset-x-0 top-0 flex items-start justify-between gap-6",children:[(0,b.jsx)("span",{className:"nav-mark font-modern text-voyage-nav max-sm:hidden",children:"AntiStrike"}),(0,b.jsx)("div",{dir:g?"rtl":void 0,className:"flex gap-1 max-sm:grid max-sm:w-full max-sm:grid-cols-4",children:T.map(([a,c,d],e)=>(0,b.jsx)(i,{variant:"secondary","aria-label":g?c:a,"data-at":d,"data-n":e,className:"nav-link h-9 justify-center rounded-none px-2.5 font-ui text-voyage-nav no-underline hover:no-underline max-sm:h-11 max-sm:px-1 max-sm:text-voyage-ui",style:{"--n":e},children:(0,b.jsx)(M,{text:g?c:a})},a))})]}),(0,b.jsx)("div",{className:"hud-film absolute inset-x-0 bottom-0",children:(0,b.jsx)("div",{className:"grid justify-items-start pr-14",children:I.map((a,c)=>(0,b.jsxs)("div",{"data-n":c,dir:g?"rtl":void 0,className:"hud-cap flex max-w-md flex-col gap-2",children:[(0,b.jsx)("p",{className:"hud-cap-title font-modern text-voyage-title text-foam",children:(0,b.jsx)("span",{children:g?a.he[0]:a.title})}),(0,b.jsx)("p",{className:"font-ui text-voyage-ui text-foam/85",children:g?a.he[1]:a.line})]},a.num))})}),(0,b.jsx)(e.K,{iconOnly:!0,variant:"secondary","aria-label":g?a?"כיבוי הסאונד":"הפעלת הסאונד":a?"Turn the sound off":"Turn the sound on","aria-pressed":a,leadingIcon:a?d.L:d.$,onClick:c,className:"hud-sound box-btn absolute right-4 bottom-4 size-11 rounded-none border-transparent hover:border-transparent md:right-8 md:bottom-8"})]})},"q",0,408,"r",0,function(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{var b;let c,d,e,f,g,h,i,k,l,n,o,p;return a.current?(c=(b=a.current).getContext("2d"),(e=new ResizeObserver(d=()=>{let a=Math.min(devicePixelRatio,1);b.width=Math.round(b.clientWidth*a),b.height=Math.round(b.clientHeight*a),c.setTransform(a,0,0,a,0,0)})).observe(b),d(),f=()=>e.disconnect(),g=-1e4,h=-1e4,i=0,k=0,l=getComputedStyle(b).color,n=a=>{let d=b.clientWidth,e=b.clientHeight,f=(.3*Math.min(d,e))**2,o=a/1e3,q=[0,1,2].map(a=>[d*(.5+.38*Math.sin(o*(.21+.07*a)+2.1*a)),e*(.5+.36*Math.cos(o*(.17+.05*a)+1.3*a))]);c.clearRect(0,0,d,e),c.beginPath();for(let a=0,b=0;b<e;a++,b+=7)for(let e=0,i=0;i<d;e++,i+=7){let d=(i-g)**2+(b-h)**2<25600?1.1*Math.exp(-((i-g)**2+(b-h)**2)/9e3):0;for(let[a,c]of q)d+=.62*Math.exp(-((i-a)**2+(b-c)**2)/f);d>m(e,a)&&c.rect(i,b,2,2)}c.fillStyle=l,c.fill(),k=b.closest(".book-stage")?.hasAttribute("data-ready")?k||a:0,i=(0,j.c)()||k&&a-k>1300?0:requestAnimationFrame(n),k&&!i&&p()},o=a=>{let c=b.getBoundingClientRect();g=a.clientX-c.left,h=a.clientY-c.top},p=()=>{cancelAnimationFrame(i),removeEventListener("pointermove",o),f(),b.width=b.height=0},addEventListener("pointermove",o,{passive:!0}),i=requestAnimationFrame(n),p):void 0},[]),(0,b.jsxs)("div",{"aria-hidden":!0,className:"loader",children:[(0,b.jsx)("canvas",{ref:a,className:"loader-dots"}),(0,b.jsxs)("div",{className:"os-win loader-win",children:[(0,b.jsxs)("p",{className:"os-bar font-pixel text-voyage-pixel",children:[(0,b.jsx)("span",{children:"AntiStrike 1.0"}),(0,b.jsx)("span",{children:"Loading"})]}),(0,b.jsxs)("div",{className:"flex flex-col gap-5 px-5 pt-4 pb-5",children:[(0,b.jsx)("span",{className:"loader-mark font-modern text-voyage-chapter text-foam",children:"AntiStrike"}),(0,b.jsxs)("div",{className:"flex items-center gap-4",children:[(0,b.jsx)("span",{className:"loader-bar"}),(0,b.jsx)("span",{className:"loader-count font-pixel text-voyage-pixel text-foam tabular-nums"})]})]})]})]})},"z",0,I],75588)},18581,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useMergedRef",{enumerable:!0,get:function(){return e}});let d=a.r(71645);function e(a,b){let c=(0,d.useRef)(null),e=(0,d.useRef)(null);return(0,d.useCallback)(d=>{if(null===d){let a=c.current;a&&(c.current=null,a());let b=e.current;b&&(e.current=null,b())}else a&&(c.current=f(a,d)),b&&(e.current=f(b,d))},[a,b])}function f(a,b){if("function"!=typeof a)return a.current=b,()=>{a.current=null};{let c=a(b);return"function"==typeof c?c:()=>a(null)}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)}]);})()