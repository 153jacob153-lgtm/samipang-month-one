/* Lesson 4 isolated revision: no shared runtime or learner progress writes. */
(()=>{'use strict';const $=id=>document.getElementById(id),asset=p=>'assets/'+p;
const clips={choose:['sami','아래에 있는 두 개 중 하나 눌러 봐!','/samipang-month-one/review-stages/lesson-4-audio/choose-line-space.wav'],welcome:['sami','함께 음악 놀이를 해 볼까? 소리 길을 따라가자! 버튼을 눌러 봐!',asset('audio/lesson-023-review-20261121/L023-welcome.mp3')],line:['sella','줄이 음표 머리 가운데를 지나면 줄 위야.',asset('audio/review160/REVIEW-5c21cab6cf76964f.mp3')],space:['sami','줄 사이에 음표 머리가 들어가면 칸이야!',asset('audio/review160/REVIEW-28685c4a7d26cd0e.mp3')],count:['sella','줄은 다섯 개, 줄 사이는 네 칸이야.',asset('audio/review160/REVIEW-f81faa36b27ab1ee.mp3')],question:['sami','음표의 동그란 머리를 봐. 줄 위일까? 줄 사이 칸일까?','/samipang-month-one/review-stages/lesson-4-audio/question-sami-v2.mp3'],findLine:['sami','줄이 음표 머리 가운데를 지나가는 음표를 찾아 눌러 봐.','audio/find-line.mp3'],findSpace:['sami','두 줄 사이에 머리가 들어간 음표를 찾아 눌러 봐.','audio/find-space.mp3'],placeLine:['sami','이제 네가 놓아 볼까? 음표를 먼저 누르고, 줄 위의 빈자리를 눌러 줘.','audio/place-line.mp3'],placeSpace:['sami','이번에는 음표를 먼저 누르고, 빈칸을 눌러 줘.','/samipang-month-one/review-stages/lesson-4-audio/placeSpace.mp3'],praise:['sami','잘했어!',asset('audio/lesson-001-final-20261119/card-praise.mp3')],finish:['sami','친구야, 오늘도 정말 잘했어!','/samipang-month-one/review-stages/lesson-4-audio/world.mp3']};
const steps=[{kind:'find',answer:'line',positions:[3,4],voices:['line','findLine']},{kind:'find',answer:'space',positions:[1,6],voices:['space','findSpace']},{kind:'place',answer:'line',voices:['placeLine']},{kind:'place',answer:'space',voices:['placeSpace']},{kind:'transfer',answer:'space',pos:7,voices:['question','choose']},{kind:'transfer',answer:'line',pos:2,voices:['choose']}];
clips.introLines=['sami','악보에는 가로줄이 다섯 개 있어. 아래에서부터 첫째 줄, 둘째 줄, 셋째 줄, 넷째 줄, 다섯째 줄이야. 빛나는 줄을 하나씩 모두 눌러 봐!','/samipang-month-one/review-stages/lesson-4-audio/introLines.mp3'];
clips.introSpaces=['sami','줄과 줄 사이의 빈자리를 칸이라고 해. 칸은 네 개야. 아래에서부터 첫째 칸, 둘째 칸, 셋째 칸, 넷째 칸이야. 빛나는 칸을 하나씩 모두 눌러 봐!','/samipang-month-one/review-stages/lesson-4-audio/introSpaces.mp3'];
steps.unshift({kind:'foundation',answer:'line',voices:['introLines']},{kind:'foundation',answer:'space',voices:['introSpaces']},{kind:'demo',answer:'line',pos:2,voices:['line','findLine']},{kind:'demo',answer:'space',pos:3,voices:['space','findSpace']});
const reviewStyle=document.createElement('style');
reviewStyle.textContent=`
.staff-count {display:block;width:min(650px,100%);max-height:48vh;margin:auto}
.staff-count text {font:bold 21px system-ui;fill:#463729}
.staff-count .ink {stroke:#705444;fill:none}
.staff-count .space {fill:#efe3cb;stroke:none}
.staff-count [role=button] {cursor:pointer;touch-action:manipulation}
.staff-count.ready [role=button]:not(.visited) .ink {animation:linePulse 1.25s ease-in-out infinite alternate}
.staff-count.ready [role=button]:not(.visited) .space {animation:spacePulse 1.25s ease-in-out infinite alternate}
.staff-count .visited .ink {stroke:#337b62}
.staff-count .visited .space {fill:#87c9aa}
@keyframes linePulse {from{stroke:#b37123}to{stroke:#ffbf20;filter:drop-shadow(0 0 4px gold)}}
@keyframes spacePulse {from{fill:#c6ecd8}to{fill:#ffe175}}
.note-picked .note-symbol {filter:drop-shadow(0 0 6px #ffb400)}
.note-picked .note-symbol path {fill:#c07400}

`;
reviewStyle.textContent+=`
#stage .placed-note {position:absolute;z-index:1;width:270px;height:270px;left:50%;transform:translate(-50%,-50%);overflow:visible;pointer-events:none}
#stage .staff-board.placed .slot {visibility:hidden}
.summary[data-cue=line] > div:first-child .note-symbol,
.summary[data-cue=space] > div:nth-child(2) .note-symbol {filter:drop-shadow(0 0 7px #ffac00)}
.summary[data-cue=line] > div:first-child .note-symbol path,
.summary[data-cue=space] > div:nth-child(2) .note-symbol path {fill:#bc7200}
.summary[data-cue=count-lines] .ink {animation:linePulse 1s ease-in-out infinite alternate}
.summary[data-cue=count-spaces] .space {animation:spacePulse 1s ease-in-out infinite alternate}
`;
document.head.append(reviewStyle);
function countDiagram(mode) {
 const ordinals=['첫째','둘째','셋째','넷째','다섯째'];
 const line=mode==='line',summary=mode==='summary';
 const lines=Array.from({length:5},(_,i)=>{
   const y=258-i*48;
   return `<g ${line?target(i,'줄'):''}><path class="ink" d="M115 ${y}H490" stroke-width="5"/>
     ${line||summary?`<text x="104" text-anchor="end" y="${y+7}">${ordinals[i]} 줄</text>`:''}
     ${line?`<rect x="0" y="${y-20}" width="504" height="40" fill="transparent"/>`:''}</g>`;
 }).join('');
 const spaces=Array.from({length:4},(_,i)=>{
   const y=210-i*48;
   return `<g ${!line&&!summary?target(i,'칸'):''}><rect class="space" x="115" y="${y+3}" width="375" height="42"/>
     <text x="302" y="${y+31}" text-anchor="middle">${ordinals[i]} 칸</text></g>`;
 }).join('');
 function target(i,type){return `role="button" tabindex="0" data-count="${i+1}" aria-label="${ordinals[i]} ${type}" aria-pressed="false"`;}
 return `<svg class="staff-count" viewBox="0 32 550 258" aria-label="아래에서부터 세는 오선">${line?'':spaces}${lines}</svg>`;
}
function foundation(s){
 const line=s.answer==='line',total=line?5:4,unit=line?'줄':'칸';
 $('stage').innerHTML='<div class="foundation-title">'+(line?'악보의 가로줄은 다섯 개':'줄 사이의 빈자리는 네 칸')+'</div>'+countDiagram(s.answer)+'<p class="foundation-hint">아래에서부터 세어요 ↑</p>';
 const board=$('stage').querySelector('.staff-count');
 const touched=new Set();
 for(const target of board.querySelectorAll('[data-count]')){
   function touch(){
     if(!instructionDone||paused||advancing||done||touched.has(target))return;
     touched.add(target);sound();target.classList.add('visited');target.setAttribute('aria-pressed','true');
     $('feedback').textContent=touched.size+' / '+total+' '+unit;
     if(touched.size===total){done=true;state();maybeAdvance();}
   }
   target.onclick=touch;target.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();touch();}};
 }
}
function enableFoundation(){ $('stage').querySelector('.staff-count')?.classList.toggle('ready',instructionDone); }
function summaryPicture(count){
 const box=$('stage').querySelector('.summary');
 if(box)box.innerHTML=count?countDiagram('summary'):'<div>'+staff(4)+'<p>줄 위</p></div><div>'+staff(5)+'<p>줄 사이</p></div>';
}
let stage=-1,done=false,selected=false,instructionDone=false,busy=false,paused=false,advancing=false,audio=null,audioResolve=null,seq=0,run=0,context=null;const evidence=[];
function state(){document.body.dataset.stage=String(stage);document.body.dataset.done=String(done);document.body.dataset.selected=String(selected);document.body.dataset.phase=paused?'paused':advancing?'feedback':busy?'speaking':'waiting';}
function stopAudio(){seq++;audio?.pause();audioResolve?.(false);audioResolve=null;audio=null;busy=false;}
function sound(){try{context||=new(window.AudioContext||window.webkitAudioContext)();context.resume();const o=context.createOscillator(),g=context.createGain();o.type='sine';o.frequency.value=580;g.gain.setValueAtTime(.035,context.currentTime);g.gain.exponentialRampToValueAtTime(.001,context.currentTime+.06);o.connect(g).connect(context.destination);o.start();o.stop(context.currentTime+.07)}catch{}}
function press(el){sound();el.classList.add('pressed');setTimeout(()=>el.classList.remove('pressed'),180)}
function showClip(k){
 if(k==='choose'&&!done){
  for(const button of $('stage').querySelectorAll('.choice-row button')){
   button.animate([{outline:'4px solid transparent'},{outline:'4px solid #e6ac35'},{outline:'4px solid transparent'}],{duration:1200,iterations:2});
  }
 }
 const [role,text]=clips[k];$('speech').textContent=text;$('friend').src=asset('comic-hd/'+role+'-062.png');$('friend').alt={sami:'삼이',sella:'셀라'}[role];}
