/* Review-only lesson: existing staff renderer and voice candidates; no student writes. */
window.Lesson5Journey=({document:doc,cues})=>{
 const $=s=>doc.querySelector(s),play=$('#play'),cast={ilo:'일오',sami:'삼이',sella:'셀라'};
 let stage=0,audio=null,epoch=0,paused=false,busy=false,timer=null,activity=null,replay=null,continuation=null;const events=[];
 function log(type,data={}){events.push({stage,type,...data});$('#record').textContent=JSON.stringify({lesson:5,completed:type==='complete',actualListeningVerified:false,actualChildDurationVerified:false,productionDataWritten:false,events},null,2)}
 function stop(){window.SellaAudio.stop('pilot-anchor');epoch++;clearTimeout(timer);timer=null;audio?.pause();if(audio){audio.onended=null;audio.onerror=null}audio=null;busy=false;activity?.setEnabled(false)}
 function say(kind,done=()=>{}){stop();const c=cues.find(x=>x.kind===kind);busy=true;continuation=()=>say(kind,done);replay=continuation;if(!c){$('#status').textContent='안내 음성 확인이 필요해요.';return}$('#speech').textContent=c.text;$('#friend').src=`assets/comic-hd/${c.speaker}-001.png`;$('#friend').alt=cast[c.speaker];const e=epoch;audio=new Audio(c.audio);audio.onended=()=>{if(e!==epoch||paused)return;audio=null;busy=false;continuation=null;log('voice-ended',{kind,speaker:c.speaker});done()};const fail=()=>{if(e===epoch)$('#status').textContent='🔊로 안내를 다시 들어 주세요.'};audio.onerror=fail;audio.play().catch(fail)}
 function series(kinds,done){const go=i=>i===kinds.length?done():say(kinds[i],()=>go(i+1));go(0)}
 function later(fn){busy=true;continuation=()=>later(fn);const e=epoch;timer=setTimeout(()=>{if(e!==epoch||paused)return;busy=false;continuation=null;fn()},800)}
 function next(){later(()=>{stage++;render()})}
 function view(html){stop();play.classList.remove('anchor-transfer');activity?.destroy();activity=null;play.innerHTML=html;$('#status').textContent='';$('#world').dataset.activity='anchor-'+stage;log('stage-enter')}
 function keyboard(kind,groupOnly=false){view('<div class="delivery-letter" aria-hidden="true">✉</div>'+window.PilotKeyanchorData.piano);play.querySelectorAll('[data-lg-key]').forEach(b=>{b.disabled=groupOnly;b.onclick=()=>answer(Number(b.dataset.lgKey)===60,b)});play.querySelectorAll('[data-lg-group]').forEach(b=>{b.disabled=!groupOnly;b.onclick=()=>answer(Number(b.dataset.lgGroup)===2,b)});say(kind)}
 function answer(correct,b){if(busy||paused)return;log('answer',{correct});const respond=()=>{if(!correct){b.classList.add('misdelivery');say('retry',()=>b.classList.remove('misdelivery'));return}b.classList.add('delivered');say('success',next)};if(!b.hasAttribute('data-lg-key')){respond();return}const midi=Number(b.dataset.lgKey),e=epoch;busy=true;continuation=()=>answer(correct,b);window.SellaAudio.unlock(['piano']).then(ok=>{if(e!==epoch||paused)return;if(!ok){$('#status').textContent='소리를 다시 불러와 주세요.';return}window.SellaAudio.tone(midi,.55,'piano',{channel:'pilot-anchor'});log('key-sound',{midi,correct});later(respond)})}
 function render(){
 if(stage===0){keyboard('groups',true);return}
 if(stage===1){view(window.PilotKeyanchorData.piano);play.querySelectorAll('button').forEach(b=>b.disabled=true);play.querySelector('[data-lg-group="2"]').classList.add('delivered');say('look',()=>{play.querySelector('[data-lg-key="60"]').classList.add('delivered');say('explain',next)});return}
 if(stage===2){keyboard('instruction');return}
 if(stage===3){keyboard('instruction');play.classList.add('anchor-transfer');return}
 if(stage===4){keyboard('think');return}
 view('<p>도 건반에 편지가 도착했어요!</p>');say('finish',()=>{log('complete');const b=doc.createElement('button');b.textContent='삼이팡 월드로 날아가기!';b.disabled=true;b.setAttribute('aria-describedby','world-pending');play.append(b);play.insertAdjacentHTML('beforeend','<p id="world-pending" role="status">월드가 열리면 함께 날아가요.</p>')})
 }
 function start(){stop();paused=false;stage=0;events.length=0;render()}
 $('#world').dataset.lesson='5';document.title='삼이팡 · 도 건반 우체국';$('#world').style.backgroundImage="url('assets/adventure/piano-workshop.webp')";$('#speech').textContent='도 건반에 편지를 배달해요.';
 $('#repeat').onclick=()=>{if(!paused)replay?.()};$('#pause').onclick=()=>{if(paused)return;const pending=continuation;stop();continuation=pending;paused=true;$('#rest').showModal()};$('#resume').onclick=()=>{paused=false;$('#rest').close();if(continuation)continuation();else activity?.setEnabled(true)};$('#restart').onclick=start;
 $('#rest').addEventListener('cancel',e=>e.preventDefault());
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&!paused)$('#pause').click()});window.addEventListener('pagehide',stop);
 const list=doc.querySelector('.review ul');list.innerHTML='';cues.forEach(c=>{const li=doc.createElement('li');li.textContent=cast[c.speaker]+' · '+c.text;const a=doc.createElement('audio');a.controls=true;a.preload='none';a.src=c.audio;li.append(a);list.append(li)});
 doc.querySelectorAll('.review p').forEach(p=>{if(p.textContent.startsWith('1차시 구성안'))p.textContent='5차시 연결 초안: 두 검은건반 복습 → 도 시범 → 편지 배달 → 다른 배치 → 독립 확인 → 마무리. 실제 청취·아동 10분·조작 시범 추가 검수 미완.'});
 play.innerHTML='<button id="start">▶ 같이 놀자!</button>';$('#start').onclick=start;
};
