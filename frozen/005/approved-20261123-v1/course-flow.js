(function(root){
'use strict';
const C=root.SellaCurriculum;
function dateKey(value=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));}
function normalizeProfile(p){p.supportLevel=[1,2,3].includes(p.supportLevel)?p.supportLevel:1;p.completed??={};p.works??=[];p.visits??=[];if(!p.attendance||typeof p.attendance!=='object'||Array.isArray(p.attendance)){p.attendance={};for(const [index,v]of p.visits.entries()){if(!v.date||!Number.isFinite(new Date(v.date).getTime()))continue;const date=dateKey(v.date);p.attendance[date]??={date,sessions:[],lessons:[],seconds:0,imported:true};const r=p.attendance[date];r.sessions.push('legacy-'+index);if(C.lesson(v.lesson)&&!r.lessons.includes(v.lesson))r.lessons.push(v.lesson);r.seconds+=Math.max(0,Number(v.seconds)||0);}}if(!p.schedule||!Array.isArray(p.schedule.days)||!p.schedule.days.length||p.schedule.days.some(d=>!Number.isInteger(d)||d<0||d>6))p.schedule={days:[1,2,3,4,5],start:dateKey()};if(!/^\d{4}-\d{2}-\d{2}$/.test(p.schedule.start||''))p.schedule.start=dateKey();if(!['ilo','sella','sami'].includes(p.avatar))p.avatar=['ilo','sella','sami'][Math.abs([...p.id].reduce((n,c)=>n+c.charCodeAt(0),0))%3];p.activeSession??=null;return p;}
function attend(p,session,day=dateKey()){normalizeProfile(p);const first=!p.attendance[day];p.attendance[day]??={date:day,sessions:[],lessons:[],seconds:0};const record=p.attendance[day];if(!record.sessions.includes(session.id))record.sessions.push(session.id);if(!record.lessons.includes(session.lesson))record.lessons.push(session.lesson);return{day,ordinal:Object.keys(p.attendance).sort().indexOf(day)+1,first};}
function createSession(lesson,ids,id,day=dateKey()){return{id,version:2,curriculumEdition:C.edition,supportLevel:1,lesson,participants:[...ids],started:new Date().toISOString(),day,elapsed:0,phase:0,phaseSeconds:[0,0,0,0,0],phaseDone:[false,false,false,false,false],unlocked:0,mission:0,phaseStars:ids.reduce((out,id)=>(out[id]=[0,0,0,0,0],out),{}),rounds:[],events:Object.fromEntries(ids.map(id=>[id,[]])),eventCounts:{},eventKinds:{},transfer:{},reflections:{},drafts:{},engineProgress:{},choice:'repeat',paused:false,review:false};}
function upgradeSession(s){if(!s)return null;if(s.version===2)return s;const n=createSession(s.lesson,s.participants,s.id,s.started?dateKey(s.started):dateKey());Object.assign(n,{curriculumEdition:s.curriculumEdition||7,elapsed:Number(s.elapsed)||0,phase:C.phaseAt(Number(s.elapsed)||0),events:s.events||n.events,eventCounts:s.eventCounts||{},eventKinds:s.eventKinds||{},drafts:s.drafts||{},started:s.started||n.started,transfer:s.transfer||{},reflections:s.reflections||{},paused:true});let spent=n.elapsed;(C.legacyPhases||C.phases).forEach((p,i)=>{n.phaseSeconds[i]=Math.min(p.seconds,Math.max(0,spent));spent-=p.seconds;});n.unlocked=n.phase;n.phaseDone=n.phaseDone.map((_,i)=>i<n.phase);return n;}
function success(s,id,kind='answer'){s.phaseStars[id]??=[0,0,0,0,0];s.phaseStars[id][s.phase]++;s.rounds.push({player:id,phase:s.phase,mission:s.mission,kind,at:Math.round(s.elapsed)});}
function everyoneReady(s){return s.participants.every(id=>(s.phaseStars[id]?.[s.phase]||0)>=3);}
function canVisit(s,phase){return phase>=0&&phase<=4&&(phase<=s.unlocked||phase===s.phase+1&&everyoneReady(s));}
function move(s,phase,assisted=false){if(!assisted&&!canVisit(s,phase))return false;if(phase>s.phase){s.phaseDone[s.phase]=true;s.unlocked=Math.max(s.unlocked,phase);}s.phase=phase;s.mission=0;s.choice='repeat';return true;}
function tick(s,seconds){if(s.paused)return;s.elapsed+=Math.max(0,Math.min(seconds,1.2));s.phaseSeconds[s.phase]+=Math.max(0,Math.min(seconds,1.2));}
function progress(p){const next=C.nextLesson(p.completed),completed=Object.keys(p.completed).filter(id=>C.lesson(id)).length;return{next,completed,month:Math.ceil(next/20),withinMonth:(next-1)%20+1,attendanceDays:Object.keys(p.attendance||{}).length};}
function planned(p,from=dateKey(),count=20){const out=[],days=p.schedule?.days||[1,2,3,4,5];let d=new Date(from+'T12:00:00+09:00');for(let i=0;i<730&&out.length<count;i++){const key=dateKey(d);if(days.includes(new Date(key+'T12:00:00Z').getUTCDay())&&key>=(p.schedule?.start||from))out.push(key);d=new Date(d.getTime()+86400000);}return out;}
function missions(l,edition=C.edition,supportLevel=1){const deck=C.activityDeck(l).map((x,i)=>({...x,missionKey:l.id+'-'+i}));while(deck.length<3){const source=deck.at(-1),p=l.params;const notes=[...new Set((source.params.notes||p.notes||p.pairs?.flat()||p.sequences?.flat()||[60]).filter(Number.isFinite))].slice(0,3);if(!notes.length)notes.push(60);const seq=notes.slice(0,3);let extra;
 if(l.mode==='ensemble'){extra={...l,mode:deck.length===1?'rest':'conductor',params:{pattern:(deck.length===1?p.pattern:p.partner||p.pattern).slice(),bpm:p.bpm||80},title:deck.length===1?'내 박자, 쉼과 함께':'친구의 박자도 해보기'};}
 else if(l.mode==='compose'&&deck.length===2){extra={...l,mode:'stage',params:{notes,pattern:Array.from({length:4},(_,i)=>notes[i%notes.length]),bpm:p.bpm||80,useWork:true},title:'내 작품, 작은 무대'};}
 else if(l.mode==='stage'&&deck.length===2){extra={...l,mode:'compose',params:{notes,slots:4,loadWork:true,focus:'change'},title:'내 연주 한 칸 바꾸기'};}
 else if(l.mode==='duration'){extra={...l,mode:'compose',params:{notes:[60],slots:4,lengthChoice:true,starter:[{midi:60,beats:2},{midi:60,beats:1},{midi:null,beats:1}]},title:'긴 소리와 짧은 소리로 내 노래'};}
 else if(l.mode==='tempo'){extra={...l,mode:'conductor',params:{pattern:[1,1,0,1],bpm:p.tempos[1]},title:'빠른 걸음에도 쉿!'};}
 else if(l.mode==='conductor'){extra={...l,mode:'compose',params:{notes:[60],slots:p.pattern.length,starter:p.pattern.filter(v=>v!=='_').map(v=>({midi:v===0?null:60,beats:v===2?2:1})),focus:'rest'},title:'내가 만든 멈춤 신호'};}
 else {extra={...l,mode:'echo',params:{notes,sequences:[seq,seq.slice().reverse()],labels:true},title:'내 귀와 손으로 소리 따라가기'};}
 deck.push({...extra,missionKey:l.id+'-bridge-'+deck.length,activityRole:'apply'});
 }const expansions=edition===8?(C.legacyExpansions||C.expansions):C.expansions;if(edition>=8&&expansions[l.id]){const index=deck.findLastIndex(m=>m.activityRole==='apply');if(index>=0)deck[index]={...expansions[l.id],missionKey:deck[index].missionKey};}return edition>=9?deck.map(m=>C.soloMaterial(m,supportLevel)):deck;}
