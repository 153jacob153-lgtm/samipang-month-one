/* Review-only lesson: existing staff renderer and voice candidates; no student writes. */
window.Lesson4Journey=({document:doc,cues})=>{
 const $=s=>doc.querySelector(s),play=$('#play'),cast={ilo:'일오',sami:'삼이',sella:'셀라'};
 let stage=0,audio=null,epoch=0,paused=false,busy=false,timer=null,activity=null,replay=null,continuation=null;const events=[];
 function log(type,data={}){events.push({stage,type,...data});$('#record').textContent=JSON.stringify({lesson:4,completed:type==='complete',actualListeningVerified:false,actualChildDurationVerified:false,productionDataWritten:false,events},null,2)}
 function stop(){epoch++;clearTimeout(timer);timer=null;audio?.pause();if(audio){audio.onended=null;audio.onerror=null}audio=null;busy=false;activity?.setEnabled(false)}
 function say(kind,done=()=>{}){stop();const c=cues.find(x=>x.kind===kind);busy=true;continuation=()=>say(kind,done);replay=continuation;if(!c){$('#status').textContent='안내 음성 확인이 필요해요.';return}$('#speech').textContent=c.text;$('#friend').src=`assets/comic-hd/${c.speaker}-001.png`;$('#friend').alt=cast[c.speaker];const e=epoch;audio=new Audio(c.audio);audio.onended=()=>{if(e!==epoch||paused)return;audio=null;busy=false;continuation=null;log('voice-ended',{kind,speaker:c.speaker});done()};const fail=()=>{if(e===epoch)$('#status').textContent='🔊로 안내를 다시 들어 주세요.'};audio.onerror=fail;audio.play().catch(fail)}
 function series(kinds,done){const go=i=>i===kinds.length?done():say(kinds[i],()=>go(i+1));go(0)}
 function later(fn){busy=true;continuation=()=>later(fn);const e=epoch;timer=setTimeout(()=>{if(e!==epoch||paused)return;busy=false;continuation=null;fn()},800)}
 function next(){later(()=>{stage++;render()})}
 function view(html){stop();activity?.destroy();activity=null;play.innerHTML=html;$('#status').textContent='';$('#world').dataset.activity='staff-'+stage;log('stage-enter')}
 function choose(pos,kind){view(window.PilotStaffData[pos].svg+'<div class="staff-choice"><button data-answer="line">줄 위</button><button data-answer="space">줄 사이</button></div>');play.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(busy||paused)return;const correct=b.dataset.answer===window.PilotStaffData[pos].answer;log('answer',{pos,correct});if(correct){b.setAttribute('aria-pressed','true');say('success',next)}else say('retry')});say(kind)}
 function render(){
  if(stage===0){view('<div class="staff-demo">'+window.PilotStaffData[2].svg+window.PilotStaffData[3].svg+'</div>');series(['line','space'],next);return}
  if(stage===1){choose(6,'question');return}
  if(stage===2){view('<p>줄 사이에 음표 머리를 놓아요.</p><div id="staff-host"></div>');activity=window.StaffPlacementPlay({host:$('#staff-host'),target:'space',onAnswer:e=>{log('placement',e);if(e.correct)say('success',next);else say('retry',()=>activity.setEnabled(true))}});say('space',()=>activity.setEnabled(true));return}
  if(stage===3){choose(5,'think');return}
  view('<p>줄 위와 줄 사이를 찾았어요!</p>');say('finish',()=>{log('complete');const b=doc.createElement('button');b.textContent='삼이팡 월드로 날아가기!';b.disabled=true;b.setAttribute('aria-describedby','world-pending');play.append(b);play.insertAdjacentHTML('beforeend','<p id="world-pending" role="status">월드가 열리면 함께 날아가요.</p>')})
 }
 function start(){stop();paused=false;stage=0;events.length=0;render()}
 $('#world').dataset.lesson='4';document.title='삼이팡 · 줄과 칸 놀이터';$('#world').style.backgroundImage="url('assets/adventure/piano-workshop.webp')";$('#speech').textContent='음표 머리의 자리를 찾아요.';
 $('#repeat').onclick=()=>{if(!paused)replay?.()};$('#pause').onclick=()=>{if(paused)return;const pending=continuation;stop();continuation=pending;paused=true;$('#rest').showModal()};$('#resume').onclick=()=>{paused=false;$('#rest').close();if(continuation)continuation();else activity?.setEnabled(true)};$('#restart').onclick=start;
 $('#rest').addEventListener('cancel',e=>e.preventDefault());
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&!paused)$('#pause').click()});window.addEventListener('pagehide',stop);
 const list=doc.querySelector('.review ul');list.innerHTML='';cues.forEach(c=>{const li=doc.createElement('li');li.textContent=cast[c.speaker]+' · '+c.text;const a=doc.createElement('audio');a.controls=true;a.preload='none';a.src=c.audio;li.append(a);list.append(li)});
 doc.querySelectorAll('.review p').forEach(p=>{if(p.textContent.startsWith('1차시 구성안'))p.textContent='4차시 연결 초안: 줄/칸 시범 → 분류 → 표지 놓기 → 독립 확인 → 마무리. 3차시 복습·조작 시범·전체 10분 구성은 추가 작업 중이며 완료본이 아닙니다.'});
 play.innerHTML='<button id="start">▶ 같이 놀자!</button>';$('#start').onclick=start;
};
