const el = id => document.getElementById(id);
const video = document.querySelector('video');
const frame = document.querySelector('iframe');
function fullscreen() {
  if (!document.fullscreenElement && document.fullscreenEnabled) document.documentElement.requestFullscreen().catch(()=>{});
}
function menu() {
  video.pause();
  frame.removeAttribute('src');
  el('player').hidden = el('opening').hidden = true;
  el('menu').hidden = false;
}
function opening() {
  el('opening').hidden = false;
  el('menu').hidden = el('start').hidden = true;
  video.currentTime = 0;
  fullscreen();
  video.play().catch(()=>{el('start').hidden=false;});
}
el('start').onclick = opening;
el('replay').onclick = opening;
el('skip').onclick = () => { fullscreen(); menu(); };
video.onended = menu;
el('home').onclick = menu;
el('menu').addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(!link)return;
  event.preventDefault();
  fullscreen();
  el('menu').hidden=true;
  el('player').hidden=false;
  frame.src=link.href;
});
let observer;
function fit(){
  if(el('player').hidden)return;
  const doc=frame.contentDocument;
  if(!doc?.body)return;
  const movie=!!doc.querySelector('video');
  const width=movie?innerWidth:Math.min(1060,Math.max(620,innerWidth));
  const height=movie?innerHeight:Math.min(850,Math.max(560,innerHeight));
  frame.style.width=width+'px';
  frame.style.height=height+'px';
  const contentHeight=Math.max(height,doc.body.scrollHeight,doc.querySelector('main')?.scrollHeight||0);
  // Keep layout viewport stable while fitting scenes whose controls extend below it.
  const scale=Math.min(innerWidth/width,innerHeight/contentHeight);
  frame.style.transform='translate(-50%, -50%) scale('+scale+')';
  if(!movie && doc.documentElement.style.getPropertyValue('--scene-height')!==height+'px')
    doc.documentElement.style.setProperty('--scene-height',height+'px');
  if(!movie)frame.style.height=contentHeight+'px';
}
frame.addEventListener('load',()=>{
  observer?.disconnect();
  if(el('player').hidden)return;
  const doc=frame.contentDocument;
  if(doc?.querySelector('#menu')){menu();return;}
  if(!doc?.body)return;
  const style=doc.createElement('style');
  style.textContent='html,body{overflow:hidden!important;overscroll-behavior:none} #record,#restart{display:none!important} body:has(#lessonWork),body:has(#world),#lessonWork,#world{min-height:var(--scene-height,560px)!important}';
  doc.head.append(style);
  fit();
  observer=new ResizeObserver(()=>requestAnimationFrame(fit));
  const scene=doc.querySelector('main');
  if(scene){observer.observe(scene);for(const section of scene.querySelectorAll('section'))observer.observe(section);}
});
window.addEventListener('resize',fit);
if(new URLSearchParams(location.search).get('view')==='lessons')menu();else opening();
