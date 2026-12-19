// Pencil strokes follow the live glyph contours in screen coordinates.
const canvas=document.querySelector('#intro-pencil'),ctx=canvas.getContext('2d');
let lastPaint=-Infinity,next=0,strokes=[],w=0,h=0,d=1;
const rand=(a,b)=>a+Math.random()*(b-a);
export function pencil(now,paths){
 if(paths.length&&now-lastPaint<(Math.min(innerWidth,innerHeight)<600?83:50))return;lastPaint=now;
 const box=canvas.getBoundingClientRect(),nw=box.width,nh=box.height,nd=1;
 if(nw!==w||nh!==h||nd!==d){w=nw;h=nh;d=nd;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);strokes=[];next=0}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 if(!paths.length){strokes=[];next=0;return}
 if(now>=next){next=now+rand(110,220);strokes=strokes.filter(s=>now<s.end);
 for(let i=0;i<Math.floor(rand(5,9));i++){const p=paths[Math.floor(rand(0,paths.length))];if(!p.getAttribute('d'))continue;const len=p.getTotalLength();if(len<1)continue;strokes.push({p,start:Math.random(),span:rand(.045,.25),offset:rand(12,25),count:Math.floor(rand(4,13)),broken:Math.random()<.48,seed:Math.floor(rand(1,1e9)),end:now+rand(300,650)})}
 }
 const geometry=paths.flatMap(el=>{const m=el.getScreenCTM();return m?[{el,m,inv:m.inverse(),len:el.getTotalLength()}]:[]});const cache=new Map(geometry.map(o=>[o.el,o]));const outside=(x,y)=>geometry.every(({el,inv})=>!el.isPointInFill(new DOMPoint(x+box.left,y+box.top).matrixTransform(inv)));const group=paths[0].parentNode,bounds=group.getBBox(),center=new DOMPoint(bounds.x+bounds.width/2,bounds.y+bounds.height/2).matrixTransform(group.getScreenCTM());const size=Math.max(.65,Math.min(1.4,Math.min(w,h)/520));
 for(const s of strokes.slice(-(Math.min(w,h)<600?16:24))){if(now>=s.end||!s.p.getAttribute('d'))continue;const p=s.p,item=cache.get(p);if(!item)continue;const {m,len}=item;if(len<1)continue;let seed=s.seed;const n=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let prev=null;
 for(let i=0;i<=s.count;i++){const q=p.getPointAtLength(((s.start+s.span*i/s.count)%1)*len),v=new DOMPoint(q.x,q.y).matrixTransform(m);let dx=v.x-center.x,dy=v.y-center.y,mag=Math.hypot(dx,dy)||1;const offset=(s.offset+(i%2?n()*15:0))*size;let outer=true;for(let k=3;k<=Math.max(35,offset+15);k+=10){if(!outside(v.x-box.left+dx/mag*k,v.y-box.top+dy/mag*k)){outer=false;break}}if(!outer){prev=null;continue;}const x=v.x-box.left+dx/mag*offset,y=v.y-box.top+dy/mag*offset;
 if(prev&&(!s.broken||n()>.38)){const dist=Math.hypot(x-prev[0],y-prev[1]);if(dist>Math.max(w,h)*.4||Math.max(x,prev[0])<0||Math.min(x,prev[0])>w||Math.max(y,prev[1])<0||Math.min(y,prev[1])>h){prev=[x,y];continue;}for(let k=0;k<dist;k+=Math.max(3,dist/24)){const u=k/dist;const px=prev[0]+(x-prev[0])*u,py=prev[1]+(y-prev[1])*u;if(k===0||k+Math.max(3,dist/24)>=dist){if(!outside(px,py))continue;}for(let z=0;z<2;z++){ctx.fillStyle='rgba(255,255,255,'+(.25+n()*.65)+')';ctx.fillRect(prev[0]+(x-prev[0])*u+(n()-.5)*2,prev[1]+(y-prev[1])*u+(n()-.5)*2,.45+n(),.45+n())}}}prev=[x,y];
 }
 }
}
