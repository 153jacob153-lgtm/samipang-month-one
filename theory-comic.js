/* Core concept comic precedes its game. Viewing is never scored as mastery. */
(function(root){
'use strict';
const G=root.SellaGames,Lib=root.SellaLearningGames,A=root.SellaAudio,originalCreate=G.create,revision='comic-20261031-r4-hd-puppet';
const Puppet=root.SellaComicPuppet;
const esc=G.esc,names={ilo:'일오',sami:'삼이',sella:'셀라'},copy=x=>JSON.parse(JSON.stringify(x));
function halfMeter(rest){return `<div class="tc-meter tc-half-meter">${Array.from({length:8},(_,i)=>`<span data-tc-unit="${i/2}" class="${rest&&i===0?'tc-rest':''}">${i%2?'+':i/2+1}</span>`).join('')}</div>`;}
function artwork(c,kind){
 const {q,p,sequence}=c.visual,art=Lib.art,mode=c.mode,isDemo=['demo','remember','payoff','ready'].includes(kind);
 if(mode==='keyanchor')return `<div class="tc-pianoboard">${art.piano(60,false)}<span class="tc-pin" hidden><img src="${Puppet?.hd(c.cast.sami)||c.cast.sami}" alt="건반을 누르는 삼이"></span>${c.visual.invitation?'<span class="tc-invitation">✉<b>153셀라음악학원<br>초대장</b></span>':''}</div><p class="tc-hint">검은건반 ${q.group}개 묶음${[1,3].includes(p.stage)?'':` → ${Lib.names[q.answer]}`}</p>`;
 if(mode==='solfege')return `<div class="tc-sequence">${(c.visual.scrambled&&['question','explain','demo'].includes(kind)?c.visual.scrambled:sequence).map((n,i)=>`<span data-tc-note="${n}" style="--lift:${p.direction==='down'?sequence.length-1-i:i}">${p.stage===5&&n===q.answer&&!['remember','payoff','ready'].includes(kind)?'?':Lib.names[n]}</span>`).join('')}</div><div class="tc-pianoboard">${art.piano(60,['demo','remember','payoff','ready'].includes(kind))}<span class="tc-pin" hidden><img src="${Puppet?.hd(c.cast.sami)||c.cast.sami}" alt="건반을 누르는 삼이"></span></div>`;
 if(mode==='staffspace'){const pos=p.stage===1?(isDemo?1:0):p.stage===3?(isDemo?3:2):0;return art.staff({pos,hideStem:true},true)+`<p class="tc-hint">${p.stage===1?(pos%2?'줄 사이 · 칸':'줄 위'):p.stage===2?'아래에서부터 1 · 2 · 3 · 4 · 5':'줄 → 칸 → 줄'}</p>`;}
 if(mode==='staffnote')return art.staff(q)+`<p class="tc-hint">${q.clef==='bass'?'낮은':'높은'}음자리표 · ${Lib.names[q.answer]}</p>`+art.piano(q.clef==='bass'?48:60,true);
 if(mode==='fingerbridge')return `<div class="tc-handboard">${art.piano(q.hand==='left'?48:60,true)}${art.handArt(q.hand)}</div><p class="tc-hint">그림의 ${q.hand==='left'?'왼손':'오른손'} 자리 · ${q.number}번 → ${Lib.names[q.midi]}</p>`;
 if(mode==='restvalue'){const symbol=q.beats===.5?'𝄾':q.beats===1?'𝄽':q.beats===2?'𝄼':'𝄻';return `<div class="tc-symbol">${art.glyph(symbol)}<span class="tc-word">${q.beats===.5?'반 박':q.beats+'박'} 쉬어요${c.lesson===8&&kind==='remember'&&q.beats===1?'<br>이름은 4분쉼표':''}</span></div>${q.beats===.5?halfMeter(true):`<div class="tc-meter">${[1,2,3,4].map((n,i)=>`<span data-tc-beat="${n}" class="${i>=c.visual.restStart&&i<c.visual.restStart+q.beats?'tc-rest':''}">${q.beats===1?art.glyph(i===1?'𝄽':'♩'):''}<b>${n}</b></span>`).join('')}</div>`}<p class="tc-hint">4/4 · 쉬어도 박은 계속!</p>`;}
 if(mode==='notebuild'&&p.stage!==6){
  if(p.stage===5)return art.staff({clef:'treble',answer:isDemo?72:64})+`<p class="tc-hint">${isDemo?'셋째 줄보다 위 · 왼쪽 아래':'셋째 줄보다 아래 · 오른쪽 위'}</p>`;
  const beats={quarter:1,half:2,whole:4,eighth:.5}[p.note],symbol={quarter:'♩',half:'𝅗𝅥',whole:'𝅝',eighth:'♪'}[p.note];return `<div class="tc-symbol">${isDemo?'':art.glyph(symbol)}<span class="tc-word">${isDemo?{quarter:'4분음표 · ',half:'2분음표 · ',whole:'온음표 · ',eighth:'8분음표 · '}[p.note]:''}${beats===.5?'반 박':beats+'박'}</span></div>${p.note==='eighth'?halfMeter(false):`<div class="tc-meter">${[1,2,3,4].map(n=>`<span data-tc-beat="${n}">${isDemo&&(n-1)%beats===0?art.glyph(symbol):isDemo?'<i class="tc-sustain">―</i>':''}<b>${n}</b></span>`).join('')}</div>`}<p class="tc-hint">${p.note==='eighth'?`${art.glyph('♪')} + ${art.glyph('♪')} = 한 박`:'4/4 · 한 마디는 네 박'}</p>`;
 }
 if(mode==='cleftrace'||p.stage===6&&mode==='notebuild'){
  const points=Lib.tracePoints(q),limit=q.clef==='bass'?12:points.length,path=points.slice(0,limit).map(a=>a.join(',')).join(' ');
  return `<svg class="lg-trace" viewBox="0 0 520 245" role="img" aria-label="${mode==='cleftrace'?(q.clef==='bass'?'낮은음자리표':'높은음자리표'):'음표'} 그리는 순서"><g>${[64,94,124,154,184].map(y=>`<path d="M70 ${y}H455" stroke="#c0b6b3" stroke-width="2"/>`).join('')}<polyline points="${path}" fill="none" stroke="#d4c6c8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><polyline data-tc-trace points="" fill="none" stroke="#d67e8d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>${q.clef==='bass'?'<circle cx="320" cy="78" r="7" fill="#d4c6c8"/><circle cx="320" cy="108" r="7" fill="#d4c6c8"/>':''}<circle data-tc-cursor cx="${points[0][0]}" cy="${points[0][1]}" r="11" fill="#e7b258" stroke="white" stroke-width="3"/></g></svg><p class="tc-hint">반짝이는 점부터 천천히</p>`;
 }
 throw Error('Unsupported comic visual '+mode);
}
function eventPlan(c,kind){
 const {q,p,sequence,demoLead}=c.visual,lead=kind==='demo'?demoLead:1800,ev=[];
 const add=(at,type,value)=>ev.push([lead+at,type,value]);
 if(kind==='demo'){
  if(c.mode==='solfege')sequence.forEach((n,i)=>add(500+i*1000,'note',n));
  if(c.mode==='keyanchor'){
   const positions=q.group===2?[1,2]:[4,5,6];
   if(c.visual.groupTogether){add(500,'group',q.group);add(2200,'note',q.answer);}else positions.forEach((n,i)=>add(500+i*1000,'black',n));
   if(c.visual.invitation)add(2700,'invitation',true);
  }
  if(c.mode==='staffnote')add(700,'note',q.answer);
  if(c.mode==='fingerbridge'){const nums=p.id==='right2'?[1,2]:[q.number];nums.forEach((n,i)=>{add(500+i*1700,'finger',n);add(650+i*1700,'note',p.id==='right2'?[60,62][i]:q.midi);});}
  if(c.mode==='restvalue'||c.mode==='notebuild'&&p.stage<5)for(let i=0;i<8;i++)add(800+i*650,c.mode==='restvalue'?'beat':'noteBeat',i/2);
  if(c.mode==='cleftrace'||c.mode==='notebuild'&&p.stage===6)Lib.tracePoints(q).forEach((_,i)=>add(500+i*230,'trace',i));
  if(c.mode==='staffspace'){
   if(p.stage===2)[1,2,3,4,5].forEach((n,i)=>add(500+i*850,'staffCount',n));
   else [0,1,2].slice(0,p.stage===1?2:3).forEach((n,i)=>add(500+i*1500,'staffPosition',n));
  }
 }
 if(kind==='remember'&&c.mode==='keyanchor'){add(400,'group',q.group);if(c.visual.groupTogether)add(2000,'note',q.answer);}
 if(kind==='remember'&&c.mode==='staffspace'&&p.stage===2){add(0,'allLines',5);[1,2,3,4].forEach((n,i)=>add(1200+i*850,'staffSpace',n));}
 if(kind==='payoff'&&c.visual.replayPayoff)sequence.forEach((n,i)=>add(0+i*1000,'note',n));
 return ev;
}

// The direction clock is the comic clock: pause/seek never leaves animation timers behind.
function direction(kind,elapsed,reaction){
 const actors={ilo:{action:'listen',face:'front',mark:''},sami:{action:'listen',face:'front',mark:''},sella:{action:'listen',face:'front',mark:''}};
 let owner='ilo';
 if(kind==='question'){
  for(const ch of Object.keys(actors))actors[ch].action=elapsed<1400?'enter':'listen';
  if(elapsed>=1400){actors.ilo={action:'wonder',face:'front',mark:'?'};actors.sami={action:'peek',face:'side',mark:''};}
 }else if(kind==='explain'){
  owner=elapsed<1000?'ilo':'sella';actors.sella={action:'explain',face:'front',mark:''};actors.ilo.face='side';actors.sami={action:'nod',face:'side',mark:''};
 }else if(kind==='demo'){
  owner=elapsed<1000?'sella':'sami';actors.sami={action:'prepare',face:'side',mark:''};actors.ilo.face='side';actors.sella.face='side';
 }else if(kind==='remember'){
  owner='sami';actors.sella.action='explain';actors.ilo.action='nod';actors.sami={action:'nod',face:'front',mark:'!'};
 }else if(kind==='payoff'){
  owner='sami';const turn=Math.min(2,Math.floor(elapsed/1100));['sami','ilo','sella'].forEach((ch,i)=>actors[ch]={action:i===turn&&elapsed<3300?'celebrate':'smile',face:'front',mark:i<=turn?'★':''});
 }else if(kind==='ready'){
  owner='sami';for(const ch of Object.keys(actors))actors[ch]={action:elapsed<1400?'bow':'invite',face:'front',mark:''};
 }
 if(reaction&&elapsed<reaction.until){actors.sami={action:reaction.action,face:'front',mark:reaction.mark};}
 return {actors,owner};
}

function create(host,l,players=[{id:'review'}],callbacks={},saved=[]){
 const c=root.SellaTheoryContent.content(l.id),channel='theory-comic',reviewOnly=!!l.params.comicReviewOnly,prior=saved[0]?.comic,valid=prior?.lesson===l.id&&(prior?.revision===revision||prior?.done===true);
 let savedGame=copy(saved),state=valid?copy(saved[0].comic):{revision,lesson:l.id,scene:0,elapsed:0,done:false};
 state.revision=revision;
 if(!Number.isInteger(state.scene)||state.scene<0||state.scene>=c.scenes.length)state.scene=0;
 state.elapsed=Math.max(0,Math.min(Number(state.elapsed)||0,c.scenes[state.scene].ms));
 let inner=null,alive=true,running=false,timer=null,last=0,emitted=new Set(),playing=false,voiceEpoch=0,voiceActive=false,voiceGate=0,reaction=null,raf=null,rigs=[],actionStarts={},mediaEpoch=0,mediaReady=true,queuedStart=false;
 const reduced=!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const $=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)];
 function stamp(rows){return rows.map(s=>({...s,comic:copy(state)}));}
 function base(){return players.map((_,i)=>({...savedGame[i],successes:savedGame[i]?.successes||0,round:savedGame[i]?.round||0,heardInstruction:!!savedGame[i]?.heardInstruction,comic:copy(state)}));}
 function snapshot(){return inner?stamp(inner.snapshot()):base();}
 function persist(){callbacks.onDraft?.(0,snapshot()[0]);}
 function silence(){clearTimeout(timer);timer=null;if(raf!==null){root.cancelAnimationFrame?.(raf);raf=null;}voiceEpoch++;voiceActive=false;root.SellaSoloGuide?.cancel();root.SellaMusic?.setScene(null);A.stop(channel);}
 function notify(name,text){host.dataset.playState=name;callbacks.onPhase?.(name,text);}
 function sound(note,duration=.6){if(running&&!A.muted)A.tone(note,duration,'piano',{gain:.1,channel});}
 function beatEvents(s){return eventPlan(c,s.kind);}
 function narrate(){
  if(!running||!alive||inner)return;const own=++voiceEpoch,part=state.scene,s=c.scenes[part];voiceActive=true;voiceGate=state.elapsed;
  root.SellaMusic?.setScene({mode:'comic',phase:['question','explain','payoff','ready'].includes(s.kind)?'response':'demo',theme:c.story.chapter.number-1,assessment:false});
  Promise.resolve(root.SellaSoloGuide?.say(s.text,{character:s.speaker})).finally(()=>{
   if(!alive||!running||own!==voiceEpoch||part!==state.scene)return;voiceActive=false;voiceGate=Math.max(0,state.elapsed-(s.kind==='demo'?c.visual.demoLead:Math.min(1800,s.ms/3)));
   if(s.kind==='payoff'&&!c.visual.replayPayoff&&!A.muted)A.effect('match',{channel});
  });
 }

 function react(action,mark=''){
  reaction={action,mark,until:state.elapsed+900};actionStarts.sami={action,at:state.elapsed};direct();
 }
 function animate(elapsed=state.elapsed){
  for(const r of rigs){const ch=r.el.dataset.character;Puppet.render(r,{elapsed,actionElapsed:Math.max(0,elapsed-(actionStarts[ch]?.at||0)),action:r.el.dataset.action,speaking:voiceActive&&c.scenes[state.scene].speaker===ch,kind:c.scenes[state.scene].kind,reduced});}
 }
 function frame(){if(!alive||!running||inner)return;animate(state.elapsed+Math.max(0,Date.now()-last));raf=root.requestAnimationFrame?.(frame)??null;}
 function direct(){
  const d=direction(c.scenes[state.scene].kind,state.elapsed,reaction);
  for(const [ch,pose]of Object.entries(d.actors)){
   const el=$('.tc-'+ch);if(!el)continue;
   if(actionStarts[ch]?.action!==pose.action)actionStarts[ch]={action:pose.action,at:state.elapsed};
   el.dataset.action=pose.action;
   // A brief turn toward the speaker, never two translucent faces at once.
   const glance=pose.face==='side'&&(state.elapsed%3600>1000&&state.elapsed%3600<2000);
   el.dataset.facing=glance&&el.dataset.sideReady==='true'?'side':'front';
   el.dataset.speaking=String(voiceActive&&c.scenes[state.scene].speaker===ch);
   const mark=el.querySelector('.tc-reaction');if(mark){mark.textContent=pose.mark;mark.hidden=!pose.mark;}
  }
  const prop=$('.tc-story-prop');if(prop)prop.dataset.owner=d.owner;
  animate();
 }
 function preparePictures(){
  if(!Puppet?.preload||typeof root.Image!=='function')return;const epoch=++mediaEpoch;mediaReady=false;
  const status=$('.tc-media-status');if(status){status.hidden=false;status.textContent='친구들을 데려오는 중이에요…';}
  const show=Promise.all(['ilo','sami','sella'].map(ch=>Puppet.preload(c.cast[ch])));
  ['ilo','sami','sella'].forEach(ch=>Puppet.preload(c.sideCast[ch]).then(()=>{if(alive&&epoch===mediaEpoch){const el=$('.tc-'+ch);if(el)el.dataset.sideReady='true';}}).catch(()=>{}));
  show.then(()=>{if(!alive||epoch!==mediaEpoch)return;mediaReady=true;if(status)status.hidden=true;if(queuedStart){queuedStart=false;demo();}}).catch(()=>{
   if(!alive||epoch!==mediaEpoch)return;queuedStart=false;running=false;silence();$('.tc-shell')?.classList.add('tc-paused');if(status){status.hidden=false;status.innerHTML='그림을 불러오지 못했어요. <button data-tc-retry>다시 불러오기</button>';status.querySelector('button').onclick=()=>{queuedStart=true;preparePictures();};}
  });
 }
 function event(type,value,quiet=false){
  const {q,p}=c.visual;
  if(!quiet&&['note','black','group','finger'].includes(type))react('play','♪');
  if(!quiet&&['trace','staffCount','staffSpace','staffPosition'].includes(type))react('follow','');
  if(!quiet&&type==='invitation')react('celebrate','!');
  if(type==='note'){all('[data-lg-key],[data-tc-note]').forEach(n=>n.classList.remove('lg-lit','tc-focus'));$(`[data-lg-key="${value}"]`)?.classList.add('lg-lit');$(`[data-tc-note="${value}"]`)?.classList.add('tc-focus');const name=$(`[data-tc-note="${value}"]`);if(name){name.textContent=Lib.names[value];if(c.visual.scrambled){name.style.order=String(c.visual.sequence.indexOf(value));name.style.setProperty('--lift',String(c.visual.sequence.indexOf(value)));name.classList.add('tc-card-sorted');}}const label=$(`[data-lg-key="${value}"] span`);if(label)label.textContent=Lib.names[value];paw((value===72?7:[60,62,64,65,67,69,71].indexOf(value))+.5,65);if(!quiet)sound(value);}
  if(type==='black'||type==='group'){
   all('.lg-black').forEach(n=>n.classList.remove('tc-key-lit'));const positions=type==='group'?(value===2?[1,2]:[4,5,6]):[value],keys=[1,2,4,5,6];
   for(const pos of positions){all('.lg-black')[keys.indexOf(pos)]?.classList.add('tc-key-lit');if(!quiet)sound(({1:61,2:63,4:66,5:68,6:70})[pos]);}
   paw(positions.reduce((a,b)=>a+b,0)/positions.length,8);
  }
  if(type==='invitation'){$('.tc-invitation')?.classList.add('tc-invitation-placed');if($('.tc-pin'))$('.tc-pin').hidden=true;}

  if(type==='finger'){all('[data-lg-finger]').forEach(n=>n.classList.remove('lg-press'));$(`[data-lg-finger="${value}"]`)?.classList.add('lg-press');}
  if(type==='beat'||type==='noteBeat'){
   all('[data-tc-unit]').forEach(n=>n.classList.toggle('tc-focus',+n.dataset.tcUnit===value));
   all('[data-tc-beat]').forEach(n=>n.classList.toggle('tc-focus',+n.dataset.tcBeat===Math.floor(value)+1));
   const length={quarter:1,half:2,whole:4,eighth:.5}[p.note]||1;
   const audible=type==='beat'?(value<c.visual.restStart||value>=c.visual.restStart+q.beats)&&(Number.isInteger(value)||value===c.visual.restStart+q.beats):value%length===0;
   if(!quiet)react(audible?'play':'rest',audible?'♪':'…');
   if(!quiet&&audible)sound(60,type==='beat'?.35:length*1.3-.06);
  }
  if(type==='trace'){
   const points=Lib.tracePoints(q),limit=q.clef==='bass'?12:points.length,point=points[value];
   $('[data-tc-trace]')?.setAttribute('points',points.slice(0,Math.min(value+1,limit)).map(a=>a.join(',')).join(' '));
   const cursor=$('[data-tc-cursor]');cursor?.setAttribute('cx',point[0]);cursor?.setAttribute('cy',point[1]);
   if(c.mode==='notebuild'&&value===8){const head=host.ownerDocument.createElementNS('http://www.w3.org/2000/svg','ellipse');for(const [key,val]of Object.entries({cx:242,cy:162,rx:20,ry:13,fill:'#d67e8d',transform:'rotate(-15 242 162)'}))head.setAttribute(key,String(val));$('.lg-trace g').append(head);}
   if(c.mode==='notebuild'&&value===points.length-1){
    const svg=$('.lg-trace');
    svg.querySelectorAll('polyline,ellipse,[data-tc-cursor]').forEach(part=>part.setAttribute('visibility','hidden'));
    if(!svg.querySelector('[data-completed-note]'))svg.insertAdjacentHTML('beforeend',Lib.art.glyph('♩').replace('width="1em" height="1.1em"','data-completed-note="" x="214" y="50" width="56" height="139"'));
   }
   if(q.clef==='bass'&&value>=12){const dot=host.ownerDocument.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('cx',point[0]);dot.setAttribute('cy',point[1]);dot.setAttribute('r','7');dot.setAttribute('fill','#d67e8d');$('.lg-trace g').append(dot);}
  }
  if(type==='staffCount'||type==='staffSpace'||type==='staffPosition'||type==='allLines'){
   $('.lg-staff')?.classList.toggle('tc-lines-flash',type==='allLines');const lines=all('.lg-staff>path').slice(0,5);lines.forEach((n,i)=>{const hit=type==='allLines'||type==='staffCount'&&i===value-1;n.setAttribute('stroke',hit?'#df9154':'#6e7b86');n.setAttribute('stroke-width',hit?'6':'2.5');});
   if(type!=='allLines'){const pos=type==='staffSpace'?value*2-1:type==='staffPosition'?value:(value-1)*2,y=194-pos*17,head=$('.lg-staff ellipse');$('.lg-staff [data-staff-note]')?.setAttribute('transform',`translate(300 ${y}) rotate(${pos>=4?180:0}) scale(.106 -.088) translate(-166 0)`);head?.setAttribute('cy',y);head?.setAttribute('transform',`rotate(-15 300 ${y})`);}
   if($('.tc-hint'))$('.tc-hint').textContent=type==='allLines'?'줄은 다섯 개':type==='staffSpace'?`아래에서 ${['첫째','둘째','셋째','넷째','다섯째'][value-1]} 칸`:type==='staffPosition'?(value%2?'음표 머리가 줄 사이에 있어':'음표 머리 가운데로 줄이 지나가'):`아래에서 ${['첫째','둘째','셋째','넷째','다섯째'][value-1]} 줄`;
  }

 }
 function paw(position,top){const el=$('.tc-pin');if(!el||position<0)return;if($('.tc-invitation-placed')){el.hidden=true;return;}el.hidden=false;el.style.left=position*12.5+'%';el.style.top=top+'%';el.classList.remove('tc-paw-hop');void el.offsetWidth;el.classList.add('tc-paw-hop');}
 function scene(){
  const s=c.scenes[state.scene];emitted=new Set();reaction=null;actionStarts={};host.classList.add('tc-host');
  host.innerHTML=`<section class="tc-shell ${running?'':'tc-paused'}"><div class="tc-scene" data-kind="${s.kind}" data-concept="${c.mode}" style="--tc-world:url('/samipang-month-one/assets/adventure/${c.world}.webp')"><div class="tc-board tc-board-${c.mode} tc-show">${artwork(c,s.kind)}</div><div class="tc-bubble" data-speaker="${s.speaker}" style="--tc-tail:${s.speaker==='ilo'?'18%':s.speaker==='sella'?'82%':'50%'}" aria-live="polite"><b>${names[s.speaker]}</b><p>${esc(s.text)}</p></div><div class="tc-cast-stage"><div class="tc-floor" aria-hidden="true"></div>${!c.visual.invitation?`<div class="tc-story-prop ${s.kind==='payoff'?'tc-delivered':''}" aria-label="이야기 소품">${c.story.prop}</div>`:''}${['ilo','sami','sella'].map((ch,i)=>`<div data-character="${ch}" class="tc-cast tc-${ch} ${ch===s.speaker?'active':''}" style="--actor-index:${i};--entrance:${ch==='ilo'?'-35':ch==='sella'?'35':'0'}px"><span class="tc-reaction" aria-hidden="true" hidden></span><div class="tc-body">${Puppet?Puppet.markup(c.cast[ch],ch):`<img class="tc-front" src="${c.cast[ch]}" alt="${names[ch]}">`}<img class="tc-side" src="${Puppet?.hd(c.sideCast[ch])||c.sideCast[ch]}" alt="" aria-hidden="true"></div><b>${names[ch]}</b></div>`).join('')}</div></div><p class="tc-media-status" role="status" hidden></p><div class="tc-controls"><button data-tc-pause>${running?'Ⅱ 잠깐 멈추기':'▶ 이어 보기'}</button><div class="tc-progress"><i></i></div><span>${state.scene+1}/${c.scenes.length}</span><button data-tc-replay>↻ 만화 다시 보기</button></div></section>`;
  rigs=Puppet?['ilo','sami','sella'].map((ch,i)=>Puppet.bind($('.tc-'+ch),c.cast[ch],i)):[];
  preparePictures();
  if(c.visual.scrambled&&s.kind==='demo')all('[data-tc-note]').forEach((n,i)=>n.style.order=String(i+10));
  all('.tc-board button').forEach(b=>{b.disabled=true;b.tabIndex=-1;});
  if(c.visual.invitation&&['remember','payoff','ready'].includes(s.kind))$('.tc-invitation')?.classList.add('tc-invitation-placed');
  if(c.mode==='keyanchor'&&s.kind!=='question')$(`[data-lg-group="${c.visual.q.group}"]`)?.classList.add('tc-focus');
  for(const [i,[at,type,value]]of beatEvents(s).entries())if(at<=state.elapsed){emitted.add(i);event(type,value,true);}
  if(['remember','payoff','ready'].includes(s.kind)&&!beatEvents(s).length)for(const [,type,value]of beatEvents(c.scenes.find(x=>x.kind==='demo')))event(type,value,true);
  $('[data-tc-pause]').onclick=()=>running?suspend():demo();$('[data-tc-replay]').onclick=explain;
  direct();notify('demo',s.text);callbacks.onComicScene?.(state.scene,s);progress();if(running){if(mediaReady)narrate();else queuedStart=true;}
 }
 function progress(){const t=c.scenes.slice(0,state.scene).reduce((n,s)=>n+s.ms,0)+state.elapsed;$('.tc-progress i')?.style.setProperty('width',Math.min(100,t/c.duration*100)+'%');}
 function advance(){
  if(!alive||!running||inner)return;if(!mediaReady){last=Date.now();timer=setTimeout(advance,80);return;}const now=Date.now();state.elapsed+=Math.max(0,now-last);last=now;const s=c.scenes[state.scene];
  for(const [i,[at,type,value]]of beatEvents(s).entries())if(!voiceActive&&state.elapsed-voiceGate>=at&&!emitted.has(i)){emitted.add(i);event(type,value);}
  direct();progress();if(!voiceActive&&state.elapsed-voiceGate>=s.ms){callbacks.onComicSceneComplete?.(state.scene);if(state.scene+1<c.scenes.length){state.scene++;state.elapsed=0;scene();persist();}else{state.done=true;state.elapsed=s.ms;persist();if(reviewOnly){running=false;silence();$('.tc-shell')?.classList.add('tc-paused');$('[data-tc-pause]').textContent='▶ 처음부터 다시 보기';$('[data-tc-pause]').onclick=explain;callbacks.onComicComplete?.();notify('complete','만화가 끝났어요. 아래에서 검토 의견을 남겨 주세요.');}else mountGame();return;}}
  timer=setTimeout(advance,80);
 }
 function mountGame(){
  silence();running=false;playing=true;host.classList.remove('tc-host');
  host.innerHTML='<button class="tc-replay-game" data-tc-explain>↻ 세 친구 이론 만화 다시 보기</button><div data-tc-game></div>';
  const seed=stamp(savedGame.length?savedGame:players.map(()=>({}))).map(s=>({...s,heardInstruction:true}));
  inner=originalCreate($('[data-tc-game]'),l,players,{...callbacks,onDraft(i,d){callbacks.onDraft?.(i,{...d,comic:copy(state)});}},seed);
  $('[data-tc-explain]').onclick=explain;const button=$('[data-lg-explain]');if(button)button.onclick=explain;
  inner.demo();
 }
 function demo(){if(!alive)return;A.unlock?.();if(!mediaReady&&!inner){queuedStart=true;return;}if(inner)return inner.demo();if(state.done){if(reviewOnly){explain();return;}mountGame();return;}running=true;last=Date.now();$('.tc-shell')?.classList.remove('tc-paused');if(!$('[data-tc-pause]'))scene();$('[data-tc-pause]').textContent='Ⅱ 잠깐 멈추기';silence();narrate();timer=setTimeout(advance,80);frame();}
 function suspend(){queuedStart=false;if(inner){inner.suspend();return;}running=false;silence();$('.tc-shell')?.classList.add('tc-paused');if($('[data-tc-pause]'))$('[data-tc-pause]').textContent='▶ 이어 보기';persist();}
 function explain(){if(!alive)return;if(inner){savedGame=inner.snapshot();inner.destroy();inner=null;}silence();state={revision,lesson:l.id,scene:0,elapsed:0,done:false};playing=false;running=true;scene();persist();demo();}
 function seek(index){queuedStart=false;if(!reviewOnly||!alive||!Number.isInteger(index)||index<0||index>=c.scenes.length)return;silence();running=false;state={revision,lesson:l.id,scene:index,elapsed:0,done:false};scene();}
 function destroy(){if(!alive)return;queuedStart=false;mediaEpoch++;running=false;silence();inner?.destroy();alive=false;host.classList.remove('tc-host');}
 if(!state.done)scene();
 return{demo,explain,suspend,destroy,snapshot,seek,get state(){return inner?stamp(inner.state):base();},get ready(){return inner?.ready||false;},get busy(){return inner?.busy||running;},get playState(){return inner?.playState||'concept';},get round(){return inner?.round||0;},get comic(){return copy(state);},get content(){return c;}};
}
G.create=(host,l,players,callbacks,saved)=>l.params?.comicIntro?create(host,l,players,callbacks,saved):originalCreate(host,l,players,callbacks,saved);
root.SellaTheoryComic={create,artwork,eventPlan,direction,revision};
})(window);
