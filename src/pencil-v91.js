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
 for(const el of paths){
 const m=el.getScreenCTM(),data=el.getAttribute('d');if(!m||!data)continue;
 const path=new Path2D(data),screen=new Path2D();screen.addPath(path,new DOMMatrix([m.a,m.b,m.c,m.d,m.e-box.left,m.f-box.top]));
 const b=el.getBoundingClientRect(),x0=Math.max(0,b.left-box.left),y0=Math.max(0,b.top-box.top),x1=Math.min(w,b.right-box.left),y1=Math.min(h,b.bottom-box.top);
 if(x1<=x0||y1<=y0)continue;
 ctx.save();ctx.clip(screen,el.getAttribute('fill-rule')==='evenodd'?'evenodd':'nonzero');
 const step=Math.max(2.4,Math.min(w,h)/190);
 for(let y=y0-step;y<y1+step;y+=step){
 let x=x0-30-rand()*40;while(x<x1+20){const len=12+rand()*65;ctx.beginPath();ctx.moveTo(x,y+rand()*4);ctx.lineTo(x+len*.45,y-3-rand()*8);ctx.lineTo(x+len,y+rand()*6);ctx.strokeStyle='rgba(222,174,14,'+(.42+rand()*.53)+')';ctx.lineWidth=.55+rand()*1.25;ctx.lineCap='round';ctx.stroke();x+=len*(.65+rand()*.65)}
 }
 ctx.restore();
 ctx.save();ctx.strokeStyle='rgba(218,170,12,.82)';ctx.lineWidth=1.2;ctx.lineJoin='round';ctx.setLineDash([7+rand()*20,2+rand()*5,1+rand()*6,rand()*3]);ctx.stroke(screen);ctx.restore();
 }
}
