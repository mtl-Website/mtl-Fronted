// Animate the real home hand, not a detached clone with inline positioning.
let motion=null;
export function cancelHandoff(){
 const previous=motion;motion=null;previous?.cancel();
 document.querySelector('#site')?.classList.remove('handoff');
}
export async function handoff(host,site){
 const hand=site.querySelector('.home-hand');
 if(!hand||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 site.classList.add('handoff');
 try{
  if(!hand.complete)await Promise.race([hand.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,180))]);
  if(!site.classList.contains('handoff'))return;
  const rect=hand.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const side=Math.min(rect.width,rect.height);
  const cx=rect.left+side/2,cy=rect.top+rect.height/2;
  const dx=innerWidth/2-cx,dy=innerHeight/2-cy;
  const scale=Math.max(innerWidth,innerHeight)/side*5;
  const animation=hand.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',transformOrigin:(side/2)+'px 50%'},
   {transform:'translate(0px,0px) scale(1)',transformOrigin:(side/2)+'px 50%'}
  ],{duration:720,easing:'cubic-bezier(.32,.72,.25,1)',fill:'both'});
  motion=animation;animation.pause();animation.currentTime=0;
  await new Promise(resolve=>requestAnimationFrame(resolve));
  if(motion!==animation)return;
  host.hidden=true;animation.play();
  await animation.finished;
 }finally{cancelHandoff();}
}
