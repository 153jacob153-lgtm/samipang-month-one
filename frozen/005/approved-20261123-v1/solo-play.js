(function(root){
'use strict';
// One introduction per saved game. Musical questions still replay on later rounds.
function wrap(host,game,lesson,onInstruction,saved=[]){
 if(lesson.params.reviewDeck||lesson.params.playfulVersion===1||!lesson.params.solo||['pitch','pulse','notename','symbolmatch','pianoparts'].includes(lesson.mode))return game;
 const demo=game.demo.bind(game),destroy=game.destroy.bind(game),snapshot=game.snapshot.bind(game);
 let alive=true,heardInstruction=saved.length>0&&saved.every(s=>s?.heardInstruction===true),pending=false,waitTimer=null,releaseWait=null;
 const controls=host.ownerDocument.createElement('div');controls.className='solo-explanation-controls';
 controls.innerHTML='<button class="small-button" data-explain>💬 다시 설명 듣기</button>';
 // Outside the game host so a new round can replace its content without losing this button.
 host.before(controls);const explainButton=controls.querySelector('[data-explain]');
 function lock(value){pending=value;host.inert=value;explainButton.disabled=value;if(value)host.setAttribute('aria-busy','true');else host.removeAttribute('aria-busy');}
 function captionWait(text){return new Promise(resolve=>{releaseWait=resolve;waitTimer=setTimeout(()=>{releaseWait=null;waitTimer=null;resolve();},Math.max(1800,Math.min(6000,String(text).length*90)));});}
 const block=e=>{if(pending){e.preventDefault();e.stopImmediatePropagation();return;}if(e.type==='click'&&e.target.closest?.('[data-demo]')){e.preventDefault();e.stopImmediatePropagation();game.demo();}};
 host.addEventListener('pointerdown',block,true);host.addEventListener('click',block,true);
 async function introduce(){if(!alive||pending)return;game.suspend?.();lock(true);const text=lesson.params.rule;onInstruction?.(text);
  const result=await root.SellaSoloGuide.say(text,root.SellaCurriculum.narrationFor(lesson));
  if(!alive)return;if(result==='cancelled'){lock(false);return;}
  if(result!=='ended')await captionWait(text);
  if(!alive)return;heardInstruction=true;lock(false);return demo();
 }
 game.demo=()=>{if(!alive||pending)return;if(heardInstruction)return demo();return introduce();};
 game.explain=()=>{if(!alive||pending)return;game.resetExplanation?.();return introduce();};
 explainButton.onclick=()=>game.explain();
 game.snapshot=()=>snapshot().map(s=>({...s,heardInstruction:heardInstruction&&(lesson.mode!=='form'||s.heardInstruction===true)}));
 game.destroy=()=>{alive=false;lock(false);clearTimeout(waitTimer);releaseWait?.();releaseWait=null;controls.remove();host.removeEventListener('pointerdown',block,true);host.removeEventListener('click',block,true);root.SellaSoloGuide.cancel();destroy();};
 return game;
}
// One question from each of today's three learned activities, with resumable progress.
function createReview(host,lesson,players,callbacks={},saved=[]){
 const C=root.SellaCurriculum,G=root.SellaGames,deck=lesson.params.reviewDeck;
 let index=Math.min(deck.length,saved[0]?.reviewIndex||0),child=null,alive=true,token=0,timer=null,transition=false,heard=!!saved[0]?.reviewHeard,phase='idle';
 let childSaved=saved[0]?.reviewChild||[],accepted=new Set();
 const state=players.map((p,i)=>({id:p.id,successes:Math.min(3,saved[i]?.successes||0)}));
 function notify(name,text){phase=name;host.dataset.playState=name;callbacks.onPhase?.(name,text);}
 function stars(){if(index<deck.length&&!host.querySelector('.mixed-review-progress')){const b=host.ownerDocument.createElement('p');b.className='mixed-review-progress';b.textContent=`오늘 배운 세 가지 · ${index+1} / 3 · ${C.MODES[deck[index].mode].name}`;host.prepend(b);}host.querySelectorAll('.round-stars').forEach((el,i)=>{el.setAttribute('aria-label',`완료 ${state[i].successes} / 3`);el.innerHTML=[0,1,2].map(n=>`<i class="${n<state[i].successes?'earned':''}">${n<state[i].successes?'★':'☆'}</i>`).join('');});}
 function snapshot(){return state.map(s=>({...s,events:[],reviewVersion:1,reviewIndex:transition?index+1:index,reviewHeard:heard,reviewChild:transition?[]:child?.snapshot?.()||childSaved}));}
 function mount(){
  child?.destroy();child=null;accepted=new Set();transition=false;
  if(index>=deck.length){notify('complete','세 가지 복습 끝! 모두 잘했어!');return;}
  host.innerHTML='';host.classList.remove('playful-game','adventure-game');
  const m=deck[index],slot=index;
  child=G.create(host,m,players,{
   onPhase(name,text){if(alive&&index===slot){stars();notify(name,text);}},onEvent(i,e){callbacks.onEvent?.(i,{...e,reviewIndex:index});},
   onSuccess(i,e){if(!alive||index!==slot||accepted.has(i))return;accepted.add(i);state[i].successes=Math.min(3,index+1);stars();Promise.resolve().then(()=>{if(alive&&index===slot)stars();});callbacks.onSuccess?.(i,{...e,successes:state[i].successes,round:index});
    if(accepted.size===players.length){transition=true;clearTimeout(timer);timer=setTimeout(()=>{if(!alive)return;child?.destroy();child=null;index++;childSaved=[];transition=false;if(index>=deck.length){stars();notify('complete','세 가지 복습 끝! 모두 잘했어!');callbacks.onGoal?.();}else{mount();demo();}},root.SellaGames.timingPolicy.feedback);}
    callbacks.onDraft?.(i,snapshot()[i]);
   },onDraft(){if(!transition)state.forEach((_,i)=>callbacks.onDraft?.(i,snapshot()[i]));}
  },childSaved.length?childSaved:players.map(()=>({heardInstruction:true,round:m.params.reviewQuestionIndex||0})));
  // The short review introduction is shared; each game still shows its own demonstration.
  childSaved=[];stars();
 }
 async function demo(){if(!alive||transition)return;if(index>=deck.length){notify('complete','세 가지 복습 끝! 모두 잘했어!');return;}const own=++token;
  if(!heard){host.inert=true;notify('demo',lesson.params.rule);const result=await root.SellaSoloGuide.say(lesson.params.rule,{...C.narrationFor(lesson),backend:'device-fallback'});if(!alive||own!==token)return;if(result==='cancelled'){host.inert=false;return;}if(result!=='ended')await new Promise(resolve=>{timer=setTimeout(resolve,2500);});if(!alive||own!==token)return;heard=true;host.inert=false;}
  child.demo();
 }
 function suspend(){token++;clearTimeout(timer);root.SellaSoloGuide.cancel();host.inert=false;if(transition){index++;childSaved=[];transition=false;mount();}else child?.suspend?.();}
 function destroy(){if(!alive)return;alive=false;token++;clearTimeout(timer);root.SellaSoloGuide.cancel();host.inert=false;child?.destroy();}
 mount();return{demo,explain(){heard=false;return demo();},suspend,destroy,snapshot,get state(){return state;},get ready(){return child?.ready||false;},get busy(){return transition||child?.busy||false;},get playState(){return phase;},get round(){return index;},get currentGame(){return child;}};
}
root.SellaSoloPlay={wrap,createReview};

})(window);
