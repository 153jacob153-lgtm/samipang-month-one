/* Every current lesson has one accurate concept storyboard. No generated voice is implied. */
(function(root){
'use strict';
const L=root.SellaLearningCourse,Lib=root.SellaLearningGames,Stories=root.SellaTheoryStories;
const castPlans={};
for(const ch of ['ilo','sami','sella']){const pool=(root.SellaComicAssets||[]).filter(a=>a.character===ch),used=new Set();castPlans[ch]=L.lessons.map((row,i)=>{const choices=pool.filter(a=>!used.has(a.src)),available=choices.length?choices:pool;const style=['denim|hoodie|후드','gardener|pinafore|원피스','sailor|하늘','plaid|탐정|체크','sailor|coral','camp|rain|우비|캠핑','pajamas|wizard|별|잠옷','tuxedo|recital|dress|정장'][Math.floor(i/20)];const match=available.filter(a=>new RegExp(style).test(a.family));const pick=(match.length?match:available)[i%(match.length||available.length)];if(pick)used.add(pick.src);return pick;});}
function content(id){
 const row=L.lessons[id-1];if(!row)throw Error('Unknown lesson');
 const s=L.skills[row.skill],p={...s,seed:id*17+row.occurrence*31,supportLevel:2},q=Lib.question(p,(row.occurrence-1)%4),names=Lib.names;
 let question='',rule='',demo='',remember='',visual={mode:s.mode,q,p};
 if(s.mode==='keyanchor'){
  const word=q.group===2?'두':'세',note=q.group===2?'도':'파',only=[1,3].includes(s.stage);
  question=only?`검은건반 ${word} 개가 모인 곳을 찾아볼까?`:`${note}는 어느 건반에 있을까?`;
  rule=`검은건반 ${word} 개가 모인 곳을 봐.`;
  demo=only?`하나씩 짚어 볼게. ${q.group===2?'하나, 둘!':'하나, 둘, 셋!'}`:`이 묶음 바로 왼쪽 흰건반이 ${note}야!`;
  remember=only?`붙어 있는 검은건반 ${word} 개를 기억해 줘.`:`${word} 개 묶음 왼쪽에서 ${note}를 찾아!`;
 }
 if(s.mode==='solfege'){
  const seq=s.direction==='down'?[...s.pool].reverse():s.pool;visual.sequence=seq;
  const down=s.direction==='down',gap=s.stage===5;
  question=gap?'빠진 계이름을 함께 찾아볼까?':`소리가 ${down?'내려갈':'올라갈'} 때 이름도 따라가 볼까?`;
  rule=`${names[seq[0]]}부터 ${down?'아래로':'위로'} 흰건반을 차례로 눌러 보자.`;
  demo=seq.map(n=>names[n]).join(', ')+'!';remember=gap?'앞뒤의 계이름을 생각해서 빈칸을 찾아 줘.':`${seq.map(n=>names[n]).join(', ')}! ${down?'내려오는':'올라가는'} 계이름을 삼이가 잘 눌렀구나!`;
 }
 if(s.mode==='staffspace'){
  question=s.stage===1?'음표 머리가 어디에 있을까?':'줄과 칸을 아래부터 찾아볼까?';
  rule=s.stage===1?'줄이 음표 머리 가운데를 지나면 줄 위야.':'맨 아래가 첫째 줄, 그 위 사이가 첫째 칸이야.';
  demo=s.stage===1?'줄 사이에 음표 머리가 들어가면 칸이야!':s.stage===2?'아래에서부터 하나씩 올라가며 세어 봐.':'줄에서 칸으로, 한 자리 올라갔어!';
  remember=s.stage===1?'음표 머리로 줄과 칸을 구별하는 건 아주 중요해!':s.stage===2?'줄은 다섯 개, 줄 사이는 네 칸이야.':'줄과 칸은 번갈아 나와!';
 }
 if(s.mode==='staffnote'){
  const word=q.clef==='bass'?'낮은음자리표':'높은음자리표',note=names[q.answer];
  question='오선의 음표와 건반을 연결해 볼까?';rule=`먼저 ${word}를 봐. 지금 이 음은 ${note}야.`;
  demo=`${note}의 소리를 듣고, 같은 건반도 찾아보자.`;remember='음자리표와 음표 자리를 함께 보고 이름을 찾아!';
 }
 if(s.mode==='fingerbridge'){
  const hand=q.hand==='left'?'왼손':'오른손';question=`${hand}으로 건반을 눌러 볼까?`;
  rule='두 손 모두 엄지부터 1, 2, 3, 4, 5번이야.';
  demo=`그림의 ${hand} 자리에서는 ${q.number}번으로 ${names[q.midi]} 건반을 눌러!`;
  remember='손 자리가 바뀌면 누르는 건반도 달라져. 그림을 잘 봐!';
 }
 if(s.mode==='notebuild'){
  const name={quarter:'4분음표',half:'2분음표',whole:'온음표',eighth:'8분음표'}[s.note];
  question=s.stage===5?'음표 기둥을 바르게 붙여 볼까?':s.stage===6?'음표를 차근차근 그려 볼까?':`${name}를 함께 만들어 볼까?`;
  rule=s.stage===5?'셋째 줄보다 낮으면 오른쪽 위로 기둥을 붙여.':s.stage===6?'살짝 기울어진 타원 머리를 그려.':'4분의 4박자에서는 4분음표가 한 박이야.';
  demo=s.stage===5?'셋째 줄보다 높으면 왼쪽 아래로 붙여!':s.stage===6?'머리 오른쪽에 기둥을 위로 그려!':s.note==='quarter'?'까만 머리와 기둥! 4분음표는 한 박이야.':s.note==='half'?'빈 머리와 기둥! 2분음표는 두 박이야.':s.note==='whole'?'기둥 없이 빈 머리! 온음표는 네 박이야.':'까만 머리, 기둥, 꼬리! 8분음표 두 개가 한 박이야.';
  remember=s.stage>=5?'머리와 기둥이 만나는 자리를 잘 봐.':`${name}의 모양과 길이를 기억해 줘.`;
 }
 if(s.mode==='restvalue'){
  const n=q.beats,label=n===.5?'반 박':n+'박';question='쉼표에서는 얼마나 쉬어야 할까?';rule='4분의 4박자야. 쉬어도 네 박은 계속 가.';
  demo=`지금 쉼표에서는 ${label} 쉬어. 네 박을 함께 세어 보자.`;
  remember=n===4?'여기서는 온쉼표로 네 박, 한 마디를 쉬어.':`${label} 쉰 다음 다시 소리를 내면 돼!`;
 }
 if(s.mode==='cleftrace'){
  const bass=q.clef==='bass',name=bass?'낮은음자리표':'높은음자리표';question=`${name}를 그려 볼까?`;
  rule=bass?'위에서 둘째 줄의 파를 기준으로 그려.':'아래에서 둘째 줄의 솔을 감싸는 모양이야.';
  demo='반짝이는 점을 따라 천천히 그려 보자.';
  remember=bass?'두 점은 위에서 둘째 줄의 위아래에 있어!':'솔의 자리를 감싼 고리를 기억해 줘.';
 }
 if(!question||!rule||!demo||!remember)throw Error('Missing storyboard '+row.skill);
 const repeated=row.occurrence>1,story={...Stories.episodes[id-1]};
 // Mixed lessons demonstrate one example before the game varies it.
 if(s.id==='dofa')story.payoff=`먼저 ${names[q.answer]}의 자리를 찾았어! 다른 자리도 찾아보자.`;
 if(s.id==='clefs'){
  story.hook=story.hook.replace('두 음자리표를','오늘 음자리표를').replace('두 개를','하나를').replace('높은음자리표와 낮은음자리표를','오늘 음자리표를');
  story.payoff=q.clef==='bass'?'파의 줄을 알려 주는 낮은음자리표 완성!':'솔의 줄을 알려 주는 높은음자리표 완성!';
 }
 if(id===81)story.hook='항구 악보의 음자리표부터 확인하자!';
 // Review feedback is generalized by concept, with story-specific staging kept explicit.
 visual.restStart=q.beats===1?1:0;
 if(s.mode==='keyanchor'){
  visual.groupTogether=![1,3].includes(s.stage);
  remember=[1,3].includes(s.stage)?`이번에는 검은건반 ${q.group===2?'두':'세'} 개 묶음을 찾아보자!`:`${q.group===2?'두':'세'} 개 묶음 바로 왼쪽 흰건반이 ${names[q.answer]}야.`;
 }
 if(s.mode==='restvalue'&&q.beats===1){
  rule='한 마디는 네 박이야. 두 번째 박에 쉼표를 놓았어.';
  demo='하나, 쉬고, 셋, 넷! 두 번째 박에서는 쉬어 줘.';
  remember='한 박을 쉬었어! 쉬어도 네 박은 계속 가.';
 }
 if(s.id==='half'){demo='첫 박에 한 번, 세 번째 박에 한 번! 두 박씩 길게 들어 봐.';remember='2분음표 두 개를 이어서 네 박을 만들었어!';}
 if(s.id==='right2'){demo='지금 오른손 자리에서 1번은 도, 2번은 레!';remember='1번 손가락은 도! 2번 손가락은 레! 너무 잘했어!';}
 if(s.mode==='staffspace'&&s.stage===2){demo='음표 머리와 함께 아래부터 다섯 줄을 올라가자!';remember='줄은 다섯 개, 줄 사이는 네 칸이야.';}
 if(id===1){story.hook='검은건반 두 개 위에 153셀라음악학원 초대장을 놓자!';story.payoff='두 개 묶음을 찾았어! 초대장을 놓았네.';visual.invitation=true;}
 if(id===2){visual.scrambled=[62,64,60];story.hook='어? 레, 미, 도! 이름표 순서가 뒤섞였네. 삼이야 도부터 놓아 줘.';remember='도, 레, 미! 삼이가 순서대로 잘 눌렀구나!';story.payoff='이름표가 제자리를 찾았어. 고마워, 삼이야!';}
 if(id===3){remember='미, 레, 도! 내려오는 계이름, 삼이 정말 잘하는데!';story.payoff='삼이가 미에서 도로 돌아왔어!';}
 if(id===4)story.payoff='줄과 칸을 구별하는 건 아주 중요해!';
 if(id===10){remember='미에서 도로 내려왔구나!';story.payoff='너무 잘 찾았어, 삼이야!';}
 if(id===13)remember='도레미파솔! 올라가는 계이름, 알겠지?';
 if(id===14){remember='솔파미레도는 소리가 내려오는 계이름이야.';visual.replayPayoff=true;}
 const demoLead=Math.max(1800,Math.min(4500,demo.length*110));
 const demonstration=s.mode==='solfege'?visual.sequence.length*1000+1400:s.mode==='cleftrace'||s.id==='drawnote'?7400:6500;
 const scene=(speaker,text,kind,min)=>({speaker,text,kind,ms:Math.max(min,text.length*110)});
 const scenes=[scene('ilo',story.hook,'question',repeated?3800:4500),scene('sella',rule,'explain',repeated?5000:5800),scene('sami',demo,'demo',demoLead+demonstration),scene('sella',remember,'remember',s.mode==='staffspace'&&s.stage===2?6500:5000),scene('sella',story.payoff,'payoff',visual.replayPayoff?8000:3800),scene('ilo',s.mode==='solfege'?`우리 친구도 ${visual.sequence.map(n=>names[n]).join('')} 건반을 찾아보자!`:'이번에는 네가 게임에서 찾아 줘!','ready',3500)];
 visual.demoLead=demoLead;
 const cast={},sideCast={};for(const ch of ['ilo','sami','sella']){const a=castPlans[ch][id-1];cast[ch]=a?.src||'/samipang-month-one/frozen/005/approved-20261123-v1/assets/characters/'+ch+'.webp';sideCast[ch]=a?.side||cast[ch];}
 const modeNotes={
 keyanchor:'검은건반 묶음의 개수를 먼저 확인하고 묶음의 바로 왼쪽 흰건반을 짚는다.',
 solfege:'이 수업의 다장조 흰건반 순서. 흰건반 사이 간격이 모두 같은 음정이라고 말하지 않는다.',
 staffspace:'아래에서 위로 다섯 줄과 네 칸. 음표 머리 중심으로 구분한다.',
 staffnote:'음자리표를 먼저 확인한다. 낮은음자리표의 같은 이름과 높은음자리표의 같은 이름은 옥타브가 다를 수 있다.',
 fingerbridge:'두 손 엄지 1·검지 2·중지 3·약지 4·새끼 5. 번호와 음이 항상 고정된다는 설명 금지.',
 notebuild:'4/4의 음가. 단독 단선율 음표 기둥 연습이며 셋째 줄의 기둥은 문맥에 따라 달라질 수 있다. 가운데 줄에서 위/아래 중 하나만 정답이라고 채점하지 않는다.',
 restvalue:'4/4 한 마디 4박. 쉼 동안 박은 계속 흐르고 음은 재생하지 않는다. 반 박과 한 박을 구별한다.',
 cleftrace:'높은음자리표는 아래 둘째 줄 솔, 낮은음자리표 두 점 사이는 위 둘째 줄 파. 손가락만으로 터치 추적한다.'};
 return{lesson:id,skill:s.id,title:s.title,mode:s.mode,world:story.chapter.world,cast,sideCast,story,storyRevision:Stories.revision,visualRevision:'animation-20261031-r4-hd-puppet',reviewNote:modeNotes[s.mode],scenes,visual,repeated,duration:scenes.reduce((n,x)=>n+x.ms,0)};
}
root.SellaTheoryContent={content,all:()=>L.lessons.map(l=>content(l.lesson))};
})(typeof window==='undefined'?globalThis:window);
