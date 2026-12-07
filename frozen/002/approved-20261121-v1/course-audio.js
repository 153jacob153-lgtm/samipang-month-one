(function(root){
'use strict';
let ctx=null,muted=false,voiceOn=true,voice=null,voiceFinish=null,voiceTimer=null;
const sounds=new Set(),effectStarts=new Map();
function context(){if(!ctx){const C=root.AudioContext||root.webkitAudioContext;if(C)ctx=new C();}return ctx;}
async function unlock(ids){let timeout;try{
 if(ctx?.state==='closed')ctx=null;
 const a=context();if(!a)return false;
 if(a.state!=='running')await Promise.race([a.resume(),new Promise(resolve=>{timeout=setTimeout(resolve,1500);})]);
 return a.state==='running'&&await preload(ids);
 }catch(e){return false;}finally{clearTimeout(timeout);}}
// Decode recorded samples once; no electronic fallback if an audio asset fails.
const sampleIds=['piano','bassdrum','snare','wood','bell','chew','bark','violin','recorder','tambourine','triangle','castanets','car'];
const buffers=new Map(),loading=new Map();
async function preload(ids=sampleIds){
 const requested=[...new Set(ids)];
 if(requested.some(id=>!sampleIds.includes(id)))return false;
 const a=context();if(!a)return false;
 await Promise.all(requested.map(id=>{
  if(buffers.has(id))return;
  if(loading.has(id))return loading.get(id);
  const task=(async()=>{let timer,expired=false;const controller=typeof AbortController==='undefined'?null:new AbortController();try{
   const load=(async()=>{const r=await fetch('/samipang-month-one/frozen/002/approved-20261121-v1/assets/playful/audio/'+id+'.m4a',{signal:controller?.signal});if(!r.ok)throw Error('Audio '+r.status);const data=await a.decodeAudioData(await r.arrayBuffer());if(!expired)buffers.set(id,data);})();
   await Promise.race([load,new Promise(resolve=>{timer=setTimeout(()=>{expired=true;controller?.abort();resolve();},5000);})]);
  }catch(e){}finally{clearTimeout(timer);}})();
  loading.set(id,task);return task.finally(()=>loading.delete(id));
 }));
 return requested.every(id=>buffers.has(id));
}
function sampleFor(instrument){return instrument==='drum'?'snare':instrument==='wood'?'wood':instrument==='bell'?'bell':'piano';}
function recorded(id,duration,options={}){
 if(muted)return()=>{};const a=context(),buffer=buffers.get(id);if(!a||a.state!=='running'||!buffer)return()=>{};
 const source=a.createBufferSource(),gain=a.createGain(),pan=a.createStereoPanner?.();
 const at=a.currentTime+Math.max(0,options.delay||0),rate=options.rate||1,level=Math.max(0,Math.min(.65,options.level??.28));
 source.buffer=buffer;source.playbackRate.value=rate;
 if(options.hold){source.loop=true;source.loopStart=Math.min(1,buffer.duration*.4);source.loopEnd=Math.min(1.6,buffer.duration*.8);}
 source.connect(gain);if(pan){pan.pan.value=options.pan||0;gain.connect(pan);pan.connect(a.destination);}else gain.connect(a.destination);
 const span=Math.max(.04,Math.min(duration??buffer.duration/rate,buffer.duration/rate));
 gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(level,at+.004);
 if(!options.hold){gain.gain.setValueAtTime(level,at+Math.max(.004,span-.045));gain.gain.linearRampToValueAtTime(0,at+span);}
 let ended=false;const item={channel:options.channel,stop:finish,note:!!options.musicalNote,endAt:options.hold?Infinity:at+span};sounds.add(item);
 function finish(){if(ended)return;ended=true;sounds.delete(item);try{source.stop();source.disconnect();gain.disconnect();pan?.disconnect();}catch(e){}}
 source.onended=finish;source.start(at);if(!options.hold)source.stop(at+span+.01);return finish;
}
function tone(midi,duration=.45,instrument='piano',options={}){
 if(midi===null||midi===undefined)return()=>{};
 const id=sampleFor(instrument),base=id==='bell'?72:60;
 return recorded(id,instrument==='drum'?.34:duration,{...options,musicalNote:!options.isEffect&&options.channel!=='experience-music',rate:['wood','snare'].includes(id)?1:Math.pow(2,(midi-base)/12),level:Math.min(.5,Math.max(0,options.gain??.13)*2.2)});
}
function effect(kind='success',options={}){
 if(muted)return()=>{};const a=context(),now=a?.currentTime||0,key=(options.channel||'')+'|'+kind;if(['success','retry','mismatch','timeout'].includes(kind)){if(now-(effectStarts.get(key)??-Infinity)<.12)return()=>{};effectStarts.set(key,now);}const noteEnd=Math.max(now,...[...sounds].filter(s=>s.note&&s.channel===options.channel&&Number.isFinite(s.endAt)).map(s=>s.endAt));options={...options,isEffect:true,delay:Math.max(options.delay||0,noteEnd>now?noteEnd-now+.08:0)};const stops=[],add=(id,delay=0,level=.32)=>stops.push(recorded(id,['retry','mismatch','timeout'].includes(kind)?.22:undefined,{...options,delay:(options.delay||0)+delay,level}));
 if(kind==='eat'){add('chew',0,.5);add('chew',.5,.4);}
 else if(kind==='bark'){add('bark',0,.3);add('bark',.48,.25);}
 else if(kind==='flip'){stops.push(tone(84,.07,'bell',{...options,gain:.03}));}
 else if(kind==='item'){[84,88,91].forEach((n,i)=>stops.push(tone(n,.3,'bell',{...options,delay:(options.delay||0)+i*.12,gain:.065})));}
 else if(kind==='match'){[72,76,79,84,79,84].forEach((n,i)=>stops.push(tone(n,.55,'bell',{...options,delay:(options.delay||0)+i*.085,gain:.075})));}
 else if(kind==='sparkle'){[.18,.85].forEach(delay=>{stops.push(tone(84,.38,'bell',{...options,delay:(options.delay||0)+delay,gain:.065}));stops.push(tone(91,.5,'bell',{...options,delay:(options.delay||0)+delay+.12,gain:.045}));});}
 else if(['retry','mismatch','timeout'].includes(kind)){add('wood',0,.22);if(kind==='timeout')add('wood',.25,.16);}
 else{const notes=kind==='success'||kind==='won'?[60,64,67,72]:kind==='start'?[60,67,72]:[76];notes.forEach((n,i)=>stops.push(tone(n,.36,'piano',{...options,delay:(options.delay||0)+i*.14,gain:.09})));}
 return()=>stops.forEach(stop=>stop());
}
function trackMedia(audio,channel){const item={channel,stop(){audio.pause();sounds.delete(item);}};sounds.add(item);return()=>sounds.delete(item);}
function stop(channel){if(channel===undefined)effectStarts.clear();else for(const key of effectStarts.keys())if(key.startsWith(channel+'|'))effectStarts.delete(key);for(const s of [...sounds])if(channel===undefined||s.channel===channel)s.stop();}
function stopVoice(){if(voiceFinish)voiceFinish('stopped');else{voice?.pause();voice=null;}clearTimeout(voiceTimer);}
function speak(id,onSpeaking,maxMs=6500){stopVoice();if(muted||!voiceOn)return Promise.resolve('silent');return new Promise(resolve=>{
 let done=false;const finish=reason=>{if(done)return;done=true;clearTimeout(voiceTimer);if(voice){voice.onended=voice.onerror=voice.onplaying=null;voice.pause();}voiceFinish=null;onSpeaking?.(false);resolve(reason);};voiceFinish=finish;
 try{voice=new Audio('/samipang-month-one/frozen/002/approved-20261121-v1/assets/voices/'+id+'.mp3');voice.src='/samipang-month-one/frozen/002/approved-20261121-v1/assets/voices/'+id+'.mp3';voice.volume=.8;voice.onplaying=()=>onSpeaking?.(true);voice.onended=()=>finish('ended');voice.onerror=()=>finish('unavailable');voiceTimer=setTimeout(()=>finish('timeout'),maxMs);Promise.resolve(voice.play()).catch(()=>finish('blocked'));}catch(e){finish('unavailable');}
 });}
function configure(settings){muted=!!settings.muted;voiceOn=settings.voice!==false;if(muted){stop();stopVoice();}}
function makeWav(events,bpm=84,instrument='piano',gain=.13){
 const sr=22050,beat=60/Math.max(40,Math.min(160,bpm)),beats=events.reduce((n,e)=>n+(e.beats||1),0),length=Math.ceil((beats*beat+.2)*sr),buffer=new ArrayBuffer(44+length*2),v=new DataView(buffer);
 const str=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};str(0,'RIFF');v.setUint32(4,36+length*2,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,length*2,true);
 let offset=0;for(const e of events){const dur=(e.beats||1)*beat;if(e.midi!==null&&e.midi!==undefined){const id=sampleFor(instrument),sample=buffers.get(id);if(!sample)throw Error('악기 소리를 먼저 준비해 주세요.');const data=sample.getChannelData(0),rate=['wood','snare'].includes(id)?1:Math.pow(2,(e.midi-(id==='bell'?72:60))/12),count=Math.floor(dur*sr);for(let i=0;i<count;i++){const t=i/sr,pos=t*sample.sampleRate*rate,j=Math.floor(pos),x=j+1<data.length?data[j]+(data[j+1]-data[j])*(pos-j):0,env=Math.min(1,t/.004,(dur-t)/.045),at=Math.round(offset*sr)+i;if(at<length)v.setInt16(44+at*2,Math.round(Math.max(-1,Math.min(1,x*env*gain*2.2))*32767),true);}}offset+=dur;}
 return new Blob([buffer],{type:'audio/wav'});
}
root.SellaAudio={pendingMilliseconds:channel=>ctx?Math.max(0,...[...sounds].filter(s=>s.channel===channel&&Number.isFinite(s.endAt)).map(s=>(s.endAt-ctx.currentTime)*1000)):0,sample:recorded,sampleSeconds:id=>buffers.get(id)?.duration||0,unlock,preload,tone,effect,trackMedia,stop,speak,stopVoice,configure,makeWav,get ready(){return ctx?.state==='running'&&sampleIds.every(id=>buffers.has(id));},get muted(){return muted;},get voiceEnabled(){return voiceOn;},get available(){return!!ctx;}};
})(window);
