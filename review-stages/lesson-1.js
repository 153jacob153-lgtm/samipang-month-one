/* Independent review: does not write student progress or change the production curriculum. */
window.Lesson1Journey = function ({document:doc,cues}) {
  const updatedLines = [["drag","ilo","초대장을 손가락으로 눌러서 검은건반 두 개 위로 끌어다 놓아 줘."],["again","sella","이번에도 검은건반 두 개 묶음을 찾아보자!"],["route-ok","ilo","맞았어! 순서대로 잘 눌렀어!"],["repeat-route","ilo","한 번 더 따라 해 보자!"],["more","sami","나머지도 뒤집어 봐!"],["match","sami","그림과 설명을 잘 봐! 똑같은 그림 찾기야. 검은건반 두 개 그림과 똑같은 것을 찾아서 빈칸에 붙여 봐!"],["match-ok","ilo","맞았어! 그림과 같은 검은건반 두 개를 찾았어!"],["trace","ilo","검은건반 두 개의 테두리를 따라서 쓱싹쓱싹 색칠해 줘."],["trace-ok","ilo","맞았어! 검은건반 두 개 자리 색칠을 잘했어!"]];
  cues = cues.concat(updatedLines.map(([kind, speaker, text]) => ({
    kind, speaker, text, audioId: kind, audio: '/samipang-month-one/review-stages/lesson-1-audio/' + kind + '.mp3'
  })));
  const style = doc.createElement('style');
  style.textContent = `
    #play .discover-board .art-blacks button {position:absolute;top:0;width:21.333333%;height:100%;min-width:0;min-height:0;margin:0;padding:0;border:0;border-radius:0 0 5px 5px;background:#171717;box-shadow:none;transform:none}
    @keyframes guideKey {from {box-shadow:inset 0 0 0 3px #e8ab26} to {box-shadow:inset 0 0 0 5px #ffe663,inset 0 0 20px 5px #e8ab26}}
    #play .discover-board .art-blacks button.touched {background:#427d78;box-shadow:inset 0 0 0 4px #ffe663}
    #play [data-key].guide {animation:guideKey .75s ease-in-out infinite alternate}
    #play #parcel {touch-action:none;user-select:none;cursor:grab}
    #play #parcel img {pointer-events:none}
    #play #sign-slot {width:min(42vw,250px);min-height:110px}
  `;
  doc.head.append(style);
  const three = new URLSearchParams(location.search).get('lesson') === '11';
  const targetGroup=three ? 3 : window.PilotLearningData[1].group;
  const blackNotes=three ? [66,68,70] : [61,63];
  if(three){
    const overrides={
      question:['ilo','이번엔 검은건반 세 개를 찾아볼까?','/samipang-month-one/assets/audio/review160/REVIEW-5e4c2899b7d0f4ca.mp3'],
      explain:['sella','검은건반 세 개가 모인 곳을 봐.','/samipang-month-one/assets/audio/review160/REVIEW-5522739e991ec181.mp3'],
      demo:['sami','하나씩 짚어 볼게. 하나, 둘, 셋!','/samipang-month-one/assets/audio/review160/REVIEW-71b21b8007ac0947.mp3'],
      drag:['ilo','초대장을 손가락으로 눌러서 끌어다 놓아 줘.','/samipang-month-one/assets/month-one/parcel-guide.mp3'],
      again:['sella','이번에는 검은건반 세 개 묶음을 찾아보자!','/samipang-month-one/assets/audio/review160/REVIEW-bdb967d81c3da21d.mp3'],
      trace:['ilo','칠하고 싶은 색을 골라 봐. 손가락으로 큰 테두리를 따라 쭉 칠해 줘. 다 칠하면 손을 떼어 봐.','/samipang-month-one/assets/audio/owner-standard-20261119/WORK-42e86d240a927303.mp3'],
      finish:['sami','오늘도 정말 잘했어! 삼이팡 월드로 날아가자! 밑에 버튼을 클릭해 봐!','/samipang-month-one/review-stages/lesson-4-audio/world.mp3']
    };
    for(const [key,from] of Object.entries({'final-delivery':'question',payoff:'card-praise',match:'repair','match-ok':'card-praise','trace-ok':'card-praise','paint-action':'instruction'})){
      overrides[key]=overrides[from] || (({speaker,text,audio})=>[speaker,text,audio])(cues.find(c=>c.kind===from));
    }
    cues=Object.entries(overrides).map(([kind,[speaker,text,audio]])=>({kind,speaker,text,audio,audioId:kind})).concat(cues);
  }
  doc.querySelector('#world').dataset.lesson='1';
  const $=s=>doc.querySelector(s), names={ilo:'일오',sami:'삼이',sella:'셀라'};
  // Anchor the unmodified transparent-looking line logo to the round frame in the cover-scaled room.
  function placeWallLogo(){const world=$('#world'),brand=world.querySelector('.brand'),r=world.getBoundingClientRect();if(!brand||!r.width||!r.height)return;const scale=Math.max(r.width/1440,r.height/810);brand.src='assets/brand/153sella-logo-current.png';Object.assign(brand.style,{display:'block',left:`${(r.width-1440*scale)/2+1110*scale}px`,top:`${(r.height-810*scale)/2+149*scale}px`,right:'auto',width:`${230*scale}px`,height:`${230*scale}px`,borderRadius:'0',transform:'translate(-50%,-50%)',pointerEvents:'none',mixBlendMode:'multiply'});}
  if(window.ResizeObserver)new window.ResizeObserver(placeWallLogo).observe($('#world'));
  window.addEventListener('resize',placeWallLogo);placeWallLogo();
  const plan=[['발견 · 검은건반 직접 짚기',75],['배달 · 두 친구에게 초대장 놓기',90],['응용 · 반짝이는 건반 순서',100],['응용 · 그림 카드 짝 찾기',90],['수리 · 떨어진 건반 표지 붙이기',75],['창작 · 초대장 테두리 꾸미기',100],['복습 · 도움 없이 찾아 배달',50],['마무리 · 오늘 만든 초대장',20]];
  let stage=0, audio=null, token=0, busy=false, paused=false, continuation=null, replay=null, timer=null, started=0, stageAt=0, pauseAt=0, pauseTotal=0, finished=false;
  const events=[],durations=Array(8).fill(0);let delivery=0,selected=false,sequenceReplay=null;
  const now=()=>Date.now();
  const sound=window.SellaAudio;
  const letter=()=>`<span class="sella-letter" role="img" aria-label="153셀라 초대장"><span class="letter-flap"></span><img src="assets/brand/153sella-logo-current.png" alt="153셀라"/><span class="letter-caption">음악 놀이터 초대장</span></span>`;
  $('#play').addEventListener('click',e=>{if(!busy&&!paused&&e.target.matches('.white[data-midi]'))note(+e.target.dataset.midi);});
  function note(midi){sound?.tone(midi,.5,'piano',{gain:.14,channel:'lesson1-keys'});log('piano-note',{midi});}
  function tap(){sound?.sample('wood',.065,{level:.07,channel:'lesson1-touch'});}
  $('#play').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||busy||paused)return;b.classList.add('press-flash');setTimeout(()=>b.classList.remove('press-flash'),250);if(!b.matches('[data-key],[data-sequence],.group,[data-card],[data-sign],#sign-slot'))tap();},true);
  function report(){return {lesson:three?11:1,targetSeconds:600,plan:plan.map(([activity,seconds])=>({activity,seconds})),actualSeconds:started?Math.round(((finished?stageAt:paused?pauseAt:now())-started-pauseTotal)/1000):0,stageSeconds:durations.map(Math.round),completed:finished,events,actualListeningVerified:false,physicalMobileVerified:false,childDurationVerified:false,productionDataWritten:false};}
  function log(type,data={}){events.push({type,stage,...data});$('#record').textContent=JSON.stringify(report(),null,2);}
  function stop(){sound?.stop("lesson1-touch");token++;clearTimeout(timer);timer=null;if(audio){audio.pause();audio.onended=null;audio.onerror=null;audio=null;}busy=false;}
  function wait(fn,ms=650){continuation=fn;busy=true;const v=token;timer=setTimeout(()=>{if(v!==token||paused)return;timer=null;continuation=null;busy=false;fn();},ms);}
  function say(kind,done=()=>{}){const pending=Math.max(sound?.pendingMilliseconds?.('lesson1-keys')||0,sound?.pendingMilliseconds?.('lesson1-touch')||0);if(pending>0){wait(()=>say(kind,done),pending+80);return;}stop();const c=cues.find(c=>c.kind===kind);replay=kind;continuation=done;busy=true;if(!c){$('#status').textContent='이 안내 음성은 검수 대기 중이에요.';log('missing-voice',{kind});return;}$('#friend').src=`assets/comic-hd/${c.speaker}-001.png`;$('#friend').alt=names[c.speaker];$('#speech').textContent=c.text;const v=token;let ended=false;audio=new Audio(c.audio);audio.onended=()=>{if(v!==token||paused||ended)return;ended=true;audio=null;busy=false;continuation=null;log('voice-ended',{kind,speaker:c.speaker,id:c.audioId});done();};audio.onerror=()=>{$('#status').textContent='🔊를 눌러 다시 들어요.';log('audio-error',{kind});};audio.play().catch(()=>{$('#status').textContent='🔊를 눌러 설명을 들어요.';log('audio-blocked',{kind});});}
  function series(kinds,done){const next=i=>i===kinds.length?done():say(kinds[i],()=>next(i+1));next(0);}
  function enter(n){stop();const t=now();if(started)durations[stage]+=(t-stageAt)/1000;stage=n;stageAt=t;replay=null;continuation=null;$('#status').textContent='';$('#world').dataset.activity=['discover','deliver','sequence','cards','repair','decorate','recall','finish'][n];log('stage-enter',{activity:plan[n][0]});}
  function advance(){openStage(stage+1);}
  function openStage(next){enter(next); refreshReview(); if(stage===0){discover();return;}if(stage===1){delivery=0;deliver();}else if(stage===2)sequenceGame();else if(stage===3)cards();else if(stage===4)repair();else if(stage===5)decorate();else if(stage===6){delivery=0;deliver(true);}else finish();}
  function done(kind='success'){say(kind,()=>wait(advance));}
  function keyArt(count=2){const whites=count===2?3:4;return `<span class="key-art" aria-hidden="true">${'<i></i>'.repeat(whites)}<span class="art-blacks">${Array.from({length:count},(_,i)=>`<b style="left:${(i+1-.32)/whites*100}%;width:${.64/whites*100}%"></b>`).join('')}</span></span>`;}
  function keyboard(reverse=false){const groups=reverse?[[1,3],[5,2]]:[[1,2],[4,3]];return `<div class="keyboard">${(reverse?[65,67,69,71,72,74,76]:[60,62,64,65,67,69,71]).map(m=>`<span class="white" data-midi="${m}"></span>`).join('')}${groups.map(([p,n],i)=>`<button class="group" data-count="${n}" style="left:${(p-.32)/7*100}%;width:${(n-.36)/7*100}%" aria-label="${i+1}번째 검은건반 묶음" >${Array.from({length:n},(_,k)=>`<span class="black" data-midi="${(reverse?[[66,68,70],[73,75]]:[[61,63],[66,68,70]])[i][k]}" style="position:absolute;left:${k/(n-.36)*100}%;width:${.64/(n-.36)*100}%"></span>`).join('')}</button>`).join('')}</div>`;}
  function playablePair(attribute) {
    const labels=three?['왼쪽','가운데','오른쪽']:['왼쪽','오른쪽'];
    const whites=targetGroup+1;
    return `<span class="key-art">${'<i></i>'.repeat(whites)}<span class="art-blacks">${labels.map((label,i)=>`<button type="button" ${attribute}="${i}" aria-label="${label} 검은건반" style="left:${(i+.68)/whites*100}%;width:${.64/whites*100}%"></button>`).join('')}</span></span>`;
  }
  function discover(){
    $('#play').innerHTML=`<div class="discover-board">${playablePair('data-key')}<div id="dots" aria-live="polite"></div></div>`;
    let touched=0;
    const dots=()=>$('#dots').textContent=blackNotes.map((_,i)=>i<touched?'●':'○').join(' ');
    dots();
    doc.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{
      if(paused||busy&&!(replay==='demo'&&!three)||Number(b.dataset.key)!==touched)return;
      note(blackNotes[touched]);b.classList.remove('guide');b.classList.add('touched');
      touched++;dots();log('discover-touch',{key:b.dataset.key});
      if(touched===targetGroup)done('ready');else doc.querySelector(`[data-key="${touched}"]`).classList.add('guide');
    });
    series(['question','explain'],()=>{doc.querySelector('[data-key="0"]').classList.add('guide');say('demo');});
  }
  function deliver(recall=false){selected=false;$('#play').innerHTML=`<div class="delivery-tray"><button id="parcel" aria-label="초대장 집기">${letter()}</button><span aria-hidden="true">→</span><img class="recipient" src="assets/comic-hd/${delivery===0?'sami':'sella'}-001.png" alt="${delivery===0?'삼이':'셀라'}에게 배달"/></div>${keyboard(delivery%2===1)}<div id="delivery-dots">${recall?'':delivery===0?'○ ○':'● ○'}</div>`;const parcel=$('#parcel'); let drag=null;
    if(three){$('#status').textContent='초대장을 집어서 세 개 묶음에 놓아 봐!';parcel.classList.add('nudge');}
    if(three)parcel.onclick=()=>{if(paused||busy)return;selected=true;parcel.classList.add('selected');$('#status').textContent='초대장을 놓을 묶음을 눌러 봐!';};
    parcel.onpointerdown=e=>{
      if(paused||drag||parcel.disabled)return;
      parcel.classList.remove('nudge');
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,box:parcel.getBoundingClientRect()};parcel.setPointerCapture(e.pointerId);
      parcel.style.zIndex='4';parcel.style.position='relative';e.preventDefault();
    };
    const groups=Array.from(doc.querySelectorAll('#play .group'));
    function nearby(e){
      const box=drag.box;
      const x=box.left+box.width/2+e.clientX-drag.x;
      const y=box.top+box.height/2+e.clientY-drag.y;
      let nearest=null, best=1;
      for(const group of groups){
        const r=group.getBoundingClientRect();
        const dx=Math.max(r.left-x,0,x-r.right);
        const dy=Math.max(r.top-y,0,y-r.bottom);
        const distance=Math.hypot(dx/(box.width/2+24),dy/(box.height/2+32));
        if(distance<=best){best=distance;nearest=group;}
      }
      return nearest;
    }
    function highlight(target){
      for(const group of groups)group.style.outline=group===target?'4px solid #ffbf40':'';
    }
    parcel.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      const group=nearby(e);
      if(three && !paused && !parcel.disabled && group?.dataset.count==='3' &&
         Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){
        resetDrag();
        if(busy)stop();
        selected=true;
        group.click();
        return;
      }
      highlight(group);
      parcel.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)';
    };
    function resetDrag(){highlight(null);drag=null;parcel.style.transform='';parcel.style.zIndex='';}
    parcel.onpointercancel=parcel.onlostpointercapture=resetDrag;
    parcel.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6;
      const group=nearby(e);
      resetDrag();if(!moved||paused||parcel.disabled)return;
      if(group&&busy){if(three&&group.dataset.count!=='3')return;stop();}
      if(group){selected=true;group.click();selected=false;}
    };
    doc.querySelectorAll('.group').forEach(b=>b.onclick=(e)=>{if(busy||paused)return;const midi=e?.target?.dataset.midi;if(midi)note(+midi);else tap();if(!selected){$('#parcel').classList.add('nudge');$('#status').textContent='✉ → 🎹';return;}const ok=Number(b.dataset.count)===targetGroup;log('delivery',{count:+b.dataset.count,correct:ok,independent:recall});if(!ok){say('retry');return;}b.classList.add('selected');b.insertAdjacentHTML('beforeend',letter());$('#parcel').disabled=true;if(three)parcel.style.visibility='hidden';say('payoff',()=>wait(()=>{if(!recall&&delivery===0){delivery++;deliver();}else advance();}));});if(!recall&&delivery===0)series(['question','drag'],()=>{});else series(recall?['final-delivery','drag']:['again','drag'],()=>{});}
  function sequenceGame(){
    const patterns=three?[[0,1],[1,2,0],[2,1,0]]:[[0,1],[1,0,1],[0,1,1,0]];let level=0,answer=[],showing=false;
    function draw(){ $('#play').innerHTML=`<div class="discover-board">${playablePair('data-sequence')}</div><div id="route-dots">${patterns[level].map(()=> '○').join(' ')}</div><button id="show-route" aria-label="다시 들어보기"><span aria-hidden="true">👀</span><span>다시 들어보기</span></button>`;
      $('#show-route').onclick=()=>{if(!busy&&!paused)demo();};doc.querySelectorAll('[data-sequence]').forEach(b=>b.onclick=()=>{if(busy||paused||showing)return;const n=+b.dataset.sequence;note(blackNotes[n]);doc.querySelectorAll('[data-sequence]').forEach(x=>x.classList.toggle('touched',x===b));const expected=patterns[level][answer.length];log('sequence-touch',{level,index:answer.length,key:n,correct:n===expected});if(n!==expected){say('retry',demo);return;}answer.push(n);$('#route-dots').textContent=patterns[level].map((_,i)=>i<answer.length?'●':'○').join(' ');if(answer.length===patterns[level].length){if(level===patterns.length-1)done('route-ok');else series(['route-ok','repeat-route'],()=>{level++;draw();demo();});}});}
    function demo(){doc.querySelectorAll('[data-sequence]').forEach(b=>b.classList.remove('touched'));answer=[];showing=true;$('#route-dots').textContent=patterns[level].map(()=> '○').join(' ');let i=0;function flash(){if(i>=patterns[level].length){showing=false;busy=false;$('#status').textContent='네가 말해볼 시간! ◷';return;}const b=doc.querySelector(`[data-sequence="${patterns[level][i]}"]`);b.classList.add('touched');note(blackNotes[patterns[level][i]]);wait(()=>{b.classList.remove('touched');i++;wait(flash,300);},650);}flash();}
    sequenceReplay=demo;draw();say('sequence',demo);
  }
  function repair(){let choice=null;$('#play').innerHTML=`<div class="repair-table"><div class="repair-model">${keyArt(targetGroup)}</div><button id="sign-slot" aria-label="떨어진 표지를 붙일 자리">□</button><div class="choices">${[3,2].map(n=>`<button data-sign="${n}" aria-label="${n}개 건반 그림 표지">${keyArt(n)}</button>`).join('')}</div></div>`;doc.querySelectorAll('[data-sign]').forEach(b=>b.onclick=()=>{if(busy||paused)return;tap();choice=+b.dataset.sign;$('#sign-slot').textContent='여기로 붙여줘';$('#sign-slot').classList.add('awaiting-sign');doc.querySelectorAll('[data-sign]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});$('#sign-slot').onclick=()=>{if(busy||paused||choice===null)return;tap();log('repair-sign',{count:choice,correct:choice===targetGroup});if(choice!==targetGroup){say('retry');return;}$('#sign-slot').classList.remove('awaiting-sign');$('#sign-slot').innerHTML=keyArt(targetGroup);done('match-ok');};say('match');}
  function cards(){const values=[2,3,2,3], matched=new Set();let open=[];$('#play').innerHTML=`<div class="memory-cards">${values.map((n,i)=>`<button data-card="${i}" aria-label="${i+1}번째 그림 카드" aria-pressed="false"><span class="back">${letter()}</span><span class="face" hidden>${keyArt(n)}</span></button>`).join('')}</div>`;doc.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{const i=+b.dataset.card;if(busy||paused||matched.has(i)||open.includes(i))return;sound?.sample('wood',.14,{level:.22,channel:'lesson1-touch'});b.querySelector('.back').hidden=true;b.querySelector('.face').hidden=false;b.setAttribute('aria-pressed','true');open.push(i);log('card-flip',{index:i});if(open.length<2)return;const [a,c]=open;const match=values[a]===values[c];log('card-pair',{match});if(match){matched.add(a);matched.add(c);open.forEach(j=>doc.querySelector(`[data-card="${j}"]`).disabled=true);open=[];series(matched.size===4?['card-bark','card-praise']:['card-bark','card-praise','more'],()=>{if(matched.size===4)wait(advance);});}else {sound?.effect?.('mismatch',{channel:'lesson1-touch'});$('#status').textContent='서로 다른 그림이야. 다시 찾아보자!';wait(()=>{open.forEach(j=>{const el=doc.querySelector(`[data-card="${j}"]`);el.querySelector('.back').hidden=false;el.querySelector('.face').hidden=true;el.setAttribute('aria-pressed','false');});open=[];$('#status').textContent='';},1400);}});say('cards');}
  function decorate(){
    let color='#ff6cb5',painted=false,submitted=false,active=null,last=null;const covered=new Set();
    const points=Array.from({length:80},(_,i)=>{const side=Math.floor(i/20),t=(i%20)/20;return side===0?[30+540*t,25]:side===1?[570,25+280*t]:side===2?[570-540*t,305]:[30,305-280*t];});
    $('#play').innerHTML=`<div class="palette" aria-label="테두리 색 고르기">${[['#ff6cb5','분홍'],['#38dfc6','초록'],['#ae85ff','보라']].map(([c,n],i)=>`<button data-color="${c}" aria-label="${n}색" aria-pressed="${i===0}" style="background:${c}"></button>`).join('')}</div><div class="postcard">${keyboard(true)}</div><div id="trace-board" hidden><div class="trace-keys">${keyArt(targetGroup)}</div><svg id="trace-canvas" viewBox="0 0 600 330" role="img" aria-label="손가락을 움직여 검은건반 ${targetGroup}개의 빛나는 테두리를 색칠해요"><rect x="30" y="25" width="540" height="280" rx="0" fill="none" stroke="#b9a991" stroke-width="18" stroke-dasharray="4 8"/>${points.map((p,i)=>{const q=points[(i+1)%80];return `<line data-segment="${i}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="transparent" stroke-width="18" stroke-linecap="round"/>`;}).join('')}</svg></div><p id="paint-progress" aria-live="polite">검은건반 ${targetGroup}개 묶음을 골라요.</p><button id="send-art" disabled aria-label="꾸민 초대장 보내기">보내기 →</button>`;
    doc.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{if(busy||paused)return;color=b.dataset.color;doc.querySelectorAll('[data-color]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
    doc.querySelectorAll('.group').forEach(b=>b.onclick=()=>{if(busy||paused)return;tap();if(Number(b.dataset.count)!==targetGroup){say('retry');return;}$('.postcard').hidden=true;$('#trace-board').hidden=false;say('trace');$('#paint-progress').textContent='손가락으로 테두리를 따라 칠해요.';});
    const rub=new Audio('/samipang-month-one/review-stages/lesson-1-audio/crayon.wav');
    let lastRub=0;
    const canvas=$('#trace-canvas');const position=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*330/r.height];};
    canvas.onpointerdown=e=>{if(busy||paused)return;active=e.pointerId;last=position(e);canvas.setPointerCapture?.(active);e.preventDefault();};
    canvas.onpointermove=e=>{if(active!==e.pointerId||busy||paused){last=null;return;}const p=position(e);if(!last){last=p;return;}const distance=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;if(distance<2||distance>65)return;
      const before=covered.size;points.forEach((q,i)=>{if(Math.hypot(q[0]-p[0],q[1]-p[1])<23){covered.add(i);canvas.querySelector(`[data-segment="${i}"]`).setAttribute('stroke',color);}});
      if(covered.size>before&&now()-lastRub>145&&!sound?.muted){lastRub=now();rub.currentTime=0;rub.volume=.42;rub.play().catch(()=>{});}
      const sides=[0,1,2,3].map(side=>[...covered].filter(i=>Math.floor(i/20)===side).length);painted=covered.size>=72&&sides.every(n=>n>=17);$('#send-art').disabled=!painted;$('#paint-progress').textContent=painted?'멋진 테두리 완성! 손을 떼면 다음 놀이로 가요.':`테두리 색칠 ${Math.round(covered.size/80*100)}%`;e.preventDefault();};
    function finishPainting(){if(busy||paused||!painted||submitted)return;submitted=true;$('#send-art').disabled=true;log('paint',{color,segments:covered.size});done('trace-ok');}
    canvas.onpointerup=()=>{active=null;last=null;finishPainting();};
    canvas.onpointercancel=canvas.onlostpointercapture=()=>{active=null;last=null;};
    $('#send-art').onclick=finishPainting;series(['again','paint-action'],()=>{});
  }
  function finish(){$('#play').innerHTML=`<div class="finished-letter">${letter()} ${keyArt(targetGroup)}</div>`;say('finish',()=>{const t=now();durations[stage]+=(t-stageAt)/1000;stageAt=t;finished=true;log('complete');if(three){const jump=doc.createElement('button');jump.textContent='차시 목록으로 돌아가기';jump.onclick=()=>location.assign('/samipang-month-one/month-01-review.html?view=lessons');$('#play').append(jump);return;}$('#play').insertAdjacentHTML('beforeend','<button id="again" disabled aria-describedby="world-pending">차시 목록으로 돌아가기</button><p id="world-pending" role="status">월드가 열리면 함께 날아가요.</p>');});}
  function start(){sound?.unlock(["piano","wood"]);sound?.stop("lesson1-keys");stop();paused=false;finished=false;started=now();stageAt=started;pauseTotal=0;events.length=0;durations.fill(0);stage=0;openStage(0);}
  $('#repeat').onclick=()=>{if(paused||!replay)return;if(stage===2&&sequenceReplay){say('sequence',sequenceReplay);return;}const done=continuation||(()=>{});say(replay,done);};
  $('#pause').onclick=()=>{if(paused||!started||finished)return;paused=true;sound?.stop("lesson1-keys");sound?.stop("lesson1-touch");pauseAt=now();audio?.pause();clearTimeout(timer);timer=null;$('#rest').showModal();};
  $('#rest').addEventListener('cancel',e=>e.preventDefault());
  $('#resume').onclick=()=>{const d=now()-pauseAt;pauseTotal+=d;stageAt+=d;paused=false;$('#rest').close();if(audio){audio.play().catch(()=>{$('#status').textContent='🔊를 눌러 설명을 들어요.';});}else if(continuation){const fn=continuation;continuation=null;busy=false;fn();}};
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)$('#pause').click();});window.addEventListener('pagehide',()=>{stop();sound?.stop('lesson1-keys');});$('#restart').onclick=start;
  $('#play').innerHTML=`<div class="envelope">${letter()}</div><br><button id="start">▶ 같이 놀자!</button>`;$('#start').onclick=start;
  const refreshReview = window.mountReviewStageNav(7, () => started ? stage : -1, next => { if(paused)return; finished=false; sound?.stop('lesson1-keys'); openStage(next); });
  if(three){
    const nav=doc.querySelector('nav[aria-label="검수 단계 이동"]');
    const sizeNav=()=>doc.documentElement.style.setProperty('--review-nav-height',nav.offsetHeight+'px');
    new ResizeObserver(sizeNav).observe(nav);
    sizeNav();
    if(new URLSearchParams(location.search).has('fromExplain'))start();
  }
  return {report};
};
