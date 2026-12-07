// The first response belongs to the child. Narration completion alone cannot advance it.
window.SellaFirstTurn = function(host, number, {prompt, promptAudio, speak, payoff, wait, complete}) {
  const art = window.SellaWorkLearning.art;
  const plans = {
    5: [60], 7: ['♩'], 8: [2], 9: ['space'], 10: [64, 62, 60]
  };
  const keys = number === 5 || number === 10;
  const choice = (value, label, picture) => `<button type="button" data-turn="${value}" aria-label="${label}">${picture}</button>`;
  let scene;
  if (keys) scene = art.piano(60,true);
  if (number === 7) scene = ['𝅗𝅥','♩','♪'].map((icon,i)=>choice(icon,['2분음표','4분음표','8분음표'][i],art.glyph(icon)+'<strong>'+['2분음표','4분음표','8분음표'][i]+'</strong>')).join('');
  if (number === 8) scene = [1,2,3,4].map(n=>choice(n,n+'번째 박',art.glyph(n===2?'𝄽':'♩')+'<b>'+n+'</b>')).join('');
  if (number === 9) scene = ['line','space'].map((type,i)=>choice(type,(i+1)+'번 음표',art.staff({pos:i?3:4},true))).join('');
  host.innerHTML = '<div class="first-turn first-turn-'+number+'">'+scene+'</div>';
  host.querySelectorAll('[data-lg-group]').forEach(b=>b.hidden=true);
  const buttons = [...host.querySelectorAll(keys?'[data-lg-key]':'[data-turn]')];
  const value = b=>keys?Number(b.dataset.lgKey):number===8?Number(b.dataset.turn):b.dataset.turn;
  let alive=true,step=0,locked=false;
  const promptController=new AbortController();
  const instruction=promptAudio(promptController.signal);
  async function touch(b){
    if(!alive||locked)return;
    const v=value(b),correct=v===plans[number][step];
    window.SellaWorkFeedback.touch(b,!keys);
    if(keys)window.SellaAudio.tone(v,.85,'piano',{gain:.13,channel:'learning'});
    if(!correct){
      buttons.find(el=>value(el)===plans[number][step])?.classList.add('first-turn-hint');
      return;
    }
    b.classList.remove('first-turn-hint');b.classList.add('first-turn-hit');
    if(++step<plans[number].length)return;
    locked=true;host.dataset.participation='feedback';buttons.forEach(el=>el.disabled=true);
    if(number===7)promptController.abort();
    else if(!await instruction||!alive)return;
    if(keys)await wait(900);
    if(!alive||!await speak(payoff.text,{character:payoff.speaker})||!alive)return;
    if(number!==7)await wait(1200);
    if(alive)complete();
  }
  for(const b of buttons){if(number===10&&![60,62,64].includes(value(b)))b.disabled=true;b.onclick=()=>touch(b);}
  host.dataset.participation='waiting';
  return {destroy(){alive=false;promptController.abort();}};
};
