const site=document.querySelector('#site');
const home=document.querySelector('#home');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let started=false;
function reveal(){
 if(started||!site.classList.contains('entering'))return;
 started=true;
 if(reduced.matches)return;
 const targets=home.querySelectorAll('.main-menu a,.home-statement p');
 let offset=0;
 for(const target of targets){
  const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){
   const fragment=document.createDocumentFragment();
   for(const ch of Array.from(node.textContent)){
    const span=document.createElement('span');span.className='type-char';span.textContent=ch;
    fragment.append(span);
    span.animate([{opacity:0},{opacity:1}],{duration:1,delay:offset,fill:'backwards'});
    offset+=ch===' '?12:34;
   }
   node.replaceWith(fragment);
  }
  offset+=100;
 }
}
new MutationObserver(reveal).observe(site,{attributes:true,attributeFilter:['class']});
reveal();