function reviewMaterial(l,level=1){
 const today=[...missions(l,C.edition,level),C.soloQuiz(l,level)],pool=today.filter(m=>!['compose','stage'].includes(m.mode));
 const deck=[];for(const m of pool)if(!deck.some(x=>x.mode===m.mode))deck.push(m);
 for(const m of pool)if(deck.length<3)deck.push(m);
 const seen={};const three=deck.slice(0,3).map(m=>({...m,params:{...m.params,reviewQuestionIndex:(seen[m.mode]=(seen[m.mode]||0)+1)-1}})),first=three[0]||C.soloMaterial(l,level);
 return {...first,id:l.id,title:'오늘 배운 세 가지 복습',params:{...first.params,reviewDeck:three,rule:'오늘 배운 문제를 한 번씩만 다시 복습해 봐요!',reviewVersion:1}};
}
C.reviewMaterial=reviewMaterial;
function transferTasks(l){const movement={
 pitch:'선생님의 두 소리를 듣고 손을 움직여요. 올라가면 위로, 내려가면 아래로!',
 contour:'짧은 멜로디를 들으며 손으로 올라가는 길, 내려가는 길, 같은 길을 그려요.',
 keyboard:'검은건반 두 개는 손가락 두 개, 세 개는 손가락 세 개! 오늘 찾은 건반 이름도 함께 불러요.',
 echo:'선생님이 들려준 짧은 소리를 목소리로 따라 해요. 이번에는 내가 먼저 들려줘요.',
 compose:'내 네 칸 노래를 목소리나 손뼉으로 들려줘요. 쉼에서는 손을 활짝 펼쳐요.',
 duration:'짧게 “아!”, 길게 “아—”. 소리 길이만큼 두 팔을 벌렸다 모아요.',
 timbre:'피아노·종·나무 소리를 듣고 목소리로 흉내 내요. 어떤 소리였는지 서로 골라요.',
 tempo:'같은 박을 무릎에 톡톡! 느리게 걸을 때와 빠르게 걸을 때의 속도로 바꿔요.',
 dynamics:'작은 소리에는 작은 손동작, 큰 소리에는 넓은 팔동작! 소리 크기를 몸으로 보여줘요.',
 stage:'바르게 서서 시작 인사, 준비 자세, 마지막 인사! 친구와 연주자·관객 역할을 바꿔요.',
 conductor:'지휘자의 손이 움직이면 무릎을 톡톡! 손바닥을 펼치면 소리 없이 기다려요.'
 };return[
 {title:'몸으로 먼저',icon:'👏',task:movement[l.mode]||'같은 박에 무릎을 톡톡! 쉼표에서는 손을 펼쳐요. 친구와 소리를 주고받아요.'},
 {title:'진짜 악기로',icon:'♩',task:l.transfer},
 {title:'내가 선생님!',icon:'★',task:'오늘의 소리를 짧게 들려주세요. 친구나 선생님이 따라 하면 역할을 바꿔요. “'+l.goal+'”를 함께 해봐요.'}
 ];}
