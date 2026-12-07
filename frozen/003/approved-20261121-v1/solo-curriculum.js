/* Edition 9: 30-minute teacher lesson followed by a solo, touch-only tablet supplement. */
(function(root){
'use strict';
const C=root.SellaCurriculum;
C.legacyPhases=C.phases;C.legacyExpansions=C.expansions;C.LEGACY_MODES={};
for(const mode of ['singback','bodybeat','soundstory']){C.LEGACY_MODES[mode]=C.MODES[mode];delete C.MODES[mode];}
Object.assign(C.MODES,{
 notename:{name:'계이름 보물찾기',friend:'sami',icon:'도',added:true,teacher:false,description:'삼이가 부르는 계이름과 화면 건반을 연결해요.'},
 symbolmatch:{name:'음표·쉼표 친구',friend:'sami',icon:'♩',added:true,teacher:false,description:'음표·쉼표·셈여림의 기호와 뜻을 그림으로 골라요.'},
 pianoparts:{name:'피아노 속 탐험',friend:'sami',icon:'🎹',added:true,teacher:false,description:'건반의 배열과 어쿠스틱 피아노의 소리 나는 구조를 화면에서 찾아요.'}
});
C.MODES.ensemble.name='삼이와 함께 박자';C.MODES.conductor.name='멈춤 신호 톡톡';C.MODES.stage.name='나의 화면 연주';
C.modeInfo=mode=>C.MODES[mode]||C.LEGACY_MODES[mode];
C.supportLevels=[{id:1,name:'입문',age:'5세 추천',description:'큰 그림·적은 선택지·짧은 기억'},{id:2,name:'기본',age:'6세 추천',description:'그림과 계이름·세 가지 선택'},{id:3,name:'도전',age:'7세 추천',description:'도움 줄이기·더 긴 순서'}];
C.phases=[{key:'hello',name:'만나기',seconds:45,icon:'☺'},{key:'game',name:'소리 게임',seconds:300,icon:'♫'},{key:'quiz',name:'삼이 퀴즈',seconds:120,icon:'?'},{key:'choice',name:'한 번 더',seconds:90,icon:'★'},{key:'finish',name:'마무리',seconds:45,icon:'♥'}];
C.soloRules={
 "pitch": "소리가 올라갔으면 위로! 내려갔으면 아래로! 알맞은 버튼을 눌러 봐.",
 "pulse": "불빛이 반짝! 북을 한 번, 쿵! 내가 먼저 보여 줄게.",
 "rest": "음표는 북을 치고, 쉼표는 쉬어요!",
 "keyboard": "건반이 반짝! 어디였지? 같은 자리를 찾아 눌러 봐.",
 "compose": "어떤 소리를 담을까? 소리를 골라 칸에 넣어 봐. 듣고 나서 별 버튼을 눌러 줘!",
 "echo": "귀 쫑긋! 소리의 순서를 기억해 봐. 같은 건반을 차례로 눌러 줘.",
 "duration": "짧은 소리는 톡! 긴 소리는 꾹! 꽃을 소리 길이만큼 누르고 떼어 봐.",
 "read": "왼쪽부터 하나씩 볼까? 소리 칸은 누르고, 쉼표 칸은 쉬어 줘.",
 "ensemble": "내가 반주할게! 네 불빛이 켜지면 눌러 줘. 함께 해 보자!",
 "stage": "인사 버튼을 톡! 이제 건반으로 연주해 봐. 다 했으면 고맙습니다 버튼을 눌러 줘.",
 "timbre": "귀 쫑긋! 어떤 악기 소리일까? 듣고 같은 악기 그림을 골라 봐.",
 "conductor": "연주 불빛에는 톡! 쉿 불빛에는 잠깐 쉬기! 준비됐지?",
 "tempo": "느릿느릿일까? 폴짝폴짝일까? 소리를 듣고 골라 봐.",
 "dynamics": "작은 소리일까? 큰 소리일까? 귀 기울여 듣고 골라 봐.",
 "contour": "처음 소리와 끝 소리를 들어 봐. 위로 갔을까? 아래로 갔을까? 같은 곳일까? 골라 줘.",
 "rhythmecho": "내 북소리를 잘 들어 봐. 소리 사이의 간격을 기억했다가, 똑같이 두드려 줘!",
 "form": "해 노래, 달 노래! 어떤 순서로 나올까? 잘 듣고 그림 길을 골라 봐.",
 "dialogue": "내 소리 인사를 들어 봐. 이번엔 네 차례! 세 음을 골라 대답을 만들고 들어 보자.",
 "notename": "내가 부르는 계이름을 들어 봐. 같은 이름의 건반은 어디 있을까? 눌러 줘!",
 "symbolmatch": "음악 그림을 함께 볼까? 질문을 듣고, 알맞은 그림을 골라 줘.",
 "pianoparts": "피아노 속으로 가 볼까? 질문을 듣고, 알맞은 부분을 찾아 눌러 줘."
};
// Acting directions are production notes; device synthesis only approximates pace/pitch.
C.narrationProfiles={
 sami:{name:'삼이',rate:.9,pitch:1.14,direction:'밝고 호기심 많은 친구. 짧게 끊어 말하고 질문 끝을 가볍게 올린다. 칭찬은 환하게, 재도전은 부드럽게. 과장된 아기 발음은 쓰지 않는다.'},
 ilo:{name:'일오',rate:.92,pitch:1.02,direction:'씩씩하고 또렷한 친구. 행동 낱말을 분명하게 말한다. 박자 안내는 서두르지 않고 질문에는 궁금한 표정을 담는다.'},
 sella:{name:'셀라',rate:.86,pitch:1.08,direction:'다정하고 차분한 친구. 부드럽게 말을 건네고 문장 사이에 여유를 둔다. 정답을 재촉하지 않고 따뜻하게 응원한다.'}
};
C.pendingNarrationRules=['건반이 반짝! 잘 보고, 같은 순서로 눌러 봐.','건반을 누르면 도레미가 쏙! 네 칸씩 채우고, 내 노래를 들어 봐.'];
C.narrationFor=lesson=>{
 const candidate=lesson?.params?.adventure?.characterRole?.lead||C.modeInfo(lesson?.mode)?.friend||'sami';
 const character=C.narrationProfiles[candidate]?candidate:'sami';
 const pending=C.pendingNarrationRules.includes(lesson?.params?.rule);return {character,...C.narrationProfiles[character],backend:pending?'device-fallback':'bundled-audio',recordingStatus:pending?'new-script; recording-pending':'provisional-synthetic; character-acting-pending',revision:pending?'2026-10-19':'2026-10-02'};
};
const choice=(id,label,icon=label)=>({id,label,icon});
const q=(prompt,icon,answer,choices)=>({prompt,icon,answer,choices});
const SOUND=[choice('play','소리 내요','♪'),choice('rest','잠깐 쉬어요','🤫'),choice('loud','크게','●')];
const COUNTS=[choice('one','한 박','●'),choice('two','두 박','● ●'),choice('four','네 박','● ● ● ●')];
const THEORY=[
 q('소리 내는 그림을 골라 줘.','♪','play',SOUND),q('쉼표를 만나면 어떻게 할까?','𝄽','rest',SOUND),
 q('4분음표를 한 박으로 세어 볼까? 한 박을 골라 줘.','♩','one',COUNTS),q('4분음표가 한 박일 때, 2분음표는 몇 박일까?','𝅗𝅥','two',COUNTS),
 q('4분음표가 한 박일 때, 온음표는 몇 박일까?','𝅝','four',COUNTS),q('피아노, 피! 작게 연주하는 표시는 무엇일까?','작게','p',[choice('p','작게','p'),choice('f','크게','f'),choice('rest','쉬기','𝄽')]),
 q('포르테! 크게 연주하는 표시는 무엇일까?','크게','f',[choice('p','작게','p'),choice('f','크게','f'),choice('rest','쉬기','𝄽')]),
 q('오선에는 가로줄이 몇 개 있을까?','☰','five',[choice('four','네 줄','4'),choice('five','다섯 줄','5'),choice('six','여섯 줄','6')]),
 q('음악을 작은 마디로 나누는 선을 찾아 줘.','마디 나누기','bar',[choice('bar','세로줄','│'),choice('clef','높은음자리표','𝄞'),choice('rest','쉼표','𝄽')]),
 q('높은음자리표를 찾아 줘.','높은음자리표','clef',[choice('bar','세로줄','│'),choice('clef','높은음자리표','𝄞'),choice('rest','쉼표','𝄽')])
];
const PARTS=[choice('keys','건반','🎹'),choice('hammer','해머','🔨'),choice('strings','현','〰'),choice('pedal','오른쪽 페달','🦶')];
const PIANO=[
 q('손가락으로 누르는 곳은 어디일까?','🎹','keys',PARTS),
 q('검은건반 두 개 묶음을 찾아 줘.','검은건반 둘','two',[choice('two','두 개','● ●'),choice('three','세 개','● ● ●'),choice('one','한 개','●')]),
 q('검은건반 세 개 묶음을 찾아 줘.','검은건반 셋','three',[choice('two','두 개','● ●'),choice('three','세 개','● ● ●'),choice('one','한 개','●')]),
 q('건반에서 높은 소리는 어느 쪽에 있을까?','높은 소리','right',[choice('left','왼쪽','←'),choice('right','오른쪽','→')]),
 q('어쿠스틱 피아노 안에서 현을 두드리는 것은 무엇일까?','현을 톡!','hammer',PARTS),
 q('어쿠스틱 피아노 안에서 떨려 소리를 내는 줄을 찾아 줘.','떨리는 줄','strings',PARTS),
 q('어쿠스틱 피아노에서 손을 떼어도 소리가 이어지게 돕는 것은?','소리 이어 주기','pedal',PARTS)
];
const THEORY_POOLS=[[0,1,2],[1,2,3],[2,3,1],[5,6,1],[2,3,4],[7,8,9],[3,5,7,8],[0,1,2,3,4,5,6,7,8,9]];
const PIANO_POOLS=[[0,1,2],[1,2,3],[0,1,3],[0,4,5],[3,4,5],[4,5,6],[0,4,5,6],[0,1,2,3,4,5,6]];
function questions(bank,pool,seed,level){return [0,1,2].map(i=>{const item=bank[pool[(seed+i)%pool.length]],answer=item.choices.find(c=>c.id===item.answer),others=item.choices.filter(c=>c.id!==item.answer);let choices=[answer,...others.slice(0,level===1?1:level===2?2:3)];const rotate=(seed+i)%choices.length;choices=[...choices.slice(rotate),...choices.slice(0,rotate)];return{...item,choices};});}
function notesFor(l){return [60,62,64,65,67,69,71,72].slice(0,Math.min(8,l.month===1?2:l.month===2?3:l.month===3?5:l.month===4?7:8));}
function soloQuiz(l,level=1,forcedMode){level=Math.max(1,Math.min(3,Number(level)||1));const mode=forcedMode||(['notename','notename','symbolmatch','pianoparts','symbolmatch'][(l.id-1)%5]);const notes=notesFor(l),start=(l.id-1)%notes.length;const targets=[0,1,2].map(i=>notes[(start+i)%notes.length]);
 let options=notes; if(level<3){options=[...new Set([...targets,...notes])].slice(0,level===1?3:5).sort((a,b)=>a-b);}
 const {transfer,...screenLesson}=l;return{...screenLesson,mode,title:'삼이 퀴즈 · '+C.MODES[mode].name,goal:C.MODES[mode].description,activityRole:'independent-quiz',missionKey:l.id+'-solo-quiz',params:{solo:true,supportLevel:level,level,rule:C.soloRules[mode],bpm:80,notes:options,targets,questions:questions(mode==='pianoparts'?PIANO:THEORY,(mode==='pianoparts'?PIANO_POOLS:THEORY_POOLS)[l.month-1],l.id-1,level)}};
}
// Pitch note pairs stay unchanged; scenes vary by source lesson, including exact revisits.
C.gameVariations={
 pitch:[{id:'elevator',name:'소리 엘리베이터',description:'삼이가 건반을 밟으며 위아래로 여행해요.'},{id:'stepping',name:'구름 징검다리',description:'삼이와 음의 높낮이를 구름 길에서 살펴봐요.'},{id:'rocket',name:'별빛 로켓',description:'삼이와 별빛 여행을 하며 소리 방향을 들어요.'}],
 pulse:[{id:'lantern',name:'반짝 불빛',description:'반짝이는 불빛을 보고 고른 박을 눌러요.'},{id:'train',name:'칙칙 박자 기차',description:'기차의 박자 길을 따라 같은 간격으로 눌러요.'},{id:'garden',name:'톡톡 꽃 정원',description:'정원의 박자 신호를 따라 톡톡 눌러요.'}]
};
C.pulseSpeeds=[{id:'slow',name:'느린 박',bpms:[60,66,72]},{id:'steady',name:'보통 박',bpms:[72,84,96]},{id:'quick',name:'빠른 박',bpms:[84,100,112]}];
C.variationFor=(l,level=1)=>{const scenes=C.gameVariations[l.mode];if(!scenes)return{};const ordinal=C.lessons.filter(x=>x.mode===l.mode&&x.id<l.id).length,seed=ordinal+(Number(l.month)||1)-1;const scene=scenes[seed%scenes.length];const result={scene:scene.id,sceneName:scene.name};if(l.mode==='pulse'){// Named slow/fast lessons retain their teaching intent; other lessons alternate.
 const source=C.lesson(l.id),rawBpm=source?.mode==='pulse'?source.params.bpm:source?.mode==='tempo'?source.params.tempos[0]:l.params.bpm;
 const tier=rawBpm<=70?0:rawBpm>=100?2:ordinal%3,speed=C.pulseSpeeds[tier];Object.assign(result,{speedTier:speed.id,bpm:speed.bpms[Math.max(0,Math.min(2,(Number(level)||1)-1))]});}return result;};
// Learning stages are separate from the 160-lesson placement and support levels.
C.rhythmStages={pulse:6,rest:7};
C.rhythmStageFor=l=>Math.min(C.rhythmStages[l.mode]||1,Math.max(1,Number(l.params?.rhythmStage)||C.lessons.filter(x=>x.mode===l.mode&&x.id<l.id).length+1));
C.withRhythmStage=(l,stage)=>{const p={...l.params},max=C.rhythmStages[l.mode];if(!max)return l;
 p.rhythmStage=Math.max(1,Math.min(max,Number(stage)||1));p.timeSignature='4/4';p.beatsPerBar=4;
 if(l.mode==='pulse')p.pattern=[1,1,1,1];
 if(l.mode==='rest'){p.pattern=p.rhythmStage<4?[1,1,1,0]:p.rhythmStage===4?[1,0,1,0]:p.rhythmStage===5?[1,1,1,0,1,1,1,1]:p.rhythmStage===6?[1,0,1,1,1,0,1,1]:[1,0,1,1,1,0];p.durations=p.rhythmStage<5?[1,1,1,1]:p.rhythmStage<7?Array(8).fill(.5):[1,1,.5,.5,.5,.5];}
 return {...l,params:p};
};
function soloMaterial(l,level=1){if(!l||l.params?.reviewDeck)return l;
 // Creation follows the first thirty lessons of listening and keyboard familiarity.
 if(l.mode==='compose'&&Number(l.id)<31)l={...l,mode:'keyboard',title:'반짝 건반을 찾아요',goal:'시범의 건반 위치를 보고 같은 자리를 찾아요.',params:{targets:['C','D','E'],octaves:1,hint:true,scene:'detective',bpm:80}};
level=Math.max(1,Math.min(3,Number(level)||1));if(['notename','symbolmatch','pianoparts'].includes(l.mode))return soloQuiz(l,level,l.mode);const p=JSON.parse(JSON.stringify(l.params));p.solo=true;p.supportLevel=level;p.rule=C.soloRules[l.mode]||p.rule;p.labels=level<3;
 if(p.bpm&&l.mode!=='pulse')p.bpm=Math.min(p.bpm,level===1?76:level===2?92:120);
 Object.assign(p,C.variationFor(l,level));
 if(l.mode==='echo'){const visit=Math.max(1,C.lessons.filter(x=>x.mode==='echo'&&x.id<=l.id).length);p.echoStage=Math.min(3,Math.floor((visit-1)/5)+1);p.echoLength=p.echoStage+1;p.notes=[60,62,64,67].slice(0,p.echoLength);p.sequences=[p.notes.slice(),p.notes.slice().reverse(),p.notes.slice(1).concat(p.notes[0])];p.timeSignature='4/4';}

 if(['pulse','read','ensemble','conductor'].includes(l.mode)&&level===1&&p.pattern.length>4){p.pattern=p.pattern.slice(0,4);if(p.pattern.at(-1)===2)p.pattern[p.pattern.length-1]=1;if(p.partner){p.partner=p.partner.slice(0,4);if(p.partner.at(-1)===2)p.partner[p.partner.length-1]=1;}}
 if(l.mode==='compose'){p.composerBars=Number(l.id)>=130?4:Number(l.id)>=81?3:Number(l.id)>=41?2:1;p.slots=p.composerBars*4;p.timeSignature='4/4';p.notes=[60,62,64,65,67,69,71,72].slice(0,p.composerBars===1?3:p.composerBars===2||level===1?5:8);p.lengthChoice=false;p.notation=false;p.starter=[];p.loadWork=false;p.rule=(p.composerBars===1?'도, 레, 미를 이용해서':p.composerBars===2?'도, 레, 미, 파, 솔을 이용해서':'건반을 눌러')+' 내 노래를 만들어 보자! '+p.slots+'칸을 채우고 내 노래를 눌러 들어 봐. 두 번 만든 뒤 지갑에 간직하자!';if(!C.pendingNarrationRules.includes(p.rule))C.pendingNarrationRules.push(p.rule);if(level===1){p.instrumentChoice=false;p.expression=false;}}
 if(l.mode==='rhythmecho'&&level===1)p.rhythms=[[0,1,2],[0,1,3],[0,2,3]];
 if(l.mode==='form'&&level===1)p.forms=['AB','BA','AA'];
 const {transfer,...screenLesson}=l;const prepared={...screenLesson,params:p};return C.rhythmStages[l.mode]?C.withRhythmStage(prepared,C.rhythmStageFor(l)):prepared;
}
const replacements={singback:'notename',bodybeat:'symbolmatch',soundstory:'pianoparts'};
C.expansions=Object.fromEntries(Object.entries(C.legacyExpansions).map(([id,l])=>[id,replacements[l.mode]?{...soloQuiz(l,2,replacements[l.mode]),activityRole:'apply'}:soloMaterial(l,2)]));
C.soloQuiz=soloQuiz;C.soloMaterial=soloMaterial;
C.materialsForMode=mode=>{const out=[...C.lessons.filter(l=>l.mode===mode),...Object.values(C.expansions).filter(l=>l.mode===mode)];if(['notename','symbolmatch','pianoparts'].includes(mode))for(const l of C.lessons){const quiz=soloQuiz(l);if(quiz.mode===mode&&!out.some(x=>x.id===l.id))out.push(quiz);}return out.sort((a,b)=>a.id-b.id);};
C.assumption="전체40분 중 선생님과30분 수업 후, 아이 혼자 태블릿10분. 과정1개월은20차시, 총8개월160차시입니다.";
C.edition=9;C.delivery={teacherMinutes:30,tabletMinutes:10,players:1,teacherConfirmation:false,microphoneRequired:false};
})(typeof window!=='undefined'?window:globalThis);
