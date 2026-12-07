// The countdown starts with the child's first note and follows the lesson pause clock.
window.playTenFreePiano = async function(host, {say, wait, active}) {
  host.innerHTML='<div class="ten-free"><div class="ten-free-board">'+window.SellaWorkLearning.art.piano(60,true)+'</div><p role="status"></p></div>';
  const board=host.querySelector('.lg-keyboard'), status=host.querySelector('[role="status"]');
  board.querySelectorAll('[data-lg-group],.lg-edge-black').forEach(el=>el.remove());
  const whites=[...board.querySelectorAll('[data-lg-key]')];
  const sharps=[61,63,66,68,70], labels=['도','레','파','솔','라'];
  board.querySelectorAll('.lg-black').forEach((shape,i)=>{
    const key=document.createElement('button');
    key.type='button'; key.className='lg-black'; key.style.left=shape.style.left;
    key.dataset.lgKey=sharps[i]; key.setAttribute('aria-label',labels[i]+' 샵');
    shape.replaceWith(key);
  });
  const keys=[...board.querySelectorAll('button')];
  keys.forEach(k=>k.disabled=true);
  const sami=document.createElement('img');
  sami.src='/samipang-month-one/assets/comic-hd/sami-062.png'; sami.alt='건반 위에서 뛰는 삼이'; sami.className='ten-hopper';
  board.append(sami);
  function hop(key) {
    sami.style.left=(key.offsetLeft+key.offsetWidth/2)/board.clientWidth*100+'%';
    const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(motion)sami.animate([{translate:'0 0'},{translate:'0 -18px',offset:.48},{translate:'0 0'}],{duration:290});
    keys.forEach(k=>k.classList.toggle('ten-playing',k===key));
    window.SellaAudio.tone(Number(key.dataset.lgKey),.38,'piano',{channel:'learning'});
  }
  if(!await say('내가 먼저 건반 위를 깡총깡총 뛰어 볼게!',{character:'sami'})||!active())return false;
  for(const i of [0,2,1,3,5,4,6,7]){
    hop(whites[i]); await wait(420); if(!active())return false;
  }
  keys.forEach(k=>k.classList.remove('ten-playing'));
  if(!await say('이번엔 네 차례야! 10초 동안 마음대로 건반을 눌러 보자!',{character:'sami'})||!active())return false;
  status.textContent='첫 건반을 누르면 시작해요';
  let started=false;
  await new Promise(resolve=>keys.forEach(key=>{
    key.disabled=false;
    key.onclick=()=>{hop(key);if(!started){started=true;resolve();}};
  }));
  for(let left=10;left>0;left--){
    if(!active())return false;
    status.textContent=left+'초'; await wait(1000);
  }
  if(!active())return false;
  keys.forEach(k=>{k.disabled=true;k.classList.remove('ten-playing');});
  status.textContent='자유 연주를 마쳤어요!';
  return true;
};
