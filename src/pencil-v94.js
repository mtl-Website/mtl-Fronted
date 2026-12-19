const canvas=document.querySelector('#intro-pencil'),ctx=canvas.getContext('2d');
let last=-1,oldW=0,oldH=0,oldD=0;
export function pencil(now,paths,held=false){
 const box=canvas.getBoundingClientRect(),w=box.width,h=box.height,d=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 const resized=w!==oldW||h!==oldH||d!==oldD;
 if(resized){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);oldW=w;oldH=h;oldD=d;last=-1}
 const frame=held?2500:Math.floor(now/75)*75;
 if(held&&last===2500&&!resized)return;
 last=frame;
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 if(!paths.length)return;
 let seed=(frame+731)|0;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 // Two layers: readable irregular pencil contours, plus V88-style angular fragments.
 const size=Math.max(.65,Math.min(1.4,Math.min(w,h)/520));
 for(const el of paths){
 const m=el.getScreenCTM(),data=el.getAttribute('d');if(!m||!data)continue;
 const scale=Math.max(.001,Math.hypot(m.a,m.b));
 const b=el.getBoundingClientRect();if(b.right<box.left-25||b.left>box.right+25||b.bottom<box.top-25||b.top>box.bottom+25)continue;
 for(const part of data.match(/M[^M]*/g)||[]){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',part);
 const len=p.getTotalLength();if(len*scale<2)continue;
 const count=Math.max(8,Math.min(240,Math.ceil(len*scale/(4*size))));
 const pts=[];for(let i=0;i<=count;i++){const q=p.getPointAtLength(len*i/count),v=new DOMPoint(q.x,q.y).matrixTransform(m);pts.push([v.x-box.left,v.y-box.top]);}
 function line(a,b,weight,alpha){
 if(Math.max(a[0],b[0])<-20||Math.min(a[0],b[0])>w+20||Math.max(a[1],b[1])<-20||Math.min(a[1],b[1])>h+20)return;
 ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=weight;ctx.strokeStyle='rgba(201,150,5,'+alpha+')';ctx.lineCap='round';ctx.stroke();
 }
 // A nearly continuous, jittered structural sketch keeps each glyph legible.
 for(let i=1;i<=count;i++){if(rand()<.065)continue;const a=pts[i-1],b=pts[i];for(let k=0;k<2;k++){const jitter=()=> (rand()-.5)*2.5*size;line([a[0]+jitter(),a[1]+jitter()],[b[0]+jitter(),b[1]+jitter()],(1.1+rand()*.9)*size,.65+rand()*.3);}}
 // Angular, partly disconnected V88 fragments; short enough not to obscure letter gaps.
 const runs=Math.min(18,Math.max(3,Math.ceil(count/9)));
 for(let i=0;i<runs;i++){const start=Math.floor(rand()*count),n=3+Math.floor(rand()*5),stride=1+Math.floor(rand()*2);let prev=null;
 for(let k=0;k<n;k++){const idx=(start+k*stride)%count,a=pts[idx],b=pts[(idx+1)%count],angle=Math.atan2(b[1]-a[1],b[0]-a[0]);const off=(1+rand()*5+(k%2)*rand()*6)*size;const side=i%2?1:-1;const pt=[a[0]-Math.sin(angle)*off*side,a[1]+Math.cos(angle)*off*side];if(prev&&rand()>.23&&Math.hypot(pt[0]-prev[0],pt[1]-prev[1])<28*size){line(prev,pt,(.8+rand()*1.5)*size,.5+rand()*.45);line([prev[0]+size,prev[1]],[pt[0]+size,pt[1]],.55*size,.45);}prev=pt;}
 }
 }
 }
}
