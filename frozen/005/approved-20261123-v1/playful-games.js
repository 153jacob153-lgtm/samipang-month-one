/* Solo games with cancellable demonstrations, release-to-stop input and judged rewards. */
(function(root){
'use strict';const G=root.SellaGames,C=root.SellaCurriculum,A=root.SellaAudio,previous=G.create;
const instrumentNames={piano:'피아노',violin:'바이올린',bassdrum:'큰북',snare:'작은북',tambourine:'탬버린',triangle:'트라이앵글',castanets:'캐스터네츠',recorder:'리코더'};
const noteNames=['도','레','미','파','솔'],notes=[60,62,64,65,67];
const symbols=['♩','𝅗𝅥','𝅝','♪','𝄽','𝄾'],symbolNames=['4분음표','2분음표','온음표','8분음표','4분쉼표','8분쉼표'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const symbol=s=>s==='𝄢'?'<svg viewBox="0 0 100 120" class="music-symbol" role="img" aria-label="낮은음자리표"><path d="M18 42C18 10 72 12 68 51C65 78 46 95 17 104C48 87 55 65 54 43C53 25 29 22 24 38C45 27 48 59 29 59C20 59 15 51 18 42Z" fill="currentColor"/><circle cx="84" cy="31" r="7"/><circle cx="84" cy="58" r="7"/></svg>':G.musicSymbol(s);
const sprite=(friend='sami',pose=0)=>root.SellaAdventureArt.sprite(friend,pose,'pg-character');
function atlas(name,col,row,cols,rows,label,cls=''){return `<span class="pg-atlas ${cls}" role="img" aria-label="${label}" style="--atlas-url:url('/samipang-month-one/frozen/005/approved-20261123-v1/assets/playful/${name}.jpg');--atlas-cols:${cols};--atlas-rows:${rows};--atlas-x:${col/(cols-1)*100}%;--atlas-y:${rows===1?0:row/(rows-1)*100}%"></span>`;}
function makePlan(l){const p=l.params,mode=l.mode,stage=p.playfulStage||1;
 const order=shuffle([0,1,2]);return order.map((v,r)=>{
  if(mode==='dynamics')return{answer:r===2?(Math.random()<.5?'soft':'loud'):v%2?'loud':'soft',pair:(Math.max(0,[4,12,20].indexOf(l.id))*2+r)%5};
  if(mode==='timbre'){const options=shuffle(p.instrumentPool).slice(0,p.instrumentChoices||3);return{options,answer:options[Math.floor(Math.random()*options.length)]};}
  if(mode==='contour'){const answer=['up','same','down'][v],step=stage<3?1:1+(r%2),base=stage<3||step===2?0:Math.floor(Math.random()*2),seq=answer==='same'?[64,64,64]:[notes[base],notes[base+step],notes[base+step*2]];return{answer,sequence:answer==='down'?seq.reverse():seq};}
  if(mode==='duration')return{target:p.gaugeTargets[v]};
  if(mode==='tempo'){const answer=v%2?'fast':'slow',seq=answer==='slow'?(p.tempoStage===1?[60,60,60,60]:[60,62,64,65]):r%2?[60,64,67,72]:[60,64,60,64];return{answer,sequence:p.tempoStage===4?[60,62,64,65]:seq,bpm:p.tempos[answer==='slow'?0:1]};}
  if(mode==='form'){const a=shuffle(notes).slice(0,stage<3?2:3),same=v!==1,b=a.slice();if(!same)b[b.length-1]=notes[(notes.indexOf(b.at(-1))+1)%5];return{a,b,answer:same?'same':'different'};}
  if(mode==='notename')return{answer:(l.id+v+r*2)%5+1};
  if(mode==='symbolmatch'){const pool=stage===1?symbols.slice(0,3):symbols.slice(0,stage<3?4:6),answer=pool[(l.id+v)%pool.length];return{answer,options:shuffle([answer,...shuffle(pool.filter(x=>x!==answer)).slice(0,2)])};}
  if(mode==='pianoparts')return{answer:[1,2,4][v],food:(l.id+r)%3};
  if(mode==='dialogue')return{clef:(l.id+r)%2?'𝄞':'𝄢',angle:90+Math.floor(Math.random()*160)};
  if(mode==='conductor')return{signals:stage<3?[1,1,0,0]:shuffle([[1,0,1,0],[1,1,0,0],[0,1,1,0]])[0],road:(l.id+r)%4};
  return{hits:stage<3?[[0,1,2],[0,2,3],[0,1,3]][v]:[[0,1,2,3],[0,.5,2,3],[0,1,2,2.5]][v],follow:stage>=3};
 });
}
function create(host,lesson,players,callbacks={},saved=[]){
 const p=lesson.params,mode=lesson.mode,doc=host.ownerDocument,channel='playful-'+lesson.id,beatMs=mode==='rhythmecho'?750:mode==='duration'?(Math.max(...p.gaugeTargets)>=6?500:600):800;
 let errorStreak=0,idleReplay=null;const autoReplayed=new Set();
 let plan=saved[0]?.playfulPlan||makePlan(lesson),round=Math.min(2,Math.max(saved[0]?.round||0,saved[0]?.successes||0)),wins=Math.min(3,saved[0]?.successes||0),heard=!!saved[0]?.heardInstruction,alive=true,phaseName='idle',token=0,startAt=0,held=null,angle=0,lastRotation=0,tickId=null,media=null;
 const timers=new Set(),stops=new Set();const state=[{successes:wins,attempts:0,roundHelp:false,independentSuccesses:saved[0]?.independentSuccesses||0,aidedSuccesses:saved[0]?.aidedSuccesses||0}];
 const q=()=>plan[round],$=s=>host.querySelector(s),$$=s=>host.querySelectorAll(s);
 function later(fn,ms){const version=token;const id=setTimeout(()=>{timers.delete(id);if(alive&&version===token)fn();},Math.max(0,ms));timers.add(id);return id;}
 function cancel(){token++;$('.pg-start')?.remove();timers.forEach(clearTimeout);timers.clear();stops.forEach(stop=>stop());stops.clear();A.stop(channel);driveDown=false;driveFinished=true;media?.pause();media=null;held=null;root.SellaSoloGuide.cancel();}
 function phase(name,text){if(name!=='response'){clearTimeout(idleReplay);timers.delete(idleReplay);idleReplay=null;}if(name!=='response')$('.pg-start')?.remove();phaseName=name;host.dataset.playState=name;if(text){$('.game-status').textContent=text;$('.pg-caption').textContent=text;}$$('.pg-controls button').forEach(b=>b.disabled=name!=='response');callbacks.onPhase?.(name,text);}
 function status(text){$('.game-status').textContent=text;$('.pg-caption').textContent=text;}
 function event(type,extra={}){callbacks.onEvent?.(0,{type,mode,lesson:lesson.id,round,...extra});}
 function tone(n,ms=350,gain=.13,inst='piano'){const stop=A.tone(n,ms/1000,inst,{channel,gain});stops.add(stop);later(()=>stops.delete(stop),ms+100);return stop;}
 function tap(el,fn){if(!el)return;el.onpointerdown=e=>{e.preventDefault();if(phaseName==='response'&&Date.now()>=retryUntil)fn();};el.onclick=e=>{if(e.detail===0&&phaseName==='response'&&Date.now()>=retryUntil)fn();};}
 function hold(el,down,up){if(!el)return;
  el.onpointerdown=e=>{e.preventDefault();if(phaseName!=='response'||held!==null)return;held=e.pointerId;el.setPointerCapture?.(e.pointerId);down();};
  const release=e=>{if(held!==e.pointerId)return;held=null;up(e.type==='pointercancel'||e.cancelled===true);};
  el.onpointerup=release;el.onpointercancel=e=>release({...e,cancelled:true});el.onlostpointercapture=release;
  el.onkeydown=e=>{if([' ','Enter'].includes(e.key)&&!e.repeat&&phaseName==='response'&&held===null){e.preventDefault();held='key';down();}};
  el.onkeyup=e=>{if([' ','Enter'].includes(e.key)&&held==='key'){e.preventDefault();held=null;up(false);}};
  el.onblur=()=>{if(held!==null){held=null;up(true);}};
 }
 function burst(){const lane=$('.player-lane'),el=doc.createElement('span');el.className='pg-burst';el.dataset.style=['starburst','bubbles','flower'][round%3];el.setAttribute('aria-hidden','true');el.innerHTML='<b class="pg-reward-ring"></b>'+Array.from({length:18},(_,i)=>`<i style="--i:${i};--hue:${i*20};--angle:${i*20}deg">${[['✦','★','♪'],['○','♫','✧'],['✿','♪','❀']][round%3][i%3]}</i>`).join('');lane.append(el);lane.dataset.pgReward=String(round%3);later(()=>{el.remove();delete lane.dataset.pgReward;},1950);}
 function correct(text='맞았어! 멋지다!'){
  if(phaseName!=='response')return;wins++;state[0].successes=wins;state[0].attempts++;state[0][state[0].roundHelp?'aidedSuccesses':'independentSuccesses']++;phase('feedback',text);if(mode==='duration'){$('.pg-flower-garden').classList.add('blooming');$$('.pg-flower-garden span').forEach(el=>el.textContent='🌸');}$('.round-stars').innerHTML=[0,1,2].map(i=>`<i class="${i<wins?'earned':''}">${i<wins?'★':'☆'}</i>`).join('');burst();A.effect('success',{channel,delay:mode==='pianoparts'?.95:mode==='symbolmatch'?.55:.08});event('success',{successes:wins});
  callbacks.onSuccess?.(0,{successes:wins,round,support:state[0].roundHelp?'guided':'independent',kind:'answer',lesson:lesson.id});callbacks.onDraft?.(0,snapshot()[0]);if(wins===3)callbacks.onGoal?.();
  later(()=>{if(wins===3){phase('complete','별 세 개! 다음 놀이로 가 볼까?');return;}round++;errorStreak=0;state[0].roundHelp=false;render();phase('ready','다음 소리도 들어 보자!');later(demonstrate,700);},root.SellaGames.timingPolicy.feedback);
 }
 let retryUntil=0;
 function wrong(text='괜찮아! 다시 해 보자.'){retryUntil=Date.now()+root.SellaGames.timingPolicy.retry;state[0].attempts++;errorStreak++;A.effect(mode==='pianoparts'?'bark':'retry',{channel});event('retry');status(text);if(errorStreak>=2){state[0].roundHelp=true;event('visual-help');if(q().answer!==undefined){const hint=$('[data-choice="'+q().answer+'"]');hint?.classList.add('demo-point');later(()=>hint?.classList.remove('demo-point'),1000);}}$('.player-lane').classList.add('pg-retry');later(()=>$('.player-lane')?.classList.remove('pg-retry'),650);}
 function keyboard(active){if(mode==='notename'){
 const whites=[55,57,59,60,62,64,65,67,69,71,72],labels=['솔','라','시','도','레','미','파','솔','라','시','도'];
 return `<div class="pg-keys pg-wide-keys" aria-label="양옆 건반과 오른손 도 레 미 파 솔">${whites.map((n,i)=>`<span data-key="${n}" class="${n===active?'lit':''}"><b class="pg-key-name">${labels[i]}</b></span>`).join('')}${[1,2,4,5,7,8,9].map(x=>`<i class="pg-black-key" style="left:${x/11*100}%" aria-hidden="true"></i>`).join('')}</div>`;
 }return `<div class="pg-keys" aria-label="도 레 미 파 솔">${notes.map((n,i)=>`<span data-key="${n}" class="${n===active?'lit':''}"><b class="pg-key-name">${noteNames[i]}</b></span>`).join('')}${[20,40,80].map(x=>`<i class="pg-black-key" style="left:${x}%" aria-hidden="true"></i>`).join('')}</div>`;}
 function instrument(id){const index=Object.keys(instrumentNames).indexOf(id);return atlas('instruments',index%4,Math.floor(index/4),4,2,instrumentNames[id]);}
 function hand(){
  // Dorsal right hand: separated fingers, a short angled thumb and the middle finger longest.
  const tips=[[40,177,-42],[122,69,-7],[198,35,3],[276,66,13],[348,115,24]],colors=['#f68e9c','#efbb52','#65bfaa','#77bfe0','#b699e7'];
  return `<svg viewBox="0 -35 400 430" class="pg-hand" role="img" aria-label="손등이 보이는 오른손: 엄지 1, 검지 2, 중지 3, 약지 4, 새끼손가락 5"><defs><linearGradient id="pg-hand-skin" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ffe4ce"/><stop offset="1" stop-color="#f3be99"/></linearGradient></defs>
   <path class="pg-hand-outline" d="M140 350L137 297C110 278 97 262 82 245L22 201C4 183 12 162 29 155C46 149 61 164 73 178L105 213C110 216 115 214 113 203L100 79C97 58 107 45 121 44C136 43 144 55 146 74L158 169C158 174 165 173 165 166L174 35C176 16 187 8 200 10C215 12 221 24 220 42L216 166C216 172 224 173 225 166L255 64C259 47 270 40 281 45C293 50 296 63 292 79L275 190C273 199 282 201 286 191L323 110C331 90 345 85 358 92C372 99 376 113 367 133L325 239C314 267 297 288 278 303L276 350Z" fill="url(#pg-hand-skin)" stroke="#bf8668" stroke-width="3.5" stroke-linejoin="round"/>
   <g fill="none" stroke="#d39c7c" stroke-width="2.5" stroke-linecap="round"><path d="M112 231Q133 234 143 250M112 116L139 113M181 88L211 88M249 112L279 118M313 154L339 165M150 309Q211 321 267 311"/></g>
   ${tips.map(([x,y,rotation],i)=>`<g data-finger="${i+1}"><rect class="pg-fingernail" x="${x-(i===0?14:i===3?10:11)}" y="${y-12}" width="${i===0?28:i===3?20:22}" height="29" rx="9" transform="rotate(${rotation} ${x} ${y})" fill="#fff3e9" stroke="#d7a98d" stroke-width="1.7"/><g class="pg-finger-number"><circle cx="${x}" cy="${y-42}" r="20" fill="${colors[i]}" stroke="white" stroke-width="3"/><text x="${x}" y="${y-34}" text-anchor="middle" fill="#30344f" font-size="25" font-weight="900">${i+1}</text></g></g>`).join('')}
   <path d="M137 334Q209 345 279 334L279 365H137Z" fill="#bfe1db" stroke="#79b4aa" stroke-width="3"/><text x="207" y="357" text-anchor="middle" fill="#365a59" font-size="19" font-weight="800">오른손</text>
  </svg>`;
 }
 function choice(key,art,label){return `<button data-choice="${esc(key)}" class="pg-choice">${art}<b>${label}</b></button>`;}
 function content(){const a=q();
  if(mode==='dynamics'){const labels=[['작은북','큰북'],['승용차','트럭'],['자전거','오토바이'],['작은 비행기','큰 비행기'],['작게 웃는 어른','크게 웃는 아이']][a.pair];return `<div class="pg-controls pg-choices pg-dynamics">${['soft','loud'].map((key,i)=>choice(key,`<span class="pg-picture-stage">${atlas('dynamics',a.pair,i,5,2,labels[i],'pg-volume-'+key)}</span>`,(i?'큰 소리':'작은 소리')+`<small>${labels[i]}</small>`)).join('')}</div><p class="pg-footnote">그림은 소리 크기를 돕는 힌트예요. 귀로 듣고 골라요.</p>`;}
  if(mode==='tempo')return `<div class="pg-controls pg-choices pg-tempo">${choice('slow','<span class="tempo-animal" role="img" aria-label="거북이">🐢</span>','느릿느릿')}${choice('fast','<span class="tempo-animal" role="img" aria-label="토끼">🐇</span>','폴짝폴짝')}</div>`;
  if(mode==='timbre')return `<div class="pg-controls pg-choices pg-instruments">${a.options.map(k=>choice(k,instrument(k),instrumentNames[k])).join('')}</div>`;
  if(mode==='contour')return `${keyboard()}<div class="pg-controls pg-choices">${[['up','↗','올라가'],['same','→','같은 곳'],['down','↘','내려가']].map(([k,i,n])=>choice(k,`<span class="pg-path">${i}</span>`,n)).join('')}</div>`;
  if(mode==='duration')return `<div class="pg-flower-garden" aria-hidden="true">${[0,1,2,3,4].map(i=>`<span style="--flower:${i}">🌷</span>`).join('')}</div><div class="pg-gauge" role="meter" aria-label="소리 길이" aria-valuemin="0" aria-valuemax="8" aria-valuenow="0"><div class="pg-gauge-fill"></div>${Array.from({length:8},(_,i)=>`<span class="pg-gauge-step" style="--step:${i}">${i+1}</span>`).join('')}<div class="pg-target" style="--target:${a.target}">목표 ${a.target}</div></div><p class="pg-meter-note">1 · 2 · 3 · 4 │ 1 · 2 · 3 · 4 &nbsp; 두 마디까지</p><div class="pg-controls"><button class="pg-hold flower-pad">✿ 꾹 누르고 · 떼면 멈춰!</button></div>`;
  if(mode==='form')return `<div class="pg-chests"><div data-chest="0">🎁<b>첫 음악</b></div><div data-chest="1">🎁<b>둘째 음악</b></div></div><div class="pg-controls pg-choices">${choice('same','<span class="pg-path">＝</span>','같은 음악')}${choice('different','<span class="pg-path">≠</span>','다른 음악')}</div>`;
  if(mode==='dialogue')return `<div class="pg-clef-target">이 모양처럼! ${symbol(a.clef)}</div><div class="pg-clef-play"><div class="pg-disc"><div class="pg-rotor">${symbol(a.clef)}</div><span class="pg-upright">↑ 위</span></div><div class="pg-controls"><button class="pg-hold" data-stop>꾹!<br>멈춰</button></div></div>`;
  if(mode==='notename')return `<div class="pg-hand-stage on-keyboard">${keyboard()}${hand()}</div><div class="pg-controls pg-choices pg-finger-options">${[1,2,3,4,5].map(n=>choice(n,`<span>${n}</span>`,n+'번')).join('')}</div>`;
  if(mode==='symbolmatch')return `<h3 class="pg-question">${symbol(a.answer)} ${symbolNames[symbols.indexOf(a.answer)]}를 던져 보자!</h3><div class="pg-field"><div class="pg-thrower">${sprite(lesson.id%2?'ilo':'sella',2)}</div><div class="pg-fetch-dog">${sprite('sami',3)}</div><span class="pg-thrown"></span></div><div class="pg-controls pg-choices pg-basket">${a.options.map(s=>choice(s,symbol(s),symbolNames[symbols.indexOf(s)])).join('')}</div>`;
  if(mode==='pianoparts'){const food=foodIndex(),unit=foodUnit();return `<div class="pg-food-scene"><h3 class="pg-question">${symbol({1:'♩',2:'𝅗𝅥',4:'𝅝'}[a.answer])} 몇 ${unit}?</h3><div class="pg-food-table"><div class="pg-food-whole">${foodPicture(food)}${food===0?'<div class="pg-cut-lines quarters"></div>':''}</div><div class="pg-eater">${sprite('sami',0)}<span class="pg-tear">💧</span></div></div></div><p class="pg-meter-note">${food===0?'피자 한 조각':'핫도그·닭다리 한 개'} = 한 박 &nbsp; · &nbsp; 음표만큼 골라 줘!</p><div class="pg-controls pg-choices pg-portions">${[1,2,4].map(n=>choice(n,food===0?`<span class="pg-portion-art quarters" data-portion="${n}">${foodPicture(food)}</span><span class="pg-portion-pieces">${Array.from({length:4},(_,i)=>`<i class="${i<n?'filled':''}"></i>`).join('')}</span>`:foodGroup(food,n),n+unit)).join('')}</div>`;}
  if(mode==='conductor')return `<div class="pg-road" style="--car-scale:${p.carScale||1};background-position:${q().road%2*100}% ${Math.floor(q().road/2)*100}%"><div class="pg-signal"><i data-red></i><i data-green></i></div><div class="pg-stop-line"><b>정지선</b></div><div class="pg-police" hidden>👮<b>정지선 앞에서 멈춰요!</b></div><div class="pg-car"><div class="pg-passengers">${sprite('ilo',0)}${sprite('sami',0)}${sprite('sella',0)}</div><div class="pg-car-body">153 SELLA</div><i class="pg-wheel left"></i><i class="pg-wheel right"></i></div></div><div class="pg-drive-distance" role="meter" aria-label="정지선까지" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="pg-controls pg-drive-controls"><button class="pg-hold" data-drive>🟢 초록불에 꾹! 출발</button><button class="pg-hold" data-brake>🔴 멈춤!</button></div>`;

  return `<div class="pg-drummer"><img src="/samipang-month-one/frozen/005/approved-20261123-v1/assets/adventure/sami-drum.webp" alt="북을 치는 삼이"><span class="pg-drum-light">✦</span></div><div class="pg-four-beats">${[1,2,3,4].map(i=>`<span data-beat="${i-1}">${i}</span>`).join('')}</div><div class="pg-controls"><button class="pg-hold" data-rhythm>🥁 쿵!</button></div>`;
 }
 function foodPicture(food){return atlas('foods',food,0,3,1,['피자','한국식 핫도그','후라이드 닭다리'][food]);}
 function foodGroup(food,n){return `<span class="pg-food-count" data-count="${n}">${Array.from({length:n},()=>foodPicture(food)).join('')}</span>`;}
 function foodUnit(){return foodIndex()===0?'조각':'개';}
 function foodIndex(){const index=C.adventureThemes.pianoparts.scenes.findIndex(s=>s.id===p.scene);return index<0?q().food:index;}
 function render(){host.classList.add('playful-game');host.dataset.playfulMode=mode;const scene=C.adventureFor(lesson,p.supportLevel||1);host.dataset.adventureScene=scene.sceneId;host.dataset.adventureMode=mode;host.style.setProperty('--adventure-bg',"url('"+scene.backgroundFile+"')");
  host.innerHTML=`<div class="game-top"><span class="game-status" role="status">친구가 먼저 보여줄게!</span><div class="game-help-actions"><button class="small-button" data-demo>▶ 시범 다시 보기</button><button class="small-button" data-explain>다시 설명 듣기</button></div></div><div class="player-lanes"><section class="player-lane" data-lane="0"><div class="pg-status-row"><div class="round-stars">${[0,1,2].map(i=>`<i class="${i<wins?'earned':''}">${i<wins?'★':'☆'}</i>`).join('')}</div><div class="pg-start-slot" aria-live="polite"></div></div><div class="pg-guide" data-playful-story><div>${sprite(C.narrationFor(lesson).character,round%3)}</div><div><small>153SELLA · 삼이팡</small><h2>${C.MODES[mode].name}</h2><p class="pg-caption">${esc(p.rule)}</p></div></div>${content()}<p class="lane-feedback" aria-live="polite"></p></section></div>`;
  $('[data-demo]').onclick=()=>demo();$('[data-explain]').onclick=()=>demo(true);bind();phase('idle',p.rule);
 }
 function bind(){
  $$('[data-choice]').forEach(b=>tap(b,()=>{
   const value=b.dataset.choice,ok=value===String(q().answer);event('choice',{choice:value});
   if(mode==='symbolmatch'){throwSymbol(value,ok);return;}
   if(mode==='pianoparts'){if(ok){if(foodIndex()!==0)$('.pg-food-whole').innerHTML=foodGroup(foodIndex(),q().answer);$('.pg-food-whole').style.setProperty('--eaten',q().answer/4);$('.pg-eater').classList.add('eating');A.effect('eat',{channel});correct('냠냠! '+q().answer+'박, '+q().answer+foodUnit()+'!');}else{$('.pg-eater').classList.add('teary');wrong('멍멍! 괜찮아, 다시 골라 봐!');later(()=>$('.pg-eater')?.classList.remove('teary'),800);}return;}
   if(ok){if(mode==='notename'){const n=Number(value);$('[data-finger="'+n+'"]').classList.add('pressing');$('[data-key="'+notes[n-1]+'"]').classList.add('lit');tone(notes[n-1]);}b.classList.add('chosen');correct();}else wrong();
  }));
  if(mode==='duration')bindGauge();if(mode==='dialogue')bindRotor();if(mode==='conductor')bindDrive();if(mode==='rhythmecho')bindDrum();
 }
 function sample(id,done,volume=.8){const own=token;media?.pause();const audio=new Audio('/samipang-month-one/frozen/005/approved-20261123-v1/assets/playful/audio/'+id+'.m4a');media=audio;const untrack=A.trackMedia(audio,channel);let watchdog=null;const clearWatch=()=>{untrack();clearTimeout(watchdog);timers.delete(watchdog);};
  audio.onended=()=>{clearWatch();if(alive&&own===token){media=null;done?.();}};
  audio.onerror=()=>{clearWatch();audio.pause();if(alive&&own===token){phase('idle','소리를 불러오지 못했어. 시범 다시 보기를 눌러 줘.');event('audio-error',{instrument:id});}};
  if(A.muted){phase('idle','악기 소리를 켜고 다시 들어 보자.');return;}audio.volume=volume;watchdog=later(audio.onerror,8000);audio.play().catch(audio.onerror);
 }
 function instrumentDemo(id){const melodic=['piano','violin','recorder'].includes(id),count=melodic?3:2,unit=650;for(let i=0;i<count;i++)later(()=>{A.sample(id,melodic?.5:id==='bassdrum'?.6:.45,{channel,rate:melodic?Math.pow(2,[0,2,4][i]/12):1,level:id==='bassdrum'?.65:.55});},i*unit);later(async()=>{const own=token;phase('question','어떤 악기 소리일까?');await root.SellaSoloGuide.say('어떤 악기 소리일까?',C.narrationFor(lesson));if(alive&&own===token)response('어떤 악기 소리일까?');},count*unit+350);}
 function sequence(seq,done,visual=false,delay=0){seq.forEach((n,i)=>later(()=>{tone(n,400);if(visual){$$('[data-key]').forEach(k=>k.classList.toggle('lit',Number(k.dataset.key)===n));later(()=>$$('[data-key]').forEach(k=>k.classList.remove('lit')),440);}},delay+i*beatMs));later(done,delay+4*beatMs);}
 function response(text='시작! 이제 네 차례!',onStart,immediate=false){const begin=()=>{phase('response',text);$('.pg-start')?.remove();const el=doc.createElement('div');el.className='pg-start';el.textContent='시작!';$('.pg-start-slot').append(el);later(()=>el.remove(),1400);onStart?.();if(mode==='timbre'&&!autoReplayed.has(round))idleReplay=later(()=>{if(phaseName!=='response')return;autoReplayed.add(round);state[0].roundHelp=true;event('auto-replay');phase('listen','같은 소리를 한 번 더 들어 보자!');later(()=>instrumentDemo(q().answer),450);},8000);};if(immediate){begin();return;}phase('ready','준비! 곧 네 차례야.');later(()=>{if(mode==='duration')root.SellaSoloGuide.say('시작!',C.narrationFor(lesson));begin();},900);}
 function countIn(done){phase('countin','준비! 4 · 3 · 2 · 1');for(let i=0;i<4;i++)later(()=>status('준비! '+(4-i)),i*beatMs);later(()=>response(undefined,()=>{startAt=performance.now();done?.();},true),4*beatMs);}
 function demonstrate(){if(!alive)return;cancel();if(wins>=3){phase('complete','별 세 개!');return;}phase('listen','친구가 먼저 보여줄게!');const a=q();
  if(mode==='dynamics'){const pair=[['snare','bassdrum'],['car','truck'],['bicycle','motorcycle'],['plane','plane'],['adult','child']][a.pair];sample(pair[a.answer==='soft'?0:1],()=>response('시작! 작은 소리일까, 큰 소리일까?'),a.answer==='soft'?.38:.9);}
  else if(mode==='timbre')instrumentDemo(a.answer);
  else if(mode==='tempo'){const unit=60000/a.bpm;a.sequence.forEach((n,i)=>later(()=>{tone(n,unit*.65);$('.tempo-animal')?.classList.add('listening');},i*unit));later(()=>response('느릿느릿일까, 폴짝폴짝일까?'),4*unit+300);}
  else if(mode==='contour')sequence(a.sequence,()=>response(),round===0||p.supportLevel===1);
  else if(mode==='duration')showGauge();
  else if(mode==='form'){const first=$('[data-chest="0"]'),second=$('[data-chest="1"]');first.classList.add('playing');sequence(a.a,()=>{first.classList.remove('playing');second.classList.add('playing');sequence(a.b,()=>{second.classList.remove('playing');response('시작! 두 음악이 같았을까?');});});}
  else if(mode==='dialogue'){angle=0;setAngle();later(()=>{angle=a.angle;setAngle();response('시작! 똑바로 섰을 때 눌러 줘.',()=>{lastRotation=performance.now();rotate();});},1400);}
  else if(mode==='conductor')driveDemo();
  else if(mode==='rhythmecho')drumDemo();
  else if(['notename','symbolmatch','pianoparts'].includes(mode))questionRound();
  else later(()=>response(),900);
 }
 async function questionRound(){const own=token,a=q();let text;
  if(mode==='notename')text=noteNames[a.answer-1]+(a.answer===5?'을':'를')+' 누르려면 몇 번 손가락일까?';
  else if(mode==='symbolmatch')text=symbolNames[symbols.indexOf(a.answer)]+'를 찾아 던져 봐!';
  else text=({1:'4분음표',2:'2분음표',4:'온음표'}[a.answer])+'야! 몇 '+foodUnit()+'일까?';
  if(mode==='notename'){state[0].roundHelp=true;$$('[data-key]').forEach(key=>key.classList.toggle('lit',Number(key.dataset.key)===notes[a.answer-1]));}
  phase('question',text);const result=await root.SellaSoloGuide.say(text,C.narrationFor(lesson));if(!alive||own!==token||result==='cancelled')return;
  if(result!=='ended')await new Promise(resolve=>later(resolve,1800));if(!alive||own!==token)return;
  if(mode==='notename')tone(notes[a.answer-1]);response('시작! '+text);
 }
 async function demo(force=false){if(!alive)return;callbacks.onDemo?.();cancel();render();const version=token;
  if(force||!heard){state[0].roundHelp=true;phase('demo',p.rule);const result=await root.SellaSoloGuide.say(p.rule,C.narrationFor(lesson));if(!alive||version!==token||result==='cancelled')return;if(result!=='ended')await new Promise(resolve=>later(resolve,2200));if(!alive||version!==token)return;heard=true;}
  demonstrate();
 }
 function gauge(value){const v=Math.max(0,Math.min(8,value));$('.pg-gauge-fill').style.height=v/8*100+'%';$('.pg-gauge').setAttribute('aria-valuenow',v.toFixed(2));$$('.pg-gauge-step').forEach((s,i)=>s.classList.toggle('lit',i+1<=v+.05));}
 function showGauge(){gauge(0);const begun=performance.now(),length=q().target*beatMs;tone(60,length);function step(){const elapsed=performance.now()-begun;gauge(Math.min(q().target,elapsed/beatMs));if(elapsed<length)later(step,30);else later(()=>{gauge(0);response('시작! '+q().target+'에서 손을 떼어 봐.');},500);}step();}
 function bindGauge(){let begun=0,release=()=>{},running=false;hold($('.flower-pad'),()=>{running=true;begun=performance.now();$('.flower-pad').classList.add('holding');release=A.tone(60,10,'piano',{channel,hold:true,gain:.1});stops.add(release);const update=()=>{if(!running)return;gauge((performance.now()-begun)/beatMs);later(update,25);};update();},cancelled=>{if(!running)return;running=false;release();stops.delete(release);$('.flower-pad').classList.remove('holding');const beats=(performance.now()-begun)/beatMs;gauge(beats);if(cancelled){wrong('손이 벗어났어. 다시 꾹 눌러 봐.');return;}if(Math.abs(Math.min(8,beats)-q().target)<=.4)correct(q().target+'까지 딱! 꽃이 활짝!');else wrong(beats<q().target?'조금 더 길게! 다시 꾹 눌러 봐.':'조금 더 일찍 손을 떼어 볼까?');});}
 function setAngle(){const el=$('.pg-rotor');if(el)el.style.transform='rotate('+angle+'deg)';}
 function updateAngle(){const now=performance.now();angle=(angle+(now-lastRotation)*.055)%360;lastRotation=now;setAngle();}
 function rotate(){if(phaseName!=='response'||held!==null)return;updateAngle();tickId=later(rotate,16);}
 function bindRotor(){hold($('[data-stop]'),()=>{updateAngle();clearTimeout(tickId);timers.delete(tickId);if(Math.min(angle,360-angle)<=(p.supportLevel===3?14:22)){angle=0;setAngle();correct((q().clef==='𝄞'?'높은':'낮은')+'음자리표가 똑바로 섰어!');}else wrong('손을 떼면 다시 돌아가요. 위의 모양을 봐!');},()=>{if(phaseName==='response'){lastRotation=performance.now();rotate();}});}
 function throwSymbol(value,ok){const thrown=$('.pg-thrown'),dog=$('.pg-fetch-dog');thrown.innerHTML=symbol(value);thrown.className='pg-thrown flying';$('.pg-thrower').classList.add('throwing');phase('feedback','음표가 날아가요!');
 later(()=>{thrown.className='pg-thrown landed';$('.pg-thrower')?.classList.remove('throwing');if(!ok){wrong('삼이가 기다려. 같은 그림을 찾아 줘!');later(()=>{thrown.className='pg-thrown';response();},1100);return;}dog.classList.add('fetching');status('삼이가 음표를 가지러 가요!');A.effect('bark',{channel});},950);
 if(ok){later(()=>{thrown.className='pg-thrown';dog.classList.add('carrying');dog.insertAdjacentHTML('beforeend','<span class="fetch-mouth">'+symbol(value)+'</span>');},1950);later(()=>{dog.classList.remove('fetching','carrying');dog.querySelector('.fetch-mouth')?.remove();phase('response');correct('삼이가 물어 왔어! 멍멍, 고마워!');},3350);}}
 function lamp(green){$('[data-red]').classList.toggle('on',!green);$('[data-green]').classList.toggle('on',!!green);}
 function beat(i){$$('[data-beat]').forEach(b=>b.classList.toggle('lit',Number(b.dataset.beat)===i));}
 let driveDown=false,drivePosition=0,driveRed=false,driveFinished=false,driveLast=0,engineStop=null;
 function car(percent){const el=$('.pg-car');el.style.left=(5+percent*.52)+'%';const meter=$('.pg-drive-distance');if(meter){meter.setAttribute('aria-valuenow',percent.toFixed(1));meter.querySelector('i').style.width=percent+'%';}}
 function driveSound(stop=false){engineStop?.();engineStop=A.sample('car',stop?.4:2.5,{channel,rate:stop?.7:1,level:.3});}
 function driveDemo(){driveDown=false;driveFinished=false;drivePosition=0;car(0);lamp(true);status('초록불! 출발을 꾹!');driveSound();$('.pg-car').classList.remove('arrived');let at=performance.now();const step=()=>{const t=performance.now()-at;car(Math.min(90,t/22));if(t<1980)later(step,30);else{lamp(false);driveSound(true);status('빨간불! 멈춤 버튼을 톡!');$('[data-brake]').classList.add('demo-point');later(()=>{$('[data-brake]').classList.remove('demo-point');car(0);response('출발! 초록불에 꾹 눌러 봐.',()=>{root.SellaSoloGuide.say('출발!',C.narrationFor(lesson));runDrive();});},1300);}};step();}
 function bindDrive(){hold($('[data-drive]'),()=>{if(driveFinished)return;driveDown=true;driveSound();},()=>{driveDown=false;engineStop?.();});tap($('[data-brake]'),()=>{if(driveFinished)return;driveDown=false;engineStop?.();if(!driveRed){status('아직 초록불이야. 출발을 꾹 눌러 봐.');return;}driveFinished=true;driveSound(true);if(drivePosition<=100){$('.pg-car').classList.add('arrived');correct('정지선 앞에 멈췄어! 모두 안전하게 도착!');}else driveFail();});}
 function driveFail(){if(phaseName!=='response')return;driveFinished=true;driveDown=false;engineStop?.();$('.pg-police').hidden=false;wrong('정지선을 넘었어. 빨간불에는 멈춤을 톡!');phase('feedback','경찰 아저씨와 약속! 정지선 앞에서 멈춰요.');later(demonstrate,2200);}
 function runDrive(){drivePosition=0;driveRed=false;driveFinished=false;driveLast=performance.now();lamp(true);$('.pg-police').hidden=true;const speed=p.driveSpeed||8,redAt=82;
 const step=()=>{if(driveFinished||phaseName!=='response')return;const now=performance.now(),dt=Math.min(80,now-driveLast);driveLast=now;if(driveDown||driveRed)drivePosition+=dt/1000*speed;car(Math.min(110,drivePosition));if(!driveRed&&drivePosition>=redAt){driveRed=true;lamp(false);status('빨간불! 멈춤을 톡!');root.SellaSoloGuide.say('멈춰!',C.narrationFor(lesson));}if(drivePosition>100){driveFail();return;}later(step,25);};step();}
 function drumFlash(demoHit=false){const el=$('.pg-drummer');el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');tone(72,180,.15,'drum');later(()=>el.classList.remove('hit'),220);}
 function drumDemo(){if(errorStreak>=2){q().hits=[0,2];q().follow=true;state[0].roundHelp=true;status('삼이와 2번 쿵! 반짝일 때 따라 쳐 봐.');}q().hits.forEach(at=>later(()=>drumFlash(true),at*beatMs));for(let i=0;i<4;i++)later(()=>beat(i),i*beatMs);later(()=>countIn(runDrum),4*beatMs);}
 let drumHits=new Set(),badHits=0;
 function bindDrum(){tap($('[data-rhythm]'),()=>{drumFlash();const elapsed=(performance.now()-startAt)/beatMs,slot=q().hits.findIndex(at=>Math.abs(at-elapsed)<=.32);if(slot<0||drumHits.has(slot))badHits++;else drumHits.add(slot);event('drum-hit',{slot});});}
 function runDrum(){drumHits=new Set();badHits=0;for(let i=0;i<4;i++)later(()=>beat(i),i*beatMs);if(q().follow)q().hits.forEach(at=>later(()=>drumFlash(true),at*beatMs));later(()=>{if(drumHits.size===q().hits.length&&badHits===0)correct('같은 박자야! 쿵쿵, 멋졌어!');else{wrong('삼이의 반짝임을 보고 다시 쳐 보자!');phase('feedback','다시 들어 보자.');later(demonstrate,1000);}},4*beatMs);}
 function snapshot(){return[{...state[0],events:[],marks:{},round,heardInstruction:heard,playfulPlan:plan,playfulVersion:1}];}
 function suspend(){cancel();phase('idle','다시 시작을 눌러 줘.');}
 function destroy(){if(!alive)return;cancel();alive=false;phaseName='idle';host.classList.remove('playful-game');host.querySelectorAll('button').forEach(b=>b.disabled=true);}
 render();return{demo,explain:()=>demo(true),suspend,destroy,snapshot,resetExplanation(){heard=false;},get state(){return state;},get ready(){return phaseName==='response';},get busy(){return ['demo','listen','question','countin','feedback'].includes(phaseName);},get playState(){return phaseName;},get round(){return round;},get timing(){return{startAt,beatMs,totalBeats:4};}};
}
G.create=function(host,lesson,players,callbacks,saved){if(lesson.params?.reviewDeck)return root.SellaSoloPlay.createReview(host,lesson,players,callbacks,saved);return lesson.params?.playfulVersion===1?create(host,lesson,players,callbacks,saved):previous(host,lesson,players,callbacks,saved);};
root.SellaPlayfulGames={instrumentNames,makePlan};
})(window);
