/* October review: concrete, touch-only tasks. Mode IDs stay stable for saved routes. */
(function(root){
'use strict';const C=root.SellaCurriculum;
const definitions={
 duration:['쑥쑥 소리꽃 · 음의 길이를 배워봐요!','숫자까지 소리를 이어요','게이지가 어디까지 가는지 봐! 시작하면 버튼을 꾹 누르고, 같은 숫자에서 손을 떼어 봐.'],
 timbre:['누구의 소리일까?','여덟 악기의 음색을 듣고 그림을 찾아요','귀 쫑긋! 어떤 악기 소리일까? 듣고 같은 악기 그림을 골라 봐.'],
 conductor:['멈춤 신호 톡톡','초록불에 출발하고 정지선 앞에 멈춰요','초록불! 출발을 꾹 눌러 줘. 빨간불이 되면 옆의 멈춤 버튼을 톡! 정지선 앞에서 멈춰 보자.'],
 tempo:['느릿느릿 폴짝폴짝','느리고 빠른 음악을 들어요','느릿느릿 거북이일까, 폴짝폴짝 토끼일까? 음악을 듣고 골라 봐.'],
 dynamics:['작은 소리 큰 소리','같은 음의 작은 소리와 큰 소리를 구별해요','작은 소리일까? 큰 소리일까? 귀 기울여 듣고 골라 봐.'],
 contour:['멜로디 길 찾기','세 음이 올라가거나 내려가거나 같은 곳에 머무는지 들어요','세 소리를 들어 봐. 올라가, 같은 곳, 내려가! 알맞은 길을 골라 줘.'],
 rhythmecho:['리듬 메아리 북','삼이의 네 박 북소리를 따라 쳐요','삼이가 북을 치면 반짝! 잘 듣고, 시작하면 같은 박자에 북을 쳐 봐.'],
 form:['두 소리 보물상자','두 짧은 음악이 같은지 다른지 비교해요','두 상자의 음악을 들어 봐. 같은 음악일까? 다른 음악일까?'],
 dialogue:['빙글빙글 음자리표','높은음자리표와 낮은음자리표를 바르게 세워요','위의 모양을 봐! 버튼을 누르면 멈춰. 똑바로 섰을 때 꾹 눌러 줘.'],
 notename:['손가락번호 보물찾기','오른손 1~5번과 도레미파솔을 연결해요','도, 레, 미, 파, 솔은 1, 2, 3, 4, 5번! 알맞은 손가락 번호를 누르면 피아노 소리가 나.'],
 symbolmatch:['삼이의 음표 던지기','같은 음표와 쉼표를 골라요','위에 있는 음악 그림을 찾아 던져 봐! 맞으면 삼이가 물어 올 거야.'],
 pianoparts:['삼이의 맛있는 음표','4분의 4박자에서 한 박, 두 박, 네 박을 피자 조각 수와 간식 개수에 연결해요','피자는 한 조각이 한 박! 핫도그와 닭다리는 한 개가 한 박! 음표만큼 골라 줘.']
};
for(const [mode,[name,goal,rule]] of Object.entries(definitions)){
 Object.assign(C.MODES[mode],{name,description:goal});C.soloRules[mode]=rule;if(!C.pendingNarrationRules.includes(rule))C.pendingNarrationRules.push(rule);
 Object.assign(C.adventureThemes[mode],{goal,interaction:goal,check:goal+' 혼자 수행하는지'});
}
const sceneNames={form:['두 소리 보물상자','바닷가 소리상자','별빛 소리상자'],dialogue:['음자리표 회전판','바다 회전판','별빛 회전판'],notename:['다섯 손가락 친구','도레미파솔 손가락','건반 손가락 탐정'],symbolmatch:['운동장 음표 던지기','풀밭 음악 친구','별빛 던지기'],pianoparts:['피자 네 조각','한국식 핫도그','바삭 닭다리']};
for(const [mode,names]of Object.entries(sceneNames))C.adventureThemes[mode].scenes.forEach((s,i)=>{s.name=names[i];s.setting=names[i]+' 놀이';});
// Keep all 160 IDs and review links; move loud/soft introductions into month one.
for(const [early,late]of [[4,47],[12,76],[20,138]]){
 const first=C.lesson(early),later=C.lesson(late);C.expansions[early]={...first,mode:'dynamics',title:definitions.dynamics[0],goal:definitions.dynamics[1],params:{order:['soft','loud','soft'],bpm:80},bookConcept:'소리의 크기 비교',activityRole:'apply'};
 Object.assign(later,{mode:'contour',title:'세 소리의 멜로디 길',goal:definitions.contour[1],params:{choices:['up','same','down'],sequences:[[60,62,64],[64,64,64],[67,64,60]],bpm:80},bookConcept:'멜로디의 방향'});
}
const base=C.soloMaterial,quiz=C.soloQuiz;
// Replace retired accompaniment lessons, retaining IDs and student history.
const retiredEnsemble=C.lessons.filter(x=>x.mode==='ensemble').map(l=>({...l,params:{...l.params}}));
for(const l of C.lessons.filter(x=>x.mode==='ensemble')){
 const mode=[43,95,152].includes(l.id)?'conductor':l.id===99?'timbre':l.id===113?'tempo':'read';
 Object.assign(l,{mode,title:C.MODES[mode].name,params:mode==='conductor'?{pattern:[1,1,0,0],bpm:76}:mode==='timbre'?{instruments:['piano','violin'],order:['piano','violin','piano']}:mode==='tempo'?{tempos:[72,104],order:['slow','fast','slow']}:{pattern:l.params.pattern,bpm:76}});
}
C.reviewStages={stage:['도 → 도·레 · 4칸','도·레·미 · 4칸','도·레·미 · 6칸 · 4박','도~파 · 6칸 · 4박','도~파 · 6칸 · 쉼 2칸 · 4박','도~솔 · 8칸 · 쉼 2칸','도·레·미 · 8칸 · 쉼 3칸'],keyboard:['반짝인 건반 1 → 2 → 3개','검은건반 2개·3개 묶음','도·레·미·파·솔 찾기','검은건반 모두 찾기 · 5 → 4 → 3초'],timbre:[2,3,4,5,6,8].map(n=>n+'개 악기에서 소리 찾기'),conductor:Array.from({length:6},(_,i)=>(i+1)+'단계 · 출발과 정지선'),tempo:['느리고 빠름 · 같은 음','느리고 빠름 · 이웃 음','음의 움직임과 빠르기','같은 멜로디의 빠르기 비교']};
C.withReviewStage=(l,n)=>{const p={...l.params,reviewStage:n};
 if(l.mode==='keyboard'){p.keyboardTask=['memory','groups','notes','blackrush'][n-1];p.targets=n===2?['group2','group3','group2']:['C','D','E','F','G'];p.octaves=1;p.hint=n!==4;p.noteLabels=n===3;p.rule=n===1?'건반이 반짝! 잘 보고, 같은 순서로 눌러 봐.':n===2?'검은건반은 두 개와 세 개씩 모여 있어. 말하는 묶음 위의 점 두 개 또는 세 개를 눌러 봐.':n===3?'계이름을 듣고 같은 건반을 찾아 봐.':'검은건반 다섯 개를 모두 톡! 흰건반은 누르지 않아. 시간이 끝나기 전에 찾아 보자.';}
 if(l.mode==='stage'){p.stageFollow=true;p.useWork=false;p.performanceStage=n;p.notes=[60,62,64,65,67].slice(0,[2,3,3,4,4,5,3][n-1]);const size=n<3?4:n<=5?6:8,rests=n===7?[2,5,7]:n>=5?[3,size-1]:[size-1];p.slotDurations=size===6?[1,1,.5,.5,.5,.5]:Array(size).fill(1);let j=0;p.pattern=Array.from({length:size},(_,i)=>rests.includes(i)?null:p.notes[j++%p.notes.length]);p.rule='친구의 연주를 보고 들어 봐. 4, 3, 2, 1! 시작하면 반짝이는 건반을 따라 눌러 봐.';}
 if(l.mode==='timbre')p.instrumentChoices=[2,3,4,5,6,8][n-1];
 if(l.mode==='conductor'){p.driveStage=n;p.driveSpeed=8+(n-1)*1.4;p.carScale=1-(n-1)*.035;}
 if(l.mode==='tempo'){p.tempoStage=n;p.tempos=[[60,112],[66,108],[72,104],[76,100]][n-1];}
 if(p.rule&&!C.pendingNarrationRules.includes(p.rule)&&p.keyboardTask!=='memory')C.pendingNarrationRules.push(p.rule);
 p.adventure=C.adventureFor({...l,params:p},p.supportLevel||1);if(p.adventure)p.adventure.interaction.prompt=p.rule;return {...l,params:p};
};
function prepare(l,level=1){if(!l||l.params?.reviewDeck||!definitions[l.mode])return l;
 if(l.mode==='dynamics'&&l.id>20)l={...l,mode:'contour',title:definitions.contour[0],params:{...l.params,choices:['up','same','down'],sequences:[[60,62,64],[64,64,64],[67,64,60]]}};
 const mode=l.mode,p={...l.params,playfulVersion:1,rule:C.soloRules[mode],timeSignature:'4/4'};
 p.playfulStage=l.id<=20?1:l.id<=60?2:l.id<=100?3:4;
 if(mode==='duration'){const visit=C.lessons.filter(x=>x.mode==='duration'&&x.id<=l.id).length;p.gaugeTargets=visit<=2?[1,2,4]:visit<=4?[2,4,6]:[4,6,8];}
 if(mode==='contour'){p.choices=['up','same','down'];p.sequences=l.id<=60?[[60,62,64],[64,64,64],[64,62,60]]:[[60,64,67],[64,64,64],[67,64,60]];}
 if(mode==='timbre')p.instrumentPool=['piano','violin','bassdrum','snare','tambourine','triangle','castanets','recorder'];
 if(mode==='notename')p.fingerKeyboard=true;
 const prepared={...l,title:definitions[mode][0],goal:definitions[mode][1],params:p};p.adventure=C.adventureFor(prepared,level);
 p.adventure.interaction.changes=mode==='duration'?'1~8 게이지 · 4박씩 한 마디':mode==='pianoparts'?'4/4 · 4분/2분/온음표 = 1/2/4박 · 피자는 조각, 핫도그·닭다리는 개수':mode==='dynamics'?'작은 그림 60% · 큰 그림 100% · 같은 음의 음량 비교':definitions[mode][1];
 const count=C.reviewStages[mode]?.length;if(count){const ids=C.lessons.filter(x=>x.mode===mode).map(x=>x.id),visit=Math.max(0,ids.findIndex(id=>id>=l.id));return C.withReviewStage(prepared,Math.min(count,visit+1));}return prepared;
}
C.soloMaterial=(l,level=1)=>{if(l?.mode==='ensemble')l={...l,mode:'read',params:{pattern:l.params.pattern,bpm:76}};let m=prepare(base(l,level),level);if(m?.mode==='keyboard'){const targets=l.params.targets||[],task=m.params.scene==='detective'||targets.every(t=>['low','high','C-low','C-high'].includes(t))?1:targets.every(t=>t.startsWith('group'))?2:l.id===57?4:targets.includes('group2')&&targets.length===3?2:3;m=C.withReviewStage(m,task);}if(m?.mode==='stage'){const p=l.params,rests=p.pattern.filter(n=>n===null||n===0).length,n=p.pattern.length===4?(p.notes.length===1?1:2):rests>=3?7:rests===2?(p.notes.length>=4?6:5):p.notes.length>=4?4:3;m=C.withReviewStage(m,n);}return m;};C.soloQuiz=(l,level=1,mode)=>prepare(quiz(l,level,mode),level);
const originalMaterials=C.materialsForMode;
C.materialsForMode=mode=>{if(mode==='ensemble')return retiredEnsemble;const all=originalMaterials(mode);if(mode==='keyboard')all.push(...originalMaterials('compose').filter(l=>l.id<31));return all.map(l=>l.mode==='compose'&&l.id<31?C.soloMaterial(l,1):l).filter(l=>C.soloMaterial(l,1).mode===mode).filter((l,i,items)=>items.findIndex(x=>x.id===l.id)===i).sort((a,b)=>a.id-b.id);};
C.playfulDefinitions=definitions;C.playfulPrepare=prepare;C.reviewPlan160=C.buildReviewPlan();
})(typeof window!=='undefined'?window:globalThis);
