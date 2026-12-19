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
 const len=el.getTotalLength();if(!len)continue;
 const b=el.getBoundingClientRect();if(b.right<box.left||b.left>box.right||b.bottom<box.top||b.top>box.bottom)continue;
 const parts=data.match(/M[^M]*/g)||[];
 for(const part of parts){
 const temp=document.createElementNS('http://www.w3.org/2000/svg','path');temp.setAttribute('d',part);
 const l=temp.getTotalLength();if(!l)continue;
 const scale=Math.max(.001,Math.hypot(m.a,m.b));const count=Math.max(12,Math.min(360,Math.ceil(l*scale/5)));
 let prev=null;
 for(let i=0;i<=count;i++){
 const q=temp.getPointAtLength(l*i/count),v=new DOMPoint(q.x,q.y).matrixTransform(m);
 const x=v.x-box.left,y=v.y-box.top;
 const dx=(rand()-.5)*3,dy=(rand()-.5)*3;
 const pt=[x+dx,y+dy];
 if(prev&&rand()>.19&&Math.hypot(pt[0]-prev[0],pt[1]-prev[1])<Math.max(w,h)*.2){
 for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(prev[0]+(rand()-.5)*1.5,prev[1]+(rand()-.5)*1.5);ctx.lineTo(pt[0]+(rand()-.5)*1.5,pt[1]+(rand()-.5)*1.5);ctx.strokeStyle='rgba(222,174,14,'+(.3+rand()*.6)+')';ctx.lineWidth=.45+rand()*.85;ctx.lineCap='round';ctx.stroke()}
 }prev=pt;
 }
 }
 }
}
