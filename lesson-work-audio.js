/* Work-only exact-utterance bank; original and frozen audio registries stay intact. */
(function(root){'use strict';let bank={},current=null,settle=null,token=0,paused=false;
// Give spoken cues a quiet onset and leave a short breath between speakers.
const lesson=Number(new URLSearchParams(location.search).get('lesson'));
const paced=lesson>=6&&lesson<=10;
let lastSpokenEnd=-Infinity;
async function beforeVoice(){
 if(!paced)return;
 const channels=['learning','diversity','work-touch'];
 while(true){
  const tail=Math.max(...channels.map(c=>root.SellaAudio.pendingMilliseconds(c)));
  const gap=Math.max(0,lastSpokenEnd+400-performance.now());
  if(!tail&&!gap)return;
  await new Promise(resolve=>root.SellaWorkClock.set(resolve,Math.ceil(Math.max(tail?tail+100:0,gap))));
 }
}
function paceInstruction(audio,text){
 if(!paced)return;
 audio.addEventListener('loadedmetadata',()=>{
  const syllables=(text.match(/[가-힣]/g)||[]).length;
  if(syllables<8||!Number.isFinite(audio.duration))return;
  audio.preservesPitch=true;
  audio.playbackRate=Math.min(1,Math.max(.92,5*audio.duration/syllables));
 },{once:true});
}
function voiceEnded(){lastSpokenEnd=performance.now();}
const key=(role,text)=>role+'|'+text.replace(/솔야/g,'솔이야').replace(/^도, 레, 미, 파, 솔은/,'이 오른손 자리에서는 도, 레, 미, 파, 솔은');
const ready=Promise.all(['/samipang-month-one/review160/audio.json?v=month1208','/samipang-month-one/lesson-work-audio.json?v=month1208'].map(async url=>{const r=await fetch(url,{cache:[5,6,7,10].includes(Number(new URLSearchParams(location.search).get('lesson')))?'no-store':'default'});if(!r.ok)throw Error('audio bank unavailable');return r.json();})).then(([old,work])=>{bank={...old.clips,...work.clips,...(Array.from({length:49},(_,i)=>i+2).includes(Number(new URLSearchParams(location.search).get('lesson')))?work.lesson23Clips:{}),...(Number(new URLSearchParams(location.search).get('lesson'))===2?work.lesson2Clips:{}),...(Number(new URLSearchParams(location.search).get('lesson'))===6?work.lesson6Clips:{}),...(lesson===10?work.lesson10Clips:{})};return true;}).catch(()=>false);
function cancel(){token++;if(current){current.onended=current.onerror=null;current.pause();current.removeAttribute('src');current.load();current=null;}if(settle){settle(false);settle=null;}}
async function say(text,{character='sami'}={}){cancel();const own=token;if(!await ready||own!==token)return false;const cue=bank[key(character,text)];if(!cue)return false;await beforeVoice();if(own!==token)return false;return new Promise(resolve=>{settle=resolve;const a=current=new Audio();a.preload='auto';paceInstruction(a,text);a.src=cue.src;const finish=ok=>{if(own!==token)return;a.onended=a.onerror=null;settle=null;resolve(ok);};a.onended=()=>{voiceEnded();finish(true);};a.onerror=()=>finish(false);if(!paused)a.play().catch(()=>finish(false));});}
root.SellaReview160Audio={ready,say,cancel,beforeVoice,voiceEnded,pause(){paused=true;current?.pause();},resume(){paused=false;if(current&&!current.ended)current.play().catch(()=>{});},replay(){if(current&&!paused){current.currentTime=0;current.play().catch(()=>{});}},get busy(){return !!current&&!current.ended&&!current.paused;},has:(role,text)=>!!bank[key(role,text)]};
})(window);
