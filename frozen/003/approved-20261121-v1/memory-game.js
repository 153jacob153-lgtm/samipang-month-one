/* Optional visual matching game. Its clock never changes the lesson's 10-minute deadline. */
(function(root){
'use strict';
const names={ilo:'일오',sami:'삼이',sella:'셀라'},friends=Object.keys(names);
const levels=[{pairs:3,cards:6,seconds:15,name:'초급'},{pairs:6,cards:12,seconds:20,name:'중급'},{pairs:12,cards:24,seconds:30,name:'고급'}];
const pool=friends.flatMap(friend=>Array.from({length:6},(_,pose)=>friend+'-'+pose));
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function deckFor(pairs){const poses=Object.fromEntries(friends.map(f=>[f,shuffle([0,1,2,3,4,5])]));const ids=Array.from({length:pairs},(_,i)=>friends[i%3]+'-'+poses[friends[i%3]][Math.floor(i/3)]);return shuffle(ids.flatMap(id=>[id,id]));}
function sprite(id){const [friend,poseText]=id.split('-'),pose=Number(poseText);return `<span class="memory-character" role="img" aria-label="${names[friend]} ${pose+1}번 그림" style="background-image:url('/samipang-month-one/frozen/003/approved-20261121-v1/assets/adventure/${friend}-adventure-atlas.webp');background-position:${pose%3*50}% ${Math.floor(pose/3)*100}%"></span>`;}
const brand='<span class="memory-brand-art"><img src="/samipang-month-one/frozen/003/approved-20261121-v1/assets/brand/153sella-logo-current.png" alt="" draggable="false"></span>';
let assetPromise;
function loadArt(){if(typeof root.Image!=='function')return Promise.resolve();if(!assetPromise)assetPromise=Promise.all([...friends.map(f=>'/samipang-month-one/frozen/003/approved-20261121-v1/assets/adventure/'+f+'-adventure-atlas.webp'),'/samipang-month-one/frozen/003/approved-20261121-v1/assets/brand/153sella-logo-current.png'].map(src=>new Promise((resolve,reject)=>{const image=new root.Image(),timeout=setTimeout(()=>reject(Error('image timeout')),10000);image.onload=()=>{clearTimeout(timeout);resolve();};image.onerror=()=>{clearTimeout(timeout);reject(Error('image unavailable'));};image.src=src;}))).catch(error=>{assetPromise=null;throw error;});return assetPromise;}
function validDraft(s){if(!s||!levels.some(l=>l.cards===s.deck?.length)||!s.deck.every(id=>pool.includes(id)))return false;const counts=new Map();s.deck.forEach(id=>counts.set(id,(counts.get(id)||0)+1));return [...counts.values()].every(n=>n===2)&&['reveal','cover','playing','won','timeout'].includes(s.phase)&&Number.isFinite(s.deadlineAt)&&Number.isFinite(s.revealAt)&&Number.isFinite(s.hideAt);}
// Recorded cues share mute and cancellation through a private audio channel.
function create(host,lesson,players=[{}],callbacks={},saved=[]){
 let level=levels.find(l=>l.pairs===lesson.params?.pairs)||levels[0],{pairs,seconds}=level;
 const prior=saved[0];let alive=true,timer=null,loaded=false,loading=false;
 let s=validDraft(prior)?{...prior,deck:[...prior.deck],matched:(prior.matched||[]).filter(id=>prior.deck.includes(id)),selected:(prior.selected||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<prior.deck.length).slice(0,2)}:null;
 if(s){level=levels.find(l=>l.cards===s.deck.length);({pairs,seconds}=level);}
 const audio=root.SellaAudio,channel='memory-effects';
 const sound=kind=>{if(!alive)return;if(kind!=='flip')audio?.stop(channel);audio?.effect(kind,{channel});};
 const notifyLevel=()=>callbacks.onLevelChange?.({pairs,recoveryRequired:!!s?.recoveryRequired,nextPairs:s?.nextPairs||pairs,item:s?.item||0});
 const event=(type,extra={})=>callbacks.onEvent?.(0,{type,mode:'memory',...extra});
 const persist=()=>callbacks.onDraft?.(0,snapshot()[0]);
 const clock=()=>s?Math.max(0,Math.min(seconds,Math.ceil((s.deadlineAt-(s.peekUntil>Date.now()?s.peekUntil:Date.now()))/1000))):seconds;
 function snapshot(){return players.map(()=>s?JSON.parse(JSON.stringify({...s,successes:s.phase==='won'?3:0,heardInstruction:true})):{});}
 function layout(){
  host.innerHTML=`<section class="memory-game" aria-label="친구 카드 뒤집기"><header class="memory-top"><div><span class="memory-eyebrow">일오 · 삼이 · 셀라</span><h2>${level.name} · 같은 친구 찾기</h2></div><div class="memory-timer" role="timer" aria-label="남은 카드 놀이 시간"><b data-memory-clock>${seconds}</b><span>초</span></div></header><p class="memory-instruction" data-memory-line role="status" aria-live="polite">카드가 열리면 그림과 자리를 기억해요.</p><div class="memory-progress"><span data-memory-progress>0 / ${pairs}쌍</span><button class="memory-peek" data-memory-peek hidden>✨ 전체 다시 보기 · 1개</button><span data-memory-hint>같은 옷 · 같은 표정끼리!</span></div><div class="memory-grid" data-memory-grid></div><div class="memory-result" data-memory-result hidden><strong data-memory-result-title></strong><p data-memory-result-line></p><button class="primary-button" data-memory-again>↻ 한 판 더!</button></div></section>`;
  host.querySelector('[data-memory-again]').onclick=()=>restart();host.querySelector('[data-memory-peek]').onclick=peek;
 }
 function drawDeck(){const grid=host.querySelector('[data-memory-grid]');grid.dataset.cards=String(s.deck.length);grid.innerHTML=s.deck.map((id,i)=>`<button class="memory-card" data-memory-card="${i}" aria-label="${i+1}번 카드, 뒤집기"><span class="memory-flipper"><span class="memory-back" aria-hidden="true">${brand}<span>153셀라음악학원</span></span><span class="memory-front" aria-hidden="true">${sprite(id)}<span class="memory-match-mark">✓</span></span></span></button>`).join('');grid.querySelectorAll('[data-memory-card]').forEach(b=>b.onclick=()=>pick(Number(b.dataset.memoryCard)));}
 function update(){if(!alive||!s)return;host.dataset.memoryPhase=s.phase;
  const lines={reveal:'잘 봐! 친구들의 그림과 자리를 기억해요.',cover:'카드를 가릴게요. 준비!',playing:s.peekUntil>Date.now()?'✨ 한 번 더 기억해요!':s.selected.length===2?'다른 그림이네! 다시 찾아보자.':`같은 그림 두 장을 톡! ${seconds}초 안에 모두 찾아요.`,won:'모두 찾았어! 정말 잘했어!',timeout:'시간이 다 됐어! 다시 만나 볼까?'};
  host.querySelector('[data-memory-line]').textContent=lines[s.phase];host.querySelector('[data-memory-clock]').textContent=['reveal','cover'].includes(s.phase)?String(seconds):String(clock());
  host.querySelector('[data-memory-progress]').textContent=`${s.matched.length} / ${s.deck.length/2}쌍`;
  const peekButton=host.querySelector('[data-memory-peek]');peekButton.hidden=pairs!==12;peekButton.disabled=s.phase!=='playing'||!s.item||s.selected.length>0||s.peekUntil>Date.now();peekButton.textContent=s.peekUntil>Date.now()?'✨ 그림을 기억해요!':`✨ 전체 다시 보기 · ${s.item||0}개`;host.querySelector('[data-memory-hint]').hidden=pairs===12;
  const opened=Math.floor((Date.now()-s.revealAt)/90)+1;
  host.querySelectorAll('[data-memory-card]').forEach((b,i)=>{const matched=s.matched.includes(s.deck[i]),shown=s.peekUntil-Date.now()>250||matched||s.phase==='won'||s.phase==='timeout'||s.phase==='reveal'&&s.order.indexOf(i)<opened||s.phase==='playing'&&s.selected.includes(i);b.classList.toggle('is-open',shown);b.classList.toggle('is-matched',matched);b.classList.toggle('is-mismatch',s.phase==='playing'&&s.selected.length===2&&s.selected.includes(i)&&!matched);b.disabled=s.peekUntil>Date.now()||s.phase!=='playing'||matched||s.selected.includes(i)||s.selected.length===2;b.setAttribute('aria-label',`${i+1}번 카드, ${matched?'짝 찾음':shown?names[s.deck[i].split('-')[0]]+' 그림':'뒤집기'}`);b.querySelector('.memory-front').setAttribute('aria-hidden',String(!shown));});
  const ended=['won','timeout'].includes(s.phase),result=host.querySelector('[data-memory-result]');result.hidden=!ended;
  if(ended){host.querySelector('[data-memory-result-title]').textContent=s.phase==='won'?'★ 모두 찾았어! 성공!':'이번에는 '+s.matched.length+'쌍을 찾았어!';host.querySelector('[data-memory-result-line]').textContent=s.phase==='won'?'일오, 삼이, 셀라가 함께 기뻐해요.':'괜찮아. 그림을 다시 보고 한 판 더 해 보자!';if(s.recoveryRequired)host.querySelector('[data-memory-result-line]').textContent='중급에서 다시 연습하자! 성공하면 다시 보기 아이템을 받아요.';if(s.phase==='won'&&pairs===6)host.querySelector('[data-memory-result-line]').textContent='✨ 전체 다시 보기 1개 획득! 고급에서 눌러 써 보자.';host.querySelector('[data-memory-again]').textContent=s.nextPairs===6&&pairs===12?'→ 중급 다시 도전':s.nextPairs===12&&pairs===6?'✨ 아이템 받고 고급 도전':'↻ 한 판 더!';}
 }
 function finish(phase){if(!alive||['won','timeout'].includes(s.phase))return;s.phase=phase;s.selected=[];s.peekUntil=0;if(phase==='timeout'&&pairs===12){s.recoveryRequired=true;s.item=0;s.nextPairs=6;}else if(phase==='won'&&pairs===6){s.recoveryRequired=false;s.item=1;s.nextPairs=12;}else s.nextPairs=pairs;sound(phase);notifyLevel();clearInterval(timer);timer=null;update();event(phase,{pairs:s.matched.length});persist();if(phase==='won')callbacks.onGoal?.();}
 function advance(){if(!alive||!s)return;const now=Date.now();if(['won','timeout'].includes(s.phase))return;
  if(now>=s.deadlineAt){finish('timeout');return;}
  if(s.peekUntil&&now>=s.peekUntil){s.peekUntil=0;persist();}
  if(now>=s.hideAt+250&&['reveal','cover'].includes(s.phase)){s.phase='playing';persist();}
  else if(now>=s.hideAt&&s.phase==='reveal')s.phase='cover';
  if(s.selected.length===2&&now>=s.mismatchUntil){s.selected=[];s.mismatchUntil=0;persist();}update();
 }
 function pick(i){if(!alive||!s)return;advance();if(s.phase!=='playing'||s.peekUntil>Date.now()||s.selected.length>=2||s.selected.includes(i)||s.matched.includes(s.deck[i]))return;
  s.selected.push(i);s.attempts++;event('flip');sound('flip');
  if(s.selected.length===2){const [a,b]=s.selected;if(s.deck[a]===s.deck[b]){s.matched.push(s.deck[a]);s.selected=[];event('match',{pairs:s.matched.length});sound('match');if(s.matched.length===s.deck.length/2){finish('won');return;}}else{s.mismatchUntil=Date.now()+850;sound('mismatch');event('mismatch');}}
  update();persist();
 }
 function peek(){if(!alive||!s)return;advance();if(s.phase!=='playing'||pairs!==12||!s.item||s.selected.length||s.peekUntil>Date.now())return;s.item=0;s.peekStartedAt=Date.now();s.peekUntil=Date.now()+2250;s.deadlineAt+=2250;sound('item');event('peek');update();persist();}
 function restart(){if(!alive)return;if(s)advance();audio?.unlock();const target=s?.nextPairs||(s?.recoveryRequired?6:pairs);level=levels.find(l=>l.pairs===target)||level;({pairs,seconds}=level);layout();start(true);}
 function selectLevel(value){if(!alive)return;if(s)advance();audio?.unlock();if(s?.recoveryRequired){notifyLevel();return false;}const next=levels.find(l=>l.pairs===value);if(!next)return false;clearInterval(timer);audio?.stop(channel);const item=s?.item||0;level=next;({pairs,seconds}=level);s=null;layout();start(true,item);return true;}
 function start(fresh=false,itemOverride){if(!alive||loading)return;if(!audio.ready&&!audio.muted){loading=true;host.querySelector('[data-memory-line]').textContent='친구들의 소리를 준비하고 있어요.';return audio.unlock().then(ok=>{loading=false;if(!alive)return;if(ok)return start(fresh,itemOverride);host.querySelector('[data-memory-line]').textContent='소리를 불러오지 못했어요. 시작을 다시 눌러 주세요.';});}if(!loaded){loading=true;host.querySelector('[data-memory-line]').textContent='친구 카드를 준비하고 있어요.';return root.SellaMemoryGame.preload().then(()=>{loading=false;loaded=true;if(alive)start(fresh,itemOverride);}).catch(()=>{loading=false;if(!alive)return;host.querySelector('[data-memory-line]').textContent='그림을 불러오지 못했어요. 다시 시작을 눌러 주세요.';host.querySelector('[data-memory-result]').hidden=false;host.querySelector('[data-memory-result-title]').textContent='그림을 다시 불러올까요?';});}clearInterval(timer);if(fresh||!s){const now=Date.now(),deck=deckFor(pairs),hideAt=now+deck.length*90+3500;const item=itemOverride??s?.item??0,recoveryRequired=!!s?.recoveryRequired;s={item,recoveryRequired,peekUntil:0,deck,order:shuffle(deck.map((_,i)=>i)),matched:[],selected:[],attempts:0,mismatchUntil:0,phase:'reveal',revealAt:now,hideAt,deadlineAt:hideAt+250+seconds*1000};sound('start');notifyLevel();}
  // A saved shuffle is kept when resuming; hiding the app does not grant a fresh time budget.
  if(!Array.isArray(s.order)||new Set(s.order).size!==s.deck.length)s.order=s.deck.map((_,i)=>i);
  drawDeck();advance();update();if(!['won','timeout'].includes(s.phase))timer=setInterval(advance,100);persist();
 }
 layout();notifyLevel();
 const idleGrid=host.querySelector('[data-memory-grid]');idleGrid.dataset.cards=String(pairs*2);idleGrid.innerHTML=Array.from({length:pairs*2},()=>`<button class="memory-card" disabled aria-label="시작을 기다리는 카드"><span class="memory-flipper"><span class="memory-back">${brand}<span>153셀라음악학원</span></span></span></button>`).join('');
 return{demo:()=>start(),restart,selectLevel,destroy(){alive=false;clearInterval(timer);audio?.stop(channel);host.querySelectorAll('button').forEach(b=>b.disabled=true);},snapshot,get ready(){return alive&&s?.phase==='playing'&&!(s.peekUntil>Date.now())&&s.selected.length<2;},get playState(){return s?.phase||'idle';},get state(){return snapshot();}};
}
function menuArt(){return `<span class="bonus-memory-art" aria-hidden="true"><span class="bonus-memory-mini bonus-memory-logo">${brand}</span><span class="bonus-memory-mini bonus-memory-friend">${sprite('sami-2')}</span><span class="bonus-memory-spark">✦</span></span>`;}
root.SellaMemoryGame={create,preload:loadArt,levels,menuArt};
})(typeof window!=='undefined'?window:globalThis);
