/* Visual companions only. Musical timing and answer checks belong to the engine. */
(function(root){
 'use strict';
 const ASSETS='/samipang-month-one/frozen/005/approved-20261123-v1/assets/characters/';
 const whiteNotes=new Set([0,2,4,5,7,9,11]);
 const noteNames=['도','도♯','레','레♯','미','파','파♯','솔','솔♯','라','라♯','시'];
 const pitchScenes=['elevator','stepping','rocket'];
 const pulseScenes=['lantern','train','garden'];
 const titles={elevator:'소리 엘리베이터',stepping:'구름 징검다리',rocket:'별빛 로켓',lantern:'반짝 불빛',train:'칙칙 박자 기차',garden:'톡톡 꽃 정원'};
 const img=(name,cls='')=>`<img class="${cls}" src="${ASSETS}${name}.png" alt="" draggable="false">`;
 function sceneFor(params,lesson,scenes){return scenes.includes(params.scene)?params.scene:scenes[Math.abs((Number(lesson?.id)||1)-1)%scenes.length];}
 function sceneRoot(host,kind){return host?.matches?.('.cg-'+kind)?host:host?.querySelector?.('.cg-'+kind);}
 function pitchRange(params){
  const notes=(params.pairs||[[60,67]]).flat().filter(n=>Number.isInteger(n)&&n>=0&&n<=127);
  let low=Math.min(...(notes.length?notes:[60])),high=Math.max(...(notes.length?notes:[67]));
  if(low===high){low=Math.max(0,low-4);high=Math.min(127,high+4);}
  while(low>0&&!whiteNotes.has(low%12))low--;
  while(high<127&&!whiteNotes.has(high%12))high++;
  const whites=[];for(let n=low;n<=high;n++)if(whiteNotes.has(n%12))whites.push(n);
  return {low,high,whites};
 }
 function pitchHTML(params={},lesson={}){
  const scene=sceneFor(params,lesson,pitchScenes),{low,high,whites}=pitchRange(params),width=100/whites.length;
  const whiteHTML=whites.map((n,i)=>`<span class="cg-key cg-white-key" data-cg-key="${n}" data-cg-x="${(i+.5)*width}" style="left:${i*width}%;width:${width}%"><b>${noteNames[n%12]}</b><i class="cg-key-spark" aria-hidden="true">✦</i></span>`).join('');
  const blacks=[];for(let n=low;n<=high;n++)if(!whiteNotes.has(n%12)){const before=whites.filter(w=>w<n).length;blacks.push(`<span class="cg-key cg-black-key" data-cg-key="${n}" data-cg-x="${before*width}" style="left:${before*width}%;width:${width*.62}%"><span class="cg-key-spark" aria-hidden="true">✦</span></span>`);}
  // The crop ends at high C: the next C-sharp continues beyond the right edge.
  if(high%12===0)blacks.push(`<span class="cg-key cg-black-key cg-edge-key" data-cg-edge="${high+1}" aria-hidden="true" style="left:100%;width:${width*.62}%"></span>`);
  const details=scene==='elevator'?`<div class="cg-building"><div class="cg-floor">높은 소리 <b>↑</b></div><div class="cg-floor">중간</div><div class="cg-floor">낮은 소리</div><div class="cg-cabin" data-cg-lift>${img('sami-smile','cg-lift-face')}</div></div>`:scene==='stepping'?`<div class="cg-cloud-path">${[0,1,2,3,4].map(i=>`<span class="cg-cloud-step" style="--step:${i}">☁</span>`).join('')}<i class="cg-sound-bird cg-cloud-paw" data-cg-lift aria-label="삼이 발자국">🐾</i></div>`:`<div class="cg-space-map"><span class="cg-planet">🪐</span><span class="cg-space-star">✦</span><span class="cg-space-moon">☾</span><div class="cg-rocket" data-cg-lift>🚀<i>✦</i></div></div>`;
  return `<section class="cg-scene cg-pitch cg-${scene}" data-scene="${scene}" data-cg-low="${low}" data-cg-high="${high}" aria-label="${titles[scene]}. 낮은 소리는 왼쪽, 높은 소리는 오른쪽 건반이에요."><div class="cg-scene-top"><span class="cg-scene-title">${titles[scene]}</span><span class="cg-scene-tip">삼이의 발과 건반을 봐요</span></div><div class="cg-story">${details}<div class="cg-friend cg-friend-ilo">${img('ilo')}<span>같이 듣자!</span></div><div class="cg-friend cg-friend-sella">${img('sella')}<span>반짝반짝 ♪</span></div></div><div class="cg-keyboard-wrap"><div class="cg-pitch-actor" data-cg-actor style="left:${width*.5}%">${img('sami','cg-sami')}<span class="cg-paw-contact" aria-hidden="true">●</span><span class="cg-note-pop" data-cg-note aria-hidden="true">♪</span></div><div class="cg-piano" role="img" aria-label="피아노 ${noteNames[low%12]}부터 ${noteNames[high%12]}까지, ${high-low+1}개 건반">${whiteHTML}${blacks.join('')}</div></div><div class="cg-key-directions"><span>낮은 소리 ←</span><span data-cg-heard>소리를 기다려요 ♪</span><span>→ 높은 소리</span></div></section>`;
 }
 function pitchMove(host,midi){
  const scene=sceneRoot(host,'pitch');if(!scene)return;
  const key=scene.querySelector(`[data-cg-key="${Number(midi)}"]`);if(!key)return;
  pitchClear(host);
  const x=Number(key.dataset.cgX),ratio=(Number(midi)-Number(scene.dataset.cgLow))/Math.max(1,Number(scene.dataset.cgHigh)-Number(scene.dataset.cgLow));
  const actor=scene.querySelector('[data-cg-actor]');actor.style.left=x+'%';actor.classList.toggle('on-black',key.classList.contains('cg-black-key'));actor.style.setProperty('--note-height',Math.round(ratio*70)+'px');
  scene.style.setProperty('--pitch-rise',Math.round(ratio*86)+'px');scene.style.setProperty('--pitch-ratio',String(ratio));
  const lift=scene.querySelector('[data-cg-lift]');if(lift){lift.style.setProperty('--pitch-rise',Math.round(ratio*86)+'px');lift.style.setProperty('--pitch-x',Math.round(ratio*190)+'px');}
 }
 function pitchNote(host,midi){
  const scene=sceneRoot(host,'pitch');if(!scene)return;
  const key=scene.querySelector(`[data-cg-key="${Number(midi)}"]`);if(!key)return;
  pitchMove(host,midi);
  key.classList.add('is-playing');scene.classList.add('is-sounding');scene.dataset.playingNote=String(midi);scene.dataset.cgPitchTick=String((Number(scene.dataset.cgPitchTick||0)+1)%2);
  const label=noteNames[((Number(midi)%12)+12)%12];scene.querySelector('[data-cg-note]').textContent=label;
  scene.querySelector('[data-cg-heard]').textContent=label+' ♪';
 }
 function pitchClear(host){
  const scene=sceneRoot(host,'pitch');if(!scene)return;
  scene.classList.remove('is-sounding');delete scene.dataset.playingNote;
  scene.querySelectorAll('.cg-key.is-playing').forEach(el=>el.classList.remove('is-playing'));
 }
 function pulseHTML(params={},lesson={}){
  const scene=sceneFor(params,lesson,pulseScenes),bpm=Number(params.bpm)||80;
  const lights=[0,1,2,3].map(i=>`<span class="cg-beat-item" data-cg-beat="${i}" style="--beat-index:${i}"><i>${scene==='garden'?'✿':scene==='train'?'♪':'✦'}</i><b>${i+1}</b></span>`).join('');
  const activity=scene==='lantern'?`<div class="cg-lantern-string">${lights}</div><div class="cg-sami-drummer">${img('sami','cg-pulse-sami')}<span class="cg-mini-drum">🥁</span><i class="cg-drum-stick"></i></div>`:scene==='train'?`<div class="cg-train"><div class="cg-locomotive"><span class="cg-chimney"></span>${img('sami','cg-pulse-sami')}<b>♪</b></div>${lights}</div><div class="cg-track"></div>`:`<div class="cg-flower-bed">${lights}</div><div class="cg-gardener">${img('sami','cg-pulse-sami')}<span class="cg-water">💧</span></div><div class="cg-grass"></div>`;
  return `<section class="cg-scene cg-pulse cg-${scene}" data-scene="${scene}" data-cg-phase="idle" aria-label="${titles[scene]}"><div class="cg-scene-top"><span class="cg-scene-title">153SELLA · ${titles[scene]}</span><span class="cg-tempo" data-cg-tempo>${bpm<78?'느릿느릿':bpm<100?'또박또박':'통통통'} ♪</span></div><div class="cg-pulse-stage">${activity}<div class="cg-friend cg-friend-ilo">${img('ilo')}<span>준비됐니?</span></div><div class="cg-friend cg-friend-sella">${img('sella')}<span>함께 톡!</span></div></div><div class="cg-pulse-footer"><strong data-cg-pulse-caption>삼이의 시범을 봐요</strong><span class="cg-ready-dots" aria-hidden="true">${[0,1,2,3].map(i=>`<i data-cg-ready="${i}">${i+1}</i>`).join('')}</span></div></section>`;
 }
 function pulseCue(host,{phase='idle',index=-1,total=4,bpm=80}={}){
  const scene=sceneRoot(host,'pulse');if(!scene)return;
  const i=Number(index),n=Math.max(1,Number(total)||4),step=((i%4)+4)%4;
  scene.dataset.cgPhase=phase;scene.dataset.cgTick=String(Math.max(0,step)%2);scene.style.setProperty('--beat-ms',(60000/(Number(bpm)||80))+'ms');scene.style.setProperty('--beat-step',String(Math.max(0,step)));
  scene.classList.toggle('is-beating',i>=0&&phase==='demo');
  scene.querySelectorAll('[data-cg-beat]').forEach(el=>{const match=Number(el.dataset.cgBeat)===step;el.classList.toggle('is-lit',i>=0&&match&&['demo','response'].includes(phase));});
  scene.querySelectorAll('[data-cg-ready]').forEach(el=>{const j=Number(el.dataset.cgReady);el.classList.toggle('is-now',phase==='countin'&&j===step);el.classList.toggle('is-past',phase==='countin'&&j<step);});
  const captions={idle:'삼이의 시범을 봐요',demo:'삼이가 먼저! 눈으로 보고 귀로 들어요',countin:i>=0?(i+1===n?'곧 시작! 첫 불빛에 톡!':`준비 ${Math.min(i+1,n)} · 다음 불빛도 기다려요`):'준비! 같은 빠르기로 시작해요',response:i<0?'쉬어요. 네 박은 계속 가요.':i===0?'지금! 첫 박에 톡!':'내 차례! 불빛 하나에 톡!',feedback:'친구들과 박자를 맞췄어요'};
  const caption=scene.querySelector('[data-cg-pulse-caption]');caption.textContent=captions[phase]||captions.idle;
  scene.querySelector('[data-cg-tempo]').textContent=(bpm<78?'느릿느릿':bpm<100?'또박또박':'통통통')+' ♪';
  const ilo=scene.querySelector('.cg-friend-ilo span'),sella=scene.querySelector('.cg-friend-sella span');
  ilo.textContent=phase==='countin'?'같이 준비!':phase==='response'?'톡! 톡!':'삼이를 봐요';sella.textContent=phase==='response'?'잘 듣고 톡!':phase==='feedback'?'다시 해 볼까?':'함께 기다려요';
 }
 function clear(host){pitchClear(host);const scene=sceneRoot(host,'pulse');if(!scene)return;scene.classList.remove('is-beating');scene.dataset.cgPhase='idle';scene.querySelectorAll('.is-lit,.is-now,.is-past').forEach(el=>el.classList.remove('is-lit','is-now','is-past'));}
 root.SellaCharacterGames={pitchHTML,pitchMove,pitchNote,pitchClear,pulseHTML,pulseCue,clear};
})(typeof window!=='undefined'?window:globalThis);
