/* Lesson 5 only: aligned instrument and continuous crayon tracing. */
(function(root){
'use strict';
const params=new URLSearchParams(location.search);
const faLesson=params.get('course')==='month-one' && params.get('lesson')==='12';
if(!faLesson && params.get('lesson')!=='5')return;
if(!faLesson)document.getElementById('lessonWork').classList.add('lesson-five');
const original=root.SellaWorkDiversity.create;
root.SellaWorkDiversity.create=function(host,row,done){
 if(row.lesson!==5 && !(faLesson && row.lesson===12))return original(host,row,done);
 let alive=true,step=0,active=null,last=null,selected=false,finished=false,ctx=null,lastSound=0,completing=false,speech=Promise.resolve();
 const covered=[new Set(),new Set()],paths=faLesson?[{x:370,y:22,w:260,h:200,color:'#f0449d'},{x:312,y:42,w:58,h:258,color:'#3489e8'}]:[{x:70,y:22,w:160,h:200,color:'#f0449d'},{x:12,y:42,w:58,h:258,color:'#3489e8'}];
 const note=faLesson?"파":"도",group=faLesson?"세":"두";
 const points=p=>Array.from({length:100},(_,i)=>{const t=i%25/25;return i<25?[p.x+t*p.w,p.y]:i<50?[p.x+p.w,p.y+t*p.h]:i<75?[p.x+p.w-t*p.w,p.y+p.h]:[p.x,p.y+p.h-t*p.h];});
 const allPoints=paths.map(points),ns='http://www.w3.org/2000/svg';
 function scratch(){if(root.SellaAudio.muted)return;const C=root.AudioContext||root.webkitAudioContext;if(!C)return;ctx ||= new C();if(ctx.state==='suspended')ctx.resume();if(ctx.currentTime-lastSound<.055)return;lastSound=ctx.currentTime;const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.07),ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/a.length);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=.65;g.gain.value=.035;s.connect(f).connect(g).connect(ctx.destination);s.start();s.onended=()=>{s.disconnect();f.disconnect();g.disconnect();};}
 host.innerHTML=`<section class="l5-paint"><p data-paint-instruction role="status"></p><div class="l5-palette"><button data-color="0" aria-label="핑크색 크레파스">🖍 <span>핑크 · ${group} 검은건반</span></button><button data-color="1" aria-label="파랑색 크레파스">🖍 <span>파랑 · ${note}</span></button></div><div class="l5-progress"><strong data-progress>0%</strong><progress max="100" value="0" aria-label="색칠 완성률"></progress></div><svg class="l5-instrument" viewBox="0 0 700 330" aria-label="${group} 검은건반 묶음과 바로 왼쪽 ${note}의 테두리 색칠"><g>${Array.from({length:7},(_,i)=>`<rect x="${i*100+2}" y="30" width="98" height="280" rx="5" fill="#fffaf0" stroke="#746457" stroke-width="2"/>`).join('')}${[1,2,4,5,6].map(i=>`<rect x="${i*100-22}" y="30" width="44" height="180" rx="5" fill="#252323" stroke="#100e0c" stroke-width="2"/>`).join('')}<text x="${faLesson?348:48}" y="280" text-anchor="middle" fill="#345b8a" font-size="30">${note}</text></g><g data-outline></g><g data-strokes></g></svg><button data-explain>다시 설명 듣기</button></section>`;
 const svg=host.querySelector('svg'),instruction=host.querySelector('[data-paint-instruction]');
 function paintState(){const p=paths[step];instruction.textContent=step===0?'핑크색을 고르고 두 검은건반 묶음의 테두리를 쓱싹쓱싹 칠해 봐.':'파랑색을 고르고 두 검은건반 바로 왼쪽 도의 테두리를 칠해 봐.';if(faLesson)instruction.textContent=step===0?'핑크색을 골라 세 검은건반 묶음을 따라 칠해 봐.':'파랑색을 골라 파 건반의 테두리를 칠해 봐.';host.querySelector('[data-outline]').innerHTML=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="2" fill="none" stroke="${p.color}" stroke-opacity=".4" stroke-width="14" stroke-dasharray="4 8"/>`;host.querySelectorAll('[data-color]').forEach(b=>{b.disabled=Number(b.dataset.color)!==step;b.classList.remove('selected');});updateProgress(0);}
 function updateProgress(value){host.querySelector('[data-progress]').textContent=value+'%'+(value===100?' · 다 칠했어!':'');host.querySelector('progress').value=value;}
 function explain(){const own=step;
 if(faLesson){
  host.querySelector('[data-explain]').disabled=true;
  const cue=step===0?['sella','검은건반 세 개가 모인 곳을 봐.','/samipang-month-one/assets/audio/review160/REVIEW-5522739e991ec181.mp3']:['sami','이 묶음 바로 왼쪽 흰건반이 파야!','/samipang-month-one/assets/audio/review160-v3/REVIEW-94d2f07d64c83f43.mp3'];
  speech=(async()=>{await row.voice(...cue);if(alive&&step===own)await row.voice('ilo','칠하고 싶은 색을 골라 봐. 손가락으로 큰 테두리를 따라 쭉 칠해 줘. 다 칠하면 손을 떼어 봐.','/samipang-month-one/assets/audio/owner-standard-20261119/WORK-42e86d240a927303.mp3');if(alive&&!finished)host.querySelector('[data-explain]').disabled=false;})();return speech;
 }const cue=step===0?{text:'검은건반 두 개가 모인 곳을 봐.',character:'sella'}:{text:'이 묶음 바로 왼쪽 흰건반이 도야!',character:'sami'};const action=instruction.textContent;speech=(async()=>{await root.SellaSoloGuide.say(cue.text,{character:cue.character});if(alive&&step===own)await root.SellaSoloGuide.say(action,{character:cue.character});})();return speech;}
 async function completeStep(){if(completing||finished)return;completing=true;active=null;last=null;updateProgress(100);const p=paths[step];host.querySelector('[data-strokes]').insertAdjacentHTML('beforeend',`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="2" fill="none" stroke="${p.color}" stroke-width="12" stroke-linejoin="round"/>`);host.querySelector('[data-outline]').innerHTML='';await speech;if(!alive)return;await new Promise(r=>root.SellaWorkClock.set(r,1000));if(!alive)return;if(step===0){step=1;selected=false;completing=false;paintState();explain();}else{finished=true;host.querySelectorAll('[data-color], [data-explain]').forEach(b=>b.disabled=true);instruction.textContent=group+' 검은건반은 핑크! 바로 왼쪽 '+note+'는 파랑!';if((faLesson?await row.voice('sami','잘했어!','/samipang-month-one/assets/audio/lesson-001-final-20261119/card-praise.mp3'):await root.SellaWorkFeedback.praise())&&alive)done();}}
 host.querySelector('[data-explain]').onclick=explain;
 host.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{if(Number(b.dataset.color)!==step||finished||completing)return;selected=true;b.classList.add('selected');root.SellaWorkFeedback.touch(b);});
 const position=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*700/r.width,(e.clientY-r.top)*330/r.height];};
 const distance=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],d=x*x+y*y,t=d?Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/d)):0;return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y);};
 svg.onpointerdown=e=>{if(!selected||finished||completing)return;active=e.pointerId;last=position(e);svg.setPointerCapture(active);e.preventDefault();};
 svg.onpointermove=e=>{if(active!==e.pointerId||finished||completing)return;const now=position(e);if(Math.hypot(now[0]-last[0],now[1]-last[1])<1)return;let hit=false;allPoints[step].forEach((p,i)=>{if(distance(p,last,now)>17)return;hit=true;if(covered[step].has(i))return;covered[step].add(i);const q=allPoints[step][(i+1)%100],line=document.createElementNS(ns,'line');for(const[k,v]of Object.entries({x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:paths[step].color,'stroke-width':12,'stroke-linecap':'round',opacity:.84}))line.setAttribute(k,v);host.querySelector('[data-strokes]').append(line);});if(hit)scratch();last=now;updateProgress(covered[step].size);if(covered[step].size>=95)completeStep();e.preventDefault();};
 svg.onpointerup=()=>{active=null;last=null;};
 svg.onpointercancel=svg.onlostpointercapture=()=>{active=null;last=null;};
 paintState();explain();return{destroy(){alive=false;root.SellaSoloGuide.cancel();ctx?.close();host.replaceChildren();},demo(){},snapshot(){return{step,covered:covered.map(s=>s.size),finished};}};
};
})(window);
/* A single transfer task replaces the repeated keyboard questions after painting. */
(function(root){
root.SellaLessonFivePicture=function(host,done,voice){
 const fa=!!voice,note=fa?"파":"도",group=fa?"세":"두";
 let alive=true,locked=false;
 const text='이번에는 도의 자리를 찾아 그림을 완성해 보자! 두 검은건반 바로 왼쪽에 도가 있는 그림을 골라 봐.';
 const keyboard=pos=>`<svg viewBox="0 0 ${fa?400:300} 190" aria-hidden="true">${(fa?[0,1,2,3]:[0,1,2]).map(i=>`<rect x="${i*98+2}" y="4" width="96" height="180" rx="7" fill="#fffaf0" stroke="#746457" stroke-width="3"/>`).join('')}${(fa?[1,2,3]:[1,2]).map(i=>`<rect x="${i*98-22}" y="4" width="44" height="110" rx="5" fill="#252323"/>`).join('')}<text x="${pos*98+50}" y="160" text-anchor="middle" fill="#345b8a" font-size="38" font-weight="bold">${note}</text></svg>`;
 host.innerHTML=`<section class="l5-picture"><h2>${note}의 자리 그림을 완성해요</h2><div class="l5-picture-slot" aria-label="완성할 그림">?</div><div class="l5-picture-choices">${[1,0,2].map((pos,i)=>`<button data-picture="${pos}" aria-label="${i+1}번 건반 그림">${keyboard(pos)}</button>`).join('')}</div><p data-picture-feedback>${note}는 ${group} 검은건반의 어느 쪽에 있을까?</p></section>`;
 const instruction=fa?voice('sella','세 개 묶음 바로 왼쪽 흰건반이 파야.','/samipang-month-one/assets/audio/review160/REVIEW-bfccd81f8b7c7f50.mp3').then(()=>alive&&voice('ilo','알맞은 표지를 먼저 눌러 봐.','/samipang-month-one/assets/month-one/picture-guide.mp3')):root.SellaSoloGuide.say(text,{character:'sami'});
 host.querySelectorAll('[data-picture]').forEach(button=>button.onclick=async()=>{if(locked||!alive)return;root.SellaWorkFeedback.touch(button);if(button.dataset.picture!=='0'){host.querySelector('[data-picture-feedback]').textContent=group+' 검은건반 바로 왼쪽을 찾아봐!';button.classList.add('l5-try-again');root.SellaWorkClock.set(()=>button.classList.remove('l5-try-again'),500);return;}locked=true;host.querySelectorAll('button').forEach(b=>b.disabled=true);host.querySelector('.l5-picture-slot').innerHTML=keyboard(0);host.querySelector('[data-picture-feedback]').textContent='맞아! '+group+' 검은건반 바로 왼쪽은 '+note+'!';root.SellaAudio.tone(fa?65:60,.85,'piano',{channel:'learning'});await instruction;if(!alive)return;if(fa)await voice('sami','이 묶음 바로 왼쪽 흰건반이 파야!','/samipang-month-one/assets/audio/review160-v3/REVIEW-94d2f07d64c83f43.mp3');else await root.SellaSoloGuide.say('이 묶음 바로 왼쪽 흰건반이 도야!',{character:'sami'});if(!alive)return;await new Promise(r=>root.SellaWorkClock.set(r,1800));if(alive)done();});
 return{destroy(){alive=false;root.SellaSoloGuide.cancel();},snapshot(){return{kind:'picture-transfer',completed:locked};}};
};
})(window);
