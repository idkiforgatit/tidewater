(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,10396,a=>{"use strict";let b,c,d;var e=a.i(43476),f=a.i(71645),g=a.i(18566),h=a.i(56866),i=a.i(60740),j=a.i(98008),k=a.i(58061);let l=(a,b=.08)=>a*(1+(2*Math.random()-1)*b),m=(a,c=!1)=>{let d=a.createBufferSource();return d.buffer=(a=>{if(b)return b;let c=(b=a.createBuffer(1,2*a.sampleRate,a.sampleRate)).getChannelData(0),d=0;for(let a=0;a<c.length;a++)c[a]=d=.86*d+.14*(2*Math.random()-1)*3.2;return b})(a),d.loop=c,c&&(d.loopEnd=2),d},n=(a,b,c,d=.7)=>{let e=a.createBiquadFilter();return e.type=b,e.frequency.value=c,e.Q.value=d,e},o=(a,b,c,d,e)=>{b.value=c;let f=a.createOscillator(),g=a.createGain();return f.frequency.value=e,g.gain.value=d,f.connect(g).connect(b),f.start(),f},p=[];function q(a){let b=(0,k.n)();if(!a){c&&b&&c.gain.setTargetAtTime(0,b.ctx.currentTime,.3);let a=p;p=[];let d=c;c=void 0,setTimeout(()=>{for(let b of a)b.stop();d?.disconnect()},1500);return}if(!b||c)return;let{ctx:d,master:e}=b,f=c=d.createGain();f.gain.value=0,f.connect(e),f.gain.setTargetAtTime(1,d.currentTime,.8);let g=a=>(p.push(a),a),h=g(m(d,!0)),i=d.createGain();h.connect(n(d,"lowpass",380,.4)).connect(i).connect(f),g(o(d,i.gain,.34,.14,.083)),g(o(d,i.gain,0,.08,.131)),h.start(0,2*Math.random());let j=g(m(d,!0)),l=d.createGain(),q=n(d,"bandpass",1500,.6);j.connect(q).connect(l).connect(f),g(o(d,l.gain,.05,.035,.17)),g(o(d,q.frequency,1500,500,.07)),j.start(0,2*Math.random());let r=g(m(d,!0)),s=n(d,"bandpass",620,4),t=d.createGain();r.connect(s).connect(t).connect(f),g(o(d,s.frequency,620,240,.045)),g(o(d,t.gain,.035,.02,.06)),r.start(0,2*Math.random());let u=d.createGain();u.gain.value=.05;let v=n(d,"lowpass",150,1.2);for(let a of(v.connect(u).connect(f),[44,44.9])){let b=g(d.createOscillator());b.type="sawtooth",b.frequency.value=a,b.connect(v),b.start()}}let r=(a,b,c,d,e)=>{let f=a.createGain();return f.gain.setValueAtTime(1e-4,b),f.gain.exponentialRampToValueAtTime(c,b+d),f.gain.exponentialRampToValueAtTime(1e-4,b+e),f},s=(a,b,c,d,e,f,g=.005)=>{let h=m(a),i=h;for(let a of e)i=i.connect(a);i.connect(r(a,c,f,g,d)).connect(b),h.start(c,1.4*Math.random()),h.stop(c+d+.05)},t=(a,b,c,d,e,f,g,h,i=.005)=>{let j=a.createOscillator();return j.type=d,j.frequency.setValueAtTime(e,c),j.frequency.exponentialRampToValueAtTime(f,c+g),j.connect(r(a,c,h,i,g)).connect(b),j.start(c),j.stop(c+g+.05),j};function u(a,b=0,c=0){let d=(0,k.n)();if(!d)return;let{ctx:e,master:f}=d,g=e.currentTime,h=e.createStereoPanner();h.pan.value=Math.max(-.9,Math.min(.9,b/14));let i=e.createGain();i.gain.value=1/(1+Math.hypot(b,c)/14),i.connect(h).connect(f);let j=(a,b)=>n(e,"lowpass",a,b),m=(a,b)=>n(e,"bandpass",a,b);if("lure"===a){t(e,i,g,"sine",l(260),80,.12,.22);let a=m(900,.9);a.frequency.setValueAtTime(l(1400,.15),g),a.frequency.exponentialRampToValueAtTime(300,g+.32),s(e,i,g,.35,[a],.5)}else if("leap"===a)s(e,i,g,l(.28,.2),[n(e,"highpass",l(900,.2),void 0),j(5e3)],.22,.015),t(e,i,g,"sine",l(180),70,.1,.06);else if("lured"===a){let a=l(85,.12),b=t(e,i,g,"sine",a,.8*a,.8,.3,.12);b.frequency.setValueAtTime(a,g),b.frequency.linearRampToValueAtTime(1.65*a,g+.3),b.frequency.exponentialRampToValueAtTime(.75*a,g+.8),t(e,i,g,"triangle",2*a,1.45*a,.75,.05,.15)}else if("blow"===a){let a=m(700,.8);a.frequency.setValueAtTime(l(500,.15),g),a.frequency.exponentialRampToValueAtTime(l(1300,.15),g+.2),a.frequency.exponentialRampToValueAtTime(600,g+.6),s(e,i,g,l(.6,.15),[a],.35,.08)}else if("hit"===a)t(e,i,g,"sine",l(90),32,.75,.7,.004),t(e,i,g,"triangle",l(210,.12),180,.6,.08,.004),s(e,i,g,.7,[j(900)],.6,.004),s(e,i,g+.06,.5,[n(e,"highpass",1200,void 0)],.18,.04);else if("fire"===a)s(e,i,g,.1,[n(e,"highpass",l(1800,.2),void 0)],.16,.002),t(e,i,g,"sine",l(170),48,.16,.24,.006);else if("dry"===a)t(e,i,g,"square",l(520),380,.05,.035,.002);else if("horn"===a)for(let a of[0,.85]){let b=j(620,2),c=e.createGain();for(let d of(c.gain.setValueAtTime(1e-4,g+a),c.gain.exponentialRampToValueAtTime(.16,g+a+.08),c.gain.setValueAtTime(.16,g+a+.5),c.gain.exponentialRampToValueAtTime(1e-4,g+a+.7),b.connect(c).connect(i),[98,123.5,147])){let c=e.createOscillator();c.type="sawtooth",c.frequency.value=d,c.connect(b),c.start(g+a),c.stop(g+a+.75)}}else if("tick"===a)t(e,i,g,"sine",l(2200,.05),1800,.035,.025,.002);else if("pick"===a)t(e,i,g,"triangle",660,660,.1,.05,.004),t(e,i,g+.06,"triangle",990,990,.16,.05,.004);else if("ammo"===a)for(let a of[0,.07])s(e,i,g+a,.04,[m(l(3200,.15),3)],.22,.001),t(e,i,g+a,"square",l(1400),900,.03,.02,.001);else if("score"===a){let a=l(880,.04);t(e,i,g,"sine",a,a,.18,.06,.003),t(e,i,g+.07,"sine",1.5*a,1.5*a,.26,.05,.003)}else"heat"===a?(t(e,i,g,"sine",300,1800,.14,.05,.004),s(e,i,g,.12,[m(4e3,2)],.03,.01)):"pause"===a?t(e,i,g,"triangle",520,390,.12,.05,.004):"start"===a?(t(e,i,g,"sine",700,1300,.22,.06,.02),s(e,i,g,.25,[m(1600,3)],.04,.03)):("win"===a||"record"===a)&&("record"===a?[523,659,784,1047]:[523,659,784]).forEach((a,b)=>t(e,i,g+.09*b,"triangle",a,a,.3,.06,.004));setTimeout(()=>i.disconnect(),4e3)}let v=!1,w=0;function x(a){w=a;let b=(0,k.n)();b&&(d?d.gain.gain.setTargetAtTime(.55*a,b.ctx.currentTime,a?.6:.3):!v&&a&&(v=!0,(0,k.b)("flight").then(a=>{let c=b.ctx.createBufferSource();c.buffer=a,c.loop=!0;let e=b.ctx.createGain();e.gain.value=0,c.connect(e).connect(b.master),c.start(),d={gain:e,src:c},x(w)},console.warn)))}var y=a.i(99802);let z=1.1,A=(a,b=.3,c=0,d=0)=>({c:[(a>>16&255)/255,(a>>8&255)/255,(255&a)/255].map(a=>a**2.2),gloss:b+10*d,glow:c}),B={navy:A(2240845,.55,0,1),stripe:A(0xdcdcd6,.5,0,1),red:A(9317154,.35,0,1),deck:A(9080198,.14,0,2),door:A(9279131,.3,0,3),box:A(0xb2bcc2,.35,0,3),white:A(0xd2d6d6,.5,0,3),glass:A(1713198,.95,0,4),steel:A(5923176,.4),dark:A(2237995,.35),orange:A(0xf07a1f,.45,0,3),yellow:A(0xe2b01f,.4,0,3),back:A(3425882,.42,0,5),skin:A(8421504,.42,0,6),name:A(0xeeeeea,.45),flank:A(4018276,.42,0,5),belly:A(6056824,.4,0,5),eye:A(789776,.9),shell:A(0xff6f2c,.55),lamp:A(0xfff0a0,.6,1),portLamp:A(16724e3,.5,1),starLamp:A(3211120,.5,1),mastLamp:A(0xffffff,.5,1),sand:A(0xb8a47c,.05),grass:A(5208636,.08),scrub:A(7174738,.08),rock:A(8158840,.12),cliff:A(6117970,.1),forest:A(2966823,.06),ground:A(8421504,-1),leaves:A(8421504,-2),stone:A(8421504,-3),needles:A(8421504,-4),bark:A(3812642,.05),spray:A(0xf4f8fa,.3),concrete:A(9407620,.12,0,7),slime:A(2765606,.5),stain:A(5592394,.15,0,7),joint:A(4013112,.1),mark:A(0xd8d6cc,.15,0,7),asphalt:A(4737355,.1,0,7),galv:A(0x9aa0a2,.45),bollard:A(2895408,.3,0,7),rubber:A(1776670,.2),crane:A(0xb0352a,.4,0,7),craneDark:A(7219746,.35,0,7),grate:A(5265244,.3),post:A(3815992,.3,0,7),tractor:A(0xd9a521,.35,0,7),wood:A(0x9a7a50,.08,0,7),wrap:A(0xc8ccd0,.6),drum:A(2972295,.4,0,7),skip:A(3107391,.3,0,7),navy2:A(2765120,.2),hivis:A(0xff8a1c,.3),reflect:A(0xe8eadc,.6),skin2:A(0xc99a7a,.3),helmet:A(0xf2f2ee,.5),cab:A(0xe4e6e2,.4,0,7),shed:A(8360844,.3,0,7),shedRoof:A(5857382,.3,0,7),skylight:A(12109e3,.7),shedDoor:A(5134944,.35,0,7),tile:A(0x9c4430,.15,0,7),slate:A(4080458,.25,0,7),ridge:A(5588799,.2),tower:A(0xe9ebe6,.35,0,7),stoneWall:A(0xb4ae9e,.1,0,7),footing:A(7301728,.1,0,7),brick:A(9062968,.1,0,7),frame:A(0xf0eee6,.3),frameGrey:A(0xaab2b6,.45),sill:A(0xd8d4c8,.2),sign:A(0xf2efe6,.3)},C=I([.55,.42,-.72]),D=[.004,.024,.058],E=[.01,.075,.15],F=[1,1,1],G=[[.25,1,24,.34,.12],[-.55,.85,15,.21,.12],[.85,.5,9.5,.12,.1],[-.15,1,6.2,.07,.08],[.6,-.3,4.1,.045,.06],[-.9,.45,2.9,.028,.05]].map(([a,b,c,d,e])=>{let f=Math.hypot(a,b),g=2*Math.PI/c;return{dx:a/f,dz:b/f,k:g,A:d,S:e,w:Math.sqrt(9.81*g)}}),H=(a,b,c,d=c*z)=>{let e=b-d,f=0;for(let b of G)f+=b.A*Math.sin(b.k*(b.dx*a+b.dz*e)-b.w*c);return f};function I(a){let b=Math.hypot(...a);return[a[0]/b,a[1]/b,a[2]/b]}let J=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],K=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],L=(a,b)=>{let c=I(J(a,b)),d=I([c[2],0,-c[0]]),e=K(c,d),f=b=>-(b[0]*a[0]+b[1]*a[1]+b[2]*a[2]);return new Float32Array([d[0],e[0],c[0],0,d[1],e[1],c[1],0,d[2],e[2],c[2],0,f(d),f(e),f(c),1])},M=(a,b,c,d,e=1)=>[a[0]*b+a[4]*c+a[8]*d+a[12]*e,a[1]*b+a[5]*c+a[9]*d+a[13]*e,a[2]*b+a[6]*c+a[10]*d+a[14]*e,a[3]*b+a[7]*c+a[11]*d+a[15]*e];function N(a,b,c,d,e,f=0,g=0,h=1){let i=Math.cos(e),j=Math.sin(e),k=Math.cos(-f),l=Math.sin(-f),m=Math.cos(g),n=Math.sin(g),o=[i,0,-j],p=[j*l,k,i*l],q=[j*k,-l,i*k];for(let b=0;b<3;b++)a[b]=(m*o[b]+n*p[b])*h,a[4+b]=(-n*o[b]+m*p[b])*h,a[8+b]=q[b]*h;return a[3]=a[7]=a[11]=0,a[12]=b,a[13]=c,a[14]=d,a[15]=1,a}let O=a=>Math.min(1,Math.max(0,a)),P=(a,b,c)=>{let d=O((c-a)/(b-a));return d*d*(3-2*d)},Q=(a,b,c)=>[a[0]+(b[0]-a[0])*c,a[1]+(b[1]-a[1])*c,a[2]+(b[2]-a[2])*c],R=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),S=(a,b)=>a+Math.random()*(b-a);class T{p=[];m=[];g=[];groups=0;smooth=0;vcol=[];tint=null;soft(a){this.smooth=++this.groups,a(),this.smooth=0}paint(a,b){this.tint=a,b(),this.tint=null}tri(a,b,c,d){this.p.push(...a,...b,...c),this.m.push(d),this.g.push(this.smooth),this.vcol.push(this.tint?[...this.tint(a),...this.tint(b),...this.tint(c)]:null)}quad(a,b,c,d,e){this.tri(a,b,c,e),this.tri(a,c,d,e)}loft(a,b,c=!1){for(let d=0;d<a.length-1;d++){let e=a[d].length;for(let f=0;f<(c?e-1:e);f++){let c=(f+1)%e,[g,h,i,j]=[a[d][f],a[d][c],a[d+1][c],a[d+1][f]];this.quad(g,h,i,j,b(d,f,[(g[0]+i[0])/2,(g[1]+i[1])/2,(g[2]+i[2])/2]))}}}vols=[];box(a,b,c,d,e,f,g){this.vols.push([Math.min(a,b),Math.min(c,d),Math.min(e,f),Math.max(a,b),Math.max(c,d),Math.max(e,f)]);let h=g=>[1&g?b:a,2&g?d:c,4&g?f:e];for(let a of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])this.quad(h(a[0]),h(a[1]),h(a[2]),h(a[3]),g)}beam(a,b,c,d){let e=I(J(b,a)),f=I(Math.abs(e[1])>.9?K(e,[1,0,0]):K(e,[0,1,0])),g=K(e,f),h=(a,b)=>{let[d,e]=[[1,1],[-1,1],[-1,-1],[1,-1]][b];return[a[0]+(f[0]*d+g[0]*e)*c,a[1]+(f[1]*d+g[1]*e)*c,a[2]+(f[2]*d+g[2]*e)*c]};for(let c=0;c<4;c++)this.quad(h(a,c),h(a,(c+1)%4),h(b,(c+1)%4),h(b,c),d)}block(a,b,c,d,e,f=e){let g=a.length,h=Math.max(...a.map(([a])=>Math.abs(a))),i=a.filter(([a])=>Math.abs(a)>h-.001).map(([,a])=>a),j=Math.max(...a.filter(([a])=>Math.abs(a)<=h-.001).map(([a])=>Math.abs(a)),0),k=a.map(([,a])=>a);this.vols.push([-h,c,Math.min(...i),h,d,Math.max(...i)]),j>0&&this.vols.push([-j,c,Math.min(...k),j,d,Math.max(...k)]);let l=a.map(([a,b])=>[a,c,b]),m=b.map(([a,b])=>[a,d,b]);for(let a=0;a<g;a++)this.quad(l[a],l[(a+1)%g],m[(a+1)%g],m[a],e);for(let a=1;a<g-1;a++)this.tri(m[0],m[a],m[a+1],f),this.tri(l[0],l[a+1],l[a],e)}panes(a,b,c,d,e,f,g,h,i,j,k,l=.025){let m=a.length,n=a.reduce((a,b)=>a+b[0],0)/m,o=a.reduce((a,b)=>a+b[1],0)/m,p=(e,f)=>{let g=(f-c)/(d-c);return[a[e][0]+(b[e][0]-a[e][0])*g,a[e][1]+(b[e][1]-a[e][1])*g]};for(let a of j){let b=(a+1)%m,[c,d,j,q]=[p(a,e),p(b,e),p(a,f),p(b,f)],r=Math.hypot(d[0]-c[0],d[1]-c[1]),s=Math.floor((r-.08)/h);if(s<1)continue;let[t,u]=[(d[1]-c[1])/r,-(d[0]-c[0])/r];t*((c[0]+d[0])/2-n)+u*((c[1]+d[1])/2-o)<0&&([t,u]=[-t,-u]);let v=(a,b,c,d,e=.012)=>[a[0]+(b[0]-a[0])*c+t*e,d,a[1]+(b[1]-a[1])*c+u*e],w=g/2/r,x=w+l/r;for(let a=0;a<s;a++){let b=(a+.5)/s;this.quad(v(c,d,b-w,e,.014),v(c,d,b+w,e,.014),v(j,q,b+w,f,.014),v(j,q,b-w,f,.014),i),k&&this.quad(v(c,d,b-x,e-l,.008),v(c,d,b+x,e-l,.008),v(j,q,b+x,f+l,.008),v(j,q,b-x,f+l,.008),k)}}}rail(a,b,c,d=!1){let e=[],f=d?a.length:a.length-1;for(let b=0;b<f;b++){let[c,d]=[a[b],a[(b+1)%a.length]],f=Math.max(1,Math.round(Math.hypot(d[0]-c[0],d[2]-c[2])/.45));for(let a=0;a<f;a++)e.push([c[0]+(d[0]-c[0])*a/f,c[1]+(d[1]-c[1])*a/f,c[2]+(d[2]-c[2])*a/f])}d||e.push(a[a.length-1]);let g=(a,b)=>[a[0],a[1]+b,a[2]];for(let a of e)this.beam(a,g(a,b),.013,c);let h=d?[...e,e[0]]:e;for(let a=0;a<h.length-1;a++)this.beam(g(h[a],b),g(h[a+1],b),.016,c),this.beam(g(h[a],.5*b),g(h[a+1],.5*b),.009,c)}tube(a,b,c,d,e=8){let f=I(J(b,a)),g=I(Math.abs(f[1])>.9?K(f,[1,0,0]):K(f,[0,1,0])),h=K(f,g),i=a=>Array.from({length:e},(b,d)=>{let[f,i]=[Math.cos(d/e*Math.PI*2)*c,Math.sin(d/e*Math.PI*2)*c];return[a[0]+g[0]*f+h[0]*i,a[1]+g[1]*f+h[1]*i,a[2]+g[2]*f+h[2]*i]}),[j,k]=[i(a),i(b)];this.soft(()=>this.loft([j,k],()=>d));for(let a=1;a<e-1;a++)this.tri(j[0],j[a+1],j[a],d),this.tri(k[0],k[a],k[a+1],d)}drum(a,b,c,d,e,f,g,h=14,i=0){this.vols.push([a-.7*c,e,b-.7*d,a+.7*c,f,b+.7*d]);let j=f=>Array.from({length:h},(g,j)=>[a+Math.cos(j/h*Math.PI*2)*c,f,b+Math.sin(j/h*Math.PI*2)*d+(f-e)*i]),[k,l]=[j(e),j(f)];this.soft(()=>this.loft([k,l],()=>g));for(let a=1;a<h-1;a++)this.tri(l[0],l[a],l[a+1],g)}sphere(a,b,c,d=10){let e=Array.from({length:d/2+1},(c,e)=>{let f=e/(d/2)*Math.PI;return Array.from({length:d},(c,e)=>{let g=e/d*Math.PI*2;return[a[0]+Math.sin(f)*Math.cos(g)*b,a[1]+Math.cos(f)*b,a[2]+Math.sin(f)*Math.sin(g)*b]})});this.soft(()=>this.loft(e,()=>c))}blob(a,b,c,d,e,f=9,g=4,h=.18,i=!0){let j=Array.from({length:g+1},(d,i)=>{let j=i/g*Math.PI,k=0===i||i===g;return Array.from({length:f},(d,g)=>{let i=g/f*Math.PI*2,l=k?1:1+(e()-.5)*2*h;return[a[0]+Math.sin(j)*Math.cos(i)*b*l,a[1]+Math.cos(j)*c*(k?1:1+(e()-.5)*h),a[2]+Math.sin(j)*Math.sin(i)*b*l]})});i?this.soft(()=>this.loft(j,()=>d)):this.loft(j,()=>d)}fin(a,b,c,d,e,f,g=12,h=7){let i=Array.from({length:h+1},(f,i)=>{let j=i/h,[k,l]=a(j);return Array.from({length:g},(a,f)=>{let h=f/g*Math.PI*2,i=(1-Math.cos(h))/2,m=2.6*d(j)*(1-i)*Math.sqrt(i)*(h<Math.PI?1:-1);return[k+e[0]*m,l+e[1]*m,b(j)+(c(j)-b(j))*i+e[2]*m]})});this.soft(()=>this.loft(i,()=>f))}cone(a,b,c,d,e,f=7){let g=6*e(),h=(b,c)=>Array.from({length:f},(d,h)=>{let i=h/f*Math.PI*2+g,j=c*(.8+.4*e());return[a[0]+Math.cos(i)*j,b,a[2]+Math.sin(i)*j]});this.soft(()=>this.loft([h(a[1]+c,.04*b),h(a[1]+.45*c,.62*b),h(a[1],b),h(a[1]-.08*c,.5*b)],()=>d))}torus(a,b,c,d,e,f=16,g=8){let h=Array.from({length:f+1},(d,e)=>{let h=e/f*Math.PI*2;return Array.from({length:g},(d,e)=>{let f=e/g*Math.PI*2,i=b+Math.cos(f)*c;return[a[0]+Math.cos(h)*i,a[1]+Math.sin(h)*i,a[2]+Math.sin(f)*c]})});this.soft(()=>this.loft(h,a=>Math.floor(8*a/f)%2?e:d))}build(){let a=this.m.length,b=[],c=new Map,d=(a,b)=>`${a}:${this.p[b].toFixed(3)},${this.p[b+1].toFixed(3)},${this.p[b+2].toFixed(3)}`;for(let e=0;e<a;e++){let a=a=>[this.p[9*e+3*a],this.p[9*e+3*a+1],this.p[9*e+3*a+2]],f=K(J(a(1),a(0)),J(a(2),a(0)));if(b.push(f),this.g[e])for(let a=0;a<3;a++){let b=d(this.g[e],9*e+3*a),g=c.get(b)??[0,0,0];c.set(b,[g[0]+f[0],g[1]+f[1],g[2]+f[2]])}}let e=new Float32Array(3*a*11);for(let f=0;f<a;f++)for(let a=0;a<3;a++){let g=9*f+3*a,h=this.g[f]?c.get(d(this.g[f],g)):b[f],i=Math.hypot(...h)||1,j=this.m[f];e.set([this.p[g],this.p[g+1],this.p[g+2],h[0]/i,h[1]/i,h[2]/i,...this.vcol[f]?.slice(3*a,3*a+3)??j.c,j.glow??0,j.gloss??.3],(3*f+a)*11)}return e}}let U=(a,b,c,d=0,e=10,f=0)=>Array.from({length:e},(g,h)=>[f+Math.sin(h/e*Math.PI*2)*b,d+Math.cos(h/e*Math.PI*2)*c,a]),V=[[4.75,1.08,1.2,-.08,0],[4.3,1.22,1.3,-.42,0],[3.2,1.33,1.37,-.66,0],[1.2,1.37,1.39,-.78,0],[-.8,1.35,1.39,-.8,.06],[-2.3,1.22,1.33,-.77,.25],[-3.4,.98,1.18,-.7,.48],[-4.3,.64,.92,-.56,.7],[-4.95,.28,.56,-.32,.88],[-5.4,.03,.14,.1,1]],W=a=>a>-1.2?1.05:1.5+((-1.2-a)/4.2)**1.5*.24,X=(a,b)=>-(.3*(b-.2))*Math.min(1,Math.max(0,(-a-3)/2.4))**2,Y=a=>{let b=0;for(;b<V.length-2&&a<V[b+1][0];)b++;let c=a=>V[Math.max(0,Math.min(V.length-1,a))],d=Math.min(1,Math.max(0,(V[b][0]-a)/(V[b][0]-V[b+1][0]))),e=a=>{let[e,f,g,h]=[c(b-1)[a],c(b)[a],c(b+1)[a],c(b+2)[a]];return f+.5*d*(g-e+d*(2*e-5*f+4*g-h+d*(3*(f-g)+h-e)))};return{ww:Math.max(.02,e(1)),wd:Math.max(.1,e(2)),k:e(3),b:Math.min(1,Math.max(0,e(4))),d:W(a)}},Z=a=>{let{ww:b,wd:c,k:d,b:e,d:f}=Y(a),g=(a,b,c)=>a+(b-a)*c;return[[c-.05,f],[c-.05,f+.28],[c,f+.28],[c,f],[g(b,c,.55),g(.42,f,.4)],[g(b,c,.15),.42],[b,.3],[b*(.97-.25*e),g(.3,d,.4)],[b*(.82-.45*e),g(.3,d,.75)],[b*(.5-.38*e),g(.3,d,.94)],[.04,d]].map(([a,b])=>[a,Math.max(b,d)])},$=(a,b)=>{let c=Z(a);for(let a=3;a<6;a++)if(b<=c[a][1]&&b>=c[a+1][1])return c[a][0]+(c[a+1][0]-c[a][0])*((c[a][1]-b)/(c[a][1]-c[a+1][1]));return c[3][0]},_=[B.white,B.white,B.navy,B.navy,B.navy,B.stripe,B.red,B.red,B.red,B.red],aa={T:["111","010","010","010","010"],I:["111","010","010","010","111"],D:["110","101","101","101","110"],E:["111","100","110","100","111"],W:["10001","10001","10101","10101","01010"],A:["010","101","111","101","101"],R:["110","101","110","101","101"],P:["110","101","110","100","100"],O:["010","101","101","101","010"],M:["10001","11011","10101","10001","10001"],L:["100","100","100","100","111"],N:["1001","1101","1011","1001","1001"],K:["101","101","110","101","101"],S:["011","100","010","001","110"]," ":["00","00","00","00","00"]},ab=[[-.4,.19,.22,0],[-.1,.22,.25,.01],[.3,.245,.27,.015],[.7,.25,.27,.01],[1.05,.24,.24,0],[1.35,.225,.19,-.015],[1.6,.2,.14,-.025],[1.78,.175,.1,-.03],[1.9,.12,.065,-.035],[1.96,.04,.03,-.035],[1.97,.005,.005,-.035]],ac=[11,23,37].map(a=>{let b=a,c=()=>(b=16807*b%0x7fffffff)/0x7fffffff,d=[2,3,5].map((a,b)=>[a,[.15,.08,.035][b]*(.7+.6*c()),6.283*c()]),e=6.283*c();return{seed:a,H:3+1.6*c(),cliff:e,beach:e+Math.PI*(.75+.5*c()),h:d}}),ad=(a,b)=>8*(1+a.h.reduce((a,[c,d,e])=>a+d*Math.sin(c*b+e),0)),ae=(a,b,c)=>{let d=43758.5453*Math.sin(127.1*a+311.7*b+74.7*c);return d-Math.floor(d)},af=(a,b,c,d=0)=>{let e=Math.floor(a),f=Math.floor(b),g=a-e,h=b-f;d&&(e=(e%d+d)%d);let i=d?(e+1)%d:e+1,j=g*g*(3-2*g),k=h*h*(3-2*h),l=ae(e,f,c),m=ae(i,f,c),n=ae(e,f+1,c);return l+(m-l)*j+(n-l)*k+(l-m-n+ae(i,f+1,c))*j*k},ag=(a,b,c)=>{let d=0;for(let e=0,f=.5;e<5;e++,a*=2.03,b*=2.03,f*=.5)d+=f*af(a,b,c+7*e);return d},ah=(a,b)=>P(.55,.85,Math.cos(b-a.beach)),ai=(a,b,c)=>{let d=Math.atan2(c,b),e=Math.hypot(b,c)/ad(a,d);if(e>=1)return-Math.min(3.5,(e-1)*8*.5);let f=ag(.15*b,.15*c,a.seed),g=1-Math.abs(2*af(.2*b,.2*c,a.seed+50)-1),h=a.H*P(1,0,e)**1.3*(.6+.8*f)+.3*a.H*g*P(.95,.35,e)+(ag(.7*b,.7*c,a.seed+70)-.5)*.4*P(1,.75,e),i=(1-ah(a,d))*(.55+.9*af((d/6.2832+.5)*14,.5,a.seed+11,14)+(.75*a.H*(.75+.5*f)-1)*P(.15,.75,Math.cos(d-a.cliff)))*P(1,.93,e),j=(1-Math.abs(2*af((d/6.2832+.5)*16,2.4*e+1.5*f,a.seed+30,16)-1))**4*P(.15,.45,e)*P(.98,.7,e);return h+Math.max(0,i-h)+(1-e)*.6-.08*a.H*j};function aj(a,b,c,d,e,f,g){let h=g();if(f){let f=1.4+2.2*g(),i=(g()-.5)*.22,j=(g()-.5)*.22;a.tube([b,d-.1,c],[b+i*f,d+.95*f,c+j*f],.035+.012*f,B.bark,5);let k=9+Math.floor(5*g()),l=.2+.15*g();a.paint(a=>[.4+.6*P(d,d+f,a[1]),h,0],()=>{for(let h=0;h<k;h++){let m=h/k,n=l+(.9-l)*m+(g()-.5)*.04,o=e*(1.08-m)**.9*(.55+.75*g()),p=6.2832*g(),q=o*(.25+.45*g());a.blob([b+i*f*n+Math.cos(p)*q,d+f*n,c+j*f*n+Math.sin(p)*q],o,.42*o+.04,B.needles,g,7,3,.55)}a.cone([b+i*f*.9,d+.82*f,c+j*f*.9],.15,.3*f,B.needles,g,6)});return}for(let f=0,i=1+Math.floor(3*g());f<i;f++){let i=e*(f?.7:1),j=i*(.8+.5*g()),k=[b+(f?(g()-.5)*e:0),d+.75*j+(f?.3*e:0),c+(f?(g()-.5)*e:0)];a.paint(a=>[.4+.6*P(k[1]-j,k[1]+.7*j,a[1]),h,0],()=>a.blob(k,i,j,B.leaves,g,8,4,.3))}}let ak={sea:-3,land:-7.4,top:7.6,park:-5.6,z:3.11},al=a=>{let b=Math.max(0,-20-a,a-24);return[b,-2.2-.6*b-b*b*.09]},am=(a,b)=>{let[c,d]=al(b),e=d-a;return Math.max(-4,-.8+((.98+(13*P(-20,-58,a)*(.65+.7*ag(.035*a,.045*b,5))+2.5*(ag(.12*a,.12*b,9)-.5)*P(-22,-40,a)))*P(-88,-70,a)+.8)*(c>0?P(0,7,e):+(e>=0))+.6*Math.min(0,e))},an=a=>`vec3(${a.map(a=>a.toFixed(4)).join(", ")})`,ao=`
uniform float uT, uTr; // time, and how far she has come (the sea slides by under her)
uniform vec3 uSun;
const float FLOW = ${z.toFixed(2)};
const vec3 SUNC = ${an([2.7,2.5,2.2])};
const vec3 HOR = ${an([.58,.7,.8])};
const vec3 ZEN = ${an([.06,.2,.52])};
const vec3 DEEP = ${an(D)};
const vec3 SCAT = ${an(E)};
const vec3 SSS = ${an([.03,.3,.26])};
const vec4 WD[6] = vec4[6](${G.map(a=>`vec4(${[a.dx,a.dz,a.k,a.w].map(a=>a.toFixed(5)).join(", ")})`).join(", ")});
const vec2 WA[6] = vec2[6](${G.map(a=>`vec2(${a.A.toFixed(4)}, ${a.S.toFixed(4)})`).join(", ")});
// how far apart the grid's points are, r from the ship (so waves too short for it fade out, not alias)
float cell(float r) { return ${(2/320).toFixed(6)} * sqrt(900.0 + 1080.0 * r); }
vec3 seaPos(vec2 p, out vec3 n) {
  vec2 q = p - vec2(0., uTr);
  float sp = cell(length(p));
  vec3 o = vec3(p.x, 0., p.y);
  vec3 g = vec3(0., 1., 0.);
  for (int i = 0; i < 6; i++) {
    float k = WD[i].z;
    float fade = 1. - smoothstep(1.2566 / k, 2.5133 / k, sp); // 5 points a wave, at the least
    float A = WA[i].x * fade, S = WA[i].y * fade;
    float f = k * dot(WD[i].xy, q) - WD[i].w * uT;
    float c = cos(f), s = sin(f);
    o.xz += WD[i].xy * (S / k * c);
    o.y += A * s;
    g.xz -= WD[i].xy * (k * A * c);
    g.y -= S * s;
  }
  n = normalize(g);
  return o;
}
float seaH(vec2 p) {
  vec2 q = p - vec2(0., uTr);
  float h = 0.;
  for (int i = 0; i < 6; i++) h += WA[i].x * sin(WD[i].z * dot(WD[i].xy, q) - WD[i].w * uT);
  return h;
}
vec3 skyColor(vec3 d) {
  float y = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(HOR, ZEN, pow(y, .42));
  c += HOR * .22 * exp(-y * 16.); // the pale band of haze along the horizon
  return c + SUNC * (pow(s, 6.) * .05 + pow(s, 48.) * .1 + pow(s, 500.) * .4); // and the glow round the sun
}
vec3 haze(vec3 c, vec3 w, vec3 cam) {
  vec3 v = w - cam;
  float d = length(v) / 170.;
  return mix(c, skyColor(normalize(vec3(v.x, .02 * length(v), v.z))), 1. - exp(-d * d));
}
vec3 aces(vec3 x) {
  x *= .9;
  return pow(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.), vec3(1. / 2.2));
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), u.x), u.y);
}
float fbm(vec2 p) { return noise(p) * .5 + noise(p * 2.07 + 5.3) * .3 + noise(p * 4.3 + 1.7) * .2; }
vec2 slope(vec2 p) { float h = noise(p); return vec2(noise(p + vec2(.1, 0.)) - h, noise(p + vec2(0., .1)) - h) * 10.; }
const mat2 ROT = mat2(1.6, 1.2, -1.2, 1.6);
float fbmN(vec2 p, int n) {
  float f = 0., a = .5;
  for (int i = 0; i < 6; i++) {
    if (i >= n) break;
    f += a * noise(p);
    p = ROT * p;
    a *= .5;
  }
  return f;
}
float n3(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3. - 2. * f);
  return mix(noise(p.xy + z * vec2(17.31, 31.73)), noise(p.xy + (z + 1.) * vec2(17.31, 31.73)), f);
}
// the clouds: cumulus heaped on a layer CB to CT over the sea, curving down with a planet's curve (a small one), so
// they crowd toward the horizon as real ones do. How far along d to the layer's r: shellT
const float CR = 9000., CB = 1400., CT = 2300.;
float shellT(vec3 d, float r) { float b = d.y * CR; return sqrt(b * b + r * (r + 2. * CR)) - b; }
// where they stand and how high they heap, 0 (clear sky) to 1 (the tallest), drifting on the wind
float heap(vec2 xz, int n) {
  vec2 p = xz * .0011 + vec2(uT * .006, uT * .002);
  p += (vec2(noise(p * .6 + 3.1), noise(p * .6 + 7.7)) - .5) * .5;
  return smoothstep(.47, .8, fbmN(p, n));
}
// the clouds along a ray, cheaply, for what mirrors them (glass, skin, the sea): sunlit flanks low down, grey bases
// overhead, paler far off; rgb, cover
vec4 cloud(vec3 d, int n) {
  if (d.y < .002) return vec4(0.);
  float t = shellT(d, (CB + CT) * .5);
  float s = heap(d.xz * t, n);
  vec3 c = mix(vec3(1.1, 1.07, 1.), vec3(.4, .47, .6), smoothstep(.05, .6, d.y) * (1. - s * .5));
  c = mix(skyColor(d), c, exp(-t * t * 2e-8));
  return vec4(c, smoothstep(.0, .3, s));
}
// heat vision: a thermal camera's palette (ironbow), cold black through blue, red, orange and yellow to white-hot,
// with the sensor's grain; fc is the pixel (gl_FragCoord isn't a vertex shader's to name)
uniform float uHeat;
vec3 ir(float k, vec2 fc) {
  k = clamp(k + (hash(fc + fract(uT * 7.3) * 91.) - .5) * .035, 0., 1.);
  vec3 c = mix(vec3(0., 0., .03), vec3(.12, .04, .42), smoothstep(0., .25, k));
  c = mix(c, vec3(.72, .08, .38), smoothstep(.22, .45, k));
  c = mix(c, vec3(.98, .42, .06), smoothstep(.42, .68, k));
  c = mix(c, vec3(1., .86, .3), smoothstep(.65, .85, k));
  return mix(c, vec3(1.), smoothstep(.84, 1., k));
}
// far off, the air between evens it out
float irAir(float k, vec3 w, vec3 cam) { float d = length(w - cam) / 170.; return mix(k, .1, 1. - exp(-d * d)); }
`,ap=a=>`#version 300 es
precision highp float;
${ao}
${a}`,aq=ap(`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
layout(location=2) in vec3 aC;
layout(location=3) in vec2 aM;
uniform mat4 uVP, uM;
out vec3 vW, vN, vC, vO, vNo;
out vec2 vM;
void main() {
  vec4 w = uM * vec4(aPos, 1.);
  vW = w.xyz; vN = mat3(uM) * aN; vC = aC; vM = aM; vO = aPos; vNo = aN;
  gl_Position = uVP * w;
}`),ar=`
uniform highp sampler2DShadow uShadow;
uniform mat4 uLVP;
// the ship's shadow, from a map drawn from the sun each frame: four taps, each a filtered 2x2
float shadow(vec3 w, vec3 n) {
  vec3 p = (uLVP * vec4(w + n * .03, 1.)).xyz * .5 + .5;
  float s = 0.;
  for (int i = 0; i < 4; i++) s += texture(uShadow, vec3(p.xy + (vec2(float(i & 1), float(i >> 1)) - .5) * ${(1.5/2048).toFixed(6)}, p.z - .0008));
  return mix(1., s * .25, step(0., p.x) * step(p.x, 1.) * step(0., p.y) * step(p.y, 1.) * step(p.z, 1.));
}`,as=[-2.6,-1,-6.6],at=[38,51,89],au=ap(`
in vec3 vW, vN, vC, vO, vNo;
in vec2 vM;
uniform vec3 uCam;
uniform float uGlow, uRef, uTemp, uAO;
uniform mediump sampler3D uSdf;
// how open to the sky a point on her is: steps out along the normal, each short of the room it should have where
// something of hers is near (decks under a wall, under the bridge wings, between the boats)
float shipAO(vec3 p, vec3 n) {
  float occ = 0., w = 1.;
  for (int i = 1; i <= 4; i++) {
    float h = .05 * float(i * i);
    vec3 q = (p + n * h - vec3(${as.join(", ")})) / (vec3(${at.join(", ")}) * 0.14);
    float d = texture(uSdf, q).r * ${1.4} - 0.2;
    occ += w * max(h - d, 0.) / h;
    w *= .65;
  }
  return clamp(1. - occ * .5, 0., 1.);
}
uniform vec4 uHot; // heat vision: a hot spot in the model's own space (her funnel) and how far its heat reaches
out vec4 o;
${ar}
// the islands, per pixel at their own scale (they drift by with the sea): kind 1 ground, picked by height and
// steepness; 2 leaves; 3 rock; 4 pine needles. v: how sheltered (r) the spot is, and a tree's own shade (g)
vec3 terrain(float kind, vec3 o, inout vec3 N, vec3 V, vec3 v, float aa, inout float gloss) {
  vec2 p = o.xz;
  if (kind > 1.5 && kind < 2.5 || kind > 3.5) {
    // foliage: clumps on clumps in 3D, dark in their hollows; a crown's edge breaks up against what is behind it
    vec3 q = o * 7.7 + 4.;
    float c0 = n3(q);
    float far = smoothstep(.015, .05, aa);
    float l = n3(o * 3.3) * .5 + c0 * .32 + mix(n3(o * 16.3 + 9.), .5, far) * .18;
    if (dot(N, V) < .4 && l < .45) discard;
    vec3 gr = vec3(n3(q + vec3(.1, 0., 0.)), n3(q + vec3(0., .1, 0.)), n3(q + vec3(0., 0., .1))) - c0;
    N = normalize(N + gr * 1.6);
    vec3 lo = kind > 3.5 ? vec3(.009, .02, .011) : mix(vec3(.02, .04, .012), vec3(.03, .045, .02), v.g);
    vec3 hi = kind > 3.5 ? mix(vec3(.032, .058, .028), vec3(.045, .062, .025), v.g) : mix(vec3(.075, .105, .03), vec3(.11, .115, .035), v.g);
    return mix(lo, hi, smoothstep(.3, .72, l)) * (.85 + .3 * v.g) * v.r;
  }
  float n1 = fbm(p * .3), n2 = fbm(p * 1.4 + 4.), fine = noise(p * 6.1 + o.y * 3.);
  float rock = kind > 2.5 ? 1. : max(smoothstep(.58, .4, N.y + (n1 - .5) * .3), smoothstep(.3, .7, v.b + (n2 - .5) * .5));
  float sand = (1. - rock) * smoothstep(.7, .3, o.y + (n2 - .5) * .45);
  // grass: gold where it is dry and open to the sun, green where it is damp, darker scrub in clumps; needles and moss
  // under the trees; it catches the light at a slant
  float bush = smoothstep(.5, .72, fbm(p * 1.9 + 9.) + (v.g - .5) * .4);
  float dry = smoothstep(.4, .75, n2 * .7 + (1. - v.g) * .45 + dot(N, uSun) * .3) * smoothstep(.62, .9, v.r);
  vec3 veg = mix(mix(vec3(.045, .085, .028), vec3(.1, .12, .045), n2), mix(vec3(.2, .16, .07), vec3(.13, .13, .055), n1) * (.8 + .4 * fine), dry);
  veg = mix(veg, vec3(.025, .045, .018), bush * (1. - dry * .6));
  veg = mix(veg, mix(vec3(.05, .036, .02), vec3(.03, .06, .02), n1), smoothstep(.75, .55, v.r));
  veg *= 1. + pow(1. - max(dot(N, V), 0.), 3.) * .7;
  // rock: granite, grey-brown and layered, cracked, crusted with pale and orange lichen; black and wet low down where
  // the sea reaches
  vec3 rk = mix(vec3(.07, .064, .058), vec3(.29, .26, .22), n3(vec3(p * .25, o.y * 3.2 + n1 * 2.))) * (.75 + .5 * fine);
  rk *= 1. - .6 * smoothstep(.03, 0., abs(noise(p * .9 + o.y * .7) - .5));
  float li = noise(p * 3.3 + o.y * 2.);
  rk = mix(rk, vec3(.4, .4, .33), smoothstep(.68, .76, li) * .55 * smoothstep(.5, 1.2, o.y));
  rk = mix(rk, vec3(.36, .17, .04), smoothstep(.8, .86, noise(p * 5.1 - o.y * 3.)) * .5 * smoothstep(.6, 1., o.y));
  float tide = smoothstep(.6, .2, o.y + (n2 - .5) * .2);
  rk = mix(rk, vec3(.02, .024, .018), tide * .85);
  // sand: grainy, darker where the sea wets it, a line of dry weed along the top of the tide
  vec3 sd = vec3(.47, .39, .25) * (.85 + .3 * fine) * mix(1., .55, smoothstep(.3, .05, o.y));
  sd = mix(sd, vec3(.1, .085, .05), (1. - smoothstep(0., .05, abs(o.y - .5 + (n2 - .5) * .12))) * .6);
  vec3 c = mix(mix(veg, rk, rock), sd, sand);
  c = mix(c, vec3(.12, .13, .07), smoothstep(0., -.6, o.y)); // weed and silt under the water
  gloss = mix(.04, .45, max(tide * rock, smoothstep(.3, .05, o.y) * sand)); // wet rock and sand shine
  // the surface: rough rock, tufty scrub, smooth sand
  vec2 b = slope(p * 1.2 + o.y) * .06 + slope(p * 4.3 - o.y) * .035;
  N = normalize(N + vec3(b.x, 0., b.y) * mix(mix(.5 + bush * .8, 1.6, rock), .15, sand));
  return c * v.r;
}
// a common dolphin's markings, in its body's own space (beak toward +z): a dark cape dipping into a V under the fin,
// a buff patch on the flank ahead of it and grey behind, a white belly, a dark stripe from the flipper to the chin,
// dark round the eye and along to the beak, the mouth's line, the blowhole
const vec4 DP[${ab.length}] = vec4[${ab.length}](${ab.map(a=>`vec4(${a.map(a=>a.toFixed(3)).join(", ")})`).join(", ")});
vec2 dolProf(float z) { // half height, centre's height
  vec4 a = DP[0];
  for (int i = 1; i < ${ab.length}; i++) {
    vec4 b = DP[i];
    if (z <= b.x) return mix(a.zw, b.zw, clamp((z - a.x) / (b.x - a.x), 0., 1.));
    a = b;
  }
  return a.zw;
}
vec3 dolSkin(vec3 o, inout vec3 N) {
  vec2 pr = dolProf(o.z);
  float z = o.z, h = (o.y - pr.y) / max(pr.x, .005); // -1 belly .. 1 back
  // a blue whale's: blue-grey all over, mottled paler in blotches, a little lighter underneath; the pale grooves
  // that pleat its throat
  vec3 c = mix(vec3(.05, .075, .11), vec3(.085, .115, .155), smoothstep(-.6, .3, -h));
  float m = noise(o.xz * vec2(9., 5.) + o.y * 7.) * noise(o.zy * vec2(4., 11.) + 3.);
  c = mix(c, vec3(.16, .2, .25), smoothstep(.2, .45, m) * .7);
  float throat = smoothstep(-.25, -.45, h) * smoothstep(1.0, 1.15, z) * smoothstep(1.85, 1.6, z);
  c = mix(c, vec3(.2, .22, .24), throat * (.5 + .5 * smoothstep(.3, .9, sin(o.x * 90.))));
  vec2 b = slope(vec2(z * 16., o.y * 30.)) * .005; // skin, smooth but not glass
  N = normalize(N + vec3(b.x, b.y, 0.));
  return c;
}
// the ship's surfaces and the dolphins' skin, in their own space: kind 1 hull plating, 2 deck, 3 paintwork, 4 glass,
// 5 skin; anything else weathered a little
vec3 surface(float k, vec3 o, vec3 col, inout vec3 N, inout float gloss, float aa) {
  if (k < .5) return col * (.94 + .1 * noise(vec2((o.x + o.z) * 4., o.y * .7)));
  if (k < 1.5) {
    // welded plates, seams along and across (fading out before they would shimmer), dished a little between frames
    float fy = fract(o.y / .27), fz = fract(o.z / .7);
    float seam = max(1. - smoothstep(.004, .004 + aa, min(fy, 1. - fy) * .27), 1. - smoothstep(.004, .004 + aa, min(fz, 1. - fz) * .7));
    col *= 1. - seam * .25 * (1. - smoothstep(.01, .03, aa));
    N = normalize(N + vec3(0., 0., sin(fract(o.z / .35) * 6.2832) * .035));
    // rust weeping down from the deck's edge and the ports, grime along the waterline, no two plates alike
    float run = smoothstep(.6, .9, noise(vec2(o.z * 9., o.y * .6))) * smoothstep(.35, 1., o.y) * (.4 + .6 * noise(vec2(o.z * 2.3, 0.)));
    col = mix(col, vec3(.16, .055, .02), run * .28);
    float wl = smoothstep(.12, .22, o.y) * (1. - smoothstep(.33, .45, o.y + (noise(o.zx * 3.) - .5) * .1));
    col = mix(col, vec3(.05, .055, .03), wl * .5);
    col *= .88 + .2 * fbm(o.zy * vec2(1.3, 4.));
    gloss *= .8 + .3 * noise(o.zy * 3.);
    return col;
  }
  if (k < 2.5) {
    // the deck: non-slip paint, worn pale where they walk, spotted with rust
    col *= .82 + .3 * fbm(o.xz * 3.);
    col = mix(col, col * 1.35, smoothstep(.55, .75, fbm(o.xz * .9 + 7.)) * .6);
    return mix(col, vec3(.13, .05, .02), smoothstep(.8, .9, noise(o.xz * 7.)) * .5);
  }
  if (k < 3.5) {
    // paintwork: grime streaks running down, and dirt where a wall meets the deck under it
    col *= 1. - smoothstep(.62, .95, noise(vec2((o.x + o.z) * 11., o.y * 1.4))) * .14;
    float d = min(min(abs(o.y - 1.05), abs(o.y - 1.82)), min(abs(o.y - 2.55), abs(o.y - 3.25)));
    col *= mix(1., mix(.62, 1., smoothstep(0., .3, d)), 1. - abs(N.y));
    return col * (.95 + .08 * noise(o.xy * 2. + o.z));
  }
  if (k < 4.5) return col; // glass: what it mirrors is worked out with the light
  if (k > 6.5) {
    // the port: rain streaks down its walls, grime and fading in patches, oil and wear darkening the level
    float wall = 1. - abs(N.y);
    col *= 1. - smoothstep(.55, .95, noise(vec2((o.x + o.z) * 6., o.y * .8))) * .22 * wall;
    col *= .8 + .32 * fbm(o.xz * .45 + o.y * .3);
    col = mix(col, col * .6, smoothstep(.62, .85, noise(o.xz * .35 + 3.)) * abs(N.y) * .6);
    return col;
  }
  if (k > 5.5) return dolSkin(o, N);
  // skin: smooth, faintly mottled
  return col * (.93 + .12 * noise(o.xz * 9. + o.y * 5.));
}
void main() {
  // drawn upside down for the sea to mirror: only what stands above the water
  if (uRef > .5 && vW.y < seaH(vW.xz) - .05) discard;
  vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
  vec3 V = normalize(uCam - vW);
  float aa = length(fwidth(vO)) + 1e-4; // how much of it one pixel covers
  vec3 col = vC;
  float gloss = vM.y, land = 0., kind = 0.;
  if (gloss < -.5) {
    land = -gloss;
    gloss = .04;
    col = terrain(land, vO, N, V, vC, aa, gloss);
  } else {
    if (gloss > 9.5) {
      kind = floor(gloss / 10.);
      gloss -= kind * 10.;
    }
    col = surface(kind, vO, col, N, gloss, aa);
  }
  bool leafy = land > 1.5 && land < 2.5 || land > 3.5;
  float ndl = max(dot(N, uSun), 0.);
  float sh = exp2(2. + gloss * 9.);
  float spec = pow(max(dot(N, normalize(uSun + V)), 0.), sh) * (sh + 8.) / 25. * mix(.02, .09, gloss);
  float fres = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 amb = skyColor(normalize(N + vec3(0., .6, 0.))) * .7 + SCAT * .25 * max(-N.y, 0.);
  if (uAO > .5) amb = mix(DEEP * 2. + SCAT * .3, skyColor(normalize(N + vec3(0., .3, 0.))) * .75, smoothstep(-.8, .6, N.y));
  float lit = shadow(vW, N);
  float ao = uAO > .5 ? shipAO(vO, normalize(vNo) * (gl_FrontFacing ? 1. : -1.)) : 1.;
  vec3 c = col * (SUNC * ndl * .85 * lit * mix(.65, 1., ao) + amb * ao) + SUNC * spec * ndl * lit;
  if (uAO > .5 && kind < 3.5) {
    vec3 R = reflect(-V, N);
    vec4 cl = cloud(R, 2);
    c += (R.y > 0. ? mix(skyColor(R), cl.rgb, cl.a) : DEEP + SCAT * .5) * fres * (.25 + gloss * .6) * ao;
  } else c += skyColor(reflect(-V, N)) * fres * gloss * .6 * ao;
  if (leafy) c += col * SUNC * pow(max(dot(-V, uSun), 0.), 4.) * lit * 1.2; // the sun through the leaves
  if (kind > 3.5 && kind < 6.5) {
    // glass and wet skin: the sky and its clouds at a slant, the sea below the horizon
    vec3 R = reflect(-V, N);
    vec4 cl = cloud(R, 3);
    vec3 env = R.y > 0. ? mix(skyColor(R), cl.rgb, cl.a) : DEEP + SCAT * .6;
    if (kind < 4.5) c = col * amb * .4 + env * (.06 + .94 * fres) + SUNC * spec * ndl * lit * 3.; // and a dim room behind
    else c += env * fres * .45 + SUNC * spec * ndl * lit;
  }
  c = mix(c, vC * 3., vM.x * uGlow);
  // heat vision: what each thing is warmed to (lamps hot, sunny faces warmer, leaves cool, edges seen side-on cooler)
  float k = uTemp + ndl * lit * (land > 0. ? (leafy ? .04 : .18) : .08) + vM.x * uGlow * .6;
  if (uHot.w > 0.) k += .6 * smoothstep(uHot.w, 0., distance(vO, uHot.xyz));
  k = k * mix(.78, 1., max(dot(N, V), 0.)) - (kind > 3.5 && kind < 4.5 ? .12 : 0.);
  // under the surface the water closes in, bluer and darker the deeper (and takes the heat)
  float below = seaH(vW.xz) - vW.y;
  if (below > 0.) {
    c = mix(c * vec3(.4, .7, .85), DEEP + SCAT * .4, 1. - exp(-below * 1.1));
    k = mix(k, .12, 1. - exp(-below * 1.4));
  } else {
    c = haze(c, vW, uCam);
    k = irAir(k, vW, uCam);
  }
  // the mirror keeps light past white (squeezed into 8 bits); the screen gets it tone-mapped
  o = uRef > .5 ? vec4(c / (1. + c), 1.) : vec4(mix(aces(c), ir(k, gl_FragCoord.xy), uHeat), 1.);
}`),av=ap(`
layout(location=0) in vec2 aXZ;
uniform mat4 uVP;
out vec3 vW, vN;
out float vH;
void main() {
  vec3 n;
  vec3 w = seaPos(aXZ, n);
  vW = w; vN = n; vH = w.y;
  gl_Position = uVP * vec4(w, 1.);
}`),aw=ap(`
in vec3 vW, vN;
in float vH;
uniform vec3 uCam;
uniform float uWake;
uniform sampler2D uRefl;
uniform vec2 uRes;
uniform vec4 uIs[4]; // the islands: x, z, scale, which (also their turn)
out vec4 o;
${ar}
const vec4 IH[3] = vec4[3](${ac.map(a=>`vec4(${[a.h[0][1],a.h[0][2],a.h[1][1],a.h[1][2]].map(a=>a.toFixed(4)).join(", ")})`).join(", ")});
const vec2 IH5[3] = vec2[3](${ac.map(a=>`vec2(${a.h[2][1].toFixed(4)}, ${a.h[2][2].toFixed(4)})`).join(", ")});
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
// cellular noise: how far to the nearest two of a scatter of points (F1, F2)
vec2 cells(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8., d2 = 8.;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(x, y);
      float d = length(g + vec2(hash(i + g), hash(i + g + 17.31)) - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
  return vec2(d1, d2);
}
// sea foam's lace: bubbles along the walls of cells, in two sizes, the walls thin at its edges and thickening
// as there is more of it, its density uneven, holes torn in it; solid only where it is thickest.
// px: cells a pixel spans (smaller than that, only their average shows)
float lace(vec2 p, float cover, float px) {
  vec2 w = (vec2(noise(p * .5), noise(p * .5 + 7.7)) - .5) * 2.2;
  vec2 c1 = cells(p + w), c2 = cells(p * 2.6 - w * 1.3 + 3.1);
  float th = cover * cover, m = noise(p * 1.3 + 2.);
  float web = max(1. - smoothstep(.5, 1., (c1.y - c1.x) / (.025 + th * .55 + m * .08 + px)),
                  (1. - smoothstep(.5, 1., (c2.y - c2.x) / (.02 + th * .35 + px * 2.6))) * smoothstep(.3, .7, m) * .8);
  web *= smoothstep(.38, .62, fbm(p * .45 + 9.) + cover * .4);
  web = max(web, smoothstep(.78, 1., cover) * smoothstep(.25, .55, fbm(p * .9) + cover * .3));
  return mix(web, cover * .55, smoothstep(.25, .9, px)) * smoothstep(0., .25, cover);
}
// many short waves riding the long ones, each bent by those before it (sharp crests, broad troughs),
// each fading out where it would change faster than a pixel can follow, along its own direction
// (so at a slant the ripples running across the view stay, and only those running away blur out)
vec2 detail(vec2 p, vec2 px, vec2 py) {
  vec2 g = vec2(0.);
  float w = 1., k = .8, c = sqrt(9.81 * .8), a = 0.;
  float fmin = min(length(px), length(py));
  for (int i = 0; i < 24; i++) {
    if (k * fmin > 2.6) break;
    vec2 d = normalize(vec2(sin(a), cos(a)) + vec2(.2, .5));
    float aa = 1. - smoothstep(1., 2.6, k * (abs(dot(d, px)) + abs(dot(d, py))));
    float f = k * dot(d, p) - c * uT;
    float e = exp(sin(f) - 1.);
    float s = e * cos(f);
    g += d * (s * w * k * aa);
    p -= d * (s * w * .35 / k);
    w *= .82; k *= 1.18; c *= 1.0863; a += 1232.4;
  }
  return g;
}
// how hard the long waves pile up at q (the sea's own frame) at time t: their crests' steepness, summed
float pile(vec2 q, float t) {
  float s = 0.;
  for (int i = 0; i < 6; i++) s += WA[i].y * sin(WD[i].z * dot(WD[i].xy, q) - WD[i].w * t);
  return s;
}
void main() {
  vec3 V = uCam - vW;
  float dist = length(V);
  V /= dist;
  vec2 q = vW.xz - vec2(0., uTr);
  vec2 px = dFdx(vW.xz), py = dFdy(vW.xz);
  float fp = length(abs(px) + abs(py)); // the metres one pixel covers here
  float rough = smoothstep(.04, 1.2, fp);
  // her wake, in her own frame (she heads to -z, the sea runs by at FLOW): zb back from the bow, zs from the stern
  float ax = abs(vW.x), zb = vW.z + 5.2, zs = vW.z - 4.6;
  float froth = fbm(q * vec2(1.7, 1.1) + vec2(0., uT * .15));
  // the Kelvin wedge: waves fanning out from the bow in echelon, steepest along its two arms (19.5 degrees out),
  // shorter ones across her track astern; still in her frame, they show as ridges in what the water mirrors
  float u = ax - .36 * zb - .5; // across an arm: below 0 inside the wedge
  float kph = (ax * .57 - zb * .82) * 7.;
  float kenv = zb > 0. ? exp(-zb / 18.) * smoothstep(-3.5, -.3, u) * (1. - smoothstep(-.3, .6, u)) * uWake : 0.;
  float tenv = zs > 0. ? exp(-zs / 18.) * smoothstep(0., 2.5, zs) * (1. - smoothstep(.3, .95, ax / (.36 * zb + .5))) * uWake : 0.;
  vec2 kg = vec2(sign(vW.x) * .57, -.82) * 7. * cos(kph) * kenv * .05 + vec2(0., 8.1 * cos(zs * 8.1)) * tenv * .03;
  // the wash astern: churned white behind her screw, breaking into streaks that lie along her track; under it a long
  // scar of water full of bubbles, paler and greener, its small ripples smoothed away
  float ww = .95 + max(zs, 0.) * .07;
  float scar = zs > -.6 ? (1. - smoothstep(ww * .55, ww * 1.3, ax)) * exp(-max(zs, 0.) / 45.) * uWake : 0.;
  float streak = fbm(vec2(vW.x * 2.6, q.y * .28) + 4.) * .75 + fbm(q * .8 + 2.) * .4;
  float churn = zs > -.6 ? (1. - smoothstep(ww * .4, ww, ax)) * exp(-max(zs, 0.) / 13.) * mix(1., smoothstep(.42, .8, streak), smoothstep(.8, 5., zs)) : 0.;
  vec2 g = detail(q, px, py) * (1. - scar * .6);
  vec3 N = normalize(normalize(vN) + vec3(-g.x, 0., -g.y) * mix(.13, .08, rough) - vec3(kg.x, 0., kg.y));

  // white water: the highest crests, a collar round the hull, broken crests along the wedge's arms, the wash astern
  vec2 e = vW.xz / vec2(1.50, 5.30);
  float hd = (length(e) - 1.) * 1.4;
  float collar = (1. - smoothstep(0., .75, hd)) * (.6 + .4 * smoothstep(1., -4., vW.z));
  float arms = zb > 0. ? (1. - smoothstep(0., .35 + zb * .04, abs(u + .15))) * exp(-zb / 11.) * smoothstep(.45, .9, sin(kph) * .5 + .5 + (froth - .5) * .6) : 0.;
  // whitecaps: where the waves pile up steepest (more often in some stretches of sea than others) the crest spills
  // over, dense and white. The foam it leaves stays with the water as the wave runs on, so a crest that broke a moment
  // ago trails a patch behind it, thinning to lace and fading
  float th = .37 + (noise(q * .04 + vec2(uT * .015, 0.)) - .5) * .16 + (fbm(q * .6) - .5) * .06;
  // its spilling white: turbulent, torn into ragged tongues at its edges, solid only at its heart
  float tex = fbm(q * vec2(3.4, 2.1) + vec2(0., uT * .6)) * .7 + noise(q * 9. - uT * .8) * .3;
  float fresh = smoothstep(th, th + .05, pile(q, uT) + (tex - .5) * .16);
  float old = 0.;
  for (int i = 1; i <= 4; i++) {
    float a = float(i * i) * .1;
    old = max(old, smoothstep(th - a * .03, th + .06 + a * .03, pile(q, uT - a)) * (1. - a * .5));
  }
  float capF = smoothstep(.62 - fresh * .32, .74 - fresh * .26, tex) * smoothstep(0., .3, fresh);
  // its tumbling surface, lit on the faces turned to the sun and shadowed behind them (near enough to see)
  float capSh = 1.;
  if (capF > .01 && fp < .15) {
    vec2 qs = q + uSun.xz * .07;
    float ts = fbm(qs * vec2(3.4, 2.1) + vec2(0., uT * .6)) * .7 + noise(qs * 9. - uT * .8) * .3;
    capSh = mix(clamp(.9 + (tex - ts) * 6., .55, 1.2), 1., smoothstep(.05, .15, fp));
  }
  // how much white water there is: what the caps leave, patchy and thinning (drawn as lace below); what she throws
  // up, streaming back along her sides and her track, and old foam drifting, drawn as streaks
  float cov = old * (.25 + froth * .35) * smoothstep(.3, .65, fbm(q * .8 + vec2(0., uT * .05)) + old * .2);
  float wcov = clamp(max(collar * (.2 + froth), max(arms * (.4 + froth), churn * (.25 + froth * .8)) * uWake), 0., 1.);
  // the islands: pale shallows round them, and lines of surf running in to the shore
  float sd = shore(vW.xz);
  float shal = exp(-max(sd, 0.) / 4.);
  wcov = max(wcov, smoothstep(.62, .86, fbm(q * vec2(.3, .12) + vec2(3.1, uT * .02))) * .4 * (1. - shal));
  if (sd < 7.) {
    float band = sin(sd * 1.7 + uT * 2.3 + froth * 4.) * .5 + .5;
    float surf = (1. - smoothstep(-.2, 6., sd)) * smoothstep(.6, .95, band * .55 + froth * .6) + (1. - smoothstep(0., 1.1, abs(sd - .15))) * (.45 + froth * .7);
    cov = max(cov, clamp(surf, 0., 1.));
  }
  float foam = max(capF * (.62 + .38 * tex), cov > .02 ? lace(q * vec2(4.6, 2.8), cov, fp * 4.6) * .62 : 0.);
  if (wcov > .02) {
    vec2 sq = vec2(vW.x * 2.3 + (froth - .5) * .8, q.y * .5);
    float wn = fbm(sq) * .55 + fbm(sq * vec2(2.7, 3.4) + 5.) * .3 + noise(q * vec2(9., 4.)) * .15;
    // its edges soften as a pixel spans more of it; the bubbles and holes in it fade to their average
    float wf = smoothstep(1. - wcov, 1.1 - wcov + fp * .8, wn + .12);
    wf *= mix((.72 + .28 * noise(q * 17.)) * (.6 + .4 * smoothstep(.3, .6, noise(q * vec2(6., 2.5) + 3.))), .8, smoothstep(.1, .5, fp));
    foam = max(foam, wf * smoothstep(0., .2, wcov));
  }

  float lit = shadow(vW, vec3(0., 1., 0.));
  float ndl = max(dot(N, uSun), 0.) * mix(.3, 1., lit);
  float fres = .02 + .98 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  float sp = max(dot(R, uSun), 0.);
  // what it mirrors: the ship and the islands (drawn upside down first), else the sky and its clouds
  vec2 ruv = gl_FragCoord.xy / uRes + N.xz * .07;
  vec4 rf = (texture(uRefl, ruv) + texture(uRefl, ruv + vec2(0., .006)) + texture(uRefl, ruv - vec2(0., .006))) / 3.; // a little smeared, as the ripples do
  vec3 rv = rf.rgb / max(rf.a, .001);
  vec4 cl = cloud(R, 4);
  vec3 env = mix(mix(skyColor(R), cl.rgb, cl.a), rv / max(1. - rv, vec3(.002)), rf.a);
  // the sun's glitter, spreading out where the waves get too small to see one by one
  float ex = mix(2000., 300., rough);
  vec3 glint = SUNC * (pow(sp, ex) * 14. * ex / 2000. + pow(sp, 400.) * .12) * lit * (1. - rf.a) * (1. - cl.a * .8);
  // light through a crest's thin top toward you: turquoise; water full of bubbles under the foam: paler, greener;
  // over sand near the islands: clearer, with the sun's caustics wavering on the bottom
  float thin = smoothstep(-.1, .45, vH);
  float sss = pow(clamp(dot(V, -normalize(uSun + N * .6)), 0., 1.), 4.) * thin * 1.3 + thin * .16;
  vec3 body = DEEP + SCAT * (.3 + .7 * ndl) + SSS * (sss + max(max(cov, fresh), wcov) * .45);
  body = mix(body, vec3(.05, .25, .26) * (.55 + .45 * ndl), scar * .65);
  body = mix(body, vec3(.05, .24, .21) * (.45 + .55 * ndl), shal * .7);
  if (shal > .05 && sd > -.3) {
    vec2 k1 = cells(q * 1.3 + vec2(uT * .21, uT * .13)), k2 = cells(q * 1.7 - vec2(uT * .17, -uT * .11) + 5.);
    float caus = pow(1. - smoothstep(0., .22, k1.y - k1.x), 2.) + pow(1. - smoothstep(0., .22, k2.y - k2.x), 2.);
    body += SUNC * caus * shal * lit * .05 * (1. - rough);
  }
  vec3 c = mix(body, env, fres) + glint * (1. - foam);
  c = mix(c, vec3(.9, .95, 1.) * (SUNC * ndl * .32 + .32) * mix(1., capSh, step(.01, capF)), foam);
  // clear where you look down into it (clearer over the shallows), a mirror at a slant, solid where it is white
  float a = clamp(.62 - shal * .25 + fres * 1.6 + foam, 0., 1.);
  // heat vision: the sea cold, colder where it mirrors the sky; foam, the shallows and her wash a little warmer
  float k = irAir(mix(.22, .07, fres) + foam * .07 + shal * .06 + churn * uWake * .12, vW, uCam);
  o = vec4(mix(aces(haze(c, vW, uCam)), ir(k, gl_FragCoord.xy), uHeat), a * (1. - .3 * uHeat));
}`),ax=ap(`
layout(location=0) in vec2 aUV;
uniform mat4 uVP;
uniform vec3 uCam, uDec;
uniform float uFlat;
out vec2 vUV;
void main() {
  // a ring of the game's lies nearly flat, so it stays a circle; a ripple rides every wave
  vec2 p = uDec.xy + aUV * uDec.z;
  vec3 w = vec3(p.x, mix(seaH(p), seaH(uDec.xy), uFlat), p.y); // just over the surface, toward the eye
  vUV = aUV;
  gl_Position = uVP * vec4(w, 1.);
}`),ay=ap(`
in vec2 vUV;
uniform float uKind, uA;
uniform vec3 uCol;
out vec4 o;
float band(float r, float at, float w, float aa) { return 1. - smoothstep(w, w + aa, abs(r - at)); }
void main() {
  float r = length(vUV);
  float aa = fwidth(r) * 1.3;
  float ang = atan(vUV.y, vUV.x);
  float a;
  vec3 c = uCol;
  if (uKind < .5) {
    // a lure's reach: a crisp rim, a dashed ring inside it turning slowly, the water within faintly lit toward the rim
    float dash = step(.42, fract(ang / 6.28318 * 64. - uT * .4));
    a = max(band(r, .9, .003, aa), band(r, .865, .002, aa) * dash * .75);
    a = max(a, step(r, .9) * pow(r / .9, 4.) * .16);
  } else if (uKind < 1.5) {
    // a ripple, frayed
    a = exp(-pow((r - .8) / .06, 2.)) * (.5 + .5 * noise(vUV * 10. + uT));
  } else if (uKind < 2.5) {
    // the aim: a ring broken at the quarters, a dot
    float gap = step(.16, abs(fract(ang / 1.5708 + .5) - .5) * 2.);
    a = max(band(r, .78, .022, aa) * gap, 1. - smoothstep(.07, .07 + aa, r));
  } else if (uKind < 3.5) {
    // a dolphin bearing down: a red ring that beats
    a = max(band(r, .72, .028, aa), exp(-pow((r - .72) / .16, 2.)) * (.3 + .25 * sin(uT * 10.)));
  } else if (uKind < 4.5) {
    // a lamp's light on the water
    a = exp(-r * r * 4.5);
  } else {
    // DMS leaking from a lure (colourless; shown green): a cloud that billows out, curls into wisps and thins
    float age = (uKind - 5.) / .9;
    vec2 p = vUV * 2.6 + uCol.xy;
    vec2 w = vec2(fbm(p + uT * .12), fbm(p + 5.2 - uT * .1)) - .5;
    float R = .12 + .8 * (1. - pow(1. - age, 3.));
    float d = length(vUV + w * .55 * R) / R;
    float n = fbm(vUV * 4.2 + w * 2.4 + uCol.yx - uT * .07);
    float dens = smoothstep(1., .25, d + (n - .5) * .8);
    float wisp = 1. - smoothstep(.0, .18, abs(fract(n * 3.5 + d * .8) - .5) - .2);
    a = dens * (.35 + .4 * n + .25 * wisp) * mix(.9, .45, age) * (1. - uHeat * .8);
    c = mix(vec3(.45, 1., .5), vec3(.08, .7, .55), smoothstep(.15, 1., d));
  }
  o = vec4(c, clamp(a, 0., 1.) * uA);
}`),az=ap(`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aUA; // corner, alpha
uniform mat4 uVP;
uniform vec3 uCam;
out vec3 vUA;
out vec3 vW;
void main() {
  vec3 w = aPos + normalize(uCam - aPos) * .35;
  vUA = aUA; vW = aPos;
  gl_Position = uVP * vec4(w, 1.);
}`),aA=ap(`
in vec3 vUA;
in vec3 vW;
out vec4 o;
void main() {
  float r = length(vUA.xy);
  float a = smoothstep(1., .2, r) * smoothstep(.25, .6, noise(vW.xz * 3.1) * .7 + (1. - r) * .6) * vUA.z;
  o = vec4(mix(aces(vec3(.9, .95, 1.) * (SUNC * uSun.y * .32 + .32)), ir(.3, gl_FragCoord.xy), uHeat), a);
}`),aB=ap(`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aUA; // corner, alpha
uniform mat4 uVP;
out vec3 vUA, vW;
void main() {
  vUA = aUA; vW = aPos;
  gl_Position = uVP * vec4(aPos, 1.);
}`),aC=ap(`
in vec3 vUA, vW;
uniform vec3 uCam;
out vec4 o;
void main() {
  float r = length(vUA.xy);
  float n = noise(vUA.xy * 1.7 + vW.xz * .6 + vec2(0., vW.y * 1.1 - uT * .5));
  float a = smoothstep(1., .15, r) * smoothstep(.25, .75, n * .7 + (1. - r) * .55) * vUA.z;
  vec3 c = vec3(.34, .33, .32) * (SUNC * max(uSun.y, 0.) * .3 + vec3(.5, .55, .62));
  o = vec4(mix(aces(haze(c, vW, uCam)), ir(.26 + .6 * vUA.z * vUA.z, gl_FragCoord.xy), uHeat), a * mix(.24, .6, uHeat));
}`),aD=`#version 300 es
out vec2 vP;
void main() { vP = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(vP, 1., 1.); }`,aE=ap(`
in vec2 vP;
uniform mat4 uInv;
uniform vec3 uCam;
out vec4 o;
// the clouds' density at p (from the sea under the camera): thick in a heap's middle, flat underneath, its top and
// flanks billowed; h, how far up the layer
float den(vec3 p, int n, bool fine, out float h) {
  h = (length(p + vec3(0., CR, 0.)) - CR - CB) / (CT - CB);
  float s = heap(p.xz, n);
  if (s < .02 || h < 0. || h > 1.) return 0.;
  float b = fine ? n3(p * .006 + vec3(0., uT * .01, 0.)) * .62 + n3(p * .017) * .38 : .5;
  return clamp((sqrt(s) * .9 - h - (b - .5) * .75 * (.3 + h)) * 8., 0., 1.) * smoothstep(0., .05, h - (b - .5) * .08);
}
float hg(float mu, float g) { return (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5); }
void main() {
  vec4 q = uInv * vec4(vP, 1., 1.);
  vec3 d = normalize(q.xyz / q.w - uCam);
  vec3 c = skyColor(d);
  float s = dot(d, uSun);
  c += SUNC * smoothstep(.9994, .9998, s) * 9.;
  // marched through, front to back: lit by the sun through what lies toward it (bright tops, blue-grey bases, an
  // edge of silver against the sun), by the sky above; far off, the air between fades them into the haze
  float cover = 0.;
  if (d.y > -.01) {
    float t0 = shellT(d, CB), t1 = shellT(d, CT), dt = (t1 - t0) / 14.;
    float t = t0 + dt * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    float ph = .7 * hg(s, .6) + .3 * hg(s, -.2), tr = 1., h, hl;
    vec3 acc = vec3(0.);
    for (int i = 0; i < 14; i++) {
      vec3 p = d * t;
      float k = den(p, 4, true, h);
      if (k > .003) {
        float ks = den(p + uSun * 150., 3, false, hl) + den(p + uSun * 420., 2, false, hl) * .7;
        vec3 col = SUNC * max(exp(-ks * 2.6), exp(-ks * .7) * .3) * ph * mix(.55, 1., 1. - exp(-k * 3.)) * .55 + mix(vec3(.16, .21, .32), vec3(.6, .7, .86), h);
        float a = 1. - exp(-k * dt * .035);
        acc += tr * a * col;
        tr *= 1. - a;
        if (tr < .03) break;
      }
      t += dt;
    }
    float fog = exp(-t0 * t0 * 2e-8);
    c = mix(c, c * tr + acc, fog);
    cover = (1. - tr) * fog;
  }
  float k = .02 + .1 * exp(-max(d.y, 0.) * 6.) + cover * .06 + smoothstep(.9994, .9998, s) * .9;
  o = vec4(mix(aces(c), ir(k, gl_FragCoord.xy), uHeat), 1.);
}`),aF=["voyage","endless","how","sound","back"],aG={en:{cues:["Port Merrow, dead ahead","Coming alongside","The cargo goes ashore"],voyage:["Voyage",a=>`Turn the pod away ${a} times and bring the cargo into Port Merrow.`],endless:["Endless","No port at the end. Keep them off her hull for as long as you can."],how:["How to play","What the pod wants, and what the lures carry."],sound:["Sound","The lures, the hits and the sea."],back:["Back to the book","Close the game and return to the book."],on:"on",off:"off",best:"best",sea:"The sea, the ship and the whales",soundOff:"Turn the sound off",soundOn:"Turn the sound on",heat:"Heat vision",pause:"Pause",ir:"cold · hot",hint:"Click the water to fire a lure",touchHint:"Drag on the water to aim, lift to fire a lure",ready:a=>`${a} of 3 lures ready`,noGl:"No WebGL2",noGlText:"This browser can’t draw the sea. Try a recent Chrome, Edge, Firefox or Safari.",skip:"Skip",brief:"Before you sail",steps:["Blue whales are drawn to a ship’s bow wave. A pod will race in from either side, and one bump against the hull ends the voyage.",["Your lure capsules carry "," dimethyl sulfide: the smell plankton give off as they’re eaten. Seabirds follow it to food, and whales seem to notice it too. It’s colourless; here it spreads through the water in green."],a=>`A whale that reaches the green stays with it, out of the ship’s way. Turn 40 away, ${a} points, and you bring the cargo into Port Merrow.`],gotIt:"Got it",tag:"Keep the pod off the Planktons, all the way to Port Merrow.",mainMenu:"Main menu",choose:"choose",select:"select",paused:"Paused",resume:"Resume",menu:"Menu",won:"Cargo delivered",lost:"She’s been hit",wonBar:"port merrow",lostBar:"hull struck",score:"score",time:"time",record:"record",newBest:"new best",again:"Sail again",retry:"Try again",bars:{error:"error",briefing:"briefing",paused:"paused"}},he:{cues:["נמל מרו, ממש לפנינו","נצמדים לרציף","המטען יורד לחוף"],voyage:["מסע",a=>`הרחיקו את הלהקה ${a} פעמים והביאו את המטען לנמל מרו.`],endless:["אינסופי","אין נמל בסוף. הרחיקו אותם מגוף הספינה כמה שיותר זמן."],how:["איך משחקים","מה הלהקה רוצה, ומה הקפסולות נושאות."],sound:["סאונד","הקפסולות, הפגיעות והים."],back:["חזרה לספר","סגירת המשחק וחזרה לספר."],on:"פועל",off:"כבוי",best:"שיא",sea:"הים, הספינה והלווייתנים",soundOff:"כיבוי הסאונד",soundOn:"הפעלת הסאונד",heat:"ראיית חום",pause:"השהיה",ir:"קר · חם",hint:"לחצו על המים כדי לירות קפסולה",touchHint:"גררו על המים כדי לכוון, הרימו כדי לירות קפסולה",ready:a=>`${a} מתוך 3 קפסולות מוכנות`,noGl:"אין WebGL2",noGlText:"הדפדפן הזה לא יכול לצייר את הים. נסו Chrome, Edge, Firefox או Safari עדכניים.",skip:"דלגו",brief:"לפני שמפליגים",steps:["לווייתנים כחולים נמשכים לגל החרטום של ספינה. להקה תגיע במהירות משני הצדדים, ונגיעה אחת בגוף הספינה מסיימת את המסע.",["קפסולות הפיתיון שלכם נושאות "," דימתיל סולפיד: הריח שפלנקטון משחרר כשאוכלים אותו. עופות ים עוקבים אחריו אל האוכל, ונראה שגם לווייתנים מבחינים בו. אין לו צבע; כאן הוא מתפשט במים בירוק."],a=>`לווייתן שמגיע לירוק נשאר איתו, הרחק מדרכה של הספינה. הרחיקו 40, ${a} נקודות, ותביאו את המטען לנמל מרו.`],gotIt:"הבנתי",tag:"הרחיקו את הלהקה מהפלנקטונים, כל הדרך לנמל מרו.",mainMenu:"תפריט ראשי",choose:"בחירה",select:"אישור",paused:"השהיה",resume:"המשך",menu:"תפריט",won:"המטען נמסר",lost:"היא נפגעה",wonBar:"נמל מרו",lostBar:"פגיעה בגוף",score:"ניקוד",time:"זמן",record:"שיא",newBest:"שיא חדש",again:"להפליג שוב",retry:"לנסות שוב",bars:{error:"שגיאה",briefing:"תדריך",paused:"השהיה"}}},aH=a=>`${String(Math.floor(a/60)).padStart(2,"0")}:${String(Math.floor(a%60)).padStart(2,"0")}`,aI=a=>String(a).padStart(4,"0"),aJ="box-btn wb-btn h-11 rounded-none border-transparent px-4 shadow-none hover:border-transparent active:border-transparent",aK="box-btn wb-btn rounded-none border-transparent shadow-none hover:border-transparent active:border-transparent";function aL({label:a,rtl:b,children:c}){return(0,e.jsxs)("section",{dir:b?"rtl":void 0,className:"os-win wb-win",children:[(0,e.jsxs)("p",{className:"os-bar wb-bar",children:[(0,e.jsx)("span",{children:"wide_berth.cpp"}),(0,e.jsx)("span",{children:a})]}),(0,e.jsx)("div",{className:"wb-body",children:c})]})}a.s(["Game",0,function(){let a=(0,g.useRouter)(),[b]=(0,j.f)(),c=aG[b],d="he"===b,l=(0,f.useRef)(null),m=(0,f.useRef)(null),n=(0,f.useRef)(null),o=(0,f.useRef)(null),[p,r]=(0,f.useState)("boot"),[s,t]=(0,f.useState)(-1),v=(0,f.useRef)("boot"),[w,G]=(0,f.useState)("voyage"),[V,ae]=(0,f.useState)(0),[ag,an]=(0,f.useState)(3),[ao,ap]=(0,f.useState)({score:0,seconds:0,record:!1}),[ar,aM]=(0,f.useState)({voyage:0,endless:0}),[aN,aO]=(0,f.useState)(k.p),[aP,aQ]=(0,f.useState)(!1),[aR,aS]=(0,f.useState)(!1),[aT,aU]=(0,f.useState)(0),aV=(0,f.useRef)(null),aW=(0,f.useRef)(()=>{});(0,f.useEffect)(()=>{let a=()=>({voyage:Number(localStorage.getItem("wb-voyage"))||0,endless:Number(localStorage.getItem("wb-endless"))||0}),b=requestAnimationFrame(()=>{aM(a()),r(localStorage.getItem("wb-briefed")?"menu":"intro")});(0,k.y)({deep:0,storm:0,cabin:0}),q(!0);let c={score:0,ammo:3},d=function(a,b,c){let d,e,f,g,h,i,j,k=4>=(navigator.hardwareConcurrency||8)||(navigator.deviceMemory??8)<=4,l=a=>k?a.replace("for (int i = 0; i < 24; i++) {","for (int i = 0; i < 12; i++) {").replace("dt = (t1 - t0) / 14.;","dt = (t1 - t0) / 8.;").replace("for (int i = 0; i < 14; i++) {","for (int i = 0; i < 8; i++) {"):a,m=a.getContext("webgl2",{antialias:!k,stencil:!0,powerPreference:"high-performance"});if(!m)return null;let n=(a,b,c)=>{let d=m.createProgram();if(m.attachShader(d,(0,y.n)(m,m.VERTEX_SHADER,a)),m.attachShader(d,(0,y.n)(m,m.FRAGMENT_SHADER,b)),m.linkProgram(d),!m.getProgramParameter(d,m.LINK_STATUS))throw Error(m.getProgramInfoLog(d)??"link");return{p:d,u:Object.fromEntries(["uVP","uT","uTr","uSun","uCam","uLVP","uHeat",...c].map(a=>[a,m.getUniformLocation(d,a)]))}},o=n(aq,au,["uM","uGlow","uRef","uTemp","uHot","uAO","uSdf"]),p=n(av,l(aw),["uWake","uRefl","uRes","uIs"]);m.useProgram(p.p),m.uniform1i(p.u.uRefl,1);let q=n("#version 300 es\nlayout(location=0) in vec3 aPos;\nuniform mat4 uVP, uM;\nvoid main() { gl_Position = uVP * uM * vec4(aPos, 1.); }","#version 300 es\nprecision mediump float;\nvoid main() {}",["uM"]),r=m.createTexture();for(let[a,b]of(m.bindTexture(m.TEXTURE_2D,r),m.texStorage2D(m.TEXTURE_2D,1,m.DEPTH_COMPONENT24,2048,2048),[[m.TEXTURE_MIN_FILTER,m.LINEAR],[m.TEXTURE_MAG_FILTER,m.LINEAR],[m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE],[m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE],[m.TEXTURE_COMPARE_MODE,m.COMPARE_REF_TO_TEXTURE],[m.TEXTURE_COMPARE_FUNC,m.LEQUAL]]))m.texParameteri(m.TEXTURE_2D,a,b);let s=m.createFramebuffer();m.bindFramebuffer(m.FRAMEBUFFER,s),m.framebufferTexture2D(m.FRAMEBUFFER,m.DEPTH_ATTACHMENT,m.TEXTURE_2D,r,0),m.drawBuffers([m.NONE]),m.readBuffer(m.NONE),m.bindFramebuffer(m.FRAMEBUFFER,null);let t=[0,2.2,-.3],u=(0,y.I)(((d=new Float32Array(16))[0]=d[5]=1/7.5,d[10]=-2/29,d[14]=-31/29,d[15]=1,d),L([t[0]+15*C[0],t[1]+15*C[1],t[2]+15*C[2]],t)),v=new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1]),w=m.createTexture(),x=m.createRenderbuffer(),G=m.createFramebuffer(),V=0,ae=0,ag=new Float32Array(16),an=n(ax,ay,["uDec","uKind","uA","uCol","uFlat"]),ao=n(az,aA,[]),ap=n(aD,l(aE),["uInv"]),ar=n(aB,aC,[]),aF=(a,b,c=m.STATIC_DRAW)=>{let d=m.createVertexArray(),e=m.createBuffer();m.bindVertexArray(d),m.bindBuffer(m.ARRAY_BUFFER,e),m.bufferData(m.ARRAY_BUFFER,a,c);let f=b.reduce((a,b)=>a+b,0),g=0;return b.forEach((a,b)=>{m.enableVertexAttribArray(b),m.vertexAttribPointer(b,a,m.FLOAT,!1,4*f,4*g),g+=a}),m.bindVertexArray(null),{vao:d,n:a.length/f,buf:e}},aG=[3,3,3,2],aH=a=>aF(a.build(),aG),aI=function(){let a=(a,b)=>a.soft(()=>a.paint(a=>{let[,c,d]=a,e=0;for(;e<b.length-2&&d<b[e+1][0];)e++;let f=O((b[e][0]-d)/(b[e][0]-b[e+1][0])),g=c/(b[e][2]+(b[e+1][2]-b[e][2])*f);return Q(Q(B.belly.c,B.flank.c,P(-.62,-.5,g)),B.back.c,P(.36,.46,g))},()=>a.loft(b.map(([a,b,c,d])=>U(a,b,c,d,24)),()=>B.back))),b=new T;b.soft(()=>b.loft(ab.map(([a,b,c,d])=>U(a,b,c,d,32)),()=>B.skin)),b.fin(a=>[0,.225+.075*a],a=>-.02-.2*a,a=>-.3-.02*a,a=>.04*(1-.8*a),[1,0,0],B.back,12,6);let c=a=>.085*Math.sqrt(Math.max(0,1-a**3))+.012;for(let a of[-1,1])b.fin(b=>[a*(.2+.36*b),-.1-.1*b],a=>1.08-.16*a+c(a),a=>1.08-.16*a-c(a),a=>.035*(1-.6*a),[.5*a,.87,0],B.flank);for(let a of[-1,1])b.sphere([.2*a,-.06,1.56],.018,B.eye,6);let d=new T;a(d,[[0,.19,.22,0],[-.3,.15,.2,.01],[-.6,.1,.16,.02],[-.9,.06,.11,.02],[-1.1,.04,.065,.015]]);let e=new T;for(let b of(a(e,[[.08,.042,.068,0],[-.06,.032,.05,0],[-.18,.016,.025,0],[-.22,.005,.008,0]]),[-1,1]))e.fin(a=>[b*(.02+.56*a),0],a=>.04-.3*a**1.5,a=>-.16-.06*a-.12*a**3,a=>.04*(1-.75*a),[0,1,0],B.back,12,9);return{body:b,tail:d,fluke:e}}(),aJ=function(){let a=new T;for(let b=-4.8;b<4.7;b+=.6){let c=Math.min(b+.6,4.75);a.vols.push([-1,-.3,b,1,0,c].map((a,d)=>d%3?a:a*(Math.min($(b,.5),$(c,.5))-.03)).map((a,d)=>4===d?Math.min(W(b),W(c)):a))}let b=[];for(let a=4.75;a>-1.15;a-=.4)b.push(a);b.push(-1.199,-1.2-.001);for(let a=-1.5;a>-5.38;a-=.28)b.push(a);b.push(-5.4);let c=b.map(a=>({l:Z(a).map(([b,c])=>[-b,c,a+X(a,c)]),r:Z(a).map(([b,c])=>[b,c,a+X(a,c)])}));for(let b of(a.soft(()=>a.loft(c.map(({l:a,r:b})=>[...a.slice(2),...b.slice(2).reverse()]),(a,b)=>b<8?_[b+2]:8===b?B.red:_[18-b],!0)),["l","r"]))a.loft(c.map(a=>a[b].slice(0,3)),(a,b)=>_[b],!0);for(let b=0;b<c.length-1;b++){let[d,e]=[c[b],c[b+1]];a.quad(d.l[0],e.l[0],e.r[0],d.r[0],Math.abs(d.l[0][1]-e.l[0][1])>.2?B.white:B.deck)}for(let{l:b,r:d}of[c[0],c[c.length-1]])for(let c=2;c<10;c++)a.quad(b[c],b[c+1],d[c+1],d[c],_[c]);for(let b of(a.soft(()=>a.loft([[-4.6,.04],[-4.75,.19],[-5.2,.24],[-5.5,.17],[-5.63,.02]].map(([a,b])=>U(a,b,b,-.42)),()=>B.red)),[-1,1])){let c=(c,d,e)=>{let f=$(c,d);a.tube([b*(f-.01),d,c],[b*(f+.018),d,c],e,B.frameGrey,12),a.tube([b*(f+.018),d,c],[b*(f+.024),d,c],.74*e,B.glass,12)};for(let a=-.85;a<4.4;a+=.45)c(a,.66,.048);for(let a=-1.55;a>-3.2;a-=.42)c(a,1.2,.062);let d=-4.45+X(-4.45,1.27),e=$(-4.45,1.27);a.box(b*e-.04,b*e+.04,1.12,1.42,d-.13,d+.13,B.dark),a.tube([b*(e+.045),1.4,d],[b*(e+.045),1.18,d],.022,B.steel,6),a.box(b*(e+.02)-.025,b*(e+.02)+.025,1.12,1.19,d-.11,d+.11,B.steel);for(let c=-1.2+.4;c<4.4;c+=.62){let d=Y(c).wd;a.box(Math.min(b*(d-.01),b*(d+.006)),Math.max(b*(d-.01),b*(d+.006)),1.07,1.15,c-.1,c+.1,B.dark)}}let d=[],e=0;for(let a of"PLANKTONS")aa[a].forEach((a,b)=>[...a].forEach((a,c)=>"1"===a&&d.push([e+c,4-b]))),e+=aa[a][0].length+1;e-=1;let f=(a,b,c)=>[a*($(b,c)+.006),c,b+X(b,c)];for(let b of[-1,1])for(let[c,g]of d){let d=b>0?-1.95-.055*c:-1.95-.055*e+.055*c,h=d-.055*b,[i,j]=[.76+.055*g,.76+(g+1)*.055];a.quad(f(b,d,i),f(b,h,i),f(b,h,j),f(b,d,j),B.name)}for(let[b,c]of d){let d=-(.045*e*.5)+.045*b;a.quad([d,.62+.045*c,4.762],[d+.045,.62+.045*c,4.762],[d+.045,.62+(c+1)*.045,4.762],[d,.62+(c+1)*.045,4.762],B.name)}let g=[[-1.02,2.6],[1.02,2.6],[1.02,-.85],[.82,-1.15],[-.82,-1.15],[-1.02,-.85]],h=[[-.95,2.1],[.95,2.1],[.95,-.7],[.75,-.98],[-.75,-.98],[-.95,-.7]],i=[[-.88,.75],[.88,.75],[.88,-.45],[.62,-.8],[-.62,-.8],[-.88,-.45]],j=i.map(([a,b])=>[a,b<0?b-.12:b]);a.block(g,g,1.05,1.82,B.white,B.deck),a.panes(g,g,1.05,1.82,1.38,1.58,.3,.44,B.glass,[1,2,3,4,5],B.frameGrey,.03),a.block(h,h,1.82,2.55,B.white,B.deck),a.panes(h,h,1.82,2.55,2.1,2.3,.3,.44,B.glass,[1,2,3,4,5],B.frameGrey,.03),a.block(i,j,2.55,3.25,B.white),a.panes(i,j,2.55,3.25,2.8,3.13,.225,.25,B.glass,[1,2,3,4,5],B.dark,.03);let k=j.map(([a,b])=>[1.05*a,1.05*b-.01]);for(let b of(a.block(k,k,3.25,3.31,B.white,B.deck),[-.55,.55]))a.box(b-.11,b+.11,1.06,1.66,2.6,2.615,B.door),a.box(b-.11,b+.11,1.83,2.43,2.1,2.115,B.door);for(let b of(a.rail([[-.99,1.82,2.1],[-.99,1.82,2.57],[.99,1.82,2.57],[.99,1.82,2.1]],.3,B.white),a.rail([[-.92,2.55,.75],[-.92,2.55,2.07],[.92,2.55,2.07],[.92,2.55,.75]],.3,B.white),a.rail(k.map(([a,b])=>[.97*a,3.31,.97*b]),.26,B.white,!0),[-1,1])){let[c,d]=[.88*b,1.43*b];a.box(Math.min(c,d),Math.max(c,d),2.52,2.57,-.5,.12,B.white),a.box(Math.min(1.4*b,d),Math.max(1.4*b,d),2.57,2.88,-.5,.12,B.white),a.box(Math.min(c,d),Math.max(c,d),2.57,2.88,-.5,-.46,B.white),a.beam([1.4*b,2.3,.05],[.95*b,1.83,.05],.03,B.white),a.box(Math.min(d,d+.05*b),Math.max(d,d+.05*b),2.74,2.86,-.3,-.18,b<0?B.portLamp:B.starLamp)}for(let b of(a.tube([0,3.31,.3],[0,5.05,.42],.05,B.white,10),a.box(-.3,.3,4.08,4.13,-.6,.48,B.steel),[-.2,.2]))a.beam([b,3.31,-.5],[b,4.08,-.5],.025,B.white);for(let b of(a.tube([-.6,4.62,.4],[.6,4.62,.4],.03,B.white,6),[-.56,.56]))a.box(b-.04,b+.04,4.52,4.6,.36,.44,B.mastLamp);for(let b of(a.box(-.045,.045,5.05,5.14,.37,.47,B.mastLamp),[-.55,.55]))a.tube([b,3.31,.48],[b,3.4,.48],.06,B.white,8),a.sphere([b,3.61,.48],.22,B.white,16),a.tube([1.38*b,3.31,.66],[1.42*b,4.15,.68],.009,B.dark,4);for(let b of(a.drum(0,1.45,.34,.5,2.55,3.2,B.white,18,.2),a.drum(0,1.58,.345,.505,3.2,3.4,B.navy,18,.2),a.drum(0,1.62,.35,.51,3.4,3.52,B.dark,18,.2),[-.11,.11]))a.tube([b,3.4,1.62],[b,3.75,1.7],.05,B.dark,8);for(let b of[-1,1]){let c=1.3*b,d=[U(1,.02,.02,2,12,c),U(1.12,.2,.17,2,12,c),U(1.6,.27,.22,2,12,c),U(2.08,.22,.18,2,12,c),U(2.2,.02,.02,2,12,c)];for(let c of(a.soft(()=>a.loft(d,(a,b,c)=>c[1]>2.03?B.white:B.orange)),[1.15,2.05]))a.tube([.95*b,1.82,c],[.99*b,2.45,c],.03,B.steel,6),a.tube([.99*b,2.45,c],[1.32*b,2.42,c],.03,B.steel,6),a.tube([1.32*b,2.42,c],[1.3*b,2.2,c],.006,B.dark,4);for(let c of(a.tube([.82*b,1.94,2.15],[.82*b,1.94,2.5],.1,B.white,12),[2.2,2.44]))a.box(Math.min(.7*b,.94*b),Math.max(.7*b,.94*b),1.82,1.86,c,c+.04,B.steel)}for(let b of[-1,1])a.tube([.95*b,1.05,4.3],[.75*b,2.8,4.62],.075,B.yellow,10),a.tube([.98*b,1.1,3.75],[.86*b,2,4.46],.04,B.steel,8);for(let b of(a.tube([-.82,2.78,4.62],[.82,2.78,4.62],.08,B.yellow,10),a.tube([0,2.55,4.62],[0,2.74,4.62],.01,B.dark,4),a.box(-.08,.08,2.38,2.55,4.55,4.69,B.dark),a.drum(.78,2.95,.17,.17,1.05,1.55,B.yellow,12),a.box(.62,.94,1.55,1.75,2.8,3.12,B.yellow),a.tube([.78,1.68,2.95],[.82,2.45,3.65],.075,B.yellow,10),a.tube([.82,2.45,3.65],[.8,1.95,3.05],.06,B.yellow,10),a.tube([.8,1.95,3.05],[.8,1.72,3.05],.008,B.dark,4),a.box(.76,.84,1.64,1.72,3.01,3.09,B.dark),a.box(-.5,.5,1.05,1.15,3.55,3.95,B.dark),a.tube([-.4,1.33,3.75],[.4,1.33,3.75],.17,B.steel,14),[-.42,.4]))a.tube([b,1.33,3.75],[b+.03,1.33,3.75],.24,B.dark,14);for(let b of[-1,1])for(let c of[3.95,4.12])a.drum(1.08*b,c,.055,.055,1.05,1.24,B.dark,10),a.drum(1.08*b,c,.075,.075,1.24,1.27,B.dark,10);a.box(-.05,.05,1.3,1.4,4.75,4.8,B.mastLamp);let l=W(-4);for(let b of(a.box(-.42,.42,l,l+.1,-4.15,-3.85,B.dark),a.box(-.1,.1,l,l+.32,-4.12,-3.88,B.dark),[-1,1]))a.tube([.12*b,l+.22,-4],[.36*b,l+.22,-4],.13,B.steel,12),a.tube([.3*b,l+.1,-4.1],[b*(Y(-4.55).wd-.14),W(-4.55)+.03,-4.55+X(-4.55,W(-4.55))],.025,B.dark,6),a.drum(.75*b,-1.7,.055,.055,W(-1.7),W(-1.7)+.2,B.dark,10),a.drum(.75*b,-1.9,.055,.055,W(-1.9),W(-1.9)+.2,B.dark,10);let m=-4.75+X(-4.75,W(-4.75));for(let c of(a.tube([0,W(-4.75),m+.05],[0,W(-4.75)+1.25,m],.035,B.white,8),a.box(-.045,.045,W(-4.75)+1.25,W(-4.75)+1.34,m-.045,m+.045,B.mastLamp),[-1,1])){let d=b.filter(a=>a<4.6&&a>-4.3).map(a=>{let b=W(a)-.17;return[c*($(a,b)+.015),b,a+X(a,b)]});for(let b=0;b<d.length-1;b++)a.tube(d[b],d[b+1],.03,B.dark,6);a.torus([.6*c,1.98,2.64],.12,.034,B.orange,B.white),a.tube([.5*c,3.31,-.78],[.5*c,3.42,-.78],.025,B.steel,6),a.tube([.5*c,3.48,-.7],[.5*c,3.48,-.88],.065,B.dark,12),a.tube([.5*c,3.48,-.88],[.5*c,3.48,-.895],.056,B.glass,12)}return a}();{let a=aJ.vols.filter(a=>Math.min(a[3]-a[0],a[4]-a[1],a[5]-a[2])>=.04),[b,c,d]=at,e=new Uint8Array(b*c*d),f=(a,b,c)=>a[b]-1.2<c&&c<a[b+3]+1.2;for(let g=0;g<d;g++){let d=as[2]+(g+.5)*.14,h=a.filter(a=>f(a,2,d));for(let a=0;a<c;a++){let i=as[1]+(a+.5)*.14,j=h.filter(a=>f(a,1,i));for(let f=0;f<b;f++){let h=as[0]+(f+.5)*.14,k=1.2;for(let a of j){let b=Math.max(a[0]-h,h-a[3]),c=Math.max(a[1]-i,i-a[4]),e=Math.max(a[2]-d,d-a[5]);if(b>=k||c>=k||e>=k)continue;let f=Math.max(b,0),g=Math.max(c,0),j=Math.max(e,0);k=Math.min(k,Math.sqrt(f*f+g*g+j*j)+Math.min(Math.max(b,c,e),0))}e[f+b*(a+c*g)]=Math.round(255*Math.min(Math.max((k+.2)/1.4,0),1))}}}let g=m.createTexture();for(let[a,f]of(m.activeTexture(m.TEXTURE2),m.bindTexture(m.TEXTURE_3D,g),m.pixelStorei(m.UNPACK_ALIGNMENT,1),m.texImage3D(m.TEXTURE_3D,0,m.R8,b,c,d,0,m.RED,m.UNSIGNED_BYTE,e),[[m.TEXTURE_MIN_FILTER,m.LINEAR],[m.TEXTURE_MAG_FILTER,m.LINEAR],[m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE],[m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE],[m.TEXTURE_WRAP_R,m.CLAMP_TO_EDGE]]))m.texParameteri(m.TEXTURE_3D,a,f);m.activeTexture(m.TEXTURE0),m.useProgram(o.p),m.uniform1i(o.u.uSdf,2)}let aK={ship:aH(aJ),radar:aH(((e=new T).box(-.46,.46,.06,.13,-.035,.035,B.dark),e.box(-.07,.07,0,.06,-.07,.07,B.steel),e)),gun:aH(function(){let a=new T;for(let b of(a.drum(0,0,.3,.3,0,.1,B.steel,18),a.drum(0,0,.21,.21,.1,.34,B.white,16),[-1,1]))a.box(Math.min(.19*b,.25*b),Math.max(.19*b,.25*b),.22,.56,-.18,.18,B.white);let b=Math.PI/7,c=a=>[0,.42+Math.sin(b)*a,Math.cos(b)*a];return a.tube(c(-.36),c(-.18),.12,B.dark,14),a.tube(c(-.18),c(.86),.085,B.steel,14),a.tube(c(.42),c(.6),.11,B.orange,14),a.tube(c(.86),c(.95),.115,B.dark,14),a}()),body:aH(aI.body),tail:aH(aI.tail),fluke:aH(aI.fluke),capsule:aH((f=new T,g=[[-.52,.01],[-.46,.12],[-.36,.17],[-.06,.17],[-.05,.178],[.05,.178],[.06,.17],[.3,.17],[.42,.12]],f.soft(()=>f.loft(g.map(([a,b])=>U(a,b,b,0,12)),a=>4===a?B.white:B.shell)),f.soft(()=>f.loft([U(.42,.12,.12,0,12),U(.54,.09,.09,0,12),U(.6,.01,.01,0,12)],()=>B.lamp)),f)),cargo:aH(function(){let a=new T;a.box(-.33,.33,0,.58,-.39,.39,B.box);for(let b=-.33;b<.35;b+=.085)for(let c of[-.345,.33])a.box(c,c+.015,.03,.55,b,b+.025,B.box);for(let b of[-.15,.15])a.box(b-.01,b+.01,.03,.55,.39,.405,B.dark);return a}()),trolley:aH(((h=new T).box(-.45,.45,0,.32,-.75,.75,B.dark),h.box(.55,.65,-1.3,0,-.08,.08,B.dark),h.box(.4,.95,-1.85,-1.3,-.32,.32,B.cab),h.box(.95,.96,-1.72,-1.45,-.26,.26,B.glass),h)),spreader:aH(((i=new T).box(-.37,.37,0,.1,-.43,.43,B.yellow),i.box(-.16,.16,.1,.25,-.16,.16,B.dark),i)),rope:aH(((j=new T).beam([0,0,0],[0,1,0],.014,B.dark),j)),isles:ac.map(a=>aH(function(a){let b=new T,c=7*a.seed+3,d=()=>(c=16807*c%0x7fffffff)/0x7fffffff,e=(b,c)=>Math.hypot(ai(a,b+.3,c)-ai(a,b-.3,c),ai(a,b,c+.3)-ai(a,b,c-.3))/.6,f=[];for(let b=0;b<4e3&&f.length<200;b++){let b=6.2832*d(),c=.93*Math.sqrt(d()),g=Math.cos(b)*c*ad(a,b),h=Math.sin(b)*c*ad(a,b),i=ai(a,g,h);if(i>.7&&1.3>e(g,h)&&(af(.2*g,.2*h,a.seed+90)>.42||.03>d())){let a=.82>d();f.push([g,h,i,a?.42+.3*d():.3+.3*d(),a])}}let g=new Map,h=b=>{let c=`${b[0].toFixed(3)},${b[2].toFixed(3)}`,d=g.get(c);if(d)return d;let[e,h,i]=b,j=Math.atan2(i,e),k=0;for(let b=0;b<6;b++)k+=ai(a,e+1.4*Math.cos(1.047*b),i+1.4*Math.sin(1.047*b))/6;let l=O(1-.45*Math.max(0,k-h));for(let[a,b,,c]of f)l*=1-.4*P(1.5*c,.4*c,Math.hypot(e-a,i-b));let m=[.45+.55*l,af(.12*e,.12*i,a.seed+5),(1-ah(a,j))*P(.88,.95,Math.hypot(e,i)/ad(a,j))];return g.set(c,m),m},i=[0,.06,.13,.2,.27,.34,.41,.48,.55,.61,.67,.72,.77,.81,.85,.88,.91,.935,.955,.97,.982,.992,1,1.015,1.035,1.06,1.1,1.16,1.25,1.38,1.6,1.9].map(b=>Array.from({length:176},(c,d)=>{let e=d/176*Math.PI*2,f=Math.cos(e)*b*ad(a,e),g=Math.sin(e)*b*ad(a,e);return[f,ai(a,f,g),g]}));for(let[a,c,e,g,j]of(b.soft(()=>b.paint(h,()=>b.loft(i,()=>B.ground))),f))aj(b,a,c,e,g,j,d);for(let c=0,f=0;c<600&&f<24;c++){let c=6.2832*d(),g=.25+.68*d(),h=Math.cos(c)*g*ad(a,c),i=Math.sin(c)*g*ad(a,c);if(.9>e(h,i))continue;f++;let j=.3+.5*d();b.paint(()=>[.7,.5,0],()=>b.blob([h,ai(a,h,i)-.2*j,i],1.4*j,.5*j,B.stone,d,7,3,.45,!1))}for(let c=0,e=0;c<400&&e<90;c++){let c=6.2832*d();if(ah(a,c)>.3)continue;e++;let f=.92+.12*d(),g=Math.cos(c)*f*ad(a,c),h=Math.sin(c)*f*ad(a,c),i=.25+.65*d(),j=Math.max(ai(a,g,h),-.4);b.paint(()=>[.8,.5,0],()=>b.blob([g,j+.15*i,h],i,i*(.5+.4*d()),B.stone,d,9,4,.35,!1)),.3>d()&&b.paint(()=>[.9,.5,0],()=>b.blob([g+(d()-.5)*i,j+.75*i,h+(d()-.5)*i],.6*i,.4*i,B.stone,d,6,3,.4,!1))}for(let c=0;c<14;c++){let c=6.2832*d();if(ah(a,c)>.3)continue;let e=.86+.07*d(),f=Math.cos(c)*e*ad(a,c),g=Math.sin(c)*e*ad(a,c),h=.7+.6*d();b.paint(()=>[.85,.5,0],()=>b.blob([f,ai(a,f,g)-.12*h,g],h,.32*h,B.stone,d,7,3,.35,!1))}return b}(a)))},aL=function(){let a=new Float32Array(206082),b=a=>300*(.1*a+.9*a*Math.abs(a));for(let c=0;c<321;c++)for(let d=0;d<321;d++)a[(321*c+d)*2]=b(d/320*2-1),a[(321*c+d)*2+1]=b(c/320*2-1);let c=new Uint32Array(614400),d=0;for(let a=0;a<320;a++)for(let b=0;b<320;b++){let e=321*a+b;c.set([e,e+1,e+321+1,e,e+321+1,e+321],d),d+=6}return{xz:a,idx:c}}(),aM=aF(aL.xz,[2]);m.bindVertexArray(aM.vao);let aN=m.createBuffer();m.bindBuffer(m.ELEMENT_ARRAY_BUFFER,aN),m.bufferData(m.ELEMENT_ARRAY_BUFFER,aL.idx,m.STATIC_DRAW),m.bindVertexArray(null);let aO=[];for(let a=0;a<28;a++)for(let b=0;b<28;b++){let[c,d,e,f]=[b/28*2-1,(b+1)/28*2-1,a/28*2-1,(a+1)/28*2-1];aO.push(c,e,d,e,d,f,c,e,d,f,c,f)}let aP=aF(new Float32Array(aO),[2]),aQ=new Float32Array(66e3),aR=aF(aQ,aG,m.DYNAMIC_DRAW),aS=new Float32Array(18e3),aT=aF(aS,[3,3],m.DYNAMIC_DRAW),aU=new Float32Array(3240),aV=aF(aU,[3,3],m.DYNAMIC_DRAW),aW="menu",aX="voyage",aY=0,aZ=0,a$=0,a_=3,a0=0,a1=0,a2=0,a3=!1,a4=null,a5=Math.PI,a6=0,a7=0,a8=[],a9=[],ba=[],bb=[],bc=[],bd=0,be=null,bf=!1,bg=0,bh=0,bi=z,bj=null,bk=null,bl=-1,bm=-1,bn=!1,bo=0,bp=document.createElement("i");bp.className="wb-veil",b.append(bp);let bq=a=>null!==bj&&a.x<15,br=[[-40,-36,0,1.1],[44,-6,1,1.3],[-46,34,2,.9],[40,-74,0,.8]].map(([a,b,c,d])=>({x:a,z:b,k:c,s:d})),bs=(a,b,c,d,e,f,g,h,i=!1)=>{ba.length<500&&ba.push({x:a,y:b,z:c,vx:d,vy:e,vz:f,t:0,life:g,s:h,foam:i,a:6*Math.random()})},bt=(a,b,c,d=1)=>{let e=H(a,b,aY,bh);for(let f=0;f<c;f++){let c=Math.random()*Math.PI*2,f=S(.6,2.2)*d;bs(a,e,b,Math.cos(c)*f,S(2.5,5.5)*d,Math.sin(c)*f,S(.5,.9),S(.05,.11)*(.7+.3*d))}for(let e=0;e<c/2;e++)bs(a+S(-.6,.6)*d,0,b+S(-.6,.6)*d,S(-.5,.5),0,S(-.5,.5),S(1.2,2.2),S(.4,.8)*d,!0);bb.push({x:a,z:b,r:.4,v:2.4*d,t:0,life:1.1})},bu=1,bv=1,bw=[14,5,14],bx=[0,1,0],by=new Float32Array(16),bz=new Float32Array(16),bA=[[1,1,0],[1.45,2.1,-.6],[.62,.72,.4],[.82,.3,.3],[1.9,3,-1]],bB=0,bC=[0,0],bD=[0,0],bE=a=>"mouse"===a.pointerType&&(bD[0]=a.clientX/innerWidth*2-1,bD[1]=a.clientY/innerHeight*2-1);addEventListener("pointermove",bE);let bF=(b,c)=>{let d=b/a.clientWidth*2-1,e=1-c/a.clientHeight*2,[f,g,h,i]=M(bz,d,e,-1),[j,k,l,m]=M(bz,d,e,1),n=[f/i,g/i,h/i],o=[j/m,k/m,l/m];if(o[1]>=n[1])return null;let p=n[1]/(n[1]-o[1]);return[n[0]+(o[0]-n[0])*p,n[2]+(o[2]-n[2])*p]},bG=(c,d,e,f="")=>{let[g,h]=((b,c)=>{let[d,e,,f]=M(by,b,1.4,c);return[(d/f+1)/2*a.clientWidth,(1-e/f)/2*a.clientHeight]})(c,d),i=document.createElement("span");i.className=`wb-pop ${f}`,i.textContent=e,i.style.translate=`${g.toFixed(0)}px ${h.toFixed(0)}px`,i.addEventListener("animationend",()=>i.remove()),b.append(i)},bH={x:0,y:W(-3.1),z:-3.1},bI=(a,b)=>{if("play"!==aW||a3)return;let d=bF(a,b);if(!d)return;if(!a_)return c.dry();let[e,f]=d,g=Math.hypot(e-bH.x,f-bH.z);if(g>16&&([e,f]=[bH.x+(e-bH.x)/g*16,bH.z+(f-bH.z)/g*16]),(e/1.6)**2+(f/5.2)**2<1.1)return;2==--a_&&(a0=1.3),c.ammo(a_),a5=Math.atan2(e-bH.x,f-bH.z),a6=1,c.fire();let h=bH.x+.9*Math.sin(a5),i=bH.z+.9*Math.cos(a5),j=Math.hypot(e-h,f-i);a9.push({x:e,z:f,sx:h,sy:bH.y+.7,sz:i,t:0,fly:.45+.022*j,life:5,ripple:0,hgt:1.6+.16*j});for(let a=0;a<8;a++)bs(h,bH.y+.7,i,S(-.6,.6),S(.5,1.5),S(-.6,.6),.5,.04)},bJ=a=>{a.next=S(2.5,5);let[b,d]=[a.x+1.4*Math.sin(a.yaw)*2,a.z+1.4*Math.cos(a.yaw)*2];for(let a=0;a<16;a++)bs(b+S(-.1,.1),.3,d+S(-.1,.1),S(-.35,.35),S(6,8.5),S(-.35,.35),S(.9,1.3),S(.08,.16));34>Math.hypot(a.x,a.z)&&c.sound("blow",b,d)},bK=(a,b,d)=>{a.leap=0,a.leapH=b,a.leapT=d,bt(a.x,a.z,6,.6),34>Math.hypot(a.x,a.z)&&c.sound("leap",a.x,a.z)},bL=()=>{bk??=aH(function(){let a=new T,b=4242,c=()=>(b=16807*b%0x7fffffff)/0x7fffffff,d=(a,b)=>Math.hypot(am(a+.4,b)-am(a-.4,b),am(a,b+.4)-am(a,b-.4))/.8,e=a=>{let[b,c]=al(a[2]);return[.88+.12*af(.3*a[0],.3*a[2],3),af(.12*a[0],.12*a[2],7),b>0?P(4,.5,c-a[0]):0]},f=[];for(let a=-62;a<=66;a+=1.25){let b=[];for(let c=6;c>=-88;c-=1.25)b.push([c,am(c,a),a]);f.push(b)}a.soft(()=>a.paint(e,()=>a.loft(f,()=>B.ground,!0))),a.box(-9.5,-2.2,-2.5,1,-20,24,B.concrete),a.box(-2.6,-2.2,1,1.07,-20,24,B.concrete),a.box(-2.2,-2.2+.01,-.35,.3,-20,24,B.slime),a.box(-2.2+.002,-2.188,.3,.95,-20,24,B.stain),a.box(-2.75,-2.67,1,1.006,-20,24,B.yellow);for(let b=-17;b<24;b+=3)a.box(-9.5,-2.6,1,1.003,b-.012,b+.012,B.joint);for(let b of[-6.2,-8.4])a.box(b-.012,b+.012,1,1.003,-20,24,B.joint);for(let b of[ak.sea,ak.land])for(let c of[-.07,.07])a.box(b+c-.022,b+c+.022,1,1.035,-20,24,B.steel);for(let b=-18.8;b<24;b+=2.5)a.box(-2.2+.01,-2.04,-.45,.9,b-.18,b+.18,B.rubber),a.box(-2.04,-2,-.35,.8,b-.14,b+.14,B.rubber);for(let b=-18.5;b<24;b+=3.5)a.drum(-2.48,b,.11,.11,1,1.22,B.bollard,10),a.drum(-2.48,b,.15,.15,1.22,1.27,B.bollard,10),a.box(-2.62,-2.34,1,1.03,b-.14,b+.14,B.bollard);for(let b of(a.box(-20,-9.5,.98,1.004,-8.4,15.4,B.asphalt),[-10.75,-11.65,-12.55,-14.25,-15.15,-16.05,-16.95]))a.box(b-.012,b+.012,1.004,1.007,-7.2,14.6,B.mark);for(let b of[-7.8,4,15])for(let c of(a.drum(-9.9,b,.07,.07,1,9.5,B.galv,8),a.box(-10.35,-9.45,9.5,9.58,b-.45,b+.45,B.galv),[-.33,-.11,.11,.33]))a.box(-9.5,-9.38,9.36,9.5,b+c-.09,b+c+.09,B.dark),a.box(-9.38,-9.375,9.38,9.48,b+c-.07,b+c+.07,B.lamp);for(let b=-17;b<24;b+=7)2.5>Math.abs(b-ak.z)||(a.drum(-9,b,.035,.035,1,4,B.galv,6),a.beam([-9,4,b],[-8.4,4.05,b],.022,B.galv),a.box(-8.55,-8.2,3.95,4.04,b-.08,b+.08,B.dark),a.box(-8.53,-8.22,3.945,3.95,b-.06,b+.06,B.lamp));for(let b=-8.2;b<15.3;b+=1.5)if((!(b>2.8)||!(b<5.4))&&(a.beam([-20.1,1,b],[-20.1,1.75,b],.015,B.galv),b+1.5<15.3&&!(b+1.5>2.8&&b<5.4)))for(let c of[.2,.45,.72])a.beam([-20.1,1+c,b],[-20.1,1+c,b+1.5],.006,B.galv);let{sea:g,land:h,top:i,z:j}=ak,k=[j-1.5,j+1.5],l=(b,c,d,e,f,g)=>{for(let h=0,i=f;i<g-.01;i+=.09,h++)a.box(b,c,d,e,i,Math.min(g,i+.09),h%2?B.dark:B.yellow)};for(let b of[g,h]){for(let c of(a.box(b-.17,b+.17,1.18,1.55,j-1.95,j+1.95,B.crane),[j-1.955,j+1.595]))l(b-.175,b+.175,1.18,1.55,c,c+.36);for(let c of[j-1.7,j-1.3,j+1.3,j+1.7])for(let d of(a.box(b-.1,b+.1,1.05,1.2,c-.15,c+.15,B.dark),[-.09,.09]))a.tube([b-.11,1.08,c+d],[b+.11,1.08,c+d],.065,B.dark,10);for(let c of k)a.box(b-.13,b+.13,1.55,i,c-.13,c+.13,B.crane),a.box(b-.135,b+.135,1.55,1.75,c-.135,c+.135,B.craneDark);a.beam([b,1.75,k[0]+.1],[b,i-.6,k[1]-.1],.035,B.crane),a.box(b-.09,b+.09,(1+i)/2-.05,(1+i)/2+.05,k[0],k[1],B.crane)}for(let b=1.8;b<i-.3;b+=.22)a.box(h-.2,h-.19,b,b+.015,k[1]-.08,k[1]+.08,B.galv);for(let b of[-.08,.08])a.beam([h-.2,1.8,k[1]+b],[h-.2,i-.3,k[1]+b],.008,B.galv);for(let b of k)a.box(h-.13,g+.13,i-.45,i,b-.12,b+.12,B.crane),a.box(h,g,4.4,4.62,b-.09,b+.09,B.crane),a.beam([g,i,b],[-5.2,11.4,b],.07,B.crane),a.beam([h,i,b],[-5.2,11.4,b],.07,B.crane),a.beam([(g+h)/2,i,b],[-5.2,11.4,b],.035,B.crane);for(let b of(a.box(-5.45,-4.95,11.2,11.6,k[0]-.15,k[1]+.15,B.crane),[-.6,.6])){a.box(-11,3.4,i,i+.42,j+b-.1,j+b+.1,B.crane),a.box(-11,3.4,i+.42,i+.46,j+b-.11,j+b+.11,B.craneDark),a.beam([-5.2,11.4,j+2.5*b],[3.3,i+.46,j+b],.04,B.crane),a.beam([-5.2,11.4,j+2.5*b],[-.6,i+.46,j+b],.032,B.crane),a.beam([-5.2,11.4,j+2.5*b],[-10.8,i+.46,j+b],.04,B.crane);let c=j+1.55*b;a.box(-10.6,3.2,i+.2,i+.23,Math.min(c,j+1.17*b),Math.max(c,j+1.17*b),B.grate),a.rail([[-10.6,i+.23,c],[3.2,i+.23,c]],.36,B.galv)}for(let b=-10.6,c=0;b<3.2;b+=.7,c++)a.box(b-.04,b+.04,i,i+.06,j-.6,j+.6,B.crane),a.beam([b,i+.02,j+(c%2?-.6:.6)],[b+.7,i+.02,j+(c%2?.6:-.6)],.025,B.crane);for(let b of[-1.6,1.6])a.box(b-.12,b+.12,i-.14,i,j-.15,j+.15,B.dark),a.box(b-.1,b+.1,i-.145,i-.14,j-.12,j+.12,B.lamp);a.box(-11.1,-8.5,i+.46,i+1.55,j-.95,j+.95,B.cab),a.box(-11.12,-8.48,i+1.55,i+1.62,j-.97,j+.97,B.craneDark);for(let b=-10.9;b<-8.6;b+=.12)a.box(b,b+.03,i+.5,i+1.5,j+.95,j+.962,B.cab);for(let b of[j-.5,j+.4])a.box(-11.125,-11.1,i+.75,i+1.2,b-.18,b+.18,B.dark);a.box(-9.7,-9.2,i+1.62,i+1.85,j-.3,j+.3,B.galv),a.box(-5.3,-5.1,11.6,11.9,j-.1,j+.1,B.portLamp),a.box(3.25,3.4,i+.46,i+.6,j-.1,j+.1,B.portLamp);let m=[8208948,8208948,3824504,3824504,4677711,9855034,9343375,0xc4c1b6,2834520,3892326,7223859,0x9e8443].map(a=>A(a,.15,0,7)),n=(b,c,d,e,f=1)=>{a.box(b-.4,b+.4,c+.02,c+.84,d-f+.03,d+f-.03,e);for(let g=-f+.1;g<f-.12;g+=.2)for(let f of[-.415,.4])a.box(b+f,b+f+.015,c+.07,c+.79,d+g,d+g+.07,e);for(let e of[-.41,.33])for(let g of[-f,f-.07])a.box(b+e,b+e+.08,c,c+.86,d+g,d+g+.07,B.post);for(let g of[-.42,.39])for(let h of[c,c+.79])a.box(b+g,b+g+.03,h,h+.07,d-f,d+f,e);for(let g of(a.box(b-.38,b+.38,c+.06,c+.8,d+f-.03,d+f,e),a.box(b-.006,b+.006,c+.06,c+.8,d+f,d+f+.004,B.post),[-.3,-.14,.14,.3]))a.box(b+g-.008,b+g+.008,c+.08,c+.78,d+f,d+f+.02,B.galv),a.box(b+g-.008,b+g+.05,c+.4,c+.42,d+f+.01,d+f+.03,B.galv)};for(let a of[-11.2,-12.1,-13,-14.7,-15.6,-16.5]){let b=1+Math.floor(3*c());for(let d=-6;d<14;d+=2.15){let e=Math.max(0,Math.min(4,b+Math.floor(3*c())-1));for(let b=0;b<e;b++)n(a,1+.86*b,d,m[Math.floor(c()*m.length)])}}let o=(b,c,d,e)=>{let f=a=>c+a*d;for(let c of[.95,1.45,-.85,-1.15])for(let d of[-.315,.315])a.tube([b+d-.05,1+.14,f(c)],[b+d+.05,1+.14,f(c)],.14,B.rubber,12);a.box(b-.3,b+.3,1.22,1.3,Math.min(f(-1.3),f(.6)),Math.max(f(-1.3),f(.6)),B.dark),a.box(b-.34,b+.34,1.18,1.48,Math.min(f(.75),f(1.65)),Math.max(f(.75),f(1.65)),B.tractor),a.box(b-.32,b+.32,1.48,1.95,Math.min(f(1.15),f(1.62)),Math.max(f(1.15),f(1.62)),B.tractor),a.box(b-.325,b+.325,1.62,1.88,Math.min(f(1.17),f(1.6)),Math.max(f(1.17),f(1.6)),B.glass),a.drum(b+.25,f(1.05),.03,.03,1.48,2.05,B.dark,6),n(b,1.3,f(-.33),e)};o(-6.1,11.2,1,m[2]),o(-6.1,-9.5,-1,m[0]);{let[b,c]=[-8,-13.4];for(let d of[-.9,.6])for(let e of[-.43,.43])a.tube([b+e-.07,1.26,c+d],[b+e+.07,1.26,c+d],.26,B.rubber,12);a.box(b-.42,b+.42,1.3,1.85,c-1.3,c+.9,B.yellow),a.box(b-.4,b+.05,1.85,2.45,c-.3,c+.25,B.yellow),a.box(b-.41,b+.06,2,2.38,c-.28,c+.23,B.glass),a.beam([b+.2,1.9,c-1.1],[b+.2,4.2,c+1.4],.12,B.yellow),a.box(b-.2,b+.6,4.05,4.25,c+1.2,c+1.6,B.dark),a.box(b-.42,b+.42,1.3,1.9,c-1.55,c-1.3,B.dark)}for(let b=0;b<9;b++){let b=-10.9+.9*c(),d=-17.6+7.6*c();if(.5>c())a.box(b-.22,b+.22,1,1.05,d-.18,d+.18,B.wood),a.box(b-.2,b+.2,1.05,1.2+.25*c(),d-.16,d+.16,.5>c()?B.wrap:B.wood);else for(let[e,f]of[[0,0],[.16,.05],[.04,.17]])a.drum(b+e,d+f,.08,.08,1,1.29,.5>c()?B.drum:B.craneDark,10)}a.box(-10.6,-9.8,1,1.45,-19.6,-18.8,B.skip);let p=(b,c,d)=>{let[e,f]=[Math.cos(d),Math.sin(d)],g=(a,d)=>[b+a*e-d*f,c+a*f+d*e];for(let b of[-.035,.035]){let[c,d]=g(0,b);a.beam([c,1,d],[c,1.29,d],.025,B.navy2)}let[h,i]=g(0,0);for(let b of(a.beam([h,1.29,i],[h,1.5,i],.06,B.hivis),a.box(h-.065,h+.065,1.4,1.42,i-.065,i+.065,B.reflect),[-.075,.075])){let[c,d]=g(.02,b);a.beam([c,1.5,d],[c+.01,1.31,d],.017,B.hivis)}a.sphere([h,1.56,i],.042,B.skin2,8),a.drum(h,i,.05,.05,1.585,1.615,B.helmet,8)};p(-2.9,-3.4,.3),p(-2.95,4.3,2.8),p(-5.2,ak.z+2.3,1.2),p(-5.5,ak.z+2.6,-2.1),p(-6.6,12.1,.8),p(-11.1,-14.5,1.9);let q=(b,c,d,e,f,g,h,i,j)=>{if(j){let j=(b+c)/2;for(let h of[b-.16,c+.16])a.quad([h,f-.07,d-.16],[j,f+g,d-.16],[j,f+g,e+.16],[h,f-.07,e+.16],i);for(let i of[d,e])a.tri([b,f,i],[c,f,i],[j,f+g,i],h);a.box(j-.035,j+.035,f+g-.01,f+g+.03,d-.16,e+.16,B.ridge)}else{let j=(d+e)/2;for(let h of[d-.16,e+.16])a.quad([b-.16,f-.07,h],[b-.16,f+g,j],[c+.16,f+g,j],[c+.16,f-.07,h],i);for(let i of[b,c])a.tri([i,f,d],[i,f,e],[i,f+g,j],h);a.box(b-.16,c+.16,f+g-.01,f+g+.03,j-.035,j+.035,B.ridge)}},r=(b,c,d,e,f,g=.12,h=.15)=>{let i=(f,g,h,i,j,k,l)=>d?a.box(b+d*h,b+d*i,j,k,c+f,c+g,l):a.box(b+f,b+g,j,k,c+e*h,c+e*i,l);i(-g,g,0,.012,f-h,f+h,B.glass),i(-g-.025,-g,0,.025,f-h,f+h,B.frame),i(g,g+.025,0,.025,f-h,f+h,B.frame),i(-g-.025,g+.025,0,.025,f+h,f+h+.025,B.frame),i(-.008,.008,0,.02,f-h,f+h,B.frame),i(-g-.04,g+.04,0,.05,f-h-.035,f-h,B.sill)},s=(a,b,c,d,e,f,g,h,i=.55,j=-1)=>{let k=Math.max(1,Math.floor((f-e-.2)/i));for(let i=0;i<h;i++)for(let h=0;h<k;h++){if(0===i&&h===j)continue;let l=e+(h+.5)*(f-e)/k;c?r(a,l,c,0,g+.47+.85*i):r(l,b,0,d,g+.47+.85*i)}};a.box(-18.5,-11.5,1,3.4,-18.5,-9,B.shed),a.box(-18.52,-11.48,1,1.35,-18.52,-8.98,B.concrete);for(let b=-18.4;b<-9.1;b+=.22)for(let c of[-11.5,-18.515])a.box(c,c+.015,1.35,3.4,b,b+.06,B.shed);for(let b=-18.4;b<-11.6;b+=.22)for(let c of[-18.515,-9])a.box(b,b+.06,1.35,3.4,c,c+.015,B.shed);q(-18.5,-11.5,-18.5,-9,3.4,.9,B.shed,B.shedRoof,!0);for(let b=-17.8;b<-9.5;b+=1.6)a.quad([-12.6,3.615,b],[-14.6,4.195,b],[-14.6,4.195,b+.6],[-12.6,3.615,b+.6],B.skylight);for(let b of(a.box(-11.42,-11.3,3.28,3.36,-18.66,-8.84,B.galv),[-16.6,-13.75,-10.9])){a.box(-11.48,-11.44,1,2.6,b-.7,b+.7,B.shedDoor);for(let c=1.08;c<2.6;c+=.09)a.box(-11.44,-11.43,c,c+.012,b-.7,b+.7,B.slate);a.box(-11.5,-11.42,2.6,2.7,b-.78,b+.78,B.slate),a.box(-11.5,-10.7,1+1.78,2.84,b-.95,b+.95,B.shedRoof),a.box(-11.47,-11.4,1,1.35,b-.82,b-.75,B.yellow),a.box(-11.47,-11.4,1,1.35,b+.75,b+.82,B.yellow)}{let b=[],c=0;for(let a of"PORT MERROW")aa[a].forEach((a,d)=>[...a].forEach((a,e)=>"1"===a&&b.push([c+e,4-d]))),c+=aa[a][0].length+1;for(let[d,e]of b){let b=-13.75+(c-1)*.075/2-.075*d;a.box(-11.47,-11.44,2.92+.075*e,2.92+(e+1)*.075,b-.075,b,B.sign)}}for(let b of(a.box(-16.5,-12.5,1,2.9,16,20.5,B.tower),a.box(-16.52,-12.48,1,1.2,15.98,20.52,B.concrete),a.box(-16.52,-12.48,1+.86,1.9,15.98,20.52,B.frame),s(-12.5,0,1,0,16.2,20.3,1,2,.55,3),s(0,16,0,-1,-16.3,-12.7,1,2),a.box(-12.5,-12.46,1,1.62,18.1,18.5,B.shedDoor),a.box(-12.5,-12.2,1+.66,1.7,17.9,18.7,B.slate),q(-16.5,-12.5,16,20.5,2.9,1,B.tower,B.tile,!0),a.box(-13.5,-12.3,1,5.4,20.6,21.8,B.tower),[2.9,4.2]))a.box(-13.52,-12.28,b,b+.05,20.58,21.82,B.frame);for(let[b,c]of(r(-12.3,21.2,1,0,3.5,.12,.25),a.tube([-12.31,4.7,21.2],[-12.27,4.7,21.2],.28,B.sign,16),a.box(-12.27,-12.26,1+3.69,1+3.86,21.19,21.21,B.dark),a.box(-12.27,-12.26,1+3.69,4.71,21.2,21.43,B.dark),[[[-13.6,20.5],[-12.2,20.5]],[[-12.2,20.5],[-12.2,21.9]],[[-12.2,21.9],[-13.6,21.9]],[[-13.6,21.9],[-13.6,20.5]]]))a.tri([b[0],5.4,b[1]],[c[0],5.4,c[1]],[-12.9,6.5,21.2],B.slate);a.beam([-12.9,6.5,21.2],[-12.9,6.9,21.2],.01,B.dark);let t=[0xe4ddcc,0xd6b06f,9678781,0xc98f78,0xc2c8b6,0xece6d8,0xb7c2a4,0xdcc9a0].map(a=>A(a,.1,0,7)),u=[3099230,8006437,4152122,2763824,9071146].map(a=>A(a,.35)),v=[];for(let b=0;b<3e3&&v.length<48;b++){let b=-20.5-27*c(),e=-34+66*c(),f=1.2+.9*c(),g=1.4+1.2*c(),h=Math.max(am(b-f/2,e-g/2),am(b+f/2,e-g/2),am(b-f/2,e+g/2),am(b+f/2,e+g/2));if(h<1.3||d(b,e)>.75||v.some(([a,c])=>2.9>Math.hypot(a-b,c-e))||b>-26&&e>-20&&e<24&&.6>c())continue;v.push([b,e]);let i=1+Math.floor(2*c()),j=.95+(i-1)*.8,k=t[Math.floor(c()*t.length)],[l,m,n,o]=[b-f/2,b+f/2,e-g/2,e+g/2];a.box(l-.02,m+.02,h-1.8,h+.12,n-.02,o+.02,B.footing),a.box(l,m,h+.12,h+j,n,o,k);let p=Math.floor(c()*Math.max(1,Math.floor((g-.2)/.6)));s(m,0,1,0,n,o,h+.05,i,.6,p);{let b=Math.max(1,Math.floor((g-.2)/.6)),d=n+(p+.5)*g/b;a.box(m,m+.02,h+.12,h+.68,d-.12,d+.12,u[Math.floor(c()*u.length)]),a.box(m,m+.035,h+.68,h+.72,d-.15,d+.15,B.frame),a.box(m,m+.14,h+.06,h+.12,d-.18,d+.18,B.footing)}if(g>1.7)for(let a of[-1,1])s(0,a<0?n:o,0,a,l,m,h+.05,i,.7);let r=.65>c(),w=.35+.25*c();q(l,m,n,o,h+j,w,k,.72>c()?B.tile:B.slate,r);let[x,y]=r?[b+(c()-.5)*f*.3,n+.25]:[l+.25,e+(c()-.5)*g*.3];for(let b of(a.box(x-.1,x+.1,h+j,h+j+w+.28,y-.12,y+.12,B.brick),a.box(x-.12,x+.12,h+j+w+.28,h+j+w+.32,y-.14,y+.14,B.footing),[-.04,.04]))a.drum(x+b,y,.025,.025,h+j+w+.32,h+j+w+.4,B.tile,6)}{let b=am(-38,4);for(let c of(a.box(-39.1,-36.9,b-2,b+1.9,2.2,5.8,B.stoneWall),[2.9,3.8,4.7]))r(-36.9,c,1,0,b+1.05,.11,.42),r(-39.1,c,-1,0,b+1.05,.11,.42);for(let c of(q(-39.1,-36.9,2.2,5.8,b+1.9,1,B.stoneWall,B.slate,!0),a.box(-38.6,-37.4,b-2,b+4.4,5.8,7,B.stoneWall),[-.6,.6]))a.box(-38+c-.05,-38+c+.05,b+2.2,b+2.75,6.25,6.4+.15,B.dark);for(let[c,d]of(r(-37.4,6.4,1,0,b+3.6,.13,.25),[[[-.6,1.8],[.6,1.8]],[[.6,1.8],[.6,3]],[[.6,3],[-.6,3]],[[-.6,3],[-.6,1.8]]]))a.tri([-38+c[0],b+4.4,4+c[1]],[-38+d[0],b+4.4,4+d[1]],[-38,b+6.6,6.4],B.slate);a.beam([-38,b+6.6,6.4],[-38,b+7.1,6.4],.015,B.dark),a.beam([-38,b+6.95,6.3],[-38,b+6.95,6.5],.012,B.dark)}for(let b=0,e=0;b<5e3&&e<150;b++){let b=-24-50*c(),f=-50+104*c(),g=am(b,f);if(g<2||d(b,f)>1.2||v.some(([a,c])=>2.2>Math.hypot(a-b,c-f))||af(.09*b,.09*f,77)<(b>-44?.6:.38))continue;e++;let h=.7>c();aj(a,b,f,g,(h?.42+.3*c():.3+.3*c())*1.3,h,c)}a.box(-9.5,11,.3,1.3,-21.6,-20.4,B.concrete),a.box(-9.5,11,1.3,1.75,-21.7,-21.4,B.concrete);for(let b=-9.5;b<11.5;b+=2.5)a.box(b-.01,b+.01,1.3,1.302,-21.4,-20.4,B.joint);for(let b=-9;b<12;b+=.55)for(let[d,e]of[[-22.5,.7],[-19.6,.5],[-23.3,.9]]){if(d<-23&&.4>c())continue;let f=.35+.5*c(),g=d+(c()-.5)*e,h=d<-23?-.5+.3*c():.05+.55*c();a.paint(()=>[.7+.25*c(),.5,0],()=>a.blob([b+(c()-.5)*.5,h,g],f,f*(.55+.3*c()),B.stone,c,7,3,.35,!1))}for(let b of(a.drum(12.3,-21,1.25,1.25,-1,1.3,B.concrete,18),a.drum(12.3,-21,.6,.6,1.3,5.6,B.tower,16),[2.4,4]))a.drum(12.3,-21,.612,.612,b,b+.5,B.crane,16);for(let a of[2,3.3,4.7])r(12.3-.61,-21,-1,0,a,.07,.12);return a.box(11.65,11.71,1.3,1.85,-21.18,-20.82,B.shedDoor),a.drum(12.3,-21,.85,.85,5.6,5.72,B.dark,16),a.rail(Array.from({length:12},(a,b)=>[12.3+.82*Math.cos(b/12*6.2832),5.72,-21+.82*Math.sin(b/12*6.2832)]),.3,B.dark,!0),a.drum(12.3,-21,.42,.42,5.72,6.4,B.lamp,12),a.drum(12.3,-21,.5,.5,6.4,6.52,B.crane,12),a.drum(12.3,-21,.22,.22,6.52,6.85,B.crane,10),a}()),bj={x:-2.5,z:-40},a8=[],a9=[],ba=[],bb=[],bn=!0},bM=()=>{if("play"===aW){for(let a of(aW="arrive",bl=0,bm=-1,a4=null,a8))a.free=!0;c.arrive()}},bN=()=>{bj&&(bo=1),bj=null,bl=-1,bi=z},bO=a=>{if("play"===aW||"arrive"===aW){for(let b of(aW=a?"won":"over",a7=0,a4=null,a8))b.free=!0;c.end(a,a$,aZ,aX)}},bP=new Float32Array(16),bQ=(a,b=by,c=bw)=>{m.useProgram(a.p),m.uniformMatrix4fv(a.u.uVP,!1,b),m.uniform1f(a.u.uT,aY),m.uniform1f(a.u.uTr,bh),m.uniform3fv(a.u.uSun,C),m.uniform3fv(a.u.uCam,c),m.uniformMatrix4fv(a.u.uLVP,!1,u),m.uniform1f(a.u.uHeat,bg)},bR=[0,0,0,0],bS=[0,3.55,1.66,1.15],bT=(a,b,c=1,d=.3,e=bR)=>{m.uniformMatrix4fv(o.u.uM,!1,b),m.uniform1f(o.u.uGlow,c),m.uniform1f(o.u.uTemp,d),m.uniform4fv(o.u.uHot,e),m.uniform1f(o.u.uAO,+(a===aK.ship)),m.bindVertexArray(a.vao),m.drawArrays(m.TRIANGLES,0,a.n)},bU=(a,b,c,d,e,f=F)=>{e<=.004||(m.uniform3f(an.u.uDec,b,c,d),m.uniform1f(an.u.uKind,a),m.uniform1f(an.u.uFlat,.85*(1!==a&&4!==a)),m.uniform1f(an.u.uA,e),m.uniform3fv(an.u.uCol,f),m.drawArrays(m.TRIANGLES,0,aP.n))},bV=[1,.72,.42],bW=[1,.27,.2],bX=[1,.86,.5],bY=[[0,1,0],[.94,-.33,0],[-.47,-.33,.82],[-.47,-.33,-.82]].map(a=>I(a)),bZ=[[0,1,2],[0,2,3],[0,3,1],[1,3,2]],b$=[...D.map((a,b)=>{let c;return c=.9*(a+.5*E[b]),Math.min(1,Math.max(0,c*(2.51*c+.03)/(c*(2.43*c+.59)+.14)))**(1/2.2)}),1],b_=[.07,.024,.25,1],b0=(a,b)=>{let c=12*b.s,[d,e,,f]=M(a,b.x,2,b.z);return f>-c&&Math.abs(d)-f<c*(2.4*bv/bu+1.5)&&Math.abs(e)-f<3.9*c},b1=Math.min(devicePixelRatio||1,k?1:1.5),b2=b1,b3=0,b4=0,b5=()=>{let b=b2;bu=a.clientWidth,bv=a.clientHeight,a.width=Math.round(bu*b),a.height=Math.round(bv*b)};b5();let b6=new ResizeObserver(b5);b6.observe(a);let b7=0,b8=0,b9=b=>{let d=Math.min(.05,(b-(b8||b))/1e3);if(b8=b,d>0&&!document.hidden&&(b3+=d,30==++b4)){let a=b3/30,b=Math.max(.5,Math.min(b1,a>.0205?.85*b2:a<.0175?1.06*b2:b2));b3=b4=0,Math.abs(b-b2)>.02&&(b2=b,b5())}bg+=(!!bf-bg)*(1-Math.exp(-(9*d))),a3||(b=>{if(aY+=b,"arrive"===aW){bl+=b,!bj&&bl>=1.5&&bL();let a=O((bl-1.5)/9);bj&&([bj.x,bj.z]=[-2.5*(1-a)**2,-40*(1-a)**2]),bi=bj?80*(1-a)/9:z,bo=bj?1-P(1.6,2.4,bl):P(.8,1.5,bl);let d=bl<2.2?-1:bl<9.3?0:bl<12.1?1:2;d!==bm&&c.cue(bm=d),bl>=18.5&&bO(!0)}else bo=Math.max(0,bo-1.6*b);for(let d of(bh+=bi*b,bp.style.opacity=bo.toFixed(3),a2=Math.max(0,a2-1.6*b),a6=Math.max(0,a6-4*b),"play"===aW?(aZ+=b,a_<3&&(a0-=b)<=0&&(a_++,c.ammo(a_),a0=1.3*(a_<3)),(a1-=b)<=0&&((()=>{let b=.5>Math.random()?-1:1,c=bF(b<0?-40:a.clientWidth+40,a.clientHeight*S(.12,.5))??[40*b,-20],d=Math.atan2(c[0],-c[1]),e=Math.hypot(c[0],c[1])+4,f=aZ>70&&.25>Math.random()?3:aZ>25&&.4>Math.random()?2:1,g=3.4+Math.min(3,.028*aZ)+S(0,.4);for(let a=0;a<f;a++){let b=(a-(f-1)/2)*3.4,c=Math.sin(d)*e+Math.cos(d)*b,h=-Math.cos(d)*e+Math.sin(d)*b-2.5*a;a8.push({x:c,z:h,yaw:Math.atan2(-c,-h),roll:0,speed:g,off:S(-.8,.8),free:!1,leap:-1,leapH:1,leapT:.9,next:S(.5,2.5),beat:6*Math.random()})}})(),a1=Math.max(.62,2.5-.017*aZ)*S(.8,1.2))):"menu"===aW&&a8.length<6&&Math.random()<.5*b&&(()=>{let a=Math.random()*Math.PI*2,b=30*Math.sin(a),c=30*Math.cos(a),d=S(7,11)*(.5>Math.random()?1:-1),e=Math.atan2(Math.cos(a)*d-b,-Math.sin(a)*d-c);for(let a=0;a<(.5>Math.random()?2:3);a++)a8.push({x:b+S(-4,4),z:c+S(-4,4),yaw:e,roll:0,speed:S(4,5.5),off:0,free:!0,leap:-1,leapH:1.3,leapT:1,next:S(.2,1.5),beat:6*Math.random()})})(),a9))d.t+=b,d.t>=d.fly&&(d.t-b<d.fly&&(bt(d.x,d.z,14,.8),c.sound("lure",d.x,d.z),bG(d.x,d.z,"DMS","wb-dms")),d.life-=b,d.z+=bi*b,(d.ripple-=b)<=0&&d.life>0&&(d.ripple=.85,bb.push({x:d.x,z:d.z,r:.4,v:2,t:0,life:1.3})));let d=(a9=a9.filter(a=>a.life>-.6)).filter(a=>a.t>=a.fly&&a.life>0);for(let a of a8){let e;a.beat+=b*(a.leap>=0?3:a.free?11:8);let f=a.speed;if(a.stay){let c=a.stay;c.c&&a9.includes(c.c)&&c.c.life>-.5?[c.x,c.z]=[c.c.x,c.c.z]:(c.c=null,c.z+=bi*b),c.a+=.35*b,e=[c.x+4.5*Math.sin(c.a),c.z+4.5*Math.cos(c.a)]}else if(a.free)e=[a.x+10*Math.sin(a.yaw),a.z+10*Math.cos(a.yaw)];else{let b=null,g=7;for(let c of d){let d=Math.hypot(c.x-a.x-3.7*Math.sin(a.yaw),c.z-a.z-3.7*Math.cos(a.yaw));d<g&&([b,g]=[c,d])}b&&g<2.6&&(a.free=!0,a.speed=1.6,a.stay={c:b,x:b.x,z:b.z,a:Math.atan2(a.x-b.x,a.z-b.z)},bJ(a),c.sound("lured",a.x,a.z),"play"===aW&&(a$+=25,c.score(a$),bG(a.x,a.z,"+25"),"voyage"===aX&&a$>=1e3&&bM())),!b&&a.z>.3&&(a.free=!0,a.yaw=Math.atan2(a.x,a.z)),e=b?[b.x,b.z]:[a.off,-3],b&&(f*=1.3)}let g=Math.atan2(e[0]-a.x,e[1]-a.z),h=Math.max(-1.7*b,Math.min(1.7*b,R(a.yaw,g)));a.yaw+=h,a.roll+=(-h/b*.25-a.roll)*Math.min(1,5*b),a.x+=Math.sin(a.yaw)*f*b,a.z+=Math.cos(a.yaw)*f*b+bi*b,a.leap>=0?(a.leap+=b/a.leapT,a.leap>=1&&(a.leap=-1,bt(a.x,a.z,8,.7),34>Math.hypot(a.x,a.z)&&c.sound("leap",a.x,a.z),a.next=S(1.4,3.4))):((a.next-=b)<=0&&(a.free&&.3>Math.random()?bK(a,1.2,1.5):bJ(a)),Math.random()<10*b&&bs(a.x-1.1*Math.sin(a.yaw),0,a.z-1.1*Math.cos(a.yaw),S(-.3,.3),0,S(-.3,.3),1.3,S(.35,.55),!0));let[i,j]=[a.x+3.7*Math.sin(a.yaw),a.z+3.7*Math.cos(a.yaw)];!a.free&&"play"===aW&&j<.3&&(i/1.6)**2+(j/5.2)**2<1&&(a2=1,bt(a.x,a.z,30,1.4),c.sound("hit",a.x,a.z),bO(!1))}if(a8=a8.filter(a=>Math.hypot(a.x,a.z)<(a.free?60:75)),"over"!==aW&&Math.random()<3*b*Math.min(2,bi/z)){let a=S(-.9,.9);for(let b=0;b<6;b++)bs(a,.3,-4.9,a*S(1,2.5),S(1.5,3),S(0,1),S(.4,.7),S(.03,.07))}for(let a of ba)a.t+=b,a.x+=a.vx*b,a.z+=(a.vz+(a.foam?bi:0))*b,a.foam?a.y=H(a.x,a.z,aY,bh):(a.vy-=12*b,a.y+=a.vy*b);for(let a of(ba=ba.filter(a=>a.t<a.life&&(a.foam||a.y>H(a.x,a.z,aY,bh)-.2)),bb))a.t+=b,a.r+=a.v*b,a.z+=bi*b;for(let a of(bb=bb.filter(a=>a.t<a.life),br))(a.z+=bi*b)>70&&(a.z-=160);if(be&&(bd-=b)<=0&&bc.length<89&&a7<1.5)for(let a of(bd=.07,[-.11,.11])){let[b,c,d]=M(be,a,3.78,1.71);bc.push({x:b,y:c,z:d,vx:S(0,.25),vy:S(.7,1.1),vz:S(.1,.3),t:0,life:S(3,4.2),s:S(.14,.2),a:6*Math.random()})}for(let a of bc)a.t+=b,a.vy*=Math.exp(-(.6*b)),a.vz+=(1.7-a.vz)*Math.min(1,.9*b),a.vx+=(.3-a.vx)*Math.min(1,.5*b),a.x+=a.vx*b,a.y+=a.vy*b,a.z+=a.vz*b;bc=bc.filter(a=>a.t<a.life),"over"===aW&&(a7+=b)})(d),(a=>{let b,c,d,e,f=bu/bv;if(bj&&("arrive"===aW||"won"===aW)){if("won"===aW){let a=.3+.45*Math.sin(.07*aY);b=[-3+23*Math.cos(a),8,1+23*Math.sin(a)],c=[-5,3.4,0]}else if(bl<10.5){let a=P(1.5,10.5,bl);b=[5.5+4*a,2.4+1.2*a,12.5-5*a],c=[-3-a,3.2,-16+10*a]}else{let a=O((bl-1.5-9)/8);b=[13.5+a,5.2+a,10.5-3*a],c=[-3.2,3.8,.8]}f<1&&(b=[c[0]+(b[0]-c[0])*1.8,c[1]+(b[1]-c[1])*1.5,c[2]+(b[2]-c[2])*1.8])}else if("menu"===aW){let[a,d,e]=bA[bB],g=.06*aY+.6+.08*bC[0],h=(f<1?27:18)*a;if(b=[Math.sin(g)*h,(f<1?7:4)*d+.6*bC[1],Math.cos(g)*h],c=[0,(f<1?-6:1.7)+e,-1],f>=1){let[a,d]=[c[0]-b[0],c[2]-b[2]],e=Math.hypot(a,d);c=[c[0]+d/e*6.5,c[1],c[2]-a/e*6.5]}}else{let a=Math.min(84,Math.max(40,(f<1?13:22)/(Math.tan(.4)*f)));b=[0,.77*a,.64*a+(c=[0,0,f<1?-11:-7])[2]]}for(let b=0;b<2;b++)bC[b]+=(bD[b]-bC[b])*(1-Math.exp(-(1.5*a)));let g=bn?1:1-Math.exp(-(2.2*a));bn=!1;for(let a=0;a<3;a++)bw[a]+=(b[a]-bw[a])*g,bx[a]+=(c[a]-bx[a])*g;let h=.35*a2,i=[bw[0]+S(-h,h),bw[1]+S(-h,h),bw[2]];by=(0,y.I)((d=1/Math.tan(.4),(e=new Float32Array(16))[0]=d/f,e[5]=d,e[10]=-900.3/899.7,e[11]=-1,e[14]=-540/899.7,e),L(i,bx)),bz=function(a){let[b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q]=a,r=b*g-c*f,s=b*h-d*f,t=b*i-e*f,u=c*h-d*g,v=c*i-e*g,w=d*i-e*h,x=j*o-k*n,y=j*p-l*n,z=j*q-m*n,A=k*p-l*o,B=k*q-m*o,C=l*q-m*p,D=1/(r*C-s*B+t*A+u*z-v*y+w*x);return new Float32Array([(g*C-h*B+i*A)*D,(d*B-c*C-e*A)*D,(o*w-p*v+q*u)*D,(l*v-k*w-m*u)*D,(h*z-f*C-i*y)*D,(b*C-d*z+e*y)*D,(p*t-n*w-q*s)*D,(j*w-l*t+m*s)*D,(f*B-g*z+i*x)*D,(c*z-b*B-e*x)*D,(n*v-o*t+q*r)*D,(k*t-j*v-m*r)*D,(g*y-f*A-h*x)*D,(b*A-c*y+d*x)*D,(o*s-n*u-p*r)*D,(j*u-k*s+l*r)*D])}(by)})(a3?0:d),(()=>{let b=[],c="over"===aW?Math.min(1,a7/3):0,d=.5*H(0,0,aY,bh)-.2-.7*c,e=(H(0,-4,aY,bh)-H(0,4,aY,bh))/8-.12*c,f=(H(-1.3,0,aY,bh)-H(1.3,0,aY,bh))*.16+.22*c,g=N(new Float32Array(16),0,d,0,0,-e,f);"menu"===aW&&(a5+=.05*R(a5,Math.PI)),b.push([aK.ship,g,1,.3,bS],[aK.radar,(0,y.I)(g,N(new Float32Array(16),0,4.13,-.2,2.6*aY)),1,.3],[aK.gun,(0,y.I)(g,N(new Float32Array(16),bH.x,bH.y,bH.z-.12*a6*Math.cos(a5),a5)),1,.3]),be=g;let h=(0,y.I)(g,N(new Float32Array(16),-.75,1.05,3.11,0));if(bj&&bk){let a=Math.max(-1,Math.min(8,bl-1.5-9)),c=M(h,0,.58,0)[1],d=ak.park+(-.75-ak.park)*(P(.2,1.6,a)-P(4.1,5.7,a)),e=5.4+(c-5.4)*P(1.6,2.7,a)+(4.6-c)*P(3,4.1,a)+(1.58-4.6)*P(5.7,6.8,a)+(4.4-.58)*P(7.1,7.9,a),[f,i]=[bj.x,bj.z+ak.z];a>=6.8?h=N(new Float32Array(16),bj.x+ak.park,1,i,0):a>=2.8&&(h=N(new Float32Array(16),f+d,e-.58,i,0));let j=(a,b)=>{let c=J(b,a),d=I(Math.abs(c[1])>.9*Math.hypot(...c)?K(c,[1,0,0]):K(c,[0,1,0])),e=I(K(d,c));return new Float32Array([...d,0,...c,0,...e,0,...a,1])};for(let[a,c]of(b.push([bk,N(new Float32Array(16),bj.x,0,bj.z,0),1,.25],[aK.trolley,N(new Float32Array(16),f+d,ak.top+.5,i,0),1,.3],[aK.spreader,N(new Float32Array(16),f+d,e,i,0),1,.3]),[[-.25,-.3],[.25,-.3],[-.25,.3],[.25,.3]]))b.push([aK.rope,j([f+d+a,e+.25,i+c],[f+d+a,ak.top+.5,i+c]),1,.3]);if(a>=0)for(let[a,c]of[[[-.85,1.6,-3.6],-8],[[-1.05,1.2,4.3],9.5]]){let[d,e,f]=M(g,...a);b.push([aK.rope,j([d,e,f],[bj.x-2.48,1.2,bj.z+c]),1,.3])}}for(let a of(b.push([aK.cargo,h,1,.3]),a8)){let c=a.leap>=0?a.leap:0,d=a.leap>=0?Math.sin(Math.PI*c):0,e=H(a.x,a.z,aY,bh),f=.17*a.beat,g=e-.3+(a.leap>=0?d*a.leapH:.12*Math.sin(f)+.02*Math.sin(a.beat)),h=a.leap>=0?.95*Math.cos(Math.PI*c):.1*Math.cos(f)-.035*Math.sin(a.beat),i=N(new Float32Array(16),a.x,g,a.z,a.yaw,h,a.roll,2),j=(a,b)=>new Float32Array([1,0,0,0,0,Math.cos(a),-Math.sin(a),0,0,Math.sin(a),Math.cos(a),0,0,0,b,1]),k=a.leap>=0?.05:.11+Math.min(.08,.01*a.speed),l=(0,y.I)(i,j(Math.sin(a.beat)*k+.22*d,-.4));b.push([aK.body,i,1,.8],[aK.tail,l,1,.8],[aK.fluke,(0,y.I)(l,j(Math.sin(a.beat-1.1)*k*1.8+.12*d,-1.1)),1,.8])}for(let a of a9)if(a.t<a.fly){let c=a.t/a.fly,d=a.sx+(a.x-a.sx)*c,e=a.sz+(a.z-a.sz)*c,f=a.sy+(H(a.x,a.z,aY,bh)-a.sy)*c+4*a.hgt*c*(1-c),g=H(a.x,a.z,aY,bh)-a.sy+4*a.hgt*(1-2*c);b.push([aK.capsule,N(new Float32Array(16),d,f,e,Math.atan2(a.x-a.sx,a.z-a.sz),Math.atan2(g,Math.hypot(a.x-a.sx,a.z-a.sz)),0,1.7),1,.5]),.6>Math.random()&&bs(d,f,e,0,0,0,.35,.05)}else{let c=H(a.x,a.z,aY,bh)-.15-(a.life<0?-(1.4*a.life):0),d=a.life>0?.55+.45*Math.sin(9*a.t):0;b.push([aK.capsule,N(new Float32Array(16),a.x,c,a.z,a.t,Math.PI/2-.25+.12*Math.sin(2.2*a.t),.15*Math.sin(1.7*a.t),1.7),d,.5])}let i=Math.max(1,a.width>>(k?2:1)),j=Math.max(1,a.height>>(k?2:1));if(i!==V||j!==ae){for(let[a,b]of([V,ae]=[i,j],m.bindTexture(m.TEXTURE_2D,w),m.texImage2D(m.TEXTURE_2D,0,m.RGBA8,i,j,0,m.RGBA,m.UNSIGNED_BYTE,null),[[m.TEXTURE_MIN_FILTER,m.LINEAR],[m.TEXTURE_MAG_FILTER,m.LINEAR],[m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE],[m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE]]))m.texParameteri(m.TEXTURE_2D,a,b);m.bindRenderbuffer(m.RENDERBUFFER,x),m.renderbufferStorage(m.RENDERBUFFER,m.DEPTH_COMPONENT24,i,j),m.bindFramebuffer(m.FRAMEBUFFER,G),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,w,0),m.framebufferRenderbuffer(m.FRAMEBUFFER,m.DEPTH_ATTACHMENT,m.RENDERBUFFER,x),m.bindFramebuffer(m.FRAMEBUFFER,null)}for(let[a,c]of(m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,null),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,null),m.bindFramebuffer(m.FRAMEBUFFER,s),m.viewport(0,0,2048,2048),m.disable(m.STENCIL_TEST),m.disable(m.BLEND),m.enable(m.DEPTH_TEST),m.depthFunc(m.LEQUAL),m.depthMask(!0),m.clear(m.DEPTH_BUFFER_BIT),m.enable(m.POLYGON_OFFSET_FILL),m.polygonOffset(1.5,3),m.useProgram(q.p),m.uniformMatrix4fv(q.u.uVP,!1,u),b))m.uniformMatrix4fv(q.u.uM,!1,c),m.bindVertexArray(a.vao),m.drawArrays(m.TRIANGLES,0,a.n);if(m.disable(m.POLYGON_OFFSET_FILL),m.bindFramebuffer(m.FRAMEBUFFER,null),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,r),m.bindFramebuffer(m.FRAMEBUFFER,G),m.viewport(0,0,V,ae),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT),bg<.995){m.frontFace(m.CW);let a=(0,y.I)(by,v);for(let b of(bQ(o,a,[bw[0],-bw[1],bw[2]]),m.uniform1f(o.u.uRef,1),br))!bq(b)&&b0(a,b)&&bT(aK.isles[b.k],N(bP,b.x,0,b.z,b.k,0,0,b.s),1,.2);for(let[a,c,d,e,f]of b)bT(a,c,d,e,f);m.frontFace(m.CCW)}for(let b of(m.bindFramebuffer(m.FRAMEBUFFER,null),m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,w),m.activeTexture(m.TEXTURE0),m.viewport(0,0,a.width,a.height),m.clearColor(...b$.map((a,b)=>a+(b_[b]-a)*bg)),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT|m.STENCIL_BUFFER_BIT),m.enable(m.STENCIL_TEST),m.stencilFunc(m.ALWAYS,1,255),m.stencilOp(m.KEEP,m.KEEP,m.REPLACE),bQ(o),m.uniform1f(o.u.uRef,0),br))!bq(b)&&b0(by,b)&&bT(aK.isles[b.k],N(bP,b.x,0,b.z,b.k,0,0,b.s),1,.2);for(let[a,c,d,e,f]of b)bT(a,c,d,e,f);let l=0;for(let a of ba){if(a.foam)continue;let b=a.s*(1-a.t/a.life),c=Math.cos(a.a+4*a.t),d=Math.sin(a.a+4*a.t);for(let e of bZ){let f=I(K(J(bY[e[1]],bY[e[0]]),J(bY[e[2]],bY[e[0]])));for(let g of e){let[e,h,i]=bY[g];aQ.set([a.x+(e*c-i*d)*b,a.y+h*b,a.z+(e*d+i*c)*b,f[0]*c-f[2]*d,f[1],f[0]*d+f[2]*c,...B.spray.c,.15,.3],11*l),l++}}}l&&(m.bindBuffer(m.ARRAY_BUFFER,aR.buf),m.bufferSubData(m.ARRAY_BUFFER,0,aQ,0,11*l),bT({...aR,n:l},N(bP,0,0,0,0),1,.22)),m.disable(m.STENCIL_TEST),m.enable(m.BLEND),m.blendFuncSeparate(m.SRC_ALPHA,m.ONE_MINUS_SRC_ALPHA,m.ZERO,m.ONE),bQ(p),br.forEach((a,b)=>ag.set([a.x,a.z,bq(a)?0:a.s,a.k],4*b)),m.uniform4fv(p.u.uIs,ag),m.uniform2f(p.u.uRes,a.width,a.height),m.uniform1f(p.u.uWake,("over"===aW?Math.max(0,1-a7/2):1)*Math.min(1,bi/z)),m.bindVertexArray(aM.vao),m.drawElements(m.TRIANGLES,aL.idx.length,m.UNSIGNED_INT,0),m.depthMask(!1),bQ(ao);let n=0;for(let a of ba){if(!a.foam)continue;let b=a.t/a.life,c=a.s*(.7+.8*b),d=Math.min(1,6*b)*(1-b);for(let[b,e]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])aS.set([a.x+b*c,a.y,a.z+e*c,b,e,d],6*n),n++}for(let a of(n&&(m.bindBuffer(m.ARRAY_BUFFER,aT.buf),m.bufferSubData(m.ARRAY_BUFFER,0,aS,0,6*n),m.bindVertexArray(aT.vao),m.drawArrays(m.TRIANGLES,0,n)),bQ(an),m.bindVertexArray(aP.vao),m.disable(m.DEPTH_TEST),m.enable(m.STENCIL_TEST),m.stencilFunc(m.NOTEQUAL,1,255),m.stencilOp(m.KEEP,m.KEEP,m.KEEP),bb))bU(1,a.x,a.z,a.r/.8,.55*(1-a.t/a.life));for(let a of a9)a.t>=a.fly&&bU(5+.9*Math.min(1,(a.t-a.fly)/5.6),a.x,a.z,7,Math.min(1,(a.t-a.fly)/.2,(a.life+.6)/1.6),[.37*a.x,9.1*a.fly,0]);for(let a of a9)if(a.t>=a.fly&&a.life>0){let b=Math.min(1,a.life/.8,(a.t-a.fly)/.3);bU(0,a.x,a.z,7/.9,.85*b,bV)}if("play"===aW){for(let a of a8){let b=Math.hypot(a.x,a.z);!a.free&&b<18&&bU(3,a.x,a.z,2.1,.9*(1-b/18)**.6,bW)}if(a4){let[a,b]=a4,c=Math.hypot(a-bH.x,b-bH.z),[d,e]=c>16?[bH.x+(a-bH.x)/c*16,bH.z+(b-bH.z)/c*16]:[a,b];bU(2,d,e,1,a_?.95:.35),bU(0,d,e,7/.9,a_?.28:.1,bV)}}for(let a of(m.blendFuncSeparate(m.SRC_ALPHA,m.ONE,m.ZERO,m.ONE),a9))a.t>=a.fly&&a.life>0&&bU(4,a.x,a.z,2.6,(.25+.25*Math.sin(9*a.t))*Math.min(1,a.life),bX);m.depthMask(!0),m.disable(m.BLEND),m.disable(m.STENCIL_TEST),m.enable(m.DEPTH_TEST),m.useProgram(ap.p),m.uniformMatrix4fv(ap.u.uInv,!1,bz),m.uniform3fv(ap.u.uCam,bw),m.uniform3fv(ap.u.uSun,C),m.uniform1f(ap.u.uT,aY),m.uniform1f(ap.u.uHeat,bg),m.bindVertexArray(null),m.drawArrays(m.TRIANGLES,0,3);let t=I(J(bx,bw)),A=I(K(t,[0,1,0])),D=K(A,t),E=0;for(let a of bc){let b=a.t/a.life,c=a.s+1.1*b,d=Math.min(1,8*b)*(1-b)**1.5,e=Math.cos(a.a)*c,f=Math.sin(a.a)*c;for(let[b,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let g=b*e-c*f,h=b*f+c*e;aU.set([a.x+A[0]*g+D[0]*h,a.y+A[1]*g+D[1]*h,a.z+A[2]*g+D[2]*h,b,c,d],6*E),E++}}E&&(m.enable(m.BLEND),m.blendFuncSeparate(m.SRC_ALPHA,m.ONE_MINUS_SRC_ALPHA,m.ZERO,m.ONE),m.depthMask(!1),bQ(ar),m.bindBuffer(m.ARRAY_BUFFER,aV.buf),m.bufferSubData(m.ARRAY_BUFFER,0,aU,0,6*E),m.bindVertexArray(aV.vao),m.drawArrays(m.TRIANGLES,0,E),m.depthMask(!0),m.disable(m.BLEND))})(),b7=requestAnimationFrame(b9)};b7=requestAnimationFrame(b9);let ca=-1,cb=a=>{("mouse"===a.pointerType||a.pointerId===ca)&&(a4=bF(a.offsetX,a.offsetY))},cc=b=>{if(!b.button){if("mouse"===b.pointerType){bI(b.offsetX,b.offsetY),a4=bF(b.offsetX,b.offsetY);return}ca=b.pointerId,a.setPointerCapture(b.pointerId),a4=bF(b.offsetX,b.offsetY)}},cd=b=>{b.pointerId===ca&&(ca=-1,a4=null,b.offsetX>=0&&b.offsetY>=0&&b.offsetX<=a.clientWidth&&b.offsetY<=a.clientHeight&&bI(b.offsetX,b.offsetY))},ce=a=>a.pointerId===ca&&(ca=-1,a4=null),cf=a=>"mouse"===a.pointerType&&(a4=null);return a.addEventListener("pointermove",cb),a.addEventListener("pointerdown",cc),a.addEventListener("pointerup",cd),a.addEventListener("pointercancel",ce),a.addEventListener("pointerleave",cf),{start(a){aX=a,aW="play",aZ=a$=0,a_=3,a0=0,a1=1.2,a3=!1,a8=[],a9=[],bN(),c.score(0),c.ammo(a_)},menu(){bN(),aW="menu",a3=!1,a8=[],a9=[]},shot(a){bB=Math.max(0,Math.min(bA.length-1,a))},skip(){"arrive"===aW&&(bj||bL(),bj={x:0,z:0},bl=18.5,bi=0,bo=1,bn=!0,bO(!0))},heat(a){bf=a},pause(a){"play"===aW&&(a3=a),b8=0},dispose(){cancelAnimationFrame(b7),b6.disconnect(),bp.remove(),a.removeEventListener("pointermove",cb),a.removeEventListener("pointerdown",cc),a.removeEventListener("pointerleave",cf),a.removeEventListener("pointerup",cd),a.removeEventListener("pointercancel",ce),removeEventListener("pointermove",bE)}}}(l.current,m.current,{score:a=>{a>c.score&&u("score"),c.score=a,ae(a)},ammo:a=>{a>c.ammo&&u("ammo"),c.ammo=a,an(a)},fire:()=>u("fire"),sound:u,arrive:()=>{u("horn"),t(-1),aS(!1),r("cut")},cue:t,dry:()=>(u("dry"),n.current)?.animate({translate:["0","-6px","5px","-3px","0"]},{duration:320,easing:"ease-out"}),end:(b,c,d,e)=>{let f=a(),g="endless"===e?c>f.endless:b&&(!f.voyage||d<f.voyage);g&&localStorage.setItem(`wb-${e}`,String("endless"===e?c:d.toFixed(1))),aM(a()),ap({score:c,seconds:d,record:g}),b?u(g?"record":"win"):(0,k.t)("crack",.5),setTimeout(()=>r(b?"won":"over"),b?600:1500)}});if(!d)return requestAnimationFrame(()=>aQ(!0)),()=>cancelAnimationFrame(b);o.current=d;let e=a=>{if("cut"===v.current&&("Escape"===a.key||"Enter"===a.key))return d.skip();("Escape"===a.key||"p"===a.key)&&("play"===v.current||"paused"===v.current)&&u("pause"),("Escape"===a.key||"p"===a.key)&&r(a=>"play"===a?"paused":"paused"===a?"play":a),("h"===a.key||"H"===a.key)&&"cut"!==v.current&&aS(a=>!a)},f=()=>document.hidden&&r(a=>"play"===a?"paused":a);return addEventListener("keydown",e),document.addEventListener("visibilitychange",f),()=>{cancelAnimationFrame(b),removeEventListener("keydown",e),document.removeEventListener("visibilitychange",f),q(!1),d.dispose()}},[]),(0,f.useEffect)(()=>{x(aN?"play"===p?1:.45*("paused"!==p):0)},[p,aN]),(0,f.useEffect)(()=>()=>x(0),[]),(0,f.useEffect)(()=>{v.current=p,o.current?.pause("paused"===p)},[p]),(0,f.useEffect)(()=>o.current?.heat(aR),[aR]);let aX=(0,f.useRef)(!1);(0,f.useEffect)(()=>{aX.current&&u("heat"),aX.current=!0},[aR]);let aY=a=>{u("start"),G(a),r("play"),o.current?.start(a)},aZ=()=>{o.current?.menu(),aS(!1),r("menu")},a$=()=>{(0,k.u)(!aN),aO(!aN),q(!aN)},a_="play"===p||"paused"===p,a0={voyage:{name:c.voyage[0],sub:c.voyage[1](40),meta:ar.voyage?`${c.best} ${aH(ar.voyage)}`:"",go:()=>aY("voyage")},endless:{name:c.endless[0],sub:c.endless[1],meta:ar.endless?`${c.best} ${aI(ar.endless)}`:"",go:()=>aY("endless")},how:{name:c.how[0],sub:c.how[1],go:()=>r("intro")},sound:{name:c.sound[0],sub:c.sound[1],meta:aN?c.on:c.off,go:a$},back:{name:c.back[0],sub:c.back[1],go:()=>a.push("/",{scroll:!1})}},a1=aF.map(a=>({id:a,...a0[a]})),a2=a=>(0,e.jsx)("li",{style:{"--i":a},children:(0,e.jsxs)(i.K,{variant:"secondary",className:"wb-item","data-on":aT===a||void 0,"aria-describedby":aT===a?"wb-desc":void 0,onPointerEnter:()=>aU(a),onFocus:()=>aU(a),onClick:()=>(u("pick"),a1[a].go()),children:[(0,e.jsx)("span",{className:"wb-item-n",children:String(a+1).padStart(2,"0")}),(0,e.jsx)("span",{className:"wb-item-name",children:a1[a].name}),a1[a].meta&&(0,e.jsx)("span",{className:"wb-item-meta",children:a1[a].meta})]})},a1[a].id);(0,f.useEffect)(()=>{aW.current=()=>(u("pick"),a1[aT].go())});let a3=(0,f.useRef)(null),a4=(0,f.useRef)(!1);return(0,f.useEffect)(()=>{if("menu"!==p)return;o.current?.shot(aT),a4.current&&u("tick"),a4.current=!0;let a=()=>{let a=aV.current?.querySelectorAll("button")[aT];if(!a||!a3.current||!aV.current)return;let[b,c]=[a.getBoundingClientRect(),aV.current.getBoundingClientRect()];a3.current.style.translate=`0 ${b.top-c.top}px`,a3.current.style.height=`${b.height}px`};return a(),addEventListener("resize",a),()=>removeEventListener("resize",a)},[aT,p]),(0,f.useEffect)(()=>{if("menu"!==p)return;let a=a=>{let b="ArrowDown"===a.key||"s"===a.key?1:"ArrowUp"===a.key||"w"===a.key?-1:0;b?(a.preventDefault(),aU(a=>{let c=(a+b+aF.length)%aF.length;return aV.current?.querySelectorAll("button")[c]?.focus(),c})):"Enter"!==a.key||aV.current?.contains(document.activeElement)||aW.current()};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[p]),(0,e.jsxs)("div",{className:"wb","data-screen":p,children:[(0,e.jsx)("canvas",{ref:l,className:"wb-sea","aria-label":c.sea,onContextMenu:a=>{a.preventDefault(),"cut"!==v.current&&aS(a=>!a)}}),(0,e.jsx)("div",{ref:m,"aria-hidden":!0,className:"wb-pops"}),(0,e.jsxs)("header",{className:"wb-top",children:[(0,e.jsx)(i.K,{variant:"secondary",className:aK,iconOnly:!0,leadingIcon:h.J,"aria-label":c.back[0],onClick:()=>a.push("/",{scroll:!1})}),a_&&(0,e.jsxs)("div",{className:"wb-score","aria-live":"polite",children:[(0,e.jsxs)("span",{children:[aI(V),"voyage"===w&&(0,e.jsxs)("span",{className:"wb-dim",children:[" / ",1e3]})]}),"voyage"===w?(0,e.jsx)("i",{className:"wb-track",style:{"--p":Math.min(1,V/1e3)}}):(0,e.jsxs)("span",{className:"wb-dim wb-small",children:[c.best," ",aI(Math.max(ar.endless,V))]})]}),(0,e.jsxs)("div",{className:"wb-tools",children:[(0,e.jsx)(i.K,{variant:"secondary",className:aK,iconOnly:!0,leadingIcon:aN?h.L:h.$,"aria-label":aN?c.soundOff:c.soundOn,onClick:a$}),(0,e.jsx)(i.K,{variant:"secondary",className:aK,iconOnly:!0,leadingIcon:h.i,"aria-label":c.heat,"aria-pressed":aR,onClick:()=>aS(a=>!a)}),"play"===p&&(0,e.jsx)(i.K,{variant:"secondary",className:aK,iconOnly:!0,leadingIcon:h.m,"aria-label":c.pause,onClick:()=>r("paused")})]})]}),aR&&(0,e.jsxs)("p",{className:"wb-ir","aria-live":"polite",children:[(0,e.jsx)("span",{children:"IR"}),(0,e.jsx)("i",{"aria-hidden":!0}),(0,e.jsx)("span",{className:"wb-dim",children:c.ir})]}),a_&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-foot",children:[0===V&&(0,e.jsxs)("p",{className:"wb-hint",children:[(0,e.jsx)("span",{className:"wb-hint-mouse",children:c.hint}),(0,e.jsx)("span",{className:"wb-hint-touch",children:c.touchHint})]}),(0,e.jsx)("div",{ref:n,className:"wb-rack","aria-label":c.ready(ag),children:[0,1,2].map(a=>(0,e.jsx)("i",{"data-on":a<ag||void 0},a))})]}),aP&&(0,e.jsxs)(aL,{label:c.bars.error,rtl:d,children:[(0,e.jsx)("h1",{className:"wb-title",children:c.noGl}),(0,e.jsx)("p",{className:"wb-text",children:c.noGlText})]}),"cut"===p&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-cine",children:[s>=0&&(0,e.jsx)("p",{className:"wb-cue","aria-live":"polite",children:c.cues[s]},s),(0,e.jsx)(i.K,{variant:"secondary",className:`${aJ} wb-skip`,trailingIcon:h.g,onClick:()=>o.current?.skip(),children:c.skip})]}),"intro"===p&&!aP&&(0,e.jsxs)(aL,{label:c.bars.briefing,rtl:d,children:[(0,e.jsx)("h1",{className:"wb-title",children:c.brief}),(0,e.jsxs)("ol",{className:"wb-steps",children:[(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"01"}),(0,e.jsx)("p",{children:c.steps[0]})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"02"}),(0,e.jsxs)("p",{children:[c.steps[1][0],(0,e.jsx)("b",{className:"wb-green",children:"DMS"}),",",c.steps[1][1]]})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("span",{children:"03"}),(0,e.jsx)("p",{children:c.steps[2](1e3)})]})]}),(0,e.jsx)("div",{className:"wb-row",children:(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:()=>{localStorage.setItem("wb-briefed","1"),r("menu")},children:c.gotIt})})]}),"menu"===p&&!aP&&(0,e.jsxs)("div",{dir:d?"rtl":void 0,className:"wb-menu",children:[(0,e.jsxs)("div",{className:"wb-brand",children:[(0,e.jsxs)("h1",{className:"wb-logo",children:["Wide ",(0,e.jsx)("br",{}),"Berth"]}),(0,e.jsx)("p",{className:"wb-tag",children:c.tag})]}),(0,e.jsxs)("nav",{ref:aV,className:"wb-nav","aria-label":c.mainMenu,children:[(0,e.jsx)("span",{ref:a3,className:"wb-mark","aria-hidden":!0}),(0,e.jsx)("ul",{className:"wb-list","data-tier":"1",children:[0,1].map(a2)}),(0,e.jsx)("ul",{className:"wb-list","data-tier":"2",children:[2,3,4].map(a2)}),(0,e.jsx)("p",{id:"wb-desc",className:"wb-desc",children:a1[aT].sub},aT)]}),(0,e.jsxs)("p",{className:"wb-legend","aria-hidden":!0,children:[(0,e.jsx)("kbd",{children:"↑"}),(0,e.jsx)("kbd",{children:"↓"}),(0,e.jsx)("span",{children:c.choose}),(0,e.jsx)("kbd",{children:"Enter"}),(0,e.jsx)("span",{children:c.select})]})]}),"paused"===p&&(0,e.jsxs)(aL,{label:c.bars.paused,rtl:d,children:[(0,e.jsx)("h2",{className:"wb-title",children:c.paused}),(0,e.jsxs)("div",{className:"wb-row",children:[(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:()=>r("play"),children:c.resume}),(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:aZ,children:c.menu})]})]}),("over"===p||"won"===p)&&(0,e.jsxs)(aL,{label:"won"===p?c.wonBar:c.lostBar,rtl:d,children:[(0,e.jsx)("h2",{className:"wb-title",children:"won"===p?c.won:c.lost}),(0,e.jsxs)("dl",{className:"wb-stats",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.score}),(0,e.jsx)("dd",{children:aI(ao.score)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.time}),(0,e.jsx)("dd",{children:aH(ao.seconds)})]}),ao.record&&(0,e.jsxs)("div",{children:[(0,e.jsx)("dt",{children:c.record}),(0,e.jsx)("dd",{children:c.newBest})]})]}),(0,e.jsxs)("div",{className:"wb-row",children:[(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:()=>aY(w),children:"won"===p?c.again:c.retry}),"won"===p&&(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:()=>aY("endless"),children:c.endless[0]}),(0,e.jsx)(i.K,{variant:"secondary",className:aJ,onClick:aZ,children:c.menu})]})]})]})}],10396)}]);