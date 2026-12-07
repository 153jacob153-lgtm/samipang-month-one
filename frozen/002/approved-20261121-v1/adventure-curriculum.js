/* The adventure layer preserves edition-9 music and records a reviewable design for every lesson. */
(function(root){
'use strict';
const C=root.SellaCurriculum;
const scene=(id,name,setting)=>({id,name,setting});
const theme=(lead,action,goal,interaction,check,scenes)=>({lead,action,goal,interaction,check,scenes});
C.adventureArt={
 base:'/samipang-month-one/frozen/002/approved-20261121-v1/assets/adventure/',
 backgrounds:{'sky-port':'구름 항구','rhythm-forest':'리듬 숲','piano-workshop':'피아노 공방','sound-garden':'소리 정원','melody-harbor':'멜로디 항구','music-rail':'음악 기차역','star-observatory':'별빛 관측소','festival-stage':'축제 무대'},
 worlds:{
  pitch:['sky-port','sky-port','star-observatory'],pulse:['rhythm-forest','music-rail','sound-garden'],
  rest:['melody-harbor','music-rail','sound-garden'],keyboard:['piano-workshop','music-rail','sky-port'],
  compose:['piano-workshop','sound-garden','melody-harbor'],echo:['star-observatory','sound-garden','music-rail'],
  duration:['sound-garden','piano-workshop','sky-port'],read:['music-rail','sound-garden','piano-workshop'],
  ensemble:['festival-stage','melody-harbor','rhythm-forest'],stage:['festival-stage','star-observatory','sound-garden'],
  timbre:['piano-workshop','rhythm-forest','music-rail'],conductor:['festival-stage','music-rail','rhythm-forest'],
  tempo:['sound-garden','music-rail','melody-harbor'],dynamics:['rhythm-forest','melody-harbor','star-observatory'],
  contour:['sound-garden','sky-port','star-observatory'],rhythmecho:['rhythm-forest','piano-workshop','music-rail'],
  form:['star-observatory','piano-workshop','sky-port'],dialogue:['music-rail','piano-workshop','melody-harbor'],
  notename:['sky-port','music-rail','star-observatory'],symbolmatch:['sound-garden','piano-workshop','festival-stage'],
  pianoparts:['piano-workshop','piano-workshop','melody-harbor']
 },
 poses:{
  sami:{'sky-port':0,'rhythm-forest':1,'piano-workshop':1,'sound-garden':2,'melody-harbor':5,'music-rail':4,'star-observatory':3,'festival-stage':1},
  ilo:{'sky-port':0,'rhythm-forest':4,'piano-workshop':2,'sound-garden':0,'melody-harbor':4,'music-rail':1,'star-observatory':3,'festival-stage':5},
  sella:{'sky-port':3,'rhythm-forest':1,'piano-workshop':5,'sound-garden':1,'melody-harbor':2,'music-rail':0,'star-observatory':3,'festival-stage':4}
 },
 costumes:{
  sami:['파란 탐험 스카프','보라 지휘 조끼','초록 정원사 멜빵','크림 우주복','살구 기관사 모자','보라 나비넥타이'],
  ilo:['민트 탐험 조끼','파란 기관사복','크림 발명가 앞치마','보라 우주복','초록 탐정 코트','주황 연주회 조끼'],
  sella:['분홍 미술 앞치마','보라 꽃 원피스','파란 선원복','별빛 망토','민트 연주회 원피스','복숭아 공방 앞치마']
 },
 expressions:{
  sami:['귀 옆에 손을 대고 웃는 모습','지휘봉을 들고 웃는 모습','작은 삽을 들고 웃는 모습','두 팔을 들어 활짝 웃는 모습','기관사 옷을 입고 씩씩하게 걷는 모습','눈을 감고 소리를 듣는 모습'],
  ilo:['돋보기로 살펴보는 모습','팔을 벌려 반갑게 안내하는 모습','볼에 손을 대고 생각하는 모습','우주복을 입고 밝게 웃는 모습','귀에 손을 대고 듣는 모습','박수로 응원하는 모습'],
  sella:['붓을 들고 윙크하는 모습','꽃을 들고 미소 짓는 모습','귀에 손을 대고 반갑게 웃는 모습','두 팔을 벌리고 활짝 웃는 모습','박수로 응원하는 모습','한쪽을 가리키며 안내하는 모습']
 }
};
C.adventureThemes={
 pitch:theme('sami','listen','두 음의 높아짐과 낮아짐을 듣고 구별하기','두 음을 듣고 위·아래 화살표 누르기','같은 크기·길이의 두 음에서 두 번째 음의 방향을 선택하는지',[
  scene('elevator','소리 엘리베이터','건반과 이어진 작은 엘리베이터'),scene('stepping','구름 징검다리','건반 위의 높고 낮은 구름 길'),scene('rocket','별빛 로켓','건반 발판에서 출발하는 별빛 정거장')]),
 pulse:theme('sami','demonstrate','일정한 간격의 박을 듣고 같은 간격으로 터치하기','네 번의 준비박 뒤 불빛마다 북 누르기','첫 박에 들어오고 다음 박 사이의 간격을 유지하는지',[
  scene('lantern','반짝 불빛','불빛 네 개가 길을 안내하는 마을'),scene('train','칙칙 박자 기차','박마다 한 칸씩 움직이는 음악 기차'),scene('garden','톡톡 꽃 정원','같은 간격으로 피는 네 송이 꽃')]),
 rest:theme('sami','demonstrate','소리와 쉼이 번갈아도 박의 흐름 이어가기','소리 칸에는 누르고 쉼표 칸에는 기다리기','쉼표에서 누르지 않고 다음 소리 박에 다시 들어오는지',[
  scene('bridge','쉼표 징검다리','소리 돌과 쉬는 돌이 이어진 개울'),scene('crossing','쉿 신호 건널목','소리 신호와 쉼 신호가 있는 작은 길'),scene('pond','잠깐 쉬는 연못','연잎 사이에 쉼표가 쉬는 연못')]),
 keyboard:theme('ilo','explore','검은건반 묶음을 기준으로 건반 위치 찾기','두·세 검은건반 묶음 또는 찾는 흰건반 누르기','색에만 기대지 않고 검은건반 묶음과 음의 위치를 연결하는지',[
  scene('detective','건반 탐정 사무소','확대경으로 건반 묶음을 살피는 책상'),scene('station','도레미 건반역','두 칸·세 칸 검은건반 표지가 있는 역'),scene('map','건반 보물 지도','건반 모양을 따라가는 보물 길')]),
 compose:theme('sella','create','음·쉼·길이를 고르고 만든 소리를 다시 듣기','소리를 고른 뒤 칸을 채우고 듣기·간직하기 누르기','자신의 선택으로 칸을 채우고 작품을 끝까지 들어 보는지',[
  scene('workshop','셀라의 소리 작업실','음과 쉼을 고르는 작은 작업대'),scene('mosaic','소리 조각 정원','네 칸·여덟 칸에 소리 조각을 놓는 정원'),scene('postcard','음악 엽서 공방','소리 칸을 채워 음악 엽서를 만드는 공방')]),
 echo:theme('ilo','listen','짧은 음의 순서를 기억해 건반으로 재현하기','시범이 끝나면 들은 건반을 같은 순서로 누르기','음의 높이뿐 아니라 제시된 순서를 유지하는지',[
  scene('cave','메아리 동굴','짧은 소리가 되돌아오는 밝은 동굴'),scene('stepping','소리 발자국','앞서 지나간 소리 발자국을 따라가는 길'),scene('mail','메아리 우체국','들은 소리 순서를 답장으로 보내는 우체국')]),
 duration:theme('sella','demonstrate','한 박과 두 박의 소리 길이를 누르고 떼며 비교하기','시범의 길이만큼 꽃을 누르고 떼기','시작만 누르는 대신 소리가 이어지는 길이까지 조절하는지',[
  scene('bloom','쑥쑥 소리 꽃','소리 길이만큼 꽃이 자라는 화분'),scene('ribbon','길어지는 소리 리본','누르는 동안 이어지는 리본 작업대'),scene('bubble','둥실 소리 방울','누르는 길이에 맞춰 커지는 비눗방울')]),
 read:theme('ilo','explore','왼쪽부터 소리·쉼·이어짐 기호를 시간과 연결하기','왼쪽 칸부터 누르기·기다리기·길게 누르기','칸의 순서와 한 박·두 박·쉼의 차이를 함께 따르는지',[
  scene('musictrain','네 칸 음악 기차','왼쪽에서 오른쪽으로 이어지는 악보 기차'),scene('path','음표 길 산책','음표와 쉼표 표지가 있는 네 칸 길'),scene('library','일오의 악보 책장','한 줄씩 열어 보는 네 칸·여덟 칸 책')]),
 ensemble:theme('sami','demonstrate','반주를 들으며 자기 박과 쉼 지키기','삼이 반주와 함께 내 불빛에 맞춰 누르기','반주가 들려도 내 소리·쉼의 자리를 유지하는지',[
  scene('band','삼이와 작은 밴드','삼이와 나의 자리가 구분된 작은 무대'),scene('boat','두 소리 배 여행','서로 다른 박이 같은 속도로 가는 배'),scene('lanterns','함께 밝히는 등불','내 박과 삼이 박이 함께 켜지는 마을')]),
 stage:theme('sella','celebrate','시범의 음과 쉼을 기억하고 시작 신호에 맞춰 연주하기','시범을 듣고 네 박 준비 뒤 빛나는 건반을 따라 누르기','시작 신호와 음·쉼의 순서를 화면에서 따라가는지',[
  scene('theatre','셀라의 작은 극장','시작과 끝을 알려 주는 커튼 무대'),scene('starlight','별빛 음악회','작품을 들려주는 작은 별빛 무대'),scene('gardenstage','정원 음악회','꽃 사이의 편안한 작은 연주 공간')]),
 timbre:theme('sami','listen','같은 높이의 소리를 음색으로 구별하기','소리를 듣고 피아노·종·나무 악기 그림 고르기','크기나 화면 위치 대신 소리의 음색을 단서로 고르는지',[
  scene('soundshop','삼이의 소리 가게','세 악기 소리를 살펴보는 작은 가게'),scene('forest','숲속 악기 친구','피아노·종·나무 소리가 만나는 숲'),scene('parcel','누구의 소리 상자','악기 소리를 담은 세 상자가 있는 방')]),
 conductor:theme('sella','demonstrate','시작과 멈춤 신호를 구별해 터치 조절하기','연주 신호에 누르고 쉼 신호에는 기다리기','멈춤 신호에 손가락을 쉬고 다음 시작 신호에 반응하는지',[
  scene('conductor','셀라의 지휘대','크고 분명한 연주·멈춤 신호가 있는 무대'),scene('traffic','음악 신호 마을','소리 신호를 따라 움직이는 작은 마을'),scene('firefly','반딧불 신호 숲','연주와 쉼을 구분하는 반딧불 숲')]),
 tempo:theme('sami','listen','같은 소리 패턴의 빠르기를 비교하기','고른 박을 듣고 느린·빠른 그림 고르기','음높이·크기와 구분해 박 사이의 간격을 비교하는지',[
  scene('walk','느릿폴짝 산책','느린 걸음과 빠른 걸음의 두 길'),scene('trainyard','두 속도 기차역','서로 다른 빠르기의 기차가 있는 역'),scene('stream','소리 시냇물','같은 물방울이 느리거나 빠르게 오는 개울')]),
 dynamics:theme('sella','listen','같은 패턴에서 작은 소리와 큰 소리 구별하기','같은 소리를 듣고 작은·큰 소리 그림 고르기','빠르기와 구분해 들리는 소리의 크기를 비교하는지',[
  scene('lantern','소곤반짝 등불','작고 큰 소리를 표현하는 등불 방'),scene('ripple','작고 큰 물결','소리 크기에 맞춰 퍼지는 물결'),scene('moon','달빛 소리 극장','작게·크게 소리를 비교하는 작은 극장')]),
 contour:theme('ilo','listen','멜로디의 처음과 끝 높이를 비교하기','멜로디를 듣고 위·아래·같은 곳의 길 고르기','중간 음에만 반응하지 않고 처음과 마지막 음을 비교하는지',[
  scene('trail','멜로디 길 찾기','올라가고 내려가고 같은 높이로 가는 길'),scene('kite','소리 연 여행','첫 음과 끝 음을 이어 보는 연 날리기'),scene('mountain','멜로디 언덕','시작과 도착 높이가 다른 언덕')]),
 rhythmecho:theme('sami','listen','소리 사이의 간격을 기억해 리듬 재현하기','북 시범 뒤 같은 간격으로 화면 북 두드리기','전체 속도뿐 아니라 짧고 긴 간격의 순서를 재현하는지',[
  scene('drumcamp','메아리 북 캠프','북소리를 듣고 답하는 작은 캠프'),scene('raindrops','빗방울 리듬','지붕에 떨어지는 소리 간격을 듣는 방'),scene('signal','쿵쿵 소리 신호','리듬 신호를 기억해 보내는 정거장')]),
 form:theme('ilo','listen','서로 다른 두 짧은 음악의 순서와 반복 구별하기','해 노래·달 노래를 듣고 같은 그림 순서 고르기','A와 B의 차이를 듣고 반복·순서가 맞는 그림 길을 고르는지',[
  scene('sunmoon','해달 음악 길','해 노래와 달 노래를 잇는 길'),scene('tiles','음악 무늬 공방','같고 다른 음악을 그림 조각으로 놓는 작업대'),scene('windows','음악 창문','해·달 순서로 열리는 음악 창문')]),
 dialogue:theme('ilo','create','소리를 듣고 직접 고른 짧은 대답 만들기','일오의 인사를 듣고 세 음을 골라 내 대답 듣기','정해진 정답 없이 음을 선택하고 만든 대답을 듣는지',[
  scene('postoffice','소리 인사 우체국','세 음으로 소리 답장을 보내는 우체국'),scene('window','안녕 소리 창문','인사와 대답을 주고받는 두 창문'),scene('bridge','소리 대화 다리','세 음의 대답으로 이어지는 작은 다리')]),
 notename:theme('ilo','explore','들려주는 계이름을 화면 건반 위치와 연결하기','계이름을 듣고 그 이름의 건반 누르기','이름을 읽는 능력과 구분해 들은 계이름의 건반을 찾는지',[
  scene('treasure','계이름 보물찾기','건반 위치에 보물이 숨어 있는 지도'),scene('mailbox','도레미 우편함','계이름을 맞는 건반 우편함에 보내는 마을'),scene('stars','계이름 별자리','건반 위치와 연결된 계이름 별 지도')]),
 symbolmatch:theme('ilo','explore','음악 기호와 배운 뜻을 그림으로 연결하기','질문을 듣고 음표·쉼표·음악 기호 그림 고르기','기호 모양과 한 박·두 박·쉼 등의 배운 뜻을 연결하는지',[
  scene('friends','음표와 쉼표 친구','음악 기호 친구를 만나는 작은 광장'),scene('museum','음악 기호 박물관','큰 기호 그림을 비교하는 작은 전시실'),scene('puzzle','기호 조각 공방','뜻에 맞는 음악 그림을 고르는 작업대')]),
 pianoparts:theme('ilo','explore','건반 배열과 어쿠스틱 피아노의 소리 구조 알기','그림을 보고 질문에 맞는 건반·부품 그림 고르기','건반·해머·현의 역할을 구별하고 건반 배열을 찾는지',[
  scene('inside','피아노 속 탐험','건반부터 해머·현까지 보이는 피아노 방'),scene('workbench','피아노 관찰실','피아노 구조를 크게 살펴보는 관찰대'),scene('soundpath','피아노 소리 길','건반을 누른 뒤 소리가 나는 과정을 보는 길')])
};
for(const [mode,t]of Object.entries(C.adventureThemes))t.scenes.forEach((s,index)=>{
 const world=C.adventureArt.worlds[mode][index],pose=C.adventureArt.poses[t.lead][world];
 Object.assign(s,{backgroundAsset:world,backgroundName:C.adventureArt.backgrounds[world],backgroundFile:C.adventureArt.base+world+'.webp',actualPose:pose,costume:C.adventureArt.costumes[t.lead][pose],characterAsset:C.adventureArt.base+t.lead+'-adventure-atlas.webp'});
});
const baseMaterial=C.soloMaterial,baseQuiz=C.soloQuiz;
const clone=value=>JSON.parse(JSON.stringify(value));
const musicParams=params=>{const {adventure,...music}=params;return clone(music);};
const reviewView=a=>({sceneId:a.sceneId,sceneName:a.sceneName,background:a.background,backgroundAsset:a.backgroundAsset,backgroundName:a.backgroundName,backgroundFile:a.backgroundFile,characterRole:a.characterRole,interaction:a.interaction,checkGoal:a.checkGoal,support:a.support,evidence:a.evidence});
const safeLevel=level=>Math.max(1,Math.min(3,Number(level)||1));
const supports=[
 {level:1,label:'입문 · 5세 추천',guide:'짧은 시범·적은 선택지·큰 그림으로 시작',readingRequired:false},
 {level:2,label:'기본 · 6세 추천',guide:'그림과 이름을 연결하고 짧은 순서를 이어 보기',readingRequired:false},
 {level:3,label:'도전 · 7세 추천',guide:'차시의 긴 순서와 더 넓은 재료까지 도전',readingRequired:false}
];
function musicSummary(l){const p=l.params||{},out=[];
 if(p.pairs)out.push('음쌍 '+p.pairs.map(v=>v.join('→')).join(' / '));
 if(p.pattern)out.push((p.durations?p.durations.reduce((a,b)=>a+b,0):p.pattern.length)+'박 / '+p.pattern.length+'칸: '+p.pattern.map(v=>v==='_'?'이어짐':v===0?'쉼':v===2?'두 박':'소리').join('·'));
 if(p.echoStage)out.push('메아리 '+p.echoStage+'단계 · '+p.notes.length+'개 건반 중 '+p.echoLength+'개 순서 무작위 · 시범 4/4 한 마디');else if(p.sequences)out.push('순서 '+p.sequences.map(v=>v.map(n=>n===null?'쉼':n).join('→')).join(' / '));
 if(p.targets)out.push('찾기 '+p.targets.join(' / '));
 if(p.questions)out.push('질문 '+p.questions.map(q=>q.prompt).join(' / '));
 if(p.tempos)out.push('빠르기 '+p.tempos.join(' / ')+' BPM');
 if(p.rhythmStage)out.push(p.rhythmStage+'단계 · 문제마다 무작위 구성 · '+(p.rhythmStage<=2?'72':l.mode==='rest'&&p.rhythmStage>=5?'48/60/72':p.rhythmStage<=4?'60/84':'60/84/108')+' BPM');else if(p.bpm)out.push(p.bpm+' BPM');
 if(p.rhythms)out.push('리듬 간격 '+p.rhythms.map(v=>v.join('·')).join(' / '));
 if(p.forms)out.push('음악 순서 '+p.forms.join(' / '));
 if(p.instruments)out.push('음색 '+p.instruments.join(' / '));
 if(p.order&&!p.instruments&&!p.tempos)out.push('소리 크기 '+p.order.join(' / '));
 if(p.slots)out.push(p.slots+'칸 작품');
 if(p.notes)out.push('건반 '+p.notes.join(' / '));
 if(p.focus)out.push('바꾸기: '+({rest:'쉼',change:'한 자리'}[p.focus]||p.focus));
 if(p.lengthChoice)out.push('한 박·두 박 선택');
 if(p.expression)out.push('작고 큰 소리 선택');
 if(p.instrumentChoice)out.push('음색 선택');
 if(p.tempoChoice)out.push('빠르기 선택');
 return out.join(' · ');
}
function soloGoal(l){
 if(l.mode==='compose'&&l.params?.composerBars)return '건반을 눌러 계이름으로 '+l.params.slots+'칸, '+l.params.composerBars+'마디의 4/4 음악을 만들고 듣고 고쳐요.';
 if(l.mode==='echo'&&l.params?.echoStage)return l.params.notes.length+'개 건반에서 '+l.params.echoLength+'개 소리의 순서를 기억해 따라 눌러요.';
 if(l.mode==='ensemble')return '삼이의 반주를 들으며 화면에서 내 소리와 쉼의 자리를 지켜요.';
 if(l.mode==='stage')return '시범을 듣고 네 박 준비 뒤 반짝이는 건반을 따라 연주해요.';
 if(l.mode==='dialogue')return '일오의 소리 인사를 듣고 세 음의 대답을 만들어 다시 들어요.';
 return l.goal||C.adventureThemes[l.mode]?.goal||'';
}
function sceneFor(l,level){const definition=C.adventureThemes[l.mode];if(!definition)return null;const requested=l.params?.scene;const existing=definition.scenes.find(s=>s.id===requested);if(existing)return existing;
 const origin=C.lesson(l.id),ordinal=C.lessons.filter(x=>x.mode===l.mode&&x.id<l.id).length;
 const salt=origin?.mode===l.mode?0:Math.max(0,Object.keys(C.adventureThemes).indexOf(l.mode));
 return definition.scenes[(ordinal+(Number(l.month)||1)-1+salt)%definition.scenes.length];
}
C.adventureFor=function(l,level=1){if(!l)return null;level=safeLevel(level);const t=C.adventureThemes[l.mode];if(!t)return null;const s=sceneFor(l,level),p=l.params||{},memory=l.mode==='keyboard'&&(p.keyboardTask?p.keyboardTask==='memory':s.id==='detective');
 return{designVersion:1,lessonId:l.id,mode:l.mode,sceneId:s.id,sceneName:s.name,background:l.mode+'-'+s.id,backgroundAsset:s.backgroundAsset,backgroundName:s.backgroundName,backgroundFile:s.backgroundFile,setting:s.setting,
  characterRole:{lead:t.lead,action:t.action,pose:s.actualPose,asset:s.characterAsset,costume:s.costume,mood:C.adventureArt.expressions[t.lead][s.actualPose]},
  interaction:{id:l.mode,label:memory?'반짝인 건반을 1개·2개·3개 순서대로 기억해 누르기':t.interaction,prompt:memory?'건반이 반짝! 잘 보고, 같은 순서로 눌러 봐.':C.soloRules[l.mode],action:t.action,changes:memory?'세 문제: 1개 → 2개 → 3개 · 시범은 4박 한 마디 · 응답은 시간제한 없음':musicSummary(l)},
  learningGoal:memory?'건반의 위치와 소리 순서를 기억하고 한 개부터 세 개까지 재현해요.':soloGoal(l),checkGoal:memory?'시범을 본 뒤 반짝인 건반의 위치와 순서를 스스로 기억하는지':t.check,teacherConnection:'권장 연계: 앞선 30분 수업의 '+(l.bookConcept||l.topic||t.goal)+' 경험을 화면에서 다시 확인합니다. 실제 교재 단원·페이지와 수업 진도는 별도 확인합니다.',
  support:{...supports[level-1],level,choiceCount:p.questions?.[0]?.choices?.length||p.notes?.length||(['pitch','tempo','dynamics'].includes(l.mode)?2:undefined),sequenceLength:p.sequences?.[0]?.length,patternLength:p.pattern?.length},
  review:{sourceLesson:l.id,linkedLessons:[...(l.review||[])],sameMusicRequired:[1,5,56,156].includes(l.id)&&l.mode==='pitch'},
  instructions:{auto:'first-use-only',replay:'다시 설명 듣기',questionReplay:true,teacherRequired:false,microphoneRequired:false},
  evidence:{status:'설계 점검 · 실제 아동 관찰 대기',checkCondition:l.mode==='pitch'?'모든 문제에서 삼이와 건반의 시각 도움을 받는 연습':p.challenge==='watch-listen'?'건반 시각 도움을 받는 연습':p.challenge==='listen'?'정답 위치를 보여 주지 않는 듣기 확인':l.mode==='pitch'?'첫 문제는 건반과 함께, 이후 문제는 듣기로 확인':'게임의 시범 뒤 아이의 입력으로 확인',observe:[t.check,'설명 후 도움 없이 첫 입력을 시작하는지','힌트·재설명 사용 뒤 새로운 문제도 해결하는지'],learningEffectVerified:false},
  visualGuardrails:['듣는 문제의 정답을 배경·표정·색으로 먼저 알려 주지 않기','조작 영역 주변은 단순하게 두고 장식은 바깥에 배치','캐릭터의 외모·색·악기 관계를 일관되게 유지']
 };
};
function attach(l,level){if(!l||l.params?.reviewDeck)return l;level=safeLevel(level);const params={...l.params};
 // These fields control the implemented visual scaffold; they never change the musical question.
 if(l.mode==='pitch'&&!params.challenge){if(level===3)params.challenge='listen';else if(level===1&&l.month===1)params.challenge='watch-listen';}
 if(l.mode==='echo'&&!params.challenge&&(level===3||level===2&&l.month>=3))params.challenge='listen';
 if(l.mode==='notename'&&params.noteLabels===undefined)params.noteLabels=!(level===3&&l.month>=4);
 const prepared={...l,params},a=C.adventureFor(prepared,level);if(!a)return prepared;return{...prepared,goal:a.learningGoal,params:{...params,...(l.mode==='keyboard'&&a.sceneId==='detective'?{rule:a.interaction.prompt}:{}),adventure:a}};
}
// Edition-9 notes, timing, answer order and target data stay intact; visual support is explicit.
C.soloMaterial=(l,level=1)=>attach(baseMaterial(l,level),level);
C.soloQuiz=(l,level=1,mode)=>attach(baseQuiz(l,level,mode),level);
C.buildReviewPlan=function(flow){return C.lessons.map(l=>{
 const levels=[1,2,3].map(level=>{const main=C.soloMaterial(l,level),missions=flow?flow.missions(l,9,level):[main],quiz=C.soloQuiz(l,level);return{level,label:supports[level-1].label,main:reviewView(main.params.adventure),material:musicParams(main.params),missions:missions.map(m=>({key:m.missionKey,mode:m.mode,title:m.title,goal:m.goal,adventure:reviewView(m.params.adventure),material:musicParams(m.params)})),quiz:{mode:quiz.mode,adventure:reviewView(quiz.params.adventure),material:musicParams(quiz.params)}};});
 const prepared=C.soloMaterial(l,1),main=prepared.params.adventure;return{lesson:l.id,month:l.month,week:l.week,day:l.day,title:prepared.title,mode:prepared.mode,modeName:C.MODES[prepared.mode].name,learningGoal:main.learningGoal,teacherConnection:main.teacherConnection,sceneId:main.sceneId,sceneName:main.sceneName,background:main.background,backgroundAsset:main.backgroundAsset,backgroundName:main.backgroundName,backgroundFile:main.backgroundFile,characterRole:main.characterRole,interaction:main.interaction,checkGoal:main.checkGoal,reviewOf:[...l.review],supportLevels:levels,assessment:main.evidence,reviewStatus:'검토 대기'};
 });};
C.adventureDesign={version:1,educationTypes:21,sceneVariants:63,backgroundAssets:8,characterAtlases:3,characterPoses:18,minutes:10,firstInstructionOnly:true,ageMeaning:'5·6·7세는 도움 수준의 추천이며 나이만으로 진도·수준을 고정하지 않습니다.',validationStatus:'실행 검사와 설계 점검은 아동의 이해도·학습 효과 검증을 대신하지 않습니다.',characters:{sami:'친근한 듣기·박자 친구',ilo:'차분하게 관계를 찾는 탐험 친구',sella:'선택과 표현을 응원하는 창작 친구'}};
C.reviewPlan160=C.buildReviewPlan();
})(typeof window!=='undefined'?window:globalThis);
