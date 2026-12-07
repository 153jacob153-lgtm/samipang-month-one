/* Original-pixel 2D puppets. No invented limbs or phoneme/lip-sync claims. */
(function(root){
'use strict';
let serial=0;const images=new Map();
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),round=n=>Math.round(n*1000)/1000;
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const hd=src=>root.SellaComicHD?.assets[src]?.src||src;
function geometry(src){
 const r=root.SellaComicRigs?.get(src),safe=r?.eyes?.status==='paired-iris';
 if(!safe)return {safe:false};
 const eyes=r.eyes,top=Math.min(eyes.left.irisBounds[1],eyes.right.irisBounds[1])*1000-18,bottom=Math.max(eyes.left.irisBounds[3],eyes.right.irisBounds[3])*1000+12;
 const eyeRects=['left','right'].map(key=>{const [x1,y1,x2,y2]=eyes[key].irisBounds;return {x:x1*1000-18,w:(x2-x1)*1000+36,top:y1*1000-12,bottom:y2*1000+7,pad:14};});
 return {safe:true,top,bottom,eyeRects,cut:r.headCandidate.pivot[1]*1000,pivot:r.headCandidate.pivot[0]*1000};
}
function markup(src,ch){
 const id='tc-rig-'+(++serial),g=geometry(src),url=hd(src),use=`<use href="#${id}"/>`;
 // Contiguous resampling bands close the original eyes without a transparent hole.
 const band=(part,y,h)=>`<svg data-rig="${part}" x="0" y="${y}" width="1000" height="${h}" viewBox="0 ${y} 1000 ${h}" preserveAspectRatio="none">${use}</svg>`;
 const eyePatches=g.safe?g.eyeRects.map((r,i)=>`<svg data-rig="eyePatch${i}" x="${r.x}" y="${r.top-r.pad}" width="${r.w}" height="${r.bottom-r.top+r.pad*2}" viewBox="${r.x} ${r.top-r.pad} ${r.w} ${r.bottom-r.top+r.pad*2}" overflow="hidden">${band('eyeTop'+i,r.top-r.pad,r.pad)}${band('eyeBand'+i,r.top,r.bottom-r.top)}${band('eyeBottom'+i,r.bottom,r.pad)}</svg>`).join(''):'';
 const body=g.safe?`${band('body',g.cut-12,1012-g.cut)}<g data-rig="head">${band('face',0,g.cut)}${eyePatches}</g>`:use;
 const burst=`<g data-rig="burst" opacity="0" aria-hidden="true">${['#f6b543','#ef97ab','#64b8bb','#ae91cc','#f6b543','#ef97ab'].map((color,i)=>{const x=240+i*105,y=810-(i%3)*65;return `<path d="M${x} ${y-14}l5 9 10 2-7 7 1 10-9-5-9 5 1-10-7-7 10-2z" fill="${color}" stroke="white" stroke-width="3"/>`;}).join('')}</g>`;
 return `<div class="tc-front tc-puppet-view" data-source="${escape(src)}" data-hd="${escape(url)}" data-rig-safe="${g.safe}"><svg class="tc-puppet" viewBox="0 0 1000 1000" role="img" aria-label="${{ilo:'일오',sami:'삼이',sella:'셀라'}[ch]}"><defs><image id="${id}" href="${escape(url)}" width="1000" height="1000"/></defs>${burst}<g data-rig="figure">${body}</g></svg></div>`;
}
function poseAt({elapsed=0,actionElapsed=elapsed,index=0,action='listen',speaking=false,kind='question',reduced=false}){
 if(reduced)return {x:0,y:0,angle:0,head:0,nod:0,blink:1,jaw:0,burst:0,burstLift:0};
 const t=elapsed/1000,offset=index*.83,wave=Math.sin(t*2.1+offset),cycle=(elapsed+index*1370+2200)%5700;
 const blink=cycle<220?1-.9*Math.sin(Math.PI*cycle/220):1;
 let x=0,y=0,angle=0,head=wave*.65,nod=0;
 if(action==='enter') {const progress=clamp(actionElapsed/1400,0,1);x=(index===0?-95:index===2?95:0)*(1-progress)**2;y=-Math.abs(Math.sin(progress*Math.PI*3))*13*(1-progress);head+=Math.sin(progress*Math.PI*6)*1.2;}
 if(action==='wonder'||action==='peek'){head=-1.6+wave*.35;nod=Math.sin(t*1.3)*2;x=wave*5;}
 if(action==='explain'){head=wave*1.5;nod=Math.max(0,Math.sin(t*3.2))*5;}
 if(action==='nod'){head=wave*.9;nod=Math.max(0,Math.sin(t*3.8+offset))*9;}
 if(action==='prepare'||action==='follow'){head=1.3;x=wave*12;nod=-3;}
 if(action==='play'){const p=(actionElapsed%900)/900;y=-Math.sin(Math.PI*p)*48;head=Math.sin(p*Math.PI*2)*1.7;angle=Math.sin(p*Math.PI*2)*1.5;}
 if(action==='rest'){head=0;nod=0;return {x:0,y:0,angle:0,head,nod,blink,jaw:0,burst:0,burstLift:0};}
 if(action==='celebrate'){const p=clamp(actionElapsed/1100,0,1);y=-Math.sin(p*Math.PI)*75;angle=Math.sin(p*Math.PI*2)*3;head=-angle*.5;}
 if(action==='bow'){nod=Math.sin(clamp(actionElapsed/1400,0,1)*Math.PI)*12;head=-1.8;}
 if(action==='invite'){head=Math.sin(t*3+offset)*1.8;x=Math.sin(t*1.2+offset)*8;}
 // Only the current speaker articulates; listeners blink at different times.
 const jaw=speaking?(Math.sin(t*16+offset)+Math.sin(t*9))*.018:0;
 if(speaking){nod+=Math.sin(t*4.5)*2;head+=Math.sin(t*3)*.3;}
 const burstProgress=clamp(actionElapsed/(action==='play'?900:1100),0,1),burst=['play','celebrate'].includes(action)?Math.sin(Math.PI*burstProgress):0;
 return {x,y,angle,head:clamp(head,-2,2),nod,blink,jaw,burst,burstLift:burstProgress*105};
}
function bind(el,src,index){
 const g=geometry(src),svg=el.querySelector('.tc-puppet'),parts={};
 svg?.querySelectorAll('[data-rig]').forEach(n=>parts[n.getAttribute('data-rig')]=n);
 return {el,g,index,parts};
}
function render(r,opts){
 const p=poseAt({...opts,index:r.index}),f=r.parts.figure;if(!f)return;
 f.setAttribute('transform',`translate(${round(p.x)} ${round(p.y)}) rotate(${round(p.angle)} 500 900)`);
 r.parts.burst?.setAttribute('opacity',round(p.burst));r.parts.burst?.setAttribute('transform',`translate(0 ${round(-p.burstLift)})`);
 if(!r.g.safe)return;
 const {cut,pivot}=r.g;
 r.parts.head.setAttribute('transform',`translate(0 ${round(p.nod)}) rotate(${round(p.head)} ${round(pivot)} ${round(cut)})`);
 // A tiny lower-face stretch accompanies speech; this is not phoneme lip sync.
 r.parts.face.setAttribute('height',round(cut+Math.max(0,p.jaw)*25));
 r.g.eyeRects.forEach((e,i)=>{
  const closed=(e.bottom-e.top)*(1-p.blink),upper=e.pad+closed*.5,h=(e.bottom-e.top)*p.blink,eyeY=e.top+closed*.5;
  r.parts['eyePatch'+i].setAttribute('visibility',p.blink<.98?'visible':'hidden');
  r.parts['eyeTop'+i].setAttribute('height',round(upper));
  r.parts['eyeBand'+i].setAttribute('y',round(eyeY));r.parts['eyeBand'+i].setAttribute('height',round(h));
  r.parts['eyeBottom'+i].setAttribute('y',round(eyeY+h));r.parts['eyeBottom'+i].setAttribute('height',round(e.pad+closed*.5));
 });
}
function preload(src){
 const url=hd(src);if(images.has(url))return images.get(url);
 if(typeof root.Image!=='function')return Promise.resolve();
 const promise=new Promise((resolve,reject)=>{const image=new root.Image();image.onload=()=>{if(image.naturalWidth<1000&&root.SellaComicHD?.assets[src]){images.delete(url);reject(Error('HD image too small'));return;}Promise.resolve(image.decode?.()).then(resolve,()=>resolve());};image.onerror=()=>{images.delete(url);reject(Error('Image unavailable'));};image.src=url;});
 images.set(url,promise);return promise;
}
root.SellaComicPuppet={preload,markup,bind,render,poseAt,geometry,hd,revision:'puppet-20261031-r1'};
})(window);
