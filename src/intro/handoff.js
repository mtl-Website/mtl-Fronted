// Shared-element handoff: same textured hand asset, measured destination.
let overlay=null, motion=null;
export function cancelHandoff(){motion?.cancel();overlay?.remove();overlay=null;document.querySelector('#site')?.classList.remove('handoff');}
export async function handoff(host,site){
 const hand=site.querySelector('.home-hand');
 if(!hand||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 site.classList.add('handoff');
 const rect=hand.getBoundingClientRect();
 if(!rect.width||!rect.height){cancelHandoff();return;}
 const image=hand.cloneNode();image.removeAttribute('class');image.className='punch-handoff';image.alt='';
 overlay=image;document.body.append(image);
 const scale=Math.max(innerWidth/rect.width,innerHeight/rect.height)*6;
 const dx=innerWidth/2-(rect.left+rect.width/2),dy=innerHeight/2-(rect.top+rect.height/2);
 image.style.left=rect.left+'px';image.style.top=rect.top+'px';image.style.width=rect.width+'px';image.style.height=rect.height+'px';
 try{await Promise.race([image.decode(),new Promise(resolve=>setTimeout(resolve,120))]);}catch{}
 if(overlay!==image)return;
 motion=image.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'translate(0,0) scale(1)'}],{duration:650,easing:'cubic-bezier(.16,.75,.24,1)',fill:'both'});
 host.hidden=true;
 try{await motion.finished}catch{}
 if(overlay===image)cancelHandoff();
}
