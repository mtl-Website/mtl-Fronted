import {contours} from './vector-data.js';
const NS='http://www.w3.org/2000/svg';
function resample(p){const lengths=p.map((a,i)=>Math.hypot(a[0]-p[(i+1)%p.length][0],a[1]-p[(i+1)%p.length][1]));const total=lengths.reduce((a,b)=>a+b,0);let j=0,s=0;return Array.from({length:32},(_,i)=>{const d=total*i/32;while(j<p.length-1&&s+lengths[j]<d){s+=lengths[j++]}const u=lengths[j]?(d-s)/lengths[j]:0,a=p[j],b=p[(j+1)%p.length];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]})}
const shapes=Object.fromEntries(Object.entries(contours).map(([k,v])=>[k,v.split(';').map(s=>{const n=s.split(',').map(Number);return resample(Array.from({length:n.length/2},(_,i)=>[n[2*i],n[2*i+1]]))})]));
const zero=Array.from({length:32},()=>[0,0]);
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function curve(p){return 'M'+p[0].join(' ')+p.map((a,i)=>{const prev=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],next=p[(i+2)%p.length];return 'C'+[a[0]+(b[0]-prev[0])/6,a[1]+(b[1]-prev[1])/6,b[0]-(next[0]-a[0])/6,b[1]-(next[1]-a[1])/6,...b].map(v=>v.toFixed(2)).join(' ')}).join('')+'Z'}
function align(a,b){if(a===zero||b===zero)return b;let best=b,cost=Infinity;for(let j=0;j<32;j++){const q=b.map((_,i)=>b[(i+j)%32]);const d=q.reduce((s,p,i)=>s+(p[0]-a[i][0])**2+(p[1]-a[i][1])**2,0);if(d<cost){cost=d;best=q}}return best}
function pair(a,b){return Array.from({length:2},(_,i)=>{const p=shapes[a]?.[i]||zero,q=shapes[b]?.[i]||zero;return [p,align(p,q)]})}
function draw(pairs,t){return pairs.map(([a,b])=>curve(a.map((p,i)=>[p[0]+(b[i][0]-p[0])*t,p[1]+(b[i][1]-p[1])*t]))).join('')}
const words=['mle','wbs','eti','slm','bwe','ist','mwb','els','tbi','wme','slt','bim','ewl','tse','mib','lws','bet','ism','wlt','seb','mil','twe','bls','wim','mtl'];
const fist='M-42 24 Q-55 5 -46 -19 Q-40 -33 -25 -28 Q-12 -39 0 -29 Q15 -40 28 -28 Q47 -32 48 -8 L43 25 Q35 48 0 48 Q-30 48 -42 24Z';
export function runIntro(host,finish){
const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-960 -540 1920 1080');svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.classList.add('motion-svg');svg.setAttribute('aria-hidden','true');host.replaceChildren(svg);
const g=document.createElementNS(NS,'g');svg.append(g);const paths=Array.from({length:7},()=>{const p=document.createElementNS(NS,'path');p.setAttribute('fill','currentColor');g.append(p);return p});
const transitions=words.slice(0,-1).map((w,i)=>Array.from(w,(c,j)=>pair(c,words[i+1][j])));const web=Array.from('website',(c,i)=>pair(({0:'m',3:'t',6:'l'})[i]||'',c));const gather=Array.from('website',(c,i)=>pair(c,i===3?'hand':''));
const heldM=Array.from('mtl',c=>pair(c,c)),heldWeb=Array.from('website',c=>pair(c,c)),heldHand=draw(pair('hand','hand'),0);let frame;const start=performance.now();function tick(now){const t=(now-start)/1000;g.removeAttribute('transform');for(const p of paths){p.removeAttribute('d');p.removeAttribute('transform')}
function letters(pairs,u,from,to){pairs.forEach((p,i)=>{paths[i].setAttribute('d',draw(p,u));paths[i].setAttribute('transform','translate('+((from[i]||0)*(1-u)+(to[i]||0)*u)+' 0)')})}
const three=[-112,0,112],seven=[-330,-220,-110,0,110,220,330];
if(t<2){const n=t*12,k=Math.min(23,Math.floor(n));letters(transitions[k],ease(n-k),three,three)}
else if(t<2.8)letters(heldM,0,three,three);
else if(t<3.7)letters(web,ease((t-2.8)/.9),[-112,-112,0,0,0,112,112],seven);
else if(t<4.9)letters(heldWeb,0,seven,seven);
else if(t<5.35)letters(gather,ease((t-4.9)/.45),seven,[]);
else if(t<7){paths[0].setAttribute('d',heldHand);g.setAttribute('transform','rotate('+18*Math.sin((t-5.35)*Math.PI*2.4)+')')}
else{paths[0].setAttribute('d',fist);const z=.95+65*ease((t-7.5)/.65);g.setAttribute('transform','scale('+z+')')}
if(t>=8.15){host.classList.add('covered');finish();return}frame=requestAnimationFrame(safeTick)}function safeTick(now){try{tick(now)}catch(error){console.error('MTL intro:',error);finish()}}frame=requestAnimationFrame(safeTick);return()=>cancelAnimationFrame(frame)}
