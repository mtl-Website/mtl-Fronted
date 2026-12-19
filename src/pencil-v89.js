// Pencil strokes follow the live glyph contours in screen coordinates.
const canvas=document.querySelector('#intro-pencil'),ctx=canvas.getContext('2d');
let next=0,strokes=[],w=0,h=0,d=1;
const rand=(a,b)=>a+Math.random()*(b-a);
export function pencil(now,paths){
 const box=canvas.getBoundingClientRect(),nw=box.width,nh=box.height,nd=Math.min(devicePixelRatio||1,2);
 if(nw!==w||nh!==h||nd!==d){w=nw;h=nh;d=nd;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);strokes=[];next=0}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 if(!paths.length){strokes=[];next=0;return}
 if(now>=next){next=now+rand(35,115);strokes=strokes.filter(s=>now<s.end);
 for(let i=0;i<Math.floor(rand(2,6));i++){const p=paths[Math.floor(rand(0,paths.length))];if(!p.getAttribute('d'))continue;const len=p.getTotalLength();if(len<1)continue;strokes.push({p,start:Math.random(),span:rand(.045,.25),offset:rand(3,12),count:Math.floor(rand(4,13)),broken:Math.random()<.48,seed:Math.floor(rand(1,1e9)),end:now+rand(65,240)})}
 }
 for(const s of strokes){if(now>=s.end||!s.p.getAttribute('d'))continue;const p=s.p,m=p.getScreenCTM();if(!m)continue;const len=p.getTotalLength();if(len<1)continue;const group=p.parentNode,b=group.getBBox(),center=new DOMPoint(b.x+b.width/2,b.y+b.height/2).matrixTransform(group.getScreenCTM());let seed=s.seed;const n=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let prev=null;
 for(let i=0;i<=s.count;i++){const q=p.getPointAtLength(((s.start+s.span*i/s.count)%1)*len),v=new DOMPoint(q.x,q.y).matrixTransform(m);let dx=v.x-center.x,dy=v.y-center.y,mag=Math.hypot(dx,dy)||1; const ux=dx/mag,uy=dy/mag; const outside=(x,y)=>paths.every(el=>{const mat=el.getScreenCTM();if(!mat||!el.getAttribute('d'))return true;return !el.isPointInFill(new DOMPoint(x,y).matrixTransform(mat.inverse()))}); let edge=true;for(let k=3;k<=Math.min(90,Math.max(w,h)*.1);k+=5){if(!outside(v.x+ux*k,v.y+uy*k)){edge=false;break}}if(!edge){prev=null;continue;}const offset=s.offset+(i%2?n()*12:0);const x=v.x-box.left+dx/mag*offset,y=v.y-box.top+dy/mag*offset;
 if(prev&&(!s.broken||n()>.38)){const dist=Math.hypot(x-prev[0],y-prev[1]);for(let k=0;k<dist;k+=.8){const u=k/dist;for(let z=0;z<3;z++){ctx.fillStyle='rgba(224,178,18,'+(.25+n()*.65)+')';const px=prev[0]+(x-prev[0])*u+(n()-.5)*2,py=prev[1]+(y-prev[1])*u+(n()-.5)*2;if(outside(px+box.left,py+box.top))ctx.fillRect(px,py,.45+n(),.45+n())}}}prev=[x,y];
 }
 }
}