function prepareAdventure(s,now=Date.now()){if(!s.budgetVersion){s.budgetVersion=1;s.status='lesson';s.lessonSeconds=s.elapsed||0;s.visitSeconds=s.elapsed||0;s.bonusSeconds=0;s.visitIndex=0;s.clockStartedAt=now-Math.min(599,s.elapsed||0)*1000;s.deadlineAt=s.clockStartedAt+600000;}if(s.needsNewBudget){s.visitIndex++;s.elapsed=0;s.visitSeconds=0;s.bonusSeconds=0;s.clockStartedAt=now;s.deadlineAt=now+600000;s.needsNewBudget=false;s.status='lesson';s.closed=false;}return s;}
function remaining(s,now=Date.now()){return Math.max(0,Math.ceil(((s.deadlineAt||now)-now)/1000));}
function advanceAdventure(s,now=Date.now(),delta=.25){if(s.closed)return 0;s.elapsed=Math.min(600,Math.max(0,(now-s.clockStartedAt)/1000));const active=s.paused?0:Math.max(0,Math.min(1.2,delta));s.visitSeconds=(s.visitSeconds||0)+active;if(s.status==='lesson'){s.lessonSeconds=(s.lessonSeconds||0)+active;if(!s.paused)s.phaseSeconds[s.phase]+=active;}else if(s.status==='bonus')s.bonusSeconds=(s.bonusSeconds||0)+active;return active;}
function visitRecord(s,id,reason){return{id:s.id+'-visit-'+(s.visitIndex||0),lesson:s.lesson,date:new Date().toISOString(),attendanceDay:s.day,seconds:Math.round(s.visitSeconds||0),budgetSeconds:Math.round(s.elapsed),bonusSeconds:Math.round(s.bonusSeconds||0),partial:!s.coreCompleted,reason,mode:s.participants.length===2?'duo':'solo',events:s.eventCounts[id]||0};}
function keepVisit(p,s,reason){const record=visitRecord(s,p.id,reason),at=p.visits.findIndex(v=>v.id===record.id);if(at<0)p.visits.push(record);else p.visits[at]=record;p.visits=p.visits.slice(-320);return record;}
function recoverExpired(p,now=Date.now()){const s=p.activeSession;if(!s?.deadlineAt||s.needsNewBudget||s.deadlineAt>now)return false;s.elapsed=600;keepVisit(p,s,'timeout');if(s.coreCompleted)p.activeSession=null;else{p.activeSession=JSON.parse(JSON.stringify(s));p.activeSession.needsNewBudget=true;p.activeSession.paused=true;p.activeSession.status='lesson';}return true;}
root.SellaFlow={dateKey,normalizeProfile,attend,createSession,upgradeSession,success,reviewMaterial,everyoneReady,canVisit,move,tick,progress,planned,missions,transferTasks,prepareAdventure,remaining,advanceAdventure,visitRecord,keepVisit,recoverExpired};
if(C.buildReviewPlan)C.reviewPlan160=C.buildReviewPlan(root.SellaFlow);
if(typeof module!=='undefined')module.exports=root.SellaFlow;
})(typeof window!=='undefined'?window:globalThis);
