import raw from './svg-originals.js';
import mobile from './layouts/mobile.js';
import tablet from './layouts/tablet.js';
import desktop from './layouts/desktop.js';
const profile=()=>innerWidth<600?mobile:innerWidth<1100?tablet:desktop;
const ns='http://www.w3.org/2000/svg',g=document.querySelector('#motion'),host=document.querySelector('#intro'),site=document.querySelector('#site');const make=()=>document.createElementNS(ns,'path');const shapes={};for(const [key,ds] of Object.entries(raw)){const parts=ds.flatMap(d=>d.match(/M[^M]*/g)||[]);const tmp=make();tmp.setAttribute('d',ds.join(' '));g.append(tmp);const box=tmp.getBBox();tmp.remove();const k=110/Math.max(box.width,box.height);shapes[key]=parts.map(d=>{const p=make();p.setAttribute('d',d);g.append(p);const len=p.getTotalLength();const samples=Array.from({length:64},(_,i)=>{const a=p.getPointAtLength(len*i/64);return [(a.x-box.x-box.width/2)*k,(a.y-box.y-box.height/2)*k]});p.remove();return samples})}const zero=Array.from({length:64},()=>[0,0]);const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};function align(a,b){if(a===zero||b===zero)return b;let best=b,cost=Infinity;for(let j=0;j<64;j++){const q=b.map((_,i)=>b[(i+j)%64]);const d=q.reduce((s,p,i)=>s+(p[0]-a[i][0])**2+(p[1]-a[i][1])**2,0);if(d<cost){cost=d;best=q}}return best}function pair(a,b){const A=shapes[a]||[],B=shapes[b]||[];return Array.from({length:Math.max(A.length,B.length)},(_,i)=>{const p=A[i]||zero,q=B[i]||zero;return [p,align(p,q)]})}function curve(p){const n=p.length;const q=p.map((a,i)=>{const b=p[(i+n-1)%n],c=p[(i+1)%n];const ux=a[0]-b[0],uy=a[1]-b[1],vx=c[0]-a[0],vy=c[1]-a[1];const dot=(ux*vx+uy*vy)/Math.max(.0001,Math.hypot(ux,uy)*Math.hypot(vx,vy));const k=Math.max(0,Math.min(.32,(.88-dot)*.28));return [a[0]+((b[0]+c[0])/2-a[0])*k,a[1]+((b[1]+c[1])/2-a[1])*k]});return 'M'+q[0].join(' ')+q.map((a,i)=>{const prev=q[(i+n-1)%n],b=q[(i+1)%n],next=q[(i+2)%n];return 'C'+[a[0]+(b[0]-prev[0])/6,a[1]+(b[1]-prev[1])/6,b[0]-(next[0]-a[0])/6,b[1]-(next[1]-a[1])/6,...b].map(v=>v.toFixed(2)).join(' ')}).join('')+'Z'}function draw(pairs,t){return pairs.map(([a,b])=>curve(a.map((p,i)=>[p[0]+(b[i][0]-p[0])*t,p[1]+(b[i][1]-p[1])*t]))).join('')}const words=['akx','bry','csz','dfn','egp','hqu','ivj','lwo','nse','vti','zab','qfc','rgh','jkd','opx','yuv','sbn','cwi','fqe','gmr','xlh','paz','nse','vri','mtl'];const trans=words.slice(0,-1).map((w,i)=>Array.from(w,(c,j)=>pair(c,words[i+1][j])));const heldM=Array.from('mtl',c=>pair(c,c));
const mergePairs=Array.from('mtl',(c,i)=>pair(c,i===1?'hand':''));
// Original hand contour, with a continuous radial contraction into a rounded fist.
const hp=shapes.hand[0];const fistPath=make();fistPath.setAttribute('d','M-34 -8 C-34 -20 -25 -27 -12 -26 C-5 -31 6 -31 13 -27 C27 -29 34 -20 35 -8 C39 8 30 25 17 27 C4 30 -15 29 -25 23 C-34 17 -37 5 -34 -8 Z');g.append(fistPath);const fl=fistPath.getTotalLength();let fp=Array.from({length:64},(_,i)=>{const p=fistPath.getPointAtLength(fl*i/64);return [p.x,p.y]});fistPath.remove();const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0);if(area(fp)*area(hp)<0)fp.reverse();const fist=align(hp,fp);
const ps=Array.from({length:7},()=>{const p=make();p.setAttribute('fill','#000');p.setAttribute('fill-rule','evenodd');g.append(p);return p});
let frame,hide,watchdog;
function run(){
 refreshBinary();
 cancelAnimationFrame(frame);clearTimeout(hide);clearTimeout(watchdog);host.hidden=false;host.classList.remove('done','covered');site.classList.remove('entering');site.inert=true;
 let start=null;
 function finish(){cancelAnimationFrame(frame);clearTimeout(watchdog);host.classList.add('covered','done');site.inert=false;site.classList.add('entering');hide=setTimeout(()=>host.hidden=true,350)}
 watchdog=setTimeout(finish,15000);
 function tick(now){try{
 if(start===null)start=now;
 const t=(now-start)/1000; updateBinary(t);const handScale=innerWidth<600?1.495:1;g.removeAttribute('transform');ps.forEach(p=>{p.removeAttribute('d');p.removeAttribute('transform');p.setAttribute('fill-rule','evenodd')});
 const three=[-83,0,83];
 function letters(pairs,u,a,b){
 const boxes=pairs.map((p,i)=>{const el=ps[i];el.setAttribute('d',draw(p,u));el.removeAttribute('transform');return el.getBBox()});
 const compact=pairs===heldM||pairs===trans[23];
 const gap=compact?(innerWidth<600?2.5:2):(innerWidth<600?5:4);
 const active=boxes.map((box,i)=>({box,i,weight:Math.min(1,box.width/20)}));
 const width=active.reduce((sum,o,i)=>sum+o.box.width+(i?gap*Math.min(o.weight,active[i-1].weight):0),0);
 let cursor=-width/2;
 active.forEach(({box,i,weight},j)=>{if(j)cursor+=gap*Math.min(weight,active[j-1].weight);ps[i].setAttribute('transform','translate('+(cursor-box.x)+' 0)');cursor+=box.width});
 g.setAttribute('transform','scale('+Math.min(profile().scale,1100/Math.max(width,1))+')');
 }
 function palm(u,angle=0,zoom=1){ps[0].setAttribute('fill-rule','nonzero');ps[0].setAttribute('d',curve(hp.map((p,i)=>[p[0]*(1-u)+fist[i][0]*u,p[1]*(1-u)+fist[i][1]*u])));g.setAttribute('transform','rotate('+angle+') scale('+(2.35*zoom*handScale)+')')}
 if(t<23/12){const n=t*12,j=Math.min(22,Math.floor(n));letters(trans[j],ease(n-j),three,three)}
 else if(t<2.5){const q=Math.max(0,Math.min(1,(t-23/12)/(2.5-23/12)));letters(trans[23],q*q*q*(q*(q*6-15)+10),three,three)}
 else if(t<4.05)letters(heldM,0,three,three);
 else if(t<4.45){const q=(t-4.05)/.4;const u=q*q*q*(q*(q*6-15)+10);letters(heldM,0,three,three);const scale=Math.min(profile().scale,1100/Math.max(g.getBBox().width,1));const offsets=ps.slice(0,3).map(p=>Number(p.getAttribute('transform').match(/translate\(([-\d.]+)/)[1]));g.removeAttribute('transform');for(let i=0;i<3;i++){const v=i===1?u:ease(Math.min(1,q*1.3));ps[i].setAttribute('fill-rule','nonzero');ps[i].setAttribute('d',i===1?curve(mergePairs[i][0][0].map((p,j)=>[p[0]+(mergePairs[i][0][1][j][0]-p[0])*v,p[1]+(mergePairs[i][0][1][j][1]-p[1])*v])):draw(mergePairs[i],v));ps[i].setAttribute('transform','translate('+(offsets[i]*scale*(1-u))+' 0) scale('+(i===1?scale+(3.525*handScale-scale)*u:scale*(1-v))+')');}}
 else if(t<6.1){const q=(t-4.45)/1.65;palm(0,5*Math.sin(q*Math.PI*6)*Math.sin(q*Math.PI),1.5);}
 else if(t<6.9){const u=ease((t-6.1)/.8);const pts=hp.map(([x,y],i)=>{const delay=Math.max(0,Math.min(.25,(x+55)/110*.25));const v=ease((u-delay)/(1-delay));return [x+(fist[i][0]-x)*v,y+(fist[i][1]-y)*v]});ps[0].setAttribute('fill-rule','nonzero');ps[0].setAttribute('d',curve(pts));g.setAttribute('transform','rotate('+(-7*Math.sin(Math.PI*u))+') scale('+((3.525-.65*u)*handScale)+')');}
 else if(t<7.65){const u=ease((t-6.9)/.75);const zoom=Math.exp(Math.log(80)*u);palm(1,0,2.875/2.35*zoom);if(u>.65)host.classList.add('covered');}
 if(t>=7.65){finish();return}frame=requestAnimationFrame(tick)
 }catch(error){console.error(error);finish()}}frame=requestAnimationFrame(tick)
}
document.querySelector('#replay').onclick=document.querySelector('#replay-top').onclick=()=>{window.scrollTo(0,0);run()};window.addEventListener('pageshow',()=>run());if(document.readyState==='complete')run();




var binaryParticles;
function refreshBinary(){
 let field=document.getElementById('binary-field');
 if(!field){field=document.createElement('div');field.id='binary-field';field.setAttribute('aria-hidden','true');host.prepend(field)}
 field.replaceChildren();
 const canvas=document.createElement('canvas');field.append(canvas);
 binaryParticles={canvas,ctx:canvas.getContext('2d'),seed:Math.random()*1000,items:[],w:0,h:0};
}
function updateBinary(t){
 const b=binaryParticles;if(!b||!b.ctx)return;
 const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(devicePixelRatio||1,2),ctx=b.ctx;
 if(b.w!==w||b.h!==h){b.w=w;b.h=h;b.canvas.width=w*dpr;b.canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
 ctx.clearRect(0,0,w,h);
 const small=w<600, size=Math.min(w*(small?.66:.39),h*.57,560),step=small?6:8;
 const icons=[
 ['M8 22H92V77H8Z','M8 51H92','M20 51V77 M32 51V77 M44 51V77 M56 51V77 M68 51V77 M80 51V77','M20 51V65 M44 51V65 M56 51V65 M80 51V65'],
 ['M44 43 C20 25 4 55 20 68 C4 93 43 106 57 83 C70 69 57 57 52 53 L87 14 L80 7 Z','M40 65 A9 9 0 1 0 40 83 A9 9 0 1 0 40 65','M45 75L84 11'],
 ['M42 45 L20 31 L24 52 C-3 61 12 97 36 91 L57 78 L69 49 L58 54 L88 15 L80 7 Z','M31 68L48 78 M37 60L54 70 M43 72L84 11'],
 ['M8 30H30L38 18H62L70 30H92V80H8Z','M50 39 A16 16 0 1 0 50 71 A16 16 0 1 0 50 39','M76 38H85V45H76Z'],
 ['M50 7 A43 43 0 1 0 50 93 A43 43 0 1 0 50 7','M7 50H93 M50 7V93','M20 19Q70 50 20 81 M80 19Q30 50 80 81']
 ];
 const positions=small?[[.25,.22],[.65,.35],[.35,.55],[.72,.68],[.40,.79]]:[[.20,.30],[.43,.35],[.65,.42],[.78,.65],[.40,.70]];
 if(!b.items.length){
 for(const paths of icons){const points=[];for(const d of paths){const p=make();p.setAttribute('d',d);const l=p.getTotalLength();for(let k=0;k<l;k+=1.25){const q=p.getPointAtLength(k);points.push({x:q.x,y:q.y,bit:Math.random()<.5?'0':'1',phase:Math.random()*6.28,ox:(Math.random()-.5)*100,oy:(Math.random()-.5)*100})}}b.items.push(points.flatMap(p=>[-2.2,0,2.2].map(offset=>({...p,x:p.x+offset,y:p.y+offset*.6,bit:Math.random()<.5?'0':'1'}))))}
 }
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,tt=reduce?2:t;
 ctx.font=step+'px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#171714';
 b.items.forEach((points,i)=>{const [px,py]=positions[i],s=size/100,u=1,cx=w*px+Math.sin(tt*.65+i+b.seed)*w*.13,cy=h*py+Math.cos(tt*.55+i+b.seed)*h*.12;
 for(const p of points){ctx.globalAlpha=.65+.20*Math.sin(tt*1.8+p.phase);ctx.fillText(Math.sin(tt*2+p.phase)>0?p.bit:p.bit==='0'?'1':'0',cx+(p.x-50)*s+p.ox*(1-u),cy+(p.y-50)*s+p.oy*(1-u))}
 });
}
