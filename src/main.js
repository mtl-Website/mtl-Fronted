import rawFrames from './frames.js';
// Round polygon corners without changing contour topology or timing.
function smoothFrame(frame){
 return frame.replace(/M[^Z]+Z/g, contour=>{
  const p=Array.from(contour.matchAll(/[ML](-?\d+),(-?\d+)/g),m=>[+m[1],+m[2]]);
  if(p.length<8)return contour;
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t].map(v=>Math.round(v*10)/10).join(',');
  let d='M'+mix(p[p.length-1],p[0],.8);
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];d+='Q'+a.join(',')+' '+mix(a,b,.2)+'L'+mix(a,b,.8)}
  return d+'Z';
 });
}
const frames=rawFrames.map(smoothFrame);
const host=document.querySelector('#intro'),site=document.querySelector('#site'),path=document.querySelector('#motion');let raf,timer;function run(){cancelAnimationFrame(raf);clearTimeout(timer);host.hidden=false;host.classList.remove('done','covered');site.classList.remove('entering');site.inert=true;path.setAttribute('d',frames[0]);const start=performance.now();let last=-1;function tick(now){const i=Math.min(frames.length-1,Math.floor((now-start)*.06));if(i!==last){path.setAttribute('d',frames[i]);last=i}if(i>=frames.length-1){host.classList.add('covered');site.inert=false;site.classList.add('entering');host.classList.add('done');timer=setTimeout(()=>host.hidden=true,350);return}raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)}document.querySelector('#replay').onclick=document.querySelector('#replay-top').onclick=()=>{window.scrollTo(0,0);run()};run();