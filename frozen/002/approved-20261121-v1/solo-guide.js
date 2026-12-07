(function(root){
'use strict';
// Reviewed cast recordings take priority. Provisional/device audio remains an explicit fallback.
const MAX_MS=14000;
let active=null;
const listeners=new Set();
function subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);}
function emit(job,status){const event={character:job?.character||'sami',text:job?.words||'',status,active:!!job&&!job.finished,backend:job?.audio?'file':'device'};for(const fn of listeners){try{fn(event);}catch(e){}}}
function supported(){return typeof root.SpeechSynthesisUtterance==='function'&&typeof root.speechSynthesis?.speak==='function'&&typeof root.speechSynthesis?.cancel==='function';}
function report(job,status){emit(job,status);const data=root.document?.documentElement?.dataset;if(data){data.narrationState=status;data.narrationBackend=job?.audio?'file':'device';}}
function koreanVoice(synth){
 let voices=[];try{voices=Array.from(synth.getVoices?.()||[]);}catch(e){return null;}
 const score=v=>(String(v.lang||'').toLowerCase().replace(/_/g,'-')==='ko-kr'?4:0)+(v.default?2:0)+(v.localService?1:0);
 return voices.filter(v=>/^ko(?:[-_]|$)/i.test(v.lang||'')).sort((a,b)=>score(b)-score(a))[0]||null;
}
function releaseAudio(job){if(!job.audio)return;const a=job.audio;a.onplaying=a.onended=a.onerror=null;try{a.pause();a.remove?.();}catch(e){}job.audio=null;}
function settle(job,result){
 if(job.finished)return;job.finished=true;clearTimeout(job.timer);report(job,result);
 if(job.utterance)job.utterance.onend=job.utterance.onerror=null;
 releaseAudio(job);if(active===job)active=null;job.resolve(result);
}
function stopJob(job,result){if(job.finished)return;const synth=job.synth;settle(job,result);try{synth?.cancel();}catch(e){}}
function cancel(){if(active)stopJob(active,'cancelled');}
function speakDevice(job,words,options){
 if(job.finished)return;
 const data=root.document?.documentElement?.dataset;if(data)data.narrationQuality='device-fallback';
 if(!supported()){settle(job,'unavailable');return;}
 try{
  job.synth=root.speechSynthesis;const u=new root.SpeechSynthesisUtterance(words);job.utterance=u;
  const profile=root.SellaCurriculum?.narrationProfiles?.[options.character];
  u.lang='ko-KR';u.rate=profile?.rate??.9;u.pitch=profile?.pitch??1.05;u.volume=.9;
  const voice=koreanVoice(job.synth);if(voice)u.voice=voice;
  u.onend=()=>settle(job,'ended');u.onerror=e=>settle(job,['canceled','cancelled','interrupted'].includes(e?.error)?'cancelled':'unavailable');
  job.timer=setTimeout(()=>stopJob(job,'unavailable'),MAX_MS);report(job,'requested');job.synth.speak(u);
 }catch(e){stopJob(job,'unavailable');}
}
function say(text,options={}){
 cancel();const words=typeof text==='string'?text.replace(/\s+/g,' ').trim():'';
 if(!words||root.SellaAudio?.muted||root.SellaAudio?.voiceEnabled===false){report(null,'silent');return Promise.resolve('unavailable');}
 return new Promise(resolve=>{
  const job={resolve,finished:false,timer:null,audio:null,synth:null,utterance:null,character:options.character||'sami',words};active=job;
  const key=job.character+'|'+words,approved=root.SellaApprovedNarrationAudio?.entries?.[key];
  const entry=approved?.approved===true&&approved.character===job.character&&approved.text===words?approved:root.SellaNarrationAudio?.entries?.[key];
  const data=root.document?.documentElement?.dataset;if(data)data.narrationQuality=entry&&entry===approved?'approved-cast':entry?'provisional':'device-fallback';
  if(!entry||typeof root.Audio!=='function'){speakDevice(job,words,options);return;}
  const fallback=()=>{if(job.finished||!job.audio)return;clearTimeout(job.timer);releaseAudio(job);speakDevice(job,words,options);};
  try{
   const a=new root.Audio(entry.file);job.audio=a;a.preload='auto';a.volume=.9;
   // An actual media element also makes playback observable in browser diagnostics.
   if(a.nodeType===1){a.hidden=true;a.dataset.narrationClip=entry.file;root.document?.body?.append(a);}
   a.onplaying=()=>{if(!job.finished&&job.audio===a)report(job,'playing');};a.onended=()=>{if(job.audio===a)settle(job,'ended');};a.onerror=fallback;
   job.timer=setTimeout(()=>{if(job.finished)return;releaseAudio(job);speakDevice(job,words,options);},Math.max(MAX_MS,(entry.seconds+4)*1000));
   report(job,'loading');Promise.resolve(a.play()).catch(fallback);
  }catch(e){clearTimeout(job.timer);releaseAudio(job);speakDevice(job,words,options);}
 });
}
root.SellaSoloGuide={say,cancel,subscribe,get supported(){return !!root.SellaNarrationAudio||supported();}};
})(window);
