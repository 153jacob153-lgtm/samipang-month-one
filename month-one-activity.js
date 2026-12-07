// Month-one activities use lesson-work's scene, controls, clock, feedback and stage navigation.
window.mountMonthOneStage = async function (lesson, stage, host, {voice, wait, active, advance, mount}) {
  if(lesson===12 && (stage===2 || stage===3)){
    const area=document.createElement('div');
    area.className='lesson-five';
    host.append(area);
    const next=()=>{if(active())advance();};
    mount(stage===2 ? window.SellaWorkDiversity.create(area,{lesson:12,voice},next) : window.SellaLessonFivePicture(area,next,voice));
    return;
  }
  if(lesson===8 && stage<5){
    return leftHandLesson(host,stage,{voice,wait,active,advance});
  }
  const art = window.SellaWorkLearning.art;
  const names = ['엄지', '검지', '중지', '약지', '새끼손가락'];
  const group = '검은건반 세 개 묶음에서 검은건반 하나를 눌러 봐!';
  const fa = '세 개 묶음에서 맨 왼쪽 검은건반을 봐. 바로 왼쪽에 붙은 흰건반을 눌러 봐!';
  const cue = (index, text) => voice('sami', text, '/samipang-month-one/assets/month-one/cue-' + index + '.mp3');
  const replay = () => document.getElementById('workRepeat').click();
  const panel = document.createElement('div');
  panel.className = 'month-activity work-recap';
  host.append(panel);
  function keyboard() {
    panel.innerHTML = art.piano(60, false);
    panel.querySelectorAll('.lg-group').forEach(button => button.remove());
    const shifted = stage===2 || stage===3;
    const whitePitches = shifted ? [64,65,67,69,71,72,74,76] : [60,62,64,65,67,69,71,72];
    const blackPitches = shifted ? [66,68,70,73,75] : [61,63,66,68,70];
    if (shifted) panel.querySelector('.lg-edge-black')?.remove();
    for (const [i, black] of Array.from(panel.querySelectorAll('.lg-black:not(.lg-edge-black)')).entries()) {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = black.className;
      key.style.cssText = black.style.cssText;
      key.dataset.pick = [1,3].includes(blackPitches[i]%12) ? 'two' : 'three';
      if (shifted) key.style.left='calc('+[2,3,4,6,7][i]+' * 100% / 8 - 3.3%)';
      key.dataset.pitch = blackPitches[i];
      key.setAttribute('aria-label', '검은건반 ' + (i + 1));
      black.replaceWith(key);
    }
    for (const [i,key] of Array.from(panel.querySelectorAll('[data-lg-key]')).entries()) {
      key.dataset.lgKey = whitePitches[i];
      key.setAttribute('aria-label',['도','도샵','레','레샵','미','파','파샵','솔','솔샵','라','라샵','시'][whitePitches[i]%12]+' 건반');
      key.dataset.pick = key.dataset.lgKey === '65' ? 'fa' : 'white';
      key.dataset.pitch = key.dataset.lgKey;
    }
  }
  function hand(side) {
    panel.innerHTML = art.handArt(side);
    panel.querySelector('svg').setAttribute('role', 'group');
    panel.querySelectorAll('[data-lg-finger]').forEach(node => {
      node.dataset.pick = node.dataset.lgFinger;
      node.setAttribute('role','button');
      node.setAttribute('tabindex','0');
      node.setAttribute('aria-label',names[Number(node.dataset.pick)-1]);
    });
  }
  const light = nodes => nodes.forEach(node => {
    node.classList.add('month-lit');
    if (lesson === 12 && node.dataset.pick === 'fa') {
      node.querySelector('span').textContent = '파';
    }
  });
  if (lesson === 8) hand(stage === 4 ? 'right' : 'left');
  else keyboard();
  const picks = value => Array.from(panel.querySelectorAll('[data-pick="'+value+'"]'));
  const heading = document.createElement('strong');
  panel.prepend(heading);
  const stages = ['함께 해 보기','따라 해 보기','다른 자리 찾아보기','혼자 해 보기','지난 시간 복습','오늘의 기억'];
  heading.textContent = stages[stage];
  if (stage === 5) {
    const summary = document.createElement('strong');
    summary.textContent = lesson===8 ? '왼손도 엄지부터 1 · 2 · 3 · 4 · 5' : lesson===11 ? '가까운 검은건반 셋이 한 묶음이에요' : '세 개 묶음의 맨 왼쪽 검은건반 바로 왼쪽이 파예요';
    panel.append(summary);
    if (lesson !== 8) light(picks(lesson===11?'three':'fa'));
    panel.querySelectorAll('button,[role=button]').forEach(e=>{e.disabled=true;e.tabIndex=-1;});
    const recap = {
      8:'가운데 가장 긴 중지는 삼 번, 그 옆 약지는 사 번, 작은 새끼손가락은 오 번이야.',
      11:'이번에는 하나, 둘, 셋! 가까이 있는 검은건반 세 개가 한 묶음이야. 양쪽의 넓은 틈에서 묶음이 끝나.',
      12:'그 검은건반 바로 왼쪽에 붙은 흰건반이 파야. 검은건반에서 왼쪽 아래로 살짝 내려와 봐.'
    };
    await voice('sella',recap[lesson],'/samipang-month-one/assets/month-one/narration/'+lesson+'-2.mp3');
    if (!active()) return;
    const finish = document.createElement('button');
    finish.className = 'l5-recap-finish';
    finish.textContent = '기억했어!';
    finish.disabled=true;
    panel.append(finish);
    await voice('sami','기억했으면, 기억했어 버튼을 눌러 줘!','/samipang-month-one/assets/audio/lesson-005-paint-20261123/remember.mp3');
    if (!active()) return;
    finish.disabled=false;
    finish.onclick=async()=>{
      panel.className='work-ending';
      panel.innerHTML='<img src="/samipang-month-one/assets/comic-hd/sami-001.png" alt="삼이"><button disabled>차시 목록으로 돌아가기</button>';
      await voice('sami','오늘도 정말 잘했어! 삼이팡 월드로 날아가자! 밑에 버튼을 클릭해 봐!','/samipang-month-one/review-stages/lesson-4-audio/world.mp3');
      if (!active()) return;
      const button=panel.querySelector('button');
      button.disabled=false;
      button.onclick=()=>location.assign('/samipang-month-one/month-01-review.html?view=lessons');
    };
    return;
  }
  const rounds = stage===1 ? ['fa'] : ['three'];
  for (const target of rounds) {
    panel.querySelectorAll('.month-lit').forEach(e=>e.classList.remove('month-lit'));
    if (stage===0) light(picks(target));
    const instruction=()=>{
      return target==='fa' ? cue(6,fa) : cue(5,group);
    };
    await instruction();
    if (!active()) return;
    const helpers=document.createElement('div');
    helpers.innerHTML='<button type="button">다시 들어보기</button>';
    helpers.firstChild.onclick=replay;
    panel.append(helpers);
    await new Promise(resolve=>{
      let busy=false;
      panel.onkeydown=e=>{if(e.target.hasAttribute('data-lg-finger') && ['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}};
      panel.onclick=async e=>{
        const key=e.target.closest('[data-pick]');
        if (!key||busy||!active()) return;
        busy=true;
        if(key.dataset.pitch)window.SellaAudio.tone(Number(key.dataset.pitch),.5,'piano',{channel:'learning'});
        if(key.dataset.pick!==String(target)){
          await instruction();
          busy=false;
          return;
        }
        light(target==='three'||target==='two'?picks(target):[key]);
        panel.onclick=null;
        helpers.remove();
        await voice('sami','잘했어!','/samipang-month-one/assets/audio/lesson-001-final-20261119/card-praise.mp3');
        if(active()) await wait(420);
        resolve();
      };
    });
    if(!active()) return;
  }
  advance();
};

async function leftHandLesson(host, stage, {voice,wait,active,advance}){
  const art=window.SellaWorkLearning.art;
  const names=['엄지','검지','중지','약지','새끼손가락'];
  const right=stage===4,keys=stage===2||stage===3;
  const panel=document.createElement('div');
  panel.className='l6-guided month-left';
  host.append(panel);
  const rounds=[[1,2],[3,4,5],[2],[4,2],[1,2]][stage];
  const hint=()=>voice('sami','엄지가 일 번이야. 손가락을 차례로 세어 봐.','/samipang-month-one/assets/month-one/cue-7.mp3');
  const praise=()=>voice('sami','잘했어!','/samipang-month-one/assets/audio/lesson-001-final-20261119/card-praise.mp3');
  async function choose(buttons,correct,guide){
    while(active()){
      buttons.forEach(b=>b.disabled=true);
      await guide();
      if(!active())return false;
      host.dataset.participation='waiting';
      const chosen=await new Promise(resolve=>buttons.forEach(b=>{
        b.disabled=false;
        b.onclick=()=>{buttons.forEach(other=>other.disabled=true);resolve(b);};
      }));
      if(!active())return false;
      if(chosen.dataset.answer===String(correct)){chosen.classList.add('work-glow');return true;}
      await hint();
    }
    return false;
  }
  if(right)await voice('sami','지난 시간에 배운 오른손 놀이, 기억나? 엄지와 검지의 번호를 다시 찾아보자!','/samipang-month-one/assets/audio/lesson-007-review/recall.mp3');
  for(const f of rounds){
    if(!active())return;
    const midi=60+[7,5,4,2,0][f-1];
    const pitch={62:'레',65:'파'}[midi];
    const choices=stage===0||right?[1,2]:stage===1?[3,4,5]:[2,4];
    panel.innerHTML=(keys?'<div class="month-hand-keys">'+art.piano(60,true)+art.handArt('left')+'</div>':'<div class="l6-finger-picture">'+art.handArt(right?'right':'left')+'</div>')+
      '<p class="month-target"></p><div class="l6-choice-row">'+choices.map(i=>'<button disabled data-answer="'+i+'">'+i+'번<span>'+names[i-1]+'</span></button>').join('')+'</div>';
    const prompt=panel.querySelector('.month-target');
    const finger=panel.querySelector('[data-lg-finger="'+f+'"]');
    const named=()=>voice('sami',names[f-1]+(f===5?'을':'를')+' 찾아 눌러 봐!','/samipang-month-one/assets/month-one/cue-'+(f-1)+'.mp3');
    if(keys){
      panel.querySelectorAll('[data-lg-group]').forEach(b=>b.remove());
      panel.querySelectorAll('[data-lg-key]').forEach(b=>{b.disabled=true;b.dataset.answer=b.dataset.lgKey;});
      const target=panel.querySelector('[data-lg-key="'+midi+'"]');
      target.classList.add('lg-lit');
      prompt.textContent='이 왼손 자리에서 '+pitch+'를 누르는 손가락은 몇 번일까?';
      if(stage===2){
        finger.classList.add('l6-show-finger');
        await voice('sella','손 자리가 바뀌면 누르는 건반도 달라져. 그림을 잘 봐!','/samipang-month-one/assets/audio/review160/REVIEW-6c0a098b5d4aa4f2.mp3');
        if(!active())return;
        window.SellaAudio.tone(midi,.7,'piano',{channel:'learning'});await wait(850);
      }
      if(!active()||!await choose([...panel.querySelectorAll('.l6-choice-row button')],f,()=>voice('ilo','지금 그림의 손을 봐. 이 건반을 누를 손가락 번호를 찾아 줘.','/samipang-month-one/assets/audio/lesson-006-review-20261123/line-3.mp3')))return;
      target.classList.remove('lg-lit');
      panel.querySelector('.lg-hand').hidden=true;
      prompt.textContent='이번에는 '+pitch+' 건반을 눌러 봐!';
      const play=()=>midi===65?voice('ilo','파 건반을 찾아 눌러 줘.','/samipang-month-one/assets/audio/owner-standard-20261119/WORK-3c967b3653d41281.mp3'):voice('sami','이번에는 네가 화면의 레 건반을 눌러 봐.','/samipang-month-one/assets/audio/lesson-006-guidance-20261123/line-6.mp3');
      if(!await choose([...panel.querySelectorAll('[data-lg-key]')],midi,play))return;
      window.SellaAudio.tone(midi,.7,'piano',{channel:'learning'});await wait(850);
    }else{
      prompt.textContent=(right?'오른손':'왼손')+' · '+names[f-1]+'는 몇 번일까?';
      if(stage===0)finger.classList.add('l6-show-finger');
      const ask=async()=>{
        await named();
        if(active() && (f===1||stage===1 && f===3))await voice('sami','아래에서 번호를 골라 봐.','/samipang-month-one/assets/month-one/number-guide.mp3');
      };
      if(!await choose([...panel.querySelectorAll('.l6-choice-row button')],f,ask))return;
      finger.classList.add('l6-show-finger');
    }
    if(!active())return;
    await praise();
  }
  if(active())advance();
}
