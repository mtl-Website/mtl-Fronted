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
 const geometry=paths.flatMap(el=>{const m=el.getScreenCTM();return m?[{el,m,inv:m.inverse()}]:[]});
 const outside=(x,y)=>geometry.every(({el,inv})=>!el.isPointInFill(new DOMPoint(x+box.left,y+box.top).matrixTransform(inv)));
 for(const {el,m} of geometry){
 const len=el.getTotalLength();if(!len)continue;
 const b=el.getBoundingClientRect();if(b.right<box.left-30||b.left>box.right+30||b.bottom<box.top-30||b.top>box.bottom+30)continue;
 const scale=Math.max(.001,Math.hypot(m.a,m.b)),size=Math.max(0.65,Math.min(1.6,Math.min(w,h)/520));
 const count=Math.min(170,Math.max(15,Math.ceil(len*scale/(7*size))));
 for(let i=0;i<count;i++){
 const s=(i+rand())/count*len,q=el.getPointAtLength(s),v=new DOMPoint(q.x,q.y).matrixTransform(m);
 const x=v.x-box.left,y=v.y-box.top;if(x<-45||x>w+45||y<-45||y>h+45)continue;
 const q2=el.getPointAtLength(Math.min(len,s+3/scale)),v2=new DOMPoint(q2.x,q2.y).matrixTransform(m);
 const a=Math.atan2(v2.y-v.y,v2.x-v.x),nx=-Math.sin(a),ny=Math.cos(a);
 const side=outside(x+nx*3,y+ny*3)?1:outside(x-nx*3,y-ny*3)?-1:0;if(!side)continue;
 const points=[],n=3+Math.floor(rand()*5),span=(8+rand()*26)*size;
 for(let k=0;k<n;k++){const along=(k/(n-1)-.5)*span+(rand()-.5)*9*size,off=(2+rand()*15+(k%2)*rand()*9)*size;points.push([x+Math.cos(a)*along+nx*side*off,y+Math.sin(a)*along+ny*side*off]);}
 for(let k=1;k<n;k++){if(rand()<.18)continue;const A=points[k-1],B=points[k],dist=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let z=0;z<dist;z+=1.4){const u=z/dist,px=A[0]+(B[0]-A[0])*u,py=A[1]+(B[1]-A[1])*u;if(!outside(px,py))continue;ctx.fillStyle='rgba(222,174,14,'+(.25+rand()*.65)+')';for(let t=0;t<3;t++)ctx.fillRect(px+(rand()-.5)*2.5*size,py+(rand()-.5)*2.5*size,(.7+rand()*1.4)*size,(.7+rand()*1.4)*size);}}
 }
 }
}
