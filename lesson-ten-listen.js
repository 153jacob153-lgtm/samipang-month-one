// Columns are beats. Height follows pitch, including the two equal D notes.
window.SellaTenListen = function(host, {voice, wait, done}) {
  const lines = [
    '미, 레, 도. 한 계단씩 내려가 볼까? 위, 아래 차례로 들어 봐.',
    '위아래를 짝지어 봐. 아래에서 소리가 다른 음 하나를 눌러 줘!',
    '여기는 위아래가 같아. 맨 앞의 두 음을 들어 봐.',
    '맞아! 처음에 미 대신 레를 쳤어. 미로 바꿔서 들어 보자!'
  ];
  const notes = [[64,62,60],[62,62,60]], names = {64:'미',62:'레',60:'도'};
  let alive=true, busy=true;
  host.innerHTML='<section class="ten-listen" aria-label="소리 탐정">'+
    notes.map((row,r)=>'<div class="ten-row"><b>'+(r?'② 따라 친 소리':'① 미·레·도')+'</b><div>'+
      row.map((_,i)=>r?'<button disabled data-beat="'+i+'">·</button>':'<span>·</span>').join('')+
    '</div></div>').join('')+
    '<button class="ten-replay" disabled>▶ 두 연주 다시 듣기</button></section>';
  const rows=[...host.querySelectorAll('.ten-row')];
  const cells=rows.map(row=>[...row.querySelector('div').children]);
  const replay=host.querySelector('.ten-replay');
  function lock(value) {
    busy=value;
    for(const b of [...cells[1],replay]) b.disabled=value;
  }
  function reveal(r,i) {
    const el=cells[r][i], n=notes[r][i];
    el.textContent=names[n];
    el.style.setProperty('--step',(64-n)/2);
    if(r)el.setAttribute('aria-label',['첫','두','세'][i]+' 번째 음 '+names[n]);
  }
  async function play(r,i) {
    if(!alive)return;
    reveal(r,i);
    const el=cells[r][i];
    el.classList.add('sounding');
    SellaAudio.tone(notes[r][i],.62,'piano',{gain:.13,channel:'diversity'});
    await wait(660);
    el.classList.remove('sounding');
    if(alive)await wait(140);
  }
  async function speak(i){
    if(alive && !await voice(i,lines[i]) && alive)await wait(3000);
  }
  async function ask(){
    await speak(1);
    if(alive)lock(false);
  }
  async function listen(){
    lock(true);
    for(const el of cells.flat()){
      el.textContent='·'; el.style.removeProperty('--step');
    }
    await speak(0);
    for(let r=0;r<2&&alive;r++){
      if(r)await wait(520);
      for(let i=0;i<3;i++)await play(r,i);
    }
    if(alive)await ask();
  }
  async function choose(i){
    if(busy||!alive)return;
    lock(true);
    if(i!==0){
      await speak(2);
      await play(0,0); await play(1,0);
      if(alive)await ask();
      return;
    }
    cells[1][0].classList.add('fixed');
    await speak(3);
    if(!alive)return;
    notes[1][0]=64;
    rows[1].querySelector('b').textContent='② 고친 소리';
    for(let j=0;j<3;j++)await play(1,j);
    if(alive)done();
  }
  cells[1].forEach((el,i)=>el.onclick=()=>choose(i));
  replay.onclick=()=>{if(alive&&!busy)listen();};
  listen();
  return {repeat:replay.onclick,destroy(){alive=false;}};
};
