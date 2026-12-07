/* Lesson 6 work revision: one spoken action, one visible target, no response timeout. */
(function(root){'use strict';
root.SellaLessonSixGuided=function(host,{say,wait,done}){
 const art=root.SellaWorkLearning.art;let alive=true,resolveInput=null;
 const lines=[
 '오늘은 화면 속 오른손의 엄지와 검지를 만나 보자!',
 '짧고 통통한 엄지는 1번이야. 아래에 있는 1번 버튼을 눌러 봐.',
 '엄지 바로 옆 검지는 2번이야. 아래에 있는 2번 버튼을 눌러 봐.',
 '이 그림에서는 엄지가 도 위에 있어. 1번 엄지로 도를 누르는 걸 봐.',
 '이번에는 네 차례야. 계이름, 도! 도 건반을 눌러 봐.',
 '이 그림에서는 검지가 레 위에 있어. 2번 검지로 레를 누르는 걸 봐.',
 '이번에는 네가 화면의 레 건반을 눌러 봐.'
 ];
 function draw(number,keys){host.dataset.guidedStep=String(number)+(keys?'-key':'-finger');host.innerHTML='<div class="l6-guided">'+(keys?'<div class="lg-hand-stage">'+art.piano(60,true)+art.handArt('right')+'</div>':'<div class="l6-finger-picture">'+art.handArt('right')+'</div>')+'<div class="l6-choice-row">'+(!keys?'<button data-f="1" aria-label="1번 엄지">1<span>엄지</span></button><button data-f="2" aria-label="2번 검지">2<span>검지</span></button>':'')+'</div></div>';host.querySelectorAll('[data-lg-group]').forEach(b=>b.hidden=true);host.querySelectorAll('button').forEach(b=>b.disabled=true);host.querySelector('[data-lg-finger="'+number+'"]')?.classList.add('l6-show-finger');}
 async function speech(text,character='sami'){return await say(text,{character})&&alive;}
 async function input(number,keys,text){
  while(alive){
   const buttons=[...host.querySelectorAll(keys?'[data-lg-key]':'[data-f]')];let selected=false;
   const picked=new Promise(resolve=>{resolveInput=resolve;buttons.forEach(b=>{b.disabled=keys?![60,62].includes(Number(b.dataset.lgKey)):false;b.onclick=()=>{if(selected||b.disabled)return;selected=true;root.SellaWorkFeedback.touch(b,!keys);if(keys)root.SellaAudio.tone(Number(b.dataset.lgKey),.85,'piano',{channel:'learning'});b.classList.add('work-glow');buttons.forEach(x=>x.disabled=true);resolve(Number(keys?b.dataset.lgKey:b.dataset.f));};});});
   host.dataset.participation='waiting';const spoken=speech(text);const value=await picked;if(!alive)return false;if(!await spoken)return false;
   const expected=keys?(number===1?60:62):number;
   if(value===expected){host.dataset.participation='feedback';if(keys){await wait(1000);}else await wait(650);return alive;}
   await speech('괜찮아. 설명과 그림을 다시 보고 골라 보자.','ilo');if(!alive)return false;host.querySelectorAll('.work-glow').forEach(b=>b.classList.remove('work-glow'));
  }return false;
 }
 async function run(){draw(1,false);if(!await speech(lines[0]))return;
  for(const n of [1,2]){draw(n,false);if(!await input(n,false,lines[n]))return;}
  for(const n of [1,2]){draw(n,true);host.dataset.participation='demo';const midi=n===1?60:62,key=host.querySelector('[data-lg-key="'+midi+'"]');key.classList.add('lg-lit');if(!await speech(lines[n===1?3:5]))return;host.querySelector('[data-lg-finger="'+n+'"]')?.classList.add('lg-press');root.SellaAudio.tone(midi,.85,'piano',{channel:'learning'});await wait(1300);if(!alive)return;key.classList.remove('lg-lit');if(!await input(n,true,lines[n===1?4:6]))return;}
  if(alive)done();
 }
 run();return{destroy(){alive=false;resolveInput?.(null);},demo(){}};
};
})(window);
