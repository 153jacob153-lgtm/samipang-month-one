/* Shared opening/closing presentation; no account or student data leaves this app. */
(function(root){
'use strict';
const greetings=[
 {id:0,title:'오늘도 반짝반짝, 잘했어!',lines:['삼이: 친구야, 오늘도 정말 잘했어!','일오: 우리 같이 폴짝폴짝!','셀라: 다음에 또 만나자!'],motion:'hopping'},
 {id:1,title:'멋진 소리를 찾았네!',lines:['삼이: 오늘 찾은 소리, 정말 멋져!','일오: 신나는 음악 여행이었어!','셀라: 또 만나자, 기다릴게!'],motion:'parade'},
 {id:2,title:'음악 친구야, 고마워!',lines:['삼이: 함께 놀아서 정말 즐거웠어!','일오: 너에게 반짝 별을 보낼게!','셀라: 푹 쉬고 다음에 또 만나자!'],motion:'stars'},
 {id:3,title:'내일도 함께 놀자!',lines:['삼이: 오늘도 끝까지 도전했네!','일오: 우리 다 같이 만세!','셀라: 다음 음악 놀이에서 또 만나자!'],motion:'rainbow'}
];
let musicTimers=[],generation=0;const pauses=new Map();
function pause(ms){return new Promise(resolve=>{const id=setTimeout(()=>{pauses.delete(id);resolve();},ms);pauses.set(id,resolve);});}
function speaker(index=-1){root.document.querySelectorAll('[data-farewell-line]').forEach(el=>{const active=Number(el.dataset.farewellLine)===index;el.hidden=!active;el.classList.toggle('speaking',active);});root.document.querySelectorAll('[data-farewell-actor]').forEach(el=>el.classList.toggle('speaking',Number(el.dataset.farewellActor)===index));}
function stop(){generation++;for(const [id,resolve]of pauses){clearTimeout(id);resolve();}pauses.clear();speaker();musicTimers.forEach(clearTimeout);musicTimers=[];root.SellaAudio?.stop('daily-music');root.SellaSoloGuide?.cancel();}
function music(kind='welcome'){
 musicTimers.forEach(clearTimeout);musicTimers=[];root.SellaAudio.stop('daily-music');
 const melody=kind==='welcome'?[60,64,67,72,69,67,64,67,65,69,72,74,72,67,64,60]:[72,67,69,67,65,64,62,60];
 melody.forEach((m,i)=>musicTimers.push(setTimeout(()=>{root.SellaAudio.tone(m,.25,'piano',{gain:.07,channel:'daily-music'});if(i%4===0)for(const n of [48,55])root.SellaAudio.tone(n,.7,'piano',{gain:.025,channel:'daily-music'});},i*300)));
}
function pick(session,profile){
 if(!Number.isInteger(session.farewellVariant)||session.farewellVariant<0||session.farewellVariant>3){
  // A shuffled deck gives all four greetings a turn and avoids consecutive repeats.
  let deck=Array.isArray(profile.farewellDeck)?profile.farewellDeck.filter(n=>Number.isInteger(n)&&n>=0&&n<4):[];
  if(!deck.length){deck=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}if(deck[0]===profile.lastFarewell)[deck[0],deck[1]]=[deck[1],deck[0]];}
  session.farewellVariant=deck.shift();profile.farewellDeck=deck;profile.lastFarewell=session.farewellVariant;
 }
 return greetings[session.farewellVariant];
}
function greeting(session){return greetings[session.farewellVariant]||greetings[0];}
async function say(session){stop();root.SellaAudio.stopVoice();const version=generation,g=greeting(session);music('goodbye');
 // One bubble and one moving character at a time, including silent fallback.
 await pause(2500);
 if(version!==generation||root.document.hidden)return;
 for(const [i,line]of g.lines.entries()){
  if(version!==generation||root.document.hidden)return;
  speaker(i);
  await Promise.all([root.SellaSoloGuide.say(line.split(': ')[1],{character:['sami','ilo','sella'][i]}),pause(1800)]);
 }
 if(version===generation)speaker();
}

function stage(session){const g=greeting(session);return `<div class="daily-finale" data-finale="${g.motion}"><img class="daily-finale-image" src="/samipang-month-one/frozen/002/approved-20261121-v1/assets/samipang-main.jpg" alt="삼이팡 · 일오, 삼이, 셀라와 함께하는 음악 놀이">${['sami','ilo','sella'].map((friend,i)=>`<div class="daily-actor actor-${friend}" data-farewell-actor="${i}" aria-hidden="true"><img src="/samipang-month-one/frozen/002/approved-20261121-v1/assets/samipang-main.jpg" alt=""></div>`).join('')}<div class="daily-finale-sparkles" aria-hidden="true">✦ ♪ ★ ♫ ✦</div>${g.lines.map((line,i)=>{const [name,text]=line.split(': '),friend=['sami','ilo','sella'][i];return `<p class="daily-bubble bubble-${friend}" data-farewell-line="${i}" hidden aria-label="${name}: ${text}"><b>${name}</b><span>${text}</span></p>`;}).join('')}</div>`;}
root.SellaDaily={greetings,pick,greeting,stage,music,say,stop};
})(window);
