/* Visual presentation only. Work routes 2–160; frozen lesson 1 never imports this. */
(function(root){'use strict';
const world=document.getElementById('lessonWork'),host=document.getElementById('playArea');if(!world||!host)return;
let queued=false;
function refresh(){queued=false;if(!world.classList.contains('world-designed'))return;
 const activity=host.querySelector('.work-ending')?'ending':host.querySelector('.work-intro,.l2-demo')?'story':host.querySelector('.puzzle-pieces')?'puzzle':host.querySelector('.music-cards')?'cards':host.querySelector('.train')?'train':host.querySelector('[data-trace]')?'paint':host.querySelector('[data-finger]')?'delivery':host.querySelector('[data-repair-slot]')?'repair':host.querySelector('[data-first-color]')?'color':host.querySelector('[data-listen]')?'listen':host.querySelector('.lg-trace')?'trace':host.children.length?'learning':'welcome';
 world.dataset.activity=activity;
 // Reuse the verified vector music glyphs; system fonts omit musical rest characters.
 for(const b of host.querySelectorAll('[data-note],[data-rest],[data-car]')){if(b.querySelector('svg'))continue;const text=b.textContent.trim(),symbol=text.includes('𝄽')?'𝄽':text.includes('♩')?'♩':null;if(!symbol)continue;const label=text.replace(symbol,'').trim();b.innerHTML=root.SellaWorkLearning.art.glyph(symbol)+(label?'<span>'+label+'</span>':'');if(!b.hasAttribute('aria-label'))b.setAttribute('aria-label',symbol==='𝄽'?'한 박 쉼':'한 박 소리');}

 for(const b of host.querySelectorAll('[data-card]')){const state=b.textContent.trim()==='?'?'closed':'open';if(b.dataset.face!==state)b.dataset.face=state;}
}
new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(refresh);}}).observe(host,{childList:true,subtree:true,characterData:true});
root.SellaLessonWorld?.ready.then(()=>{world.classList.add('playroom-v2');refresh();});
})(window);
