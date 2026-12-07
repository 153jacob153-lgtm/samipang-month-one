/* Art is a companion to the playable controls, never a source of an unheard answer. */
(function(root){
'use strict';
const C=root.SellaCurriculum,G=root.SellaGames;
const base='/samipang-month-one/frozen/005/approved-20261123-v1/assets/adventure/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={sami:'삼이',ilo:'일오',sella:'셀라'};
const {worlds,poses}=C.adventureArt;
const prompts={pitch:'소리를 듣고 골라요',pulse:'준비, 그리고 톡!',rest:'소리는 톡 · 쉼은 기다려요',keyboard:'검은건반을 살펴봐요',compose:'내 소리를 담아 봐요',echo:'소리 순서를 기억해요',duration:'소리가 이어지는 만큼 꾹',read:'왼쪽부터 차례차례',ensemble:'삼이와 함께 맞춰요',stage:'내 음악을 들려줘요',timbre:'어떤 소리일까요?',conductor:'신호를 보고 시작해요',tempo:'박 사이를 잘 들어요',dynamics:'소리의 크기를 들어요',contour:'처음과 끝을 들어요',rhythmecho:'듣고, 같은 간격으로 톡',form:'같은 음악이 또 나올까요?',dialogue:'세 음으로 대답해요',notename:'이름을 듣고 건반을 찾아요',symbolmatch:'그림과 뜻을 연결해요',pianoparts:'피아노 속을 살펴봐요'};
const status={idle:'함께 시작해요',demo:'친구를 보고 들어요',listen:'귀를 기울여요',question:'문제를 들어요',countin:'준비박을 기다려요',response:'이제 내 차례!',create:'내가 골라 만들어요',feedback:'한 걸음 더 왔어요',complete:'오늘도 멋진 발견!',greet:'반갑게 인사해요','stage-end':'연주를 마무리해요',hint:'친구와 다시 살펴봐요'};
function sprite(friend,pose=0,cls=''){
 friend=names[friend]?friend:'sami';pose=Math.max(0,Math.min(5,Number(pose)||0));
 return `<span class="adv-sprite ${esc(cls)}" data-character="${friend}" data-pose="${pose}" role="img" aria-label="${names[friend]}" style="background-image:url('${base}${friend}-adventure-atlas.webp');background-position:${pose%3*50}% ${Math.floor(pose/3)*100}%"></span>`;
}
function portrait(friend,pose=0,cls=''){
 friend=names[friend]?friend:'sami';pose=Math.max(0,Math.min(5,Number(pose)||0));
 return `<img class="mascot adv-portrait ${esc(cls)}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="${names[friend]}" width="180" height="180" style="background-image:url('${base}${friend}-adventure-atlas.webp');background-size:300% 200%;background-position:${pose%3*50}% ${Math.floor(pose/3)*100}%;background-repeat:no-repeat">`;
}
function artFor(lesson){const a=C.adventureFor?.(lesson,lesson.params?.adventure?.support?.level||1);if(!a)return null;const index=Math.max(0,C.adventureThemes[lesson.mode].scenes.findIndex(s=>s.id===a.sceneId)),world=worlds[lesson.mode][index],friend=a.characterRole.lead;return{...a,index,world,friend,pose:poses[friend][world]};}
function companionImage(node,friend,pose){
 if(!node||node.dataset.adventureImage)return;
 // Keep an img element: existing beat/pitch selectors and speech bubbles depend on its shape.
 node.dataset.adventureImage='true';node.dataset.character=friend;node.dataset.pose=String(pose);
 node.src=base+friend+'-adventure-atlas.webp';node.classList.add('adv-atlas-img');
 node.style.setProperty('--atlas-x',String(pose%3));node.style.setProperty('--atlas-y',String(Math.floor(pose/3)));
}
function original(id,cls=''){return `<img class="adv-original ${esc(cls)}" src="${base}${id}.webp" alt="" draggable="false">`;}
function leadArt(a){if(a.mode==='ensemble'&&a.index===0)return `<span class="adv-band">${original('ilo-guitar')}${original('sami-drum')}${original('sella-guitar')}</span>`;if(a.mode==='rhythmecho'&&a.index===0)return original('sami-drum','adv-drum-friend');return sprite(a.friend,a.pose);}
function sceneHTML(a){return `<div class="adv-story" data-adventure-story aria-label="${esc(a.sceneName)}"><div class="adv-guide">${leadArt(a)}<span class="adv-name">${names[a.friend]}</span></div><div class="adv-story-copy"><span class="adv-place">153SELLA · 삼이팡 · ${esc(a.sceneName)}</span><strong>${esc(a.mode==='keyboard'&&a.sceneId==='detective'?'반짝인 건반을 기억해요':prompts[a.mode])}</strong><span class="adv-phase" data-adventure-phase>함께 시작해요</span></div><div class="adv-discoveries" aria-hidden="true">${original('sami-welcome','adv-emotion')}<i>✦</i><i>✦</i><i>✦</i></div></div>`;}
function decorate(host,lesson,phase='idle'){
 const a=artFor(lesson);if(!a)return;
 host.classList.add('adventure-game');host.dataset.adventureScene=a.sceneId;host.dataset.adventureMode=a.mode;host.dataset.adventureVariant=String(a.index);host.dataset.adventureWorld=a.world;host.dataset.adventurePhase=phase;
 host.style.setProperty('--adventure-bg',`url('${base}${a.world}.webp')`);
 host.querySelectorAll('.player-lane').forEach(lane=>{
  const cg=lane.querySelector('.cg-scene');
  if(cg){
   cg.style.backgroundImage=`linear-gradient(#ffffff12,#ffffff25),url('${base}${a.world}.webp')`;
   cg.querySelectorAll('.cg-friend-ilo img').forEach(n=>companionImage(n,'ilo',poses.ilo[a.world]));
   cg.querySelectorAll('.cg-friend-sella img').forEach(n=>companionImage(n,'sella',poses.sella[a.world]));
   cg.querySelectorAll('.cg-sami,.cg-pulse-sami').forEach(n=>companionImage(n,'sami',a.pose));
   if(a.mode==='pulse'&&a.sceneId==='lantern'){const drummer=cg.querySelector('.cg-pulse-sami');if(drummer&&drummer.dataset.original!=='sami-drum'){drummer.src=base+'sami-drum.webp';drummer.classList.remove('adv-atlas-img');drummer.classList.add('adv-drum-original');drummer.dataset.original='sami-drum';}}
  }else if(!lane.querySelector('[data-adventure-story]')){
   const old=lane.querySelector('.listening-orbit');if(old)old.remove();
   const box=lane.ownerDocument.createElement('div');box.innerHTML=sceneHTML(a);const scene=box.firstElementChild;
   const stars=lane.querySelector('.round-stars');if(stars)stars.after(scene);else lane.prepend(scene);
  }
  lane.querySelectorAll('[data-adventure-phase]').forEach(el=>{const line=status[phase]||status.idle;if(el.textContent!==line)el.textContent=line;});
  const emotion=lane.querySelector('.adv-emotion');if(emotion){const id=lane.dataset.advReaction==='success'?'sami-star':['demo','listen','question'].includes(phase)?'sami-listen':'sami-welcome';if(emotion.dataset.emotion!==id){emotion.src=base+id+'.webp';emotion.dataset.emotion=id;}}
  const wins=lane.querySelectorAll('.round-stars .earned,.round-stars .filled').length;
  lane.querySelectorAll('.adv-discoveries i').forEach((el,i)=>el.classList.toggle('found',i<wins));
 });
 return a;
}
// Visual feedback is driven by judged outcomes, never by an unchecked answer/tap.
const effects={pitch:'stars',pulse:'stars',rest:'stars',keyboard:'notes',notename:'notes',compose:'notes',echo:'notes',read:'notes',stage:'notes',dialogue:'notes',duration:'petals',timbre:'rings',dynamics:'rings',tempo:'rings',contour:'rings',ensemble:'stars',conductor:'stars',rhythmecho:'stars',form:'stars',symbolmatch:'stars',pianoparts:'stars'};
function reactions(host,lesson){
 const pending=new Map();let alive=true;
 function clearLane(lane){const timer=pending.get(lane);if(timer!==undefined)clearTimeout(timer);pending.delete(lane);delete lane.dataset.advReaction;delete lane.dataset.advCelebration;lane.querySelectorAll('.adv-reward').forEach(el=>el.remove());}
 function clear(){pending.forEach((_,lane)=>clearLane(lane));host.querySelectorAll('[data-adv-reaction]').forEach(clearLane);}
 function show(index,kind,round=0){
  if(!alive)return;const lane=host.querySelectorAll('.player-lane')[index];if(!lane)return;
  clearLane(lane);lane.dataset.advReaction=kind;lane.dataset.advCelebration=String(Number(round)%3);
  if(kind==='success'){
   const scene=lane.querySelector('.adv-story,.cg-scene');
   if(scene){const reward=host.ownerDocument.createElement('span'),family=effects[lesson.mode]||'stars';reward.className='adv-reward';reward.dataset.effect=family;reward.setAttribute('aria-hidden','true');
    const symbols=family==='notes'?['♪','♫','♪']:family==='petals'?['✿','❀','✿']:family==='rings'?['○','◌','○']:['✦','★','✧'];
    reward.innerHTML=Array.from({length:15},(_,i)=>`<i style="--dx:${Math.round(Math.cos(i*Math.PI*2/15)*(i%2?150:95))}px;--dy:${Math.round(Math.sin(i*Math.PI*2/15)*80-22)}px;--spin:${i%2?35:-35}deg;--ink:${['#e69b24','#e8799c','#57a99a'][i%3]}">${symbols[i%3]}</i>`).join('');reward.insertAdjacentHTML('beforeend','<b class="adv-reward-halo"></b>');scene.append(reward);
   }
  }
  pending.set(lane,setTimeout(()=>{clearLane(lane);decorate(host,lesson,host.dataset.adventurePhase||'idle');},kind==='success'?2000:850));
 }
 return{show,clear,destroy(){alive=false;clear();}};
}
root.SellaAdventureArt={sprite,portrait,artFor,decorate,worlds};
if(!G)return;
const create=G.create;
G.create=function(host,lesson,players,callbacks={},saved=[]){
 let phase='idle',active=true,game;const motion=reactions(host,lesson);
 const refresh=()=>{if(active)decorate(host,lesson,phase);};
 const wrapped={...callbacks,
  onPhase(name,...args){if(name!==phase&&!['feedback','complete','stage-end'].includes(name))motion.clear();phase=name;refresh();return callbacks.onPhase?.(name,...args);},
  onSuccess(i,e,...args){refresh();motion.show(i,'success',e?.successes??e?.round??0);refresh();return callbacks.onSuccess?.(i,e,...args);},
  onEvent(i,e,...args){refresh();if(e?.type==='retry'||e?.type==='rhythm-result'&&e.success===false)motion.show(i,'encourage');return callbacks.onEvent?.(i,e,...args);}
 };
 game=create(host,lesson,players,wrapped,saved);refresh();
 // A round may rebuild its lane without announcing a new phase.
 // Decoration may change descendants too. Do not observe our own changes,
 // or an idle live engine can keep scheduling observer microtasks forever.
 const observer=root.MutationObserver?new root.MutationObserver(()=>{observer.disconnect();try{refresh();}finally{if(active)observer.observe(host,{childList:true,subtree:true});}}):null;observer?.observe(host,{childList:true,subtree:true});
 for(const method of ['demo','explain','suspend']){const original=game[method];if(original)game[method]=function(...args){motion.clear();return original.apply(game,args);};}
 const destroy=game.destroy;game.destroy=function(...args){active=false;observer?.disconnect();motion.destroy();return destroy?.apply(game,args);};
 return game;
};
})(typeof window!=='undefined'?window:globalThis);