async function play(keys){stopAudio();if($('worldJump')){$('worldJump').disabled=true;$('worldJump').style.boxShadow='';}const own=seq;busy=true;state();$('retry').hidden=true;for(const k of keys){if(k==="choose"&&done)continue;if(seq!==own)return false;const summary=stage===steps.length?$('stage').querySelector('.summary'):null;
if(summary){if(k==='line'||k==='count')summaryPicture(k==='count');summary.dataset.cue=k==='count'?'count-lines':k;}showClip(k);evidence.push({type:'voice',key:k,stage});const ok=await new Promise(resolve=>{audioResolve=resolve;audio=new Audio(clips[k][2]);audio.preload='auto';
if(k==='finish'&&summary){
 const button=$('worldJump'), voice=audio;
 button.disabled=true;
 voice.ontimeupdate=()=>{
  if(seq!==own)return;
  if(voice.currentTime>=2.35)$('speech').textContent='삼이팡 월드로 날아가자! 밑에 버튼을 클릭해 봐!';
  if(voice.currentTime>=4.5)button.style.boxShadow='0 0 24px 6px #ffc24f';
 };
 voice.addEventListener('ended',()=>{
  if(seq!==own)return;
  button.disabled=false;
  button.onclick=()=>{if(!paused)location.assign('/samipang-month-one/month-01-review.html?view=lessons');};
 },{once:true});
}

if(summary){
 audio.playbackRate=.9;audio.preservesPitch=true;
 if(k==='count'){const clip=audio;clip.ontimeupdate=()=>{if(own===seq&&clip.currentTime>=1.4)summary.dataset.cue='count-spaces';};}
}
audio.onended=()=>resolve(true);audio.onerror=()=>resolve(false);if(!paused)audio.play().catch(()=>resolve(false));});if(seq!==own)return false;audioResolve=null;if(ok&&summary&&k!=='finish'){const hold=k==='count'?3200:750;let elapsed=0;while(elapsed<hold){await new Promise(r=>setTimeout(r,100));if(seq!==own)return false;if(!paused)elapsed+=100;}}if(!ok){busy=false;if(stage<0){$('feedback').textContent='빛나는 버튼을 누르면 삼이가 이야기해요.';state();return false;}$('retry').hidden=false;$('feedback').textContent='음성을 다시 연결해 주세요. 같은 장면에서 기다릴게요.';state();return false;}}busy=false;state();return true;}
function note(x,y,down=false){return `<path data-stem="${down?'down':'up'}" transform="translate(${x} ${y}) rotate(${down?180:0}) scale(.135 -.11) translate(-166 0)" d="M302 115C283 132 255 141 222 141C99 141 0 50 0 -47C0 -106 48 -141 109 -141C209 -141 332 -48 332 47V682H302Z" fill="#49372e"/>`;}
function staff(pos,label='음표 그림'){return `<svg viewBox="0 0 450 300" role="img" aria-label="${label}">${[0,1,2,3,4].map(i=>`<path d="M30 ${90+i*40}H420" stroke="#65523e" stroke-width="3"/>`).join('')}<g class="note-symbol">${note(225,250-pos*20,pos>=4)}</g></svg>`;}
const refreshReview = window.mountReviewStageNav(steps.length, () => stage, next => { if(!paused)enter(next); });
function enter(n){stopAudio();run++;stage=n;refreshReview();done=false;selected=false;instructionDone=false;advancing=false;$('feedback').textContent='';$('retry').hidden=true;state();if(n===steps.length){$('stage').innerHTML='<div class="summary"><div>'+staff(4)+'<p>줄 위</p></div><div>'+staff(5)+'<p>줄 사이</p></div></div><button id="worldJump" disabled>차시 목록으로 돌아가기</button>';play(['line','space','count','finish']);return;}const s=steps[n];if(s.kind==='foundation')foundation(s);if(s.kind==='demo'){$('stage').innerHTML='<div class="foundation-title">'+(s.answer==='line'?'줄이 머리 가운데를 지나가요':'머리가 두 줄 사이에 있어요')+'</div><button class="demo-note" aria-label="설명을 들으며 음표 눌러보기">'+staff(s.pos)+'</button>';$('stage').querySelector('button').onclick=e=>respond(s.answer,e.currentTarget);}if(s.kind==='find'){$('stage').innerHTML='<div class="choice-row">'+s.positions.map((p,i)=>`<button class="choice" data-choice="${i}" aria-label="${i+1}번 음표">${staff(p)}</button>`).join('')+'</div>';$('stage').querySelectorAll('[data-choice]').forEach((b,i)=>b.onclick=()=>respond(s.positions[i]%2?'space':'line',b));}
if(s.kind==='place'){$('stage').innerHTML='<div class="placing"><button class="seed" id="seed" aria-label="놓을 음표 선택" aria-pressed="false"><svg viewBox="0 0 120 120" aria-hidden="true">'+note(48,95)+'</svg><br>음표</button><div class="staff-board" aria-label="음표를 놓을 다섯 줄">'+[0,1,2,3,4].map(i=>`<div class="staff-line" style="top:${54+i*88}px"></div>`).join('')+Array.from({length:9},(_,i)=>`<button class="slot" data-slot="${i}" aria-label="${i%2?'줄 사이 칸':'줄 위'} 빈자리 ${i%2?4-Math.floor(i/2):5-Math.floor(i/2)}" style="top:${54+i*44}px"></button>`).join('')+'</div></div>';$('seed').onclick=()=>{if(paused||done||advancing)return;press($('seed'));selected=!selected;$('seed').classList.toggle('selected',selected);$('seed').setAttribute('aria-pressed',String(selected));document.querySelectorAll('.slot').forEach(b=>b.classList.toggle('ready',selected));state();};document.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{if(!selected){if(paused||done)return;press(b);$('seed').classList.add('attention');setTimeout(()=>$('seed')?.classList.remove('attention'),900);$('feedback').textContent='음표를 먼저 눌러 골라 줘.';return;}respond(Number(b.dataset.slot)%2?'space':'line',b)});}
if(s.kind==='transfer'){$('stage').innerHTML='<div class="transfer-art">'+staff(s.pos,'다른 높이에 놓인 음표')+'</div><div class="choice-row"><button data-answer="line">'+staff(4)+'줄 위</button><button data-answer="space">'+staff(5)+'줄 사이 칸</button></div>';$('stage').querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>respond(b.dataset.answer,b));}
const own=run;play(s.voices).then(ok=>{if(own!==run)return;instructionDone=ok;enableFoundation();maybeAdvance();});}
function respond(answer,button){if(paused||done||advancing)return;const noteOnly=steps[stage].kind!=='transfer'&&!!button.querySelector('.note-symbol');if(noteOnly)sound();else press(button);evidence.push({type:'response',stage,answer});if(answer!==steps[stage].answer){button.classList.add('wrong');setTimeout(()=>button.classList.remove('wrong'),550);$('feedback').textContent='괜찮아! 머리 가운데로 줄이 지나가는지 다시 살펴봐.';return;}done=true;button.classList.add(noteOnly?'note-picked':'correct');if(steps[stage].kind==='place'){const board=button.closest('.staff-board');
const center=button.offsetTop;
board.insertAdjacentHTML('beforeend',`<svg class="placed-note" style="top:${center}px" viewBox="0 0 120 120" role="img" aria-label="놓은 음표">${note(60,60,8-Number(button.dataset.slot)>=4)}</svg>`);
board.classList.add('placed');$('seed').style.opacity='.45';}$('feedback').textContent='찾았어!';state();maybeAdvance();}
async function maybeAdvance(){if(!done||!instructionDone||busy||paused||advancing||stage>=steps.length)return;advancing=true;state();const own=run;if(!await play(['praise'])){advancing=false;state();return;}await new Promise(r=>setTimeout(r,1000));if(own!==run)return;if(paused){advancing=false;state();return;}enter(stage+1);}
$('repeat').onclick=()=>{if(paused||advancing)return;sound();if(stage<0){play(['welcome']);return;}if(stage===steps.length){play(['line','space','count','finish']);return;}instructionDone=false;enableFoundation();const own=run;play(steps[stage].voices).then(ok=>{if(own===run){instructionDone=ok;enableFoundation();maybeAdvance();}});};$('retry').onclick=()=>$('repeat').click();$('pause').onclick=()=>{paused=true;audio?.pause();$('rest').showModal();state();};$('resume').onclick=()=>{paused=false;$('rest').close();if(audio&&busy)audio.play().catch(()=>{audioResolve?.(false)});state();maybeAdvance();};$('rest').addEventListener('cancel',e=>{e.preventDefault();$('resume').click()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)$('pause').click()});
$('stage').innerHTML='<div class="welcome-art"><img src="'+asset('comic-hd/sami-062.png')+'" alt="삼이"><div>'+staff(4)+'</div></div><button class="start" id="start">소리 길을 따라가자!</button>';$('start').onclick=()=>{sound();enter(0)};state();if(location.hash==='#ending'){
 $('start').textContent='마무리 듣기';
 $('start').onclick=()=>enter(steps.length);
}else if(new URLSearchParams(location.search).get('fromExplain')==='1')$('start').click();else play(['welcome']);window.Lesson4Review={get state(){return{stage,done,selected,instructionDone,busy,paused,advancing}},get evidence(){return evidence.slice()}};
})();
