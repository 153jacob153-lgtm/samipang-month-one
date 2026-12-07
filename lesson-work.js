/* Isolated work route: no production progress writes or frozen-version changes. */
(function(root){'use strict';
const guidance={"L002-start": "안녕! 삼이와 소리 계단에서 놀자. 오늘은 도, 레, 미를 차례로 누르며 소리가 높아지는 걸 알아볼 거야.", "L003-start": "삼이와 다시 만나서 반가워! 오늘은 미, 레, 도를 차례로 누르며 소리가 낮아지는 걸 알아볼 거야.", "L023-demo": "삼이가 건반을 치는 걸 시범 보여 줄 테니 따라 해 봐! 먼저 삼이가 누르는 건반을 보고 소리를 들어 봐.", "L002-yourturn": "이제 네 차례야! 도부터 레, 미까지 차례로 눌러 봐. 네가 누르는 건반으로 삼이도 함께 갈게!", "L003-yourturn": "이제 네 차례야! 미부터 레, 도까지 차례로 눌러 봐. 네가 누르는 건반으로 삼이도 함께 갈게!", "L002-summary": "오늘은 도, 레, 미를 배웠어. 도에서 오른쪽 흰건반을 차례로 누르면 레, 미! 소리가 점점 높아져. 네가 직접 잘 눌렀어!", "L003-summary": "오늘은 미, 레, 도를 배웠어. 미에서 왼쪽 흰건반을 차례로 누르면 레, 도! 소리가 점점 낮아져. 네가 직접 잘 눌렀어!"};
const number=Number(new URLSearchParams(location.search).get('lesson'));
const monthAddition=new URLSearchParams(location.search).get("course")==="month-one" && [8,11,12].includes(number);
if(monthAddition && number===11){location.replace('/samipang-month-one/review-stages/lesson-11.html'+location.search);return;}
if(number===3){location.replace('/samipang-month-one/frozen/003/approved-20261121-v1/index.html');return;}
if(number===2){location.replace('/samipang-month-one/frozen/002/approved-20261121-v1/index.html');return;}
if(number===1){location.replace('/samipang-month-one/frozen/001/revision-20261119-v7/index.html');return;}
if(number===5){location.replace('/samipang-month-one/frozen/005/approved-20261123-v1/index.html');return;}
if(number===7)document.getElementById("lessonWork").classList.add("lesson-seven");
const nextBatch=number>=4&&number<=50;
const host=document.getElementById('playArea'),message=document.getElementById('workMessage'),retry=document.getElementById('retryVoice'),begin=document.getElementById('begin');
let speechToken=0;let paused=false,pendingStage=null,lastChannel='voice';let row,game=null,epoch=0,stage=-1,feedbackAudio=null,feedbackResolve=null;
function showSpeaker(role,text){document.getElementById('workFriend').src='/samipang-month-one/assets/comic-hd/'+role+'-001.png';document.getElementById('workFriend').alt={ilo:'일오',sami:'삼이',sella:'셀라'}[role];document.getElementById('workSpeech').textContent=text;}
const ninePrompts=["음표 머리를 봐. 줄 위일까? 줄 사이 칸일까? 아래 두 개 중 하나를 눌러 봐.", "이번엔 혼자 찾아보자. 줄 위일까? 줄 사이 칸일까?", "지난 시간에 배운 칸 세기를 복습해 보자. 맨 아래 칸부터 세어 봐. 음표 머리는 몇째 칸에 있을까?"];
function prepareNine(){
 [row.material,row.independent,row.recall].forEach((m,i)=>{
  Object.assign(m.params,{seed:[4,6,3][i],stage:i===2?2:1,workRounds:1,comicIntro:true,workStaffPrompt:ninePrompts[i],rule:ninePrompts[i]});
 });
}
let cancelVoiceRetry=null;
const say=async(text,options={})=>{
 cancelVoiceRetry?.();
 const nineIndex=number===9?ninePrompts.indexOf(text):-1;
 const role=nineIndex>=0?'sami':options.character||'sami';lastChannel=nineIndex>=0?'feedback':'voice';showSpeaker(role,text);const own=epoch,ownSpeech=++speechToken,ok=nineIndex>=0?await clip('/samipang-month-one/assets/audio/lesson-009-review/sami-'+nineIndex+'.mp3?v=staff2'):await root.SellaReview160Audio.say(text,options);
 if(own!==epoch||ownSpeech!==speechToken)return false;
 if(!ok&&number===7){
  message.textContent='삼이 설명을 다시 들어 보자.';
  retry.hidden=false;
  return new Promise(resolve=>{
   cancelVoiceRetry=()=>{retry.hidden=true;retry.onclick=null;cancelVoiceRetry=null;resolve(false);};
   retry.onclick=()=>{cancelVoiceRetry=null;retry.hidden=true;message.textContent='';resolve(say(text,options));};
  });
 }
 if(ok&&number===5){message.textContent='';retry.hidden=true;}
 if(!ok){message.textContent='안내 음성을 준비하고 있어요.';retry.hidden=false;retry.onclick=()=>enter(stage);}
 return ok;
};
root.SellaSoloGuide={say,cancel:()=>{speechToken++;root.SellaReview160Audio.cancel();}};
async function clip(src,signal){
 const own=epoch;
 await root.SellaReview160Audio.beforeVoice();
 if(own!==epoch||signal?.aborted)return false;
 return new Promise(resolve=>{
  const a=feedbackAudio=new Audio(src);
  function finish(ok){
   signal?.removeEventListener('abort',abort);
   a.onended=a.onerror=null;
   if(feedbackResolve===finish)feedbackResolve=null;
   resolve(ok);
  }
  function abort(){a.pause();finish(false);}
  feedbackResolve=finish;
  signal?.addEventListener('abort',abort,{once:true});
  a.onended=()=>{root.SellaReview160Audio.voiceEnded();finish(true);};
  a.onerror=()=>finish(false);
  if(!paused)a.play().catch(()=>finish(false));
 });
}
root.SellaWorkFeedback={
 touch(button,withSound=true){button?.classList.add('work-pressed');setTimeout(()=>button?.classList.remove('work-pressed'),180);if(withSound)root.SellaAudio.effect('flip',{channel:'work-touch'});},
 async praise(bark=false, quarterRest=false){root.SellaSoloGuide.cancel();const own=epoch;lastChannel='feedback';const restAnswer=number===8&&quarterRest;showSpeaker('sami',restAnswer?'맞아! 한 박 쉬어요. 이름은 4분쉼표!':bark?'멍멍! 잘했어!':'잘했어!');if(bark&&!await clip('/samipang-month-one/assets/audio/lesson-007-approved-v3/barks-2.wav'))return false;if(own!==epoch)return false;const ok=await clip(restAnswer?'/samipang-month-one/assets/audio/lesson-008-review/correct-sami.mp3':number===10&&stage>=2?'/samipang-month-one/assets/audio/lesson-010-listen/hf-16.mp3':'/samipang-month-one/assets/audio/lesson-001-final-20261119/card-praise.mp3');if(!ok){message.textContent='칭찬 음성을 다시 준비하고 있어요.';retry.hidden=false;retry.onclick=()=>enter(stage);}return ok&&own===epoch;}
};
function moveSami(key){if(![2,3].includes(number)&&!nextBatch)return;const intro=host.querySelector('.l2-demo'),keyboard=key.closest('.lg-keyboard');if(!keyboard)return;let sami=intro?.querySelector('.l2-sami');let parent=intro;if(!sami){parent=keyboard;sami=keyboard.querySelector('.work-key-companion');if(!sami){sami=document.createElement('img');sami.src='/samipang-month-one/assets/comic-hd/sami-062.png';sami.alt='함께 건반을 누르는 삼이';sami.className='work-key-companion';keyboard.append(sami);}}const k=key.getBoundingClientRect(),r=parent.getBoundingClientRect();sami.style.left=(k.left-r.left-parent.clientLeft+k.width/2-sami.getBoundingClientRect().width/2)+'px';sami.dataset.samiNote=key.dataset.lgKey;sami.classList.remove('sami-key-hop');void sami.offsetWidth;sami.classList.add('sami-key-hop');}
host.addEventListener('click',event=>{const key=event.target.closest('[data-lg-key]');if(key&&!key.disabled&&!paused)moveSami(key);},true);
const wait=ms=>new Promise(resolve=>root.SellaWorkClock.set(resolve,ms));
function stop(){cancelVoiceRetry?.();epoch++;game?.destroy();game=null;root.SellaReview160Audio.cancel();feedbackAudio?.pause();feedbackResolve?.(false);feedbackResolve=null;root.SellaAudio.stop('learning');root.SellaAudio.stop('diversity');}
const refreshReview = new URLSearchParams(location.search).get('stageReview')==='1'
 ? root.mountReviewStageNav(5, () => stage, next => { if(!paused && row)enter(next); }, () => startLesson(true))
 : null;
async function enter(next){
 if(paused){pendingStage=next;return;}
 stop();stage=next;refreshReview?.();const own=epoch;host.replaceChildren();delete host.dataset.participation;delete host.dataset.participationStep;message.textContent='';retry.hidden=true;
 if(monthAddition){
  return root.mountMonthOneStage(number,stage,host,{
   active:()=>own===epoch,wait,advance:()=>enter(stage+1),mount:activity=>{game=activity;},
   voice:async(role,text,src)=>{
    lastChannel='feedback';
    showSpeaker(role,text);
    while(own===epoch){
     feedbackAudio?.pause();
     if(await clip(src))return true;
     if(own!==epoch)return false;
     retry.hidden=false;
     await new Promise(resolve=>{
      cancelVoiceRetry=()=>{retry.hidden=true;retry.onclick=null;cancelVoiceRetry=null;resolve();};
      retry.onclick=cancelVoiceRetry;
     });
    }
    return false;
   }
  });
 }
 if(stage===0&&[2,3].includes(number)){
  host.innerHTML='<div class="l2-demo"><img class="l2-sami" src="/samipang-month-one/assets/comic-hd/sami-062.png" alt="시범을 보여 주는 삼이"><div class="l2-instrument">'+root.SellaWorkLearning.art.piano(60,true)+'</div></div>';
  host.querySelectorAll('button').forEach(b=>b.disabled=true);host.querySelectorAll('[data-lg-group]').forEach(b=>b.hidden=true);
  const sequence=number===2?[60,62,64]:[64,62,60],labels=number===2?['도','레','미']:['미','레','도'];
  if(!await say(guidance['L00'+number+'-start'],{character:'sami'})||own!==epoch)return;
  if(!await say(guidance['L023-demo'],{character:'sami'})||own!==epoch)return;
  showSpeaker('sami',labels.join(' · ')+' — 삼이와 함께 들어 봐!');
  for(const note of sequence){if(own!==epoch)return;const key=host.querySelector('[data-lg-key="'+note+'"]');key?.classList.add('lg-lit','l2-demo-key');if(key){const k=key.getBoundingClientRect(),d=host.querySelector('.l2-demo').getBoundingClientRect(),sami=host.querySelector('.l2-sami');sami.style.left=(k.left-d.left-host.querySelector('.l2-demo').clientLeft+k.width/2-sami.getBoundingClientRect().width/2)+'px';}host.querySelector('.l2-sami')?.classList.add('l2-playing');root.SellaAudio.tone(note,.85,'piano',{channel:'learning'});await wait(1000);key?.classList.remove('lg-lit','l2-demo-key');host.querySelector('.l2-sami')?.classList.remove('l2-playing');await wait(600);}
  if(own!==epoch)return;
  // The invitation to act belongs to an interactive piano, never a timed cutaway.
  let instruction=Promise.resolve(true),step=0,locked=false;const keys=[...host.querySelectorAll('[data-lg-key]')];
  const invite=()=>{host.dataset.participation='waiting';keys.forEach(b=>b.disabled=false);showSpeaker('sami',step===0?labels[0]+'부터 직접 눌러 봐!':'다음 건반은 뭐지? '+labels[step]+'를 눌러 봐!');};
  keys.forEach(button=>button.onclick=async()=>{if(locked||paused||own!==epoch)return;const note=Number(button.dataset.lgKey);root.SellaWorkFeedback.touch(button,false);root.SellaAudio.tone(note,.85,'piano',{channel:'learning'});button.classList.add('lg-lit');root.SellaWorkClock.set(()=>button.classList.remove('lg-lit'),650);if(note!==sequence[step]){message.textContent='괜찮아! '+labels[step]+'를 찾아 눌러 봐.';return;}message.textContent='';step++;host.dataset.participationStep=String(step);if(step<3){invite();return;}locked=true;keys.forEach(b=>b.disabled=true);host.dataset.participation='feedback';if(!await instruction||own!==epoch)return;await wait(850);if(own!==epoch)return;if(!await root.SellaWorkFeedback.praise()||own!==epoch)return;await wait(1000);if(own===epoch)enter(1);});
  host.dataset.participationStep='0';invite();instruction=say(guidance['L00'+number+'-yourturn'],{character:'sami'});await instruction;return;
 }
 if(stage===0&&number===6){game=root.SellaLessonSixGuided(host,{say,wait,done:()=>{if(own===epoch)enter(1);}});return;}
 if(stage===0){
  const art=root.SellaWorkLearning.art,q=root.SellaWorkLearning.question(row.material.params,0);
  host.innerHTML='<div class="work-intro"><img alt="삼이" src="/samipang-month-one/assets/comic-hd/sami-001.png"><div data-theory-art></div><p data-theory-caption></p></div>';
  const diagram=host.querySelector('[data-theory-art]');
  if(['solfege','keyanchor'].includes(row.mode))diagram.innerHTML=art.piano(row.material.params.pool?.some(n=>n<60)?48:60,true);
  else if(['staffnote','staffspace'].includes(row.mode))diagram.innerHTML=art.staff(q,row.mode==='staffspace');
  // Note construction uses its actual question renderer in the next stage.
  host.querySelectorAll('button').forEach(b=>b.disabled=true);
  for(const cue of [9,10].includes(number)&&new URLSearchParams(location.search).get('fromExplain')==='1'?[]:number===7?[{kind:"explain",speaker:"sami",text:root.SellaSevenBeat.text},row.theory.find(c=>c.kind==="demo")]:row.theory.filter(c=>([5,6,9].includes(number)?['explain','demo','ready']:nextBatch?['question','explain','demo']:['question','explain']).includes(c.kind))){diagram.innerHTML=number===7?root.SellaSevenBeat.card():root.SellaTheoryComic.artwork(root.SellaTheoryContent.content(number),cue.kind);diagram.querySelectorAll('button').forEach(b=>b.disabled=true);if(number===5){diagram.querySelector('.tc-invitation')?.remove();const target=cue.kind==='explain'?diagram.querySelector('[data-lg-group="2"]'):cue.kind==='demo'?diagram.querySelector('[data-lg-key="60"]'):null;target?.classList.add('lg-lit','tc-focus');}diagram.querySelectorAll('.tc-pin img').forEach(img=>img.src='/samipang-month-one/assets/comic-hd/sami-062.png');host.querySelector('.work-intro>img').src='/samipang-month-one/assets/comic-hd/'+cue.speaker+'-001.png';host.querySelector('.work-intro>img').alt={ilo:'일오',sami:'삼이',sella:'셀라'}[cue.speaker];host.querySelector('[data-theory-caption]').textContent=cue.text;if(!await say(cue.text,{character:cue.speaker})||own!==epoch)return;if(nextBatch&&cue.kind==='demo'){
    if(row.mode==='restvalue'){for(let i=1;i<=4;i++){if(own!==epoch)return;const beat=diagram.querySelector('[data-tc-beat="'+i+'"]');beat?.classList.add('lg-lit');if(i-1<(row.material.params.workRestStart??1)||i-1>=(row.material.params.workRestStart??1)+(row.material.params.beats||1))root.SellaAudio.tone(60,.65,'piano',{channel:'learning'});await wait(1000);beat?.classList.remove('lg-lit');}}
    else if(['solfege','keyanchor','fingerbridge'].includes(row.mode)){const notes=cue.demoNotes||(row.mode==='solfege'?(row.material.params.direction==='down'?[...row.material.params.pool].reverse():row.material.params.pool):row.mode==='fingerbridge'?(number===15?[62]:[60,62]):number===11?[66,68,70]:[q.answer]);diagram.innerHTML=art.piano(60,true);diagram.querySelectorAll('button').forEach(b=>b.disabled=true);for(const note of notes){if(own!==epoch)return;const key=(number===11?diagram.querySelectorAll('.lg-black')[[66,68,70].indexOf(note)+2]:diagram.querySelector('[data-lg-key="'+note+'"]'));key?.classList.add('lg-lit');root.SellaAudio.tone(note,.85,'piano',{channel:'learning'});await wait(1000);key?.classList.remove('lg-lit');await wait(600);}}
    else if(row.mode==='staffnote'&&([23,32].includes(number)||cue.demoNotes)){const note=cue.demoNotes?.[0]??(number===32?62:64);diagram.classList.add('lg-lit');root.SellaAudio.tone(note,.85,'piano',{channel:'learning'});await wait(1000);diagram.classList.remove('lg-lit');}else if(row.mode==='notebuild'){const beats=row.material.params.note==='whole'?4:row.material.params.note==='half'?2:1;for(let repeat=0;repeat<(beats===2?2:1);repeat++){if(own!==epoch)return;diagram.classList.add('lg-lit');root.SellaAudio.tone(60,beats>1?beats-.1:.65,'piano',{channel:'learning'});await wait(beats*1000);diagram.classList.remove('lg-lit');}}
  }}
  if(own!==epoch)return;
  if(number===7){await wait(1800);if(own!==epoch)return;}
  const actions={"5": "검은건반 두 개를 찾아봐. 그 묶음 바로 왼쪽에 있는 도를 눌러 봐.", "7": "까만 머리와 기둥이 있고 꼬리는 없는 음표를 눌러 봐.", "8": "방금 소리가 쉬었던 두 번째 박을 눌러 봐.", "9": "지난번에 배운 줄과 칸을 기억하지? 두 줄 사이에 머리가 들어간 음표를 눌러 봐.", "10": "이번에는 네 차례야. 방금 들은 미, 레, 도를 차례로 눌러 봐."};
  if(actions[number]){
    const prompt=actions[number];
    game=root.SellaFirstTurn(host,number,{prompt,promptAudio:signal=>{
      lastChannel='feedback';showSpeaker('sami',prompt);
      return clip('/samipang-month-one/assets/audio/first-turn-005-010/'+number+'.mp3',signal).then(ok=>{
        if(!ok&&!signal.aborted&&own===epoch){retry.hidden=false;retry.onclick=()=>enter(stage);}
        return ok;
      });
    },speak:(text,options)=>{retry.hidden=true;return say(text,options);},payoff:number===7?{speaker:'sami',text:root.SellaSevenBeat.text}:row.theory.find(c=>c.kind===(number===10?'remember':'payoff')),wait,complete:()=>enter(1)});
    return;
  }
  if(own===epoch)enter(1);return;
 }
 if(number===5&&stage===3){game=root.SellaLessonFivePicture(host,()=>enter(5));return;}
 if(stage===5){if(nextBatch){const summary=number===7?{speaker:'sami',text:root.SellaSevenBeat.text}:row.workSummary||row.theory.find(c=>c.kind==='remember');host.innerHTML='<div class="work-recap'+(number===10?' ten-recap':'')+'"><div>'+(number===7?root.SellaSevenBeat.card():number===5?root.SellaWorkLearning.art.piano(60,true):root.SellaTheoryComic.artwork(root.SellaTheoryContent.content(number),'remember'))+'</div></div>';host.querySelectorAll('button').forEach(b=>b.disabled=true);for(const cue of row.workSummaries||(summary?[summary]:[])){if(!await say(cue.text,{character:cue.speaker})||own!==epoch)return;}if(number===10){
    const finished=await root.playTenFreePiano(host,{say,wait,active:()=>own===epoch});
    if(!finished||own!==epoch)return;
  }
  if(number>=5&&number<=10){host.querySelectorAll('.tc-invitation').forEach(e=>e.remove());const finish=document.createElement('button');finish.textContent='기억했어!';finish.className='l5-recap-finish';host.append(finish);const remembered=new Promise(resolve=>{finish.onclick=()=>{root.SellaWorkFeedback.touch(finish);finish.disabled=true;resolve();};});await say('기억했으면, 기억했어 버튼을 눌러 줘!',{character:'sami'});if(own!==epoch)return;await remembered;}else await wait(1600);if(own!==epoch)return;}if([2,3].includes(number)){host.innerHTML='<div class="work-recap"><img src="/samipang-month-one/assets/comic-hd/sami-062.png" alt="삼이"><strong>'+ (number===2?'도 → 레 → 미 · 소리가 높아져요':'미 → 레 → 도 · 소리가 낮아져요')+'</strong></div>';if(!await say(guidance['L00'+number+'-summary'],{character:'sami'})||own!==epoch)return;await wait(1200);if(own!==epoch)return;}host.innerHTML='<div class="work-ending"><img src="/samipang-month-one/assets/comic-hd/sami-001.png" alt="삼이"><button disabled aria-disabled="true">차시 목록으로 돌아가기</button></div>';const heard=await say(row.guideTexts.finish,{character:'sami'});
  if(number===10&&heard&&own===epoch){
    const world=host.querySelector('.work-ending button');
    world.disabled=false;world.removeAttribute('aria-disabled');
    world.onclick=()=>location.assign('/samipang-month-one/month-01-review.html?view=lessons');
  }
  return;}
 if([7,8].includes(number)&&stage===4){
  host.innerHTML=number===8?root.SellaSevenBeat.card():'<div style="width:min(80%,420px);margin:auto">'+root.SellaWorkLearning.art.handArt('right')+'</div>';
  showSpeaker(number===8?'sella':'sami',number===8?'지난 시간에 배운 음표, 기억나? 한 박 소리 나는 4분음표야. 머리와 기둥을 골라서 다시 만들어 보자!':'지난 시간에 배운 오른손 놀이, 기억나? 엄지와 검지의 번호를 다시 찾아보자!');
  lastChannel='feedback';
  const heard=await clip(number===8?'/samipang-month-one/assets/audio/lesson-008-review/recall-sella.mp3':'/samipang-month-one/assets/audio/lesson-007-review/recall.mp3');
  if(own!==epoch)return;
  if(!heard){
   message.textContent='복습 안내를 다시 들어 보세요.';
   retry.hidden=false;
   retry.onclick=()=>enter(4);
   return;
  }
  host.replaceChildren();
 }
 const done=async()=>{if([2,3].includes(number)||nextBatch)await wait(number===6?2600:1800);if(own===epoch)enter(stage+1);};
 if(stage===2&&number===10){
  game=root.SellaTenListen(host,{wait,done,voice:(i,text)=>{
   showSpeaker('sami',text);lastChannel='feedback';
   return clip('/samipang-month-one/assets/audio/lesson-010-listen/hf-'+i+'.mp3');
  }});
  return;
 }
 if(stage===2){root.SellaWorkGuides={trace:{text:row.guideTexts.trace}};game=root.SellaWorkDiversity.create(host,row.varied,done);}
 else{const material=stage===1?row.material:stage===3?row.independent:row.recall;game=root.SellaWorkLearning.create(host,material,[{id:'work-preview'}],{onGoal:done});game.demo();}
}
async function startLesson(skipWelcome=false){if((begin.disabled&&!(skipWelcome&&number===7))||paused)return;begin.disabled=true;try{if(skipWelcome){root.SellaReview160Audio.cancel();welcomeHeard=true;begin.classList.remove('work-start-glow');}else if([2,3].includes(number)||nextBatch){if(number===7){welcomeHeard=true;root.SellaReview160Audio.cancel();}else if(!await playWelcome()){begin.disabled=false;return;}begin.classList.remove('work-start-glow');}await root.SellaLessonWorld?.ready;if(!Number.isInteger(number)||number<2||number>160)throw Error('차시 번호를 확인해 주세요.');const r=await fetch('/samipang-month-one/lesson-work-data/'+number+'.json');if(!r.ok)throw Error('차시 자료를 준비하고 있어요.');row=await r.json();if(number===5){row.theory=row.theory.filter(c=>c.kind!=='question');row.material.params.workRounds=2;row.material.params.workRepeatInvitation='우리 중요한 거니까 한 번 더 해 보자!';}if(nextBatch){document.getElementById('lessonWork').classList.add('next-batch');for(const m of [row.material,row.independent,row.recall]){if(number===7)m.params.workQuarterChoices=true;m.params.workRevealNoteNames=true;m.params.workPace=1600;m.params.workImmediateResponse=true;m.params.workActionDuringSpeech=true;if(number>=5&&number<=10)m.params.workFinishInstruction=true;m.params.workChildGuidance=true;}row.varied.workPace=1600;if(number===6){document.getElementById('lessonWork').classList.add('lesson-six');for(const m of [row.material,row.independent,row.recall]){m.params.workFinishInstruction=true;m.params.workPace=2400;if(m.params.mode==='fingerbridge')m.params.workNumberButtonPrompt=true;}row.material.params.seed=134;row.material.params.comicIntro=true;row.varied.workPace=2400;row.recall.params.rule='지난 시간 배웠던 거 기억하지? 검은건반 두 개 묶음을 찾아 줘.';row.recall.params.instruction=row.recall.params.rule;row.recall.params.workRuleSpeaker='sami';}row.independent.params.rule='우리 중요한 거니까 한 번 더 해 보자!';row.independent.params.workRuleSpeaker='sami';}if([2,3].includes(number)){for(const m of [row.material,row.independent,row.recall]){m.params.workRevealNoteNames=true;m.params.workPace=1600;m.params.workImmediateResponse=true;m.params.comicIntro=true;}row.varied.workPace=1600;for(const m of [row.material,row.independent]){m.params.visit=1;m.params.workRounds=2;m.params.workDialogue={questions:number===2?['도 다음 계이름은 무엇인지 눌러 보자!','레 다음 계이름은 무엇인지 눌러 보자!']:['미 다음 내려가는 계이름은 무엇인지 눌러 보자!','레 다음 내려가는 계이름은 무엇인지 눌러 보자!'],answers:number===2?['맞아, 레야!','맞아, 미야!']:['맞아, 레야!','맞아, 도야!']};}row.independent.params.rule='우리 중요한 거니까 한 번 더 해 보자!';row.independent.params.workRuleSpeaker='sami';row.independent.params.workReviewSummary=number===2?'도, 레, 미! 순서대로 올라가는 계이름을 잘 기억해 줘!':'미, 레, 도! 순서대로 내려가는 계이름을 잘 기억해 줘!';if(number===2){row.recall.params.rule='지난 시간 배웠던 거 기억하지? 검은건반 두 개 묶음을 찾아 줘.';row.recall.params.instruction=row.recall.params.rule;row.recall.params.workRuleSpeaker='sami';}else{row.recall.params.visit=1;row.recall.params.workRounds=2;row.recall.params.workDialogue={questions:['도 다음 계이름은 무엇인지 눌러 보자!','레 다음 계이름은 무엇인지 눌러 보자!'],answers:['맞아, 레야!','맞아, 미야!']};row.recall.params.rule='우리 지난번 배웠던 올라가는 계이름 도, 레, 미를 한 번 해 보자!';row.recall.params.instruction=row.recall.params.rule;row.recall.params.workRuleSpeaker='sami';}document.querySelector('.l2-welcome')?.remove();}await root.SellaReview160Audio.ready;root.SellaAudio.unlock();begin.hidden=true;document.querySelector('.l2-welcome')?.remove();if(number===8&&row.material.params.mode==='restvalue')row.material.params.workRounds=1;if(number===9)prepareNine();if(monthAddition||[5,6,7,8,9,10].includes(number))document.querySelector('.world-welcome')?.remove();await enter(number===10&&refreshReview&&location.hash==='#free'?5:number===10&&refreshReview&&location.hash==='#listen'?2:[7,8].includes(number)&&refreshReview&&location.hash==='#recall'?4:0);}catch(e){message.textContent=e.message;begin.disabled=false;}}
begin.onclick=()=>startLesson();
if(number===2){document.getElementById('lessonWork').classList.add('lesson-two');showSpeaker('sami','소리 계단에서 도·레·미를 만나자!');const welcome=document.createElement('div');welcome.className='l2-welcome';welcome.innerHTML='<img class="l2-welcome-friend" src="/samipang-month-one/assets/comic-hd/sami-062.png" alt="반갑게 맞이하는 삼이"><div class="l2-welcome-music" aria-label="도 레 미 소리 계단"><span>도</span><span>레</span><span>미</span></div><p>삼이가 먼저 보여 줄게!</p>';begin.before(welcome);begin.textContent='삼이와 소리 계단으로!';}
// A fresh mobile tab may block sound until a gesture; keep the invitation on screen.
const welcomeText='함께 음악 놀이를 해 볼까? 소리 길을 따라가자! 버튼을 눌러 봐!';
let welcomeHeard=false,welcomePending=null;
function playWelcome(){
 if(welcomeHeard)return Promise.resolve(true);
 if(welcomePending)return welcomePending;
 root.SellaAudio.unlock();
 welcomePending=(async()=>{showSpeaker('sami',welcomeText);return root.SellaReview160Audio.say(welcomeText,{character:'sami'});})().then(ok=>{
  welcomePending=null;welcomeHeard=ok;
  if(stage<0){message.textContent=ok||number===7?'':(number===6?'삼이를 톡 눌러 시작 안내를 들어 보세요.':'삼이를 톡 누르면 안내를 들을 수 있어요.');if(number===6){document.getElementById('workFriend').classList.toggle('welcome-voice-needed',!ok);begin.textContent=ok?'소리 길을 따라가자!':'삼이의 안내 듣기';}}
  return ok;
 });return welcomePending;
}
if(new URLSearchParams(location.search).get('fromExplain')==='1' && (monthAddition || number>=2 && number<=10)){
 welcomeHeard=true;
 begin.textContent='놀이 시작';
 root.SellaAudio.unlock();
 Promise.resolve(root.SellaLessonWorld?.ready).then(()=>{begin.disabled=false;startLesson(true);});
}else if([2,3].includes(number)||nextBatch){
 showSpeaker('sami',welcomeText);begin.textContent='소리 길을 따라가자!';root.SellaLessonWorld?.ready.then(()=>{if(stage<0)begin.textContent=number===6&&!welcomeHeard?'삼이의 안내 듣기':'소리 길을 따라가자!';});begin.classList.add('work-start-glow');
 const friend=document.getElementById('workFriend');friend.tabIndex=0;friend.setAttribute('role','button');friend.setAttribute('aria-label','삼이의 시작 안내 듣기');
 friend.addEventListener('click',()=>{if(stage<0)playWelcome();});
 friend.addEventListener('keydown',e=>{if(stage<0&&['Enter',' '].includes(e.key)){e.preventDefault();playWelcome();}});
 root.SellaReview160Audio.ready.then(()=>{if(stage<0&&!paused&&!begin.hidden)playWelcome();});
}
root.SellaWorkSession={snapshot:()=>({lesson:number,stage,game:game?.snapshot?.(),phase:game?.playState,ready:game?.ready})};
const rest=document.getElementById('workRest');
document.getElementById('workRepeat').onclick=()=>{if(paused)return;if(number===10&&stage===2)return game?.repeat();if(lastChannel==='feedback'&&feedbackAudio){feedbackAudio.currentTime=0;feedbackAudio.play().catch(()=>{});}else root.SellaReview160Audio.replay();};
document.getElementById('workPause').onclick=()=>{if(paused)return;paused=true;root.SellaWorkClock.pause();root.SellaAudio.stop('learning');root.SellaAudio.stop('diversity');host.inert=true;root.SellaReview160Audio.pause();feedbackAudio?.pause();rest.showModal();};
document.getElementById('workResume').onclick=()=>{paused=false;root.SellaWorkClock.resume();host.inert=false;rest.close();root.SellaReview160Audio.resume();if(feedbackAudio&&!feedbackAudio.ended)feedbackAudio.play().catch(()=>{});if(pendingStage!==null){const next=pendingStage;pendingStage=null;enter(next);}};
rest.addEventListener('cancel',e=>e.preventDefault());
function placeLogo(){if(document.getElementById('lessonWork').classList.contains('world-designed')){root.SellaLessonWorld?.layoutBrand();return;}const world=document.getElementById('lessonWork'),r=world.getBoundingClientRect(),scale=Math.max(r.width/1440,r.height/810),brand=world.querySelector('.work-brand');Object.assign(brand.style,{left:((r.width-1440*scale)/2+1110*scale)+'px',top:((r.height-810*scale)/2+149*scale)+'px',width:(230*scale)+'px',height:(230*scale)+'px'});}
if(root.ResizeObserver)new ResizeObserver(placeLogo).observe(document.getElementById('lessonWork'));placeLogo();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stage>=0&&!paused)document.getElementById('workPause').click();});
root.addEventListener('pagehide',stop);
})(window);
