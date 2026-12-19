const NS='http://www.w3.org/2000/svg';
const hand='M-35 85 Q-70 45 -78 5 Q-85 -12 -70 -17 Q-58 -20 -42 4 L-42 -66 Q-42 -82 -28 -82 Q-15 -82 -15 -66 L-15 -95 Q-15 -110 0 -110 Q15 -110 15 -95 L15 -76 Q15 -91 29 -91 Q43 -91 43 -76 L43 -48 Q43 -62 57 -62 Q71 -62 71 -48 L71 25 Q71 62 38 85 Z';
const fist='M-65 48 Q-78 20 -75 -12 Q-75 -42 -50 -46 Q-35 -60 -15 -48 Q5 -65 23 -49 Q48 -60 62 -35 Q78 -15 70 25 Q65 60 35 75 L-35 75 Q-55 70 -65 48 Z';
export function runIntro(host,finish){
const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-960 -540 1920 1080');svg.setAttribute('aria-hidden','true');svg.classList.add('motion-svg');host.replaceChildren(svg);
const group=document.createElementNS(NS,'g');svg.append(group);
const label=document.createElementNS(NS,'text');label.setAttribute('text-anchor','middle');label.setAttribute('dominant-baseline','central');label.setAttribute('font-size','150');label.setAttribute('font-weight','900');group.append(label);
const path=document.createElementNS(NS,'path');path.setAttribute('fill','currentColor');group.append(path);
const states=['akx','bry','csz','dfn','egp','hqu','ivj','lwo','nse','vti','zab','qfc','rgh','jkd','opx','yuv','sbn','cwi','fqe','gmr','xlh','paz','nse','vti'];
const start=performance.now();let frame;const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function tick(now){const t=(now-start)/1000;let scale=1,angle=0;label.textContent='';path.removeAttribute('d');
if(t<2){const n=t*12;label.textContent=states[Math.min(23,Math.floor(n))];scale=1-.10*Math.sin(Math.PI*(n%1));}
else if(t<2.8){label.textContent='mtl';}
else if(t<4.9){label.textContent='website';scale=t>4.45?1-.85*ease((t-4.45)/.45):1;}
else if(t<6.9){path.setAttribute('d',hand);scale=.2+.8*ease((t-4.9)/.25);angle=18*Math.sin((t-4.9)*Math.PI*2.2)*ease((t-4.9)/.25);}
else{path.setAttribute('d',fist);scale=t<7.5?1-.12*ease((t-6.9)/.6):.88+30*ease((t-7.5)/.65);}
group.setAttribute('transform','rotate('+angle+') scale('+scale+')');
if(t>=8.15){finish();return;}frame=requestAnimationFrame(tick);}
frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
}
