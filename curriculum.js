/* 153sella curriculum v5. Authored, deterministic lessons; no random lesson selector. */
(function(root){
'use strict';
const MONTHS=[
 {id:1,name:'소리가 반짝!',theme:'높낮이 · 박 · 쉼 · 첫 작품',color:'#774cdb',light:'#f0e8ff',friend:'sami'},
 {id:2,name:'건반이랑 친구',theme:'도·레·미 · 길이 · 네 칸 읽기',color:'#007d91',light:'#ddf7f9',friend:'ilo'},
 {id:3,name:'나의 첫 무대',theme:'주고받기 · 바꾸기 · 첫 연주',color:'#c52e77',light:'#ffebf3',friend:'sella'},
 {id:4,name:'소리의 색깔',theme:'음색 · 울림 · 빠르기 · 셈여림',color:'#ad5a08',light:'#fff2cc',friend:'sami'},
 {id:5,name:'리듬 탐험대',theme:'쉼의 자리 · 긴 소리 · 여덟 박',color:'#286dc5',light:'#e3f0ff',friend:'sami'},
 {id:6,name:'멜로디 산책',theme:'반복 · 이웃음 · 도약 · 합주',color:'#3b801b',light:'#eaf9da',friend:'ilo'},
 {id:7,name:'악보 속 보물',theme:'소리와 기호 · 순서 · 표현',color:'#7848bf',light:'#f0e7ff',friend:'ilo'},
 {id:8,name:'우리들의 음악회',theme:'작곡 · 고쳐 듣기 · 함께 연주',color:'#b83761',light:'#ffe8ef',friend:'sella'}
];
const MODES={pitch:{name:'소리 엘리베이터',friend:'sami',icon:'↕'},pulse:{name:'박자 불빛',friend:'sami',icon:'●'},rest:{name:'쉼표 징검다리',friend:'sami',icon:'𝄽'},keyboard:{name:'일오의 건반 탐정',friend:'ilo',icon:'♯'},compose:{name:'셀라의 소리 작업실',friend:'sella',icon:'♫'},echo:{name:'메아리 건반',friend:'ilo',icon:'♪'},duration:{name:'쑥쑥 소리 꽃',friend:'sella',icon:'―'},read:{name:'네 칸 음악 기차',friend:'ilo',icon:'♩'},ensemble:{name:'둘이 만드는 박자',friend:'sami',icon:'♬'},stage:{name:'셀라의 작은 무대',friend:'sella',icon:'★'},timbre:{name:'누구의 소리일까?',friend:'sami',icon:'◈'},conductor:{name:'멈춰! 작은 지휘자',friend:'sella',icon:'✋'},tempo:{name:'느릿느릿 폴짝폴짝',friend:'sami',icon:'≫'},dynamics:{name:'작은 소리 큰 소리',friend:'sella',icon:'◔'},contour:{name:'멜로디 길 찾기',friend:'ilo',icon:'↗'}};
const W=(topic,concept,transfer,rows)=>({topic,concept,transfer,rows});
const L=(title,mode,goal,params={})=>({title,mode,goal,params});
const weeks=[
W('소리의 높낮이 탐험','높낮이 듣기 · 건반의 좌우','진짜 피아노의 떨어진 두 음을 듣고 몸과 손으로 위·아래를 나타내요.',[
 L('삼이의 위아래 소리','pitch','같은 크기와 길이의 두 소리를 듣고 높아지는 방향을 골라요.',{pairs:[[60,72],[72,60],[60,72],[72,60]]}),
 L('낮은 소리, 높은 소리','pitch','순서가 바뀌어도 두 음의 높낮이를 구별해요.',{pairs:[[72,60],[60,72],[72,60],[60,72]]}),
 L('일오의 건반 산책','keyboard','건반 왼쪽의 낮은 소리와 오른쪽의 높은 소리를 찾아요.',{targets:['low','high','low','high']}),
 L('위로 가는 내 노래','compose','낮은 음과 높은 음을 골라 네 박의 소리 길을 만들어요.',{notes:[48,72],slots:4}),
 L('다시 만난 위아래','pitch','1차시와 같은 음·크기·길이로 높낮이를 다시 들어요.',{pairs:[[60,72],[72,60],[60,72],[72,60]],review:[1,3]})]),
W('삼이와 함께 박자와 쉼','고른 박 · 소리와 쉼 · 다시 들어오기','무릎을 네 번 같은 간격으로 두드리고, 쉼 자리에는 손을 펼쳐요.',[
 L('삼이랑 네 번 쿵','pulse','고른 네 박의 불빛에 맞추어 두드려요.',{pattern:[1,1,1,1],bpm:80}),
 L('쉿! 네 번째는 쉬어','rest','쿵·쿵·쿵·쉼에서 마지막 박을 쉬어요.',{pattern:[1,1,1,0],bpm:80}),
 L('쿵 쉼 쿵 쉼','rest','소리와 쉼이 번갈아 와도 박의 흐름을 따라가요.',{pattern:[1,0,1,0],bpm:80}),
 L('쉬고 다시 쿵','rest','중간에 쉰 다음 정해진 박에 다시 소리를 내요.',{pattern:[1,0,1,1],bpm:80}),
 L('삼이의 박자 약속','rest','쉬는 박에도 눈으로 박을 따라가고 다시 들어와요.',{pattern:[1,1,1,0],bpm:80,review:[6,7]})]),
W('일오의 건반 찾기','검은건반 2·3개 묶음 · 도의 위치','피아노의 여러 자리에서 검은건반 두 개 묶음과 그 왼쪽 도를 찾아요.',[
 L('검은건반 둘이 친구','keyboard','검은건반 두 개가 붙은 묶음을 찾아요.',{targets:['group2']}),
 L('검은건반 셋이 친구','keyboard','두 개와 세 개 묶음을 눈으로 구별해요.',{targets:['group3','group2']}),
 L('도는 어디 숨어 있을까?','keyboard','검은건반 두 개 묶음 바로 왼쪽의 흰건반 도를 찾아요.',{targets:['C'],hint:true}),
 L('여기에도 도가 있어','keyboard','낮은 자리와 높은 자리에서 도를 각각 찾아요.',{targets:['C-low','C-high'],octaves:2}),
 L('일오의 건반 보물','keyboard','묶음의 모양을 보고 도를 다시 찾아요.',{targets:['group2','C','group3'],review:[11,13]})]),
W('셀라와 첫 소리 작품','선택 · 네 박 작품 · 시작과 끝','한 음만으로도 좋아요. 네 칸의 소리와 쉼을 골라 실제 건반으로 들려줘요.',[
 L('한 소리도 내 노래','compose','도 한 음과 쉼을 골라 네 박 작품을 만들어요.',{notes:[60],slots:4}),
 L('세 가지 색 소리','compose','도·레·미 중 원하는 음을 골라 네 박을 채워요.',{notes:[60,62,64],slots:4}),
 L('내 노래에 쉼 하나','compose','작품의 한 자리를 쉼으로 바꾸고 들어요.',{notes:[60,62,64],slots:4,starter:[60,62,64,60],focus:'rest'}),
 L('셀라에게 들려줄게','stage','시작하고 네 박을 연주한 뒤 끝인사를 해요.',{notes:[60],pattern:[60,60,60,null],bpm:80}),
 L('첫 달 소리 선물','compose','높낮이와 쉼을 다시 만나고 첫 작품을 간직해요.',{notes:[60,62,64],slots:4,review:[1,8]})]),
W('도와 레의 소리 대화','이웃 건반 도·레 · 두 음 모방','교사가 도·레 두 음으로 묻고 아이가 같은 두 음으로 답해요. 한 음으로 해도 좋아요.',[
 L('도 옆에 레','keyboard','두 검은건반 사이의 흰건반 레를 찾아요.',{targets:['C','D'],hint:true}),
 L('도레 메아리','echo','도·레 두 음을 듣고 같은 순서로 눌러요.',{notes:[60,62],sequences:[[60,62],[62,60],[60,60]]}),
 L('레도 내려와요','echo','레에서 도로 내려오는 순서를 따라 해요.',{notes:[60,62],sequences:[[62,60],[60,62],[62,62]]}),
 L('도레로 안녕','compose','도·레를 골라 네 박 인사 노래를 만들어요.',{notes:[60,62],slots:4}),
 L('도레를 다시 만나','echo','도·레의 위치와 두 음 순서를 다시 연결해요.',{notes:[60,62],sequences:[[60,62],[62,60]],review:[13,22]})]),
W('미와 멜로디 방향','도·레·미 · 올라감과 내려감','실제 건반 도·레·미를 짚고 올라가거나 내려가며 짧게 노래해요.',[
 L('레 옆에 미','keyboard','두 검은건반 묶음 오른쪽 흰건반 미를 찾아요.',{targets:['E','D','C'],hint:true}),
 L('도레미 세 계단','echo','도·레·미 세 음을 듣고 순서대로 따라 해요.',{notes:[60,62,64],sequences:[[60,62,64],[64,62,60]]}),
 L('멜로디가 올라가요','contour','세 음이 올라가는지 내려가는지 들어요.',{sequences:[[60,62,64],[64,62,60]]}),
 L('내가 만든 세 계단','compose','도·레·미로 올라가거나 내려가는 네 박을 만들어요.',{notes:[60,62,64],slots:4}),
 L('미까지 음악 산책','echo','도·레·미와 쉼을 짧은 구절 안에서 다시 만나요.',{notes:[60,62,64],sequences:[[60,62,64],[64,62,60]],review:[23,28]})]),
W('짧게 톡, 길게 쑥','한 박과 두 박 길이 · 소리 지속','한 박 소리와 두 박 소리를 목소리나 건반으로 길이를 달리해 표현해요.',[
 L('짧게 피는 소리 꽃','duration','누르고 떼는 행동으로 짧은 소리를 만들어요.',{targets:[1],bpm:72}),
 L('길게 피는 소리 꽃','duration','두 박 동안 소리를 이어서 내요.',{targets:[2],bpm:72}),
 L('톡과 꾹을 골라요','duration','한 박과 두 박의 길이를 번갈아 표현해요.',{targets:[1,2,1,2],bpm:72}),
 L('긴 소리 다음 쉼','read','두 박 소리 뒤의 쉼과 한 박 소리를 네 칸으로 읽어요.',{pattern:[2,'_',0,1],bpm:72}),
 L('소리 꽃 다시 피기','duration','들었던 길이를 같은 박에 맞추어 다시 만들어요.',{targets:[1,2],bpm:72,review:[31,34]})]),
W('네 칸을 읽는 여행','왼쪽에서 오른쪽 · 소리와 기호','네 칸 카드를 왼쪽부터 짚으며 소리·쉼·이어짐을 건반으로 옮겨요.',[
 L('왼쪽에서 출발!','read','불빛이 이동하는 방향을 따라 네 칸을 읽어요.',{pattern:[1,1,1,1],bpm:80}),
 L('쉼표 칸을 만나요','read','쉼표가 있는 칸에서 소리를 내지 않아요.',{pattern:[1,1,0,1],bpm:80}),
 L('길게 이어진 두 칸','read','두 칸을 차지하는 두 박 음을 끊지 않고 이어요.',{pattern:[2,'_',1,1],bpm:76}),
 L('내 네 칸 악보','compose','소리와 쉼으로 만든 네 칸을 다시 읽어 들어요.',{notes:[60,62,64],slots:4}),
 L('두 달의 음악 기차','read','방향·쉼·길이를 다시 연결해 네 칸을 연주해요.',{pattern:[1,0,2,'_'],bpm:76,review:[27,33]})]),
W('듣고 답하는 음악 친구','네 박 질문과 대답 · 동시에 듣기','교사와 네 박씩 주고받은 뒤 두 아이가 각자 맡은 소리를 같은 박에 내요.',[
 L('일오의 짧은 질문','echo','두 음 질문을 듣고 같은 소리로 답해요.',{notes:[60,62,64],sequences:[[60,62],[64,62]]}),
 L('네 박으로 대답해','echo','네 박의 짧은 음 순서를 따라 해요.',{notes:[60,62,64],sequences:[[60,60,62,64],[64,62,60,null]],bpm:80}),
 L('삼이랑 나란히 쿵','ensemble','같은 박에서 두 가지 소리가 함께 울리는 것을 들어요.',{pattern:[1,1,1,0],partner:[1,0,1,0],bpm:80}),
 L('서로 다른 안녕','compose','친구에게 들려줄 네 박 답변을 직접 만들어요.',{notes:[60,62,64],slots:4}),
 L('들어 주는 음악 친구','ensemble','쉼을 지키며 같은 박에 함께 들어와요.',{pattern:[1,0,1,1],partner:[1,1,0,1],bpm:80,review:[37,42]})]),
W('하나 바꾸면 새 음악','쉼 위치 · 셈여림 · 변형','같은 네 박의 쉼 한 곳 또는 소리 크기 하나만 바꾸어 비교해요.',[
 L('쉼표가 이사했어','rest','쉼표 위치가 달라진 네 박을 눈으로 따라가요.',{pattern:[0,1,1,1],bpm:80}),
 L('작은 소리로 안녕','dynamics','같은 높이·길이의 작은 소리와 큰 소리를 들어요.',{order:['soft','loud','soft','loud']}),
 L('한 칸만 바꿔볼까?','compose','같은 시작 작품에서 한 칸을 바꾸고 전후를 들어요.',{notes:[60,62,64],slots:4,starter:[60,60,62,64],focus:'change'}),
 L('내 느낌을 담아요','compose','음 순서를 두고 소리 크기를 선택해 표현해요.',{notes:[60,62,64],slots:4,starter:[60,62,64,null],expression:true}),
 L('어디가 달라졌을까?','rest','박은 그대로 두고 쉼 위치 변화에 다시 맞춰요.',{pattern:[1,1,0,1],bpm:80,review:[46,47]})]),
W('첫 무대 연습','인사 · 시작 신호 · 네 박 연주 · 끝','인사하고 시작 신호를 기다린 뒤 짧게 연주하고 손을 편안히 쉬어요.',[
 L('시작은 셀라와 함께','conductor','시작 신호에 소리를 내고 멈춤 신호에 쉬어요.',{pattern:[1,1,0,0],bpm:76}),
 L('네 박 한 번 들려줘','stage','시작 신호에 맞춰 준비된 네 박을 연주해요.',{notes:[60,62,64],pattern:[60,62,64,null],bpm:76}),
 L('한 소리 무대도 좋아','stage','도 한 음으로 네 박을 연주하고 끝을 표현해요.',{notes:[60],pattern:[60,60,60,null],bpm:76}),
 L('우리 둘의 작은 무대','ensemble','같은 시작 신호에서 서로 다른 리듬을 동시에 연주해요.',{pattern:[1,1,1,0],partner:[1,0,1,0],bpm:76}),
 L('인사부터 끝인사까지','stage','짧은 연주를 시작과 끝이 있는 흐름으로 경험해요.',{notes:[60,62,64],pattern:[60,62,64,null],bpm:76,review:[51,52]})]),
W('12주, 나의 첫 연주','선택한 작품 · 처음 과제 재방문 · 첫 공연','아이의 한 음·세 음 작품 중 하나를 골라 실제 악기로 들려줘요. 교사와 함께해도 좋아요.',[
 L('첫날의 소리를 다시','pitch','1차시와 동일한 음 조건을 다시 경험해요.',{pairs:[[60,72],[72,60],[60,72],[72,60]]}),
 L('내가 찾은 도','keyboard','힌트를 선택하며 두 개 묶음과 도의 관계를 다시 찾아요.',{targets:['group2','C-low','C-high'],octaves:2}),
 L('무대에 올릴 내 노래','compose','한 음 또는 세 음으로 네 박 공연 작품을 골라 만들어요.',{notes:[60,62,64],slots:4}),
 L('쉬는 자리도 음악','rest','7차시와 같은 쉼 패턴으로 박과 재진입을 경험해요.',{pattern:[1,1,1,0],bpm:80}),
 L('축하해! 나의 첫 연주','stage','선택한 짧은 작품을 시작부터 끝까지 들려줘요.',{notes:[60,62,64],pattern:[60,60,62,64,64,62,60,null],useWork:true,bpm:80,review:[56,57]})]),
W('음색의 친구들','같은 음높이의 서로 다른 음색','같은 음을 피아노·종 소리로 들어 보고 교실의 실제 악기 소리도 비교해요.',[
 L('반짝 종, 통통 피아노','timbre','같은 음과 길이에서 서로 다른 두 음색을 구별해요.',{instruments:['piano','bell'],order:[0,1,1,0]}),
 L('나무 소리도 안녕','timbre','합성 나무 타악기 음색과 종 음색을 비교해요.',{instruments:['wood','bell'],order:[1,0,1,0]}),
 L('소리 주인을 찾아요','timbre','세 가지 음색을 한 번씩 듣고 같은 음색을 골라요.',{instruments:['piano','bell','wood'],order:[2,0,1]}),
 L('색깔을 바꾼 내 노래','compose','음 순서는 두고 악기 음색을 바꿔 들어요.',{notes:[60,62,64],slots:4,starter:[60,62,64,null],instrumentChoice:true}),
 L('다시 듣는 소리 색깔','timbre','같은 음높이 조건에서 음색 차이를 다시 들어요.',{instruments:['piano','bell'],order:[0,1,0],review:[61,64]})]),
W('소리의 끝을 들어요','짧게 끊기 · 길게 울림 · 끝 듣기','건반을 짧게 떼는 소리와 눌러 이어 내는 소리를 듣고 손을 쉬는 순간을 느껴요.',[
 L('톡! 짧게 끝나요','duration','한 박 길이를 들은 후 누르고 떼어요.',{targets:[1],bpm:88}),
 L('쑥! 두 박을 이어요','duration','두 박 동안 눌러 울림을 이어 가요.',{targets:[2],bpm:88}),
 L('울리고 쉬고 들어요','read','두 박 소리 뒤 두 박의 쉼을 충분히 들어요.',{pattern:[2,'_',0,0],bpm:80}),
 L('끝을 기다리는 지휘자','conductor','연주 구간 뒤 조용한 구간에도 끝까지 함께 있어요.',{pattern:[1,1,1,1,0,0,0,0],bpm:90}),
 L('소리 끝까지 산책','duration','정해진 박 안에서 짧고 긴 길이를 다시 표현해요.',{targets:[2,1,2],bpm:80,review:[33,68]})]),
W('빠르기를 느껴요','빠르기 · 동일 패턴 · 일정한 속도','같은 네 박을 느리게·빠르게 걷거나 무릎으로 두드려요. 음높이와 크기는 같게 해요.',[
 L('느릿느릿 네 걸음','tempo','같은 리듬의 느린 빠르기와 빠른 빠르기를 구별해요.',{tempos:[66,114],order:[0,1,0,1]}),
 L('천천히 같이 쿵','pulse','느린 속도의 같은 간격을 유지해요.',{pattern:[1,1,1,1],bpm:66}),
 L('가볍게 폴짝 쿵','pulse','빠른 속도로 바뀐 고른 박에 맞춰요.',{pattern:[1,1,1,1],bpm:108}),
 L('내 노래의 걸음','compose','같은 네 박 작품을 두 가지 빠르기로 들어요.',{notes:[60,62,64],slots:4,starter:[60,62,64,null],tempoChoice:true}),
 L('빠르기 다시 듣기','tempo','박의 간격 변화와 소리 높낮이를 구분해 들어요.',{tempos:[66,114],order:[1,0,1],review:[71,73]})]),
W('마음을 담은 소리 크기','셈여림 · 일정한 높이와 길이 · 표현','같은 건반 한 음을 작게·크게 내보고 두 아이가 같은 박에서 다른 크기를 표현해요.',[
 L('조용조용, 씩씩하게','dynamics','음높이는 그대로 두고 소리 크기 차이를 들어요.',{order:['soft','loud','soft']}),
 L('작은 박자 큰 박자','pulse','같은 박을 선택한 작은 소리로 두드려요.',{pattern:[1,1,1,1],bpm:84,gain:.07}),
 L('함께 울리는 두 색','ensemble','두 리듬을 같은 속도로 동시에 맞춰요.',{pattern:[1,1,0,1],partner:[1,0,1,0],bpm:84}),
 L('네 달의 소리 작품','compose','음색·빠르기·소리 크기 중 하나를 선택해 바꿔요.',{notes:[60,62,64],slots:4,expression:true,instrumentChoice:true,tempoChoice:true}),
 L('소리 색깔 음악회','stage','선택한 표현을 넣어 짧은 작품을 들려줘요.',{notes:[60,62,64],pattern:[60,62,64,null],useWork:true,bpm:84,review:[65,75]})]),
W('쉼표의 자리 바꾸기','첫·중간·끝 쉼 · 재진입','쉼표를 한 칸씩 옮긴 네 박 카드를 몸과 악기로 표현해요.',[
 L('첫 박은 쉼','rest','첫 박을 쉬고 두 번째 박에 들어와요.',{pattern:[0,1,1,1],bpm:84}),
 L('두 번째 칸은 쉼','rest','두 번째 박의 쉼 뒤에 다시 들어와요.',{pattern:[1,0,1,1],bpm:84}),
 L('세 번째 칸은 쉼','rest','세 번째 박을 쉰 뒤 마지막 박을 울려요.',{pattern:[1,1,0,1],bpm:84}),
 L('쉼표를 내가 골라','compose','네 칸 중 직접 고른 자리를 쉼으로 만들어요.',{notes:[60,62,64],slots:4,starter:[60,60,60,60],focus:'rest'}),
 L('쉼표 징검다리 여행','rest','쉼의 위치가 바뀌어도 박을 이어 가요.',{pattern:[0,1,0,1],bpm:84,review:[81,83]})]),
W('긴 박과 짧은 박','한 박·두 박 · 네 박 묶음','네 박 안에 한 박 음과 두 박 음을 놓고 기호 길이만큼 소리를 이어 내요.',[
 L('길게, 톡, 톡','read','두 박 음과 한 박 음 두 개를 순서대로 읽어요.',{pattern:[2,'_',1,1],bpm:84}),
 L('톡, 톡, 길게','read','긴 음의 위치를 바꾸어 네 박을 읽어요.',{pattern:[1,1,2,'_'],bpm:84}),
 L('길게 쉬어볼까?','read','소리 두 박과 쉼 두 박을 네 칸으로 구별해요.',{pattern:[2,'_',0,0],bpm:84}),
 L('두 칸을 잇는 노래','compose','한 박 또는 두 박 길이를 골라 네 박을 채워요.',{notes:[60,62,64],slots:4,lengthChoice:true}),
 L('길이도 쉼도 음악','read','길이와 쉼을 함께 읽으며 네 박을 유지해요.',{pattern:[1,0,2,'_'],bpm:84,review:[82,86]})]),
W('여덟 박으로 더 멀리','네 박 두 묶음 · 반복과 끝','네 박 구절을 두 번 이어서 여덟 박으로 연주하고 마지막 쉼에서 끝을 느껴요.',[
 L('네 박이 두 번','pulse','네 박 두 묶음을 같은 간격으로 이어 가요.',{pattern:[1,1,1,1,1,1,1,1],bpm:84}),
 L('쉼표도 두 번','rest','같은 네 박 패턴을 두 번 이어 연주해요.',{pattern:[1,1,1,0,1,1,1,0],bpm:84}),
 L('뒤의 네 박이 달라','read','앞뒤 네 박의 쉼 위치 차이를 읽어요.',{pattern:[1,1,1,0,1,0,1,0],bpm:84}),
 L('길어진 내 음악 기차','compose','두 줄의 네 칸에 여덟 박 작품을 만들어요.',{notes:[60,62,64],slots:8}),
 L('여덟 박 리듬 산책','ensemble','두 개의 여덟 박 리듬을 같은 시작에 맞춰요.',{pattern:[1,1,1,0,1,1,1,0],partner:[1,0,1,0,1,0,1,0],bpm:84,review:[87,92]})]),
W('리듬을 보고 고르고','소리·쉼·길이 읽기 · 리듬 변형','아이가 만든 여덟 박 카드의 소리·쉼·이어짐을 실제 건반 한 음으로 옮겨요.',[
 L('길고 짧은 여덟 칸','read','여덟 박 안의 긴 음과 짧은 음을 읽어요.',{pattern:[2,'_',1,1,1,0,2,'_'],bpm:80}),
 L('시작과 끝의 쉼','rest','처음과 끝에 있는 쉼을 포함해 연주해요.',{pattern:[0,1,1,1,1,1,1,0],bpm:80}),
 L('나만의 리듬 카드','compose','한 음의 길이와 쉼으로 여덟 박 리듬을 만들어요.',{notes:[60],slots:8,lengthChoice:true}),
 L('같은 박, 다른 리듬','ensemble','다른 리듬을 맡아도 같은 박에서 함께 연주해요.',{pattern:[1,0,1,1,1,0,1,0],partner:[1,1,0,1,1,1,0,1],bpm:80}),
 L('다섯 달 리듬 음악회','stage','여덟 박 리듬 작품을 시작과 끝이 있게 들려줘요.',{notes:[60],pattern:[60,60,null,60,60,null,60,null],useWork:true,bpm:80,review:[90,96]})]),
W('멜로디의 같은 무늬','동음 반복 · 상행·하행 · 음형','같은 음을 반복하는 노래와 올라가거나 내려가는 노래를 노래와 건반으로 비교해요.',[
 L('같은 소리 또 만나','contour','같은 음 반복과 올라가는 음형을 구별해요.',{sequences:[[60,60,60],[60,62,64],[64,62,60]],choices:['same','up','down']}),
 L('위로, 아래로, 그대로','contour','세 가지 멜로디 방향을 들어 보고 골라요.',{sequences:[[64,62,60],[60,60,60],[60,62,64]],choices:['up','down','same']}),
 L('같은 무늬 메아리','echo','반복되는 짧은 음형을 기억해 따라 해요.',{notes:[60,62,64],sequences:[[60,62,60],[62,64,62],[60,60,62]]}),
 L('또 만나는 내 멜로디','compose','앞 네 박을 반복하거나 끝 한 음을 바꿔요.',{notes:[60,62,64],slots:8,starter:[60,62,60,null,60,62,60,null]}),
 L('멜로디 무늬 찾기','contour','반복과 방향을 리듬과 분리해 다시 들어요.',{sequences:[[60,60,60],[64,62,60],[60,62,64]],choices:['same','down','up'],review:[28,103]})]),
W('이웃음과 건너뛰는 음','건반 이웃 관계 · 도약 · 파·솔 맛보기','도·레·미 사이의 이웃과 도·미 건너뛰기를 건반으로 경험해요. 파·솔은 준비되면 해요.',[
 L('한 칸 옆으로 도레미','echo','도·레·미의 이웃 진행을 따라 해요.',{notes:[60,62,64],sequences:[[60,62,64],[64,62,60]]}),
 L('도에서 미로 폴짝','echo','가운데 레를 건너 도·미를 번갈아 연주해요.',{notes:[60,62,64],sequences:[[60,64,60],[64,60,64]]}),
 L('파와 솔도 안녕','keyboard','세 검은건반 묶음 옆 파·솔을 찾아요.',{targets:['F','G','C'],hint:true,optional:true}),
 L('다섯 소리의 산책','compose','도·레·미를 기본으로, 원하면 파·솔을 더해 만들어요.',{notes:[60,62,64,65,67],slots:4,optional:true}),
 L('이웃과 폴짝 다시','echo','붙은 음과 건너뛴 음의 순서를 구별해 따라 해요.',{notes:[60,62,64],sequences:[[60,62,64],[60,64,60]],review:[106,107]})]),
W('왼쪽과 오른쪽 소리','낮은 영역·높은 영역 · 역할 나누기','두 아이 또는 교사와 아이가 낮은 소리·높은 소리를 나누어 같은 박에 연주해요.',[
 L('낮은 도, 높은 도','keyboard','여러 자리의 같은 도를 검은건반 묶음으로 찾아요.',{targets:['C-low','C-high'],octaves:2}),
 L('왼쪽 친구의 박자','ensemble','낮은 소리 역할을 맡아 같은 시작 신호에 들어와요.',{pattern:[1,0,1,0],partner:[1,1,1,0],bpm:84,registers:[48,72]}),
 L('오른쪽 친구의 대답','ensemble','높은 소리 역할의 리듬을 듣고 함께 연주해요.',{pattern:[1,1,0,1],partner:[1,0,1,0],bpm:84,registers:[72,48]}),
 L('우리의 두 색 작품','compose','낮은 음과 높은 음을 함께 담아 네 박을 만들어요.',{notes:[48,60,72],slots:4}),
 L('두 손 소리 만남','ensemble','높이가 달라도 같은 박을 나눌 수 있음을 경험해요.',{pattern:[1,0,1,1],partner:[1,1,0,1],bpm:84,registers:[48,72],review:[111,112]})]),
W('질문과 대답을 만들어요','구절 모방 · 변형 · 여덟 박 문장','앞 네 박을 질문, 뒤 네 박을 대답으로 만들고 서로 들어 줘요.',[
 L('네 음의 질문 듣기','echo','쉼이 포함된 짧은 질문을 듣고 순서를 따라 해요.',{notes:[60,62,64],sequences:[[60,62,64,null],[64,64,62,60]],bpm:84}),
 L('끝만 바꾼 대답','compose','앞 네 박과 뒤 네 박의 끝을 다르게 선택해요.',{notes:[60,62,64],slots:8,starter:[60,62,64,null,60,62,64,null],focus:'change'}),
 L('셀라의 음악 대화','echo','서로 다른 두 짧은 구절을 차례로 듣고 따라 해요.',{notes:[60,62,64,67],sequences:[[60,62,64],[64,62,60],[60,64,67]]}),
 L('우리 대화 들려주기','stage','여덟 박의 시작·이어짐·끝을 느끼며 연주해요.',{notes:[60,62,64],pattern:[60,62,64,null,64,62,60,null],bpm:84}),
 L('여섯 달 멜로디 음악회','stage','선택한 질문과 대답 작품을 들려줘요.',{notes:[60,62,64],pattern:[60,62,64,null,64,62,60,null],useWork:true,bpm:84,review:[105,110]})]),
W('기호와 소리가 만나요','4분·2분음표와 쉼표 · 시간 대응','큰 리듬 기호를 한 칸씩 짚으며 소리 길이를 실제 연주로 연결해요.',[
 L('한 박 음표를 만나요','read','한 박 음표와 한 칸의 시간을 연결해요.',{pattern:[1,1,1,1],bpm:80,notation:true}),
 L('쉼표가 보이면 쉬어요','read','4분쉼표와 한 박 쉼을 연결해요.',{pattern:[1,0,1,0],bpm:80,notation:true}),
 L('두 박 음표를 만나요','read','2분음표를 두 칸 길이의 소리로 읽어요.',{pattern:[2,'_',1,1],bpm:80,notation:true}),
 L('내 리듬을 기호로','compose','만든 네 박 리듬을 음표·쉼표 표시로 함께 봐요.',{notes:[60,62,64],slots:4,lengthChoice:true,notation:true}),
 L('기호에서 소리까지','read','길이 기호와 쉼표를 네 박 안에서 다시 읽어요.',{pattern:[1,0,2,'_'],bpm:80,notation:true,review:[121,123]})]),
W('건반 이름과 소리 길','도·레·미 위치 · 넓어진 건반 · 순서 읽기','게임의 도·레·미 위치를 교재에서 확인하고 같은 순서로 실제 건반을 눌러요.',[
 L('색 없이도 도 찾기','keyboard','색 힌트 대신 검은건반 모양으로 도를 찾아요.',{targets:['C-low','C-high'],octaves:2,hint:false}),
 L('도레미 자리 지도','keyboard','도·레·미를 건반 모양과 연결해요.',{targets:['D','E','C'],hint:false}),
 L('보고 듣고 도레미','echo','이름이 표시된 음 순서를 듣고 건반으로 옮겨요.',{notes:[60,62,64],sequences:[[60,64,62],[62,60,64]],labels:true}),
 L('내 건반 길 그리기','compose','도·레·미와 쉼을 여덟 박으로 배치해요.',{notes:[60,62,64],slots:8}),
 L('일오의 건반 길 복습','keyboard','다른 자리에서도 검은건반을 기준으로 음을 찾아요.',{targets:['C-high','D','E','C-low'],octaves:2,review:[126,128]})]),
W('음악을 나누어 읽어요','네 박 두 구절 · 반복 · 구절 끝','여덟 박을 네 박씩 나누어 연습한 뒤 한 번에 이어 연주해요.',[
 L('앞 네 박 읽기','read','앞 구절의 소리·쉼·길이를 읽어요.',{pattern:[1,1,2,'_'],bpm:84,notation:true}),
 L('뒤 네 박 읽기','read','마지막 쉼이 있는 끝 구절을 읽어요.',{pattern:[1,1,1,0],bpm:84,notation:true}),
 L('앞뒤를 이어 봐요','read','연습한 두 구절을 여덟 박으로 이어 가요.',{pattern:[1,1,2,'_',1,1,1,0],bpm:84,notation:true}),
 L('내 구절 하나 바꾸기','compose','여덟 박 중 한 구절의 한 음이나 쉼을 바꿔요.',{notes:[60,62,64],slots:8,starter:[60,60,62,64,64,62,60,null],focus:'change'}),
 L('두 구절을 한 번에','stage','구절을 나누어 준비한 짧은 작품을 이어 연주해요.',{notes:[60,62,64],pattern:[60,60,62,64,64,62,60,null],bpm:84,review:[131,133]})]),
W('내 느낌대로 표현해요','빠르기 · 셈여림 · 음색 선택과 이유','같은 짧은 작품을 빠르기·크기·음색 중 한 가지만 바꾸어 들려줘요.',[
 L('내 음악의 빠르기','tempo','같은 패턴의 두 빠르기를 비교해요.',{tempos:[72,108],order:[0,1,1,0]}),
 L('내 음악의 목소리','timbre','같은 높이의 악기 음색을 구별해요.',{instruments:['piano','bell','wood'],order:[1,2,0]}),
 L('같은 노래 다른 마음','dynamics','같은 패턴을 다른 소리 크기로 들어요.',{order:['loud','soft','loud']}),
 L('느낌을 고른 내 작품','compose','표현 요소 하나를 골라 작품을 바꿔 들어요.',{notes:[60,62,64,67],slots:8,expression:true,instrumentChoice:true,tempoChoice:true}),
 L('일곱 달 표현 음악회','stage','선택한 빠르기와 음색으로 자기 작품을 들려줘요.',{notes:[60,62,64,67],pattern:[60,62,64,67,67,64,62,null],useWork:true,bpm:84,review:[125,130]})]),
W('셀라의 작은 작곡가','네 박 동기 · 여덟 박 확장 · 선택','제목 대신 소리 느낌을 정하고 네 박에서 여덟 박으로 자기 작품을 늘려요.',[
 L('작품의 첫 네 박','compose','기억하고 싶은 네 박의 소리 씨앗을 만들어요.',{notes:[60,62,64],slots:4}),
 L('뒤에 네 박 더','compose','앞 네 박에 이어질 대답 네 박을 만들어요.',{notes:[60,62,64],slots:8,starter:[60,62,64,null,null,null,null,null]}),
 L('쉼이 있는 작품','compose','소리가 없는 칸을 의도적으로 골라 작품을 완성해요.',{notes:[60,62,64,67],slots:8,focus:'rest'}),
 L('길이도 내가 골라','compose','한 박·두 박 길이와 쉼을 골라 여덟 박을 만들어요.',{notes:[60,62,64],slots:8,lengthChoice:true}),
 L('내 소리 작품 초대장','stage','이번 주에 만든 작품을 골라 들려줘요.',{notes:[60,62,64,67],pattern:[60,62,64,null,64,62,60,null],useWork:true,bpm:84,review:[141,144]})]),
W('듣고 고치는 작곡가','재생 후 수정 · 한 가지 변화 · 작품 저장','자기 작품을 먼저 듣고 한 칸 또는 한 표현만 바꾼 뒤 다시 들어요.',[
 L('먼저 내 작품 듣기','compose','저장한 최근 작품을 불러와 다시 들어요.',{notes:[60,62,64,67],slots:8,loadWork:true}),
 L('한 음을 바꾸면?','compose','최근 작품의 한 음을 바꾸어 들어요.',{notes:[60,62,64,67],slots:8,loadWork:true,focus:'change'}),
 L('한 쉼을 바꾸면?','compose','같은 작품에서 한 자리의 소리와 쉼을 바꿔요.',{notes:[60,62,64,67],slots:8,loadWork:true,focus:'rest'}),
 L('표현 하나를 바꾸면?','compose','음 순서는 두고 빠르기나 크기 하나를 바꿔요.',{notes:[60,62,64,67],slots:8,loadWork:true,expression:true,tempoChoice:true,instrumentChoice:true}),
 L('새로워진 내 작품','stage','수정한 작품을 듣고 실제 악기로 옮겨 봐요.',{notes:[60,62,64,67],pattern:[60,62,64,null,64,62,60,null],useWork:true,bpm:84,review:[146,148]})]),
W('함께 준비하는 음악회','공동 시작 · 같은 박 · 역할 · 재시작','서로 맡은 소리를 정하고 같은 시작과 끝으로 연주해요. 멈췄다면 다시 시작해요.',[
 L('우리의 시작 약속','conductor','함께 시작하고 함께 멈추는 신호를 따라요.',{pattern:[1,1,1,1,0,0,0,0],bpm:84}),
 L('두 친구, 한 박자','ensemble','서로 다른 소리 역할을 같은 박 위에 올려요.',{pattern:[1,1,1,0,1,0,1,0],partner:[1,0,1,0,1,1,1,0],bpm:84}),
 L('역할을 바꿔볼까?','ensemble','서로의 리듬 역할을 바꾸어 동시에 연주해요.',{pattern:[1,0,1,0,1,1,1,0],partner:[1,1,1,0,1,0,1,0],bpm:84}),
 L('천천히 다시 시작','stage','느린 속도로 짧은 작품을 끝까지 이어 가요.',{notes:[60,62,64],pattern:[60,60,62,64,64,62,60,null],useWork:true,bpm:72}),
 L('우리 음악회 리허설','ensemble','같은 시작·쉼·끝을 함께 경험해요.',{pattern:[1,1,1,0,1,1,1,0],partner:[1,0,1,0,1,0,1,0],bpm:84,review:[151,152]})]),
W('나의 첫 음악 작품집','처음 개념 재방문 · 작품 선택 · 완주','아이가 고른 작품을 실제 악기로 들려주고 처음과 지금의 경험을 함께 이야기해요.',[
 L('처음 만난 소리와 인사','pitch','1차시와 같은 음·크기·길이 조건을 다시 만나요.',{pairs:[[60,72],[72,60],[60,72],[72,60]]}),
 L('건반 여행을 돌아봐','keyboard','검은건반 묶음과 도·레·미를 다시 찾아요.',{targets:['group2','group3','C','D','E'],octaves:2}),
 L('박자와 쉼의 약속','read','한 박·두 박·쉼의 흐름을 여덟 박으로 이어 가요.',{pattern:[1,1,2,'_',1,0,1,0],bpm:80,notation:true}),
 L('작품집에 간직할 노래','compose','다시 듣고 싶은 작품을 선택해 마지막으로 다듬어요.',{notes:[60,62,64,67],slots:8,loadWork:true,expression:true,instrumentChoice:true,tempoChoice:true,lengthChoice:true}),
 L('우리의 첫 음악회','stage','자기 작품을 인사·시작·연주·끝의 흐름으로 들려줘요.',{notes:[60,62,64,67],pattern:[60,60,62,64,64,62,60,null],useWork:true,bpm:84,review:[156,158]})])
];
const phases=[{key:'hello',name:'만나기',seconds:60,icon:'☺'},{key:'game',name:'놀기',seconds:240,icon:'♫'},{key:'transfer',name:'악기·몸',seconds:180,icon:'♩'},{key:'choice',name:'내 선택',seconds:60,icon:'★'},{key:'finish',name:'인사',seconds:60,icon:'♥'}];
const lessons=weeks.flatMap((week,wi)=>week.rows.map((row,di)=>{
 const id=wi*5+di+1;const review=[...(row.params.review||[])];if(di===4&&wi>=4)review.push(id-20); // monthly spaced revisit, exact prior lesson material
 return {id,week:wi+1,day:di+1,month:Math.floor(wi/4)+1,title:row.title,mode:row.mode,goal:row.goal,params:{...row.params},topic:week.topic,book:wi<16?'A':'B',bookConcept:week.concept,bookStatus:'개념 연계 제안 · 단원·페이지 확인 필요',transfer:week.transfer,review:[...new Set(review)].filter(n=>n>0&&n<id),prerequisite:id>1?id-1:null,firstPerformance:wi<12,duration:600,kind:di===4?'되짚고 연결':di===3?'선택하고 만들기':'탐색하고 익히기'};
}));
function lesson(id){return lessons.find(l=>l.id===Number(id));}
function phaseAt(seconds){let end=0;for(let i=0;i<phases.length;i++){end+=phases[i].seconds;if(seconds<end)return i;}return 4;}
function reviewDeck(l){return l.review.length?[...l.review.map(lesson),l].filter(Boolean):[l];}
function activityDeck(l){
 if(l.review.length)return reviewDeck(l);
 const p=l.params;let mode=null,params=null;
 const rhythmEvents=(p.pattern||[]).filter(v=>v!=='_').map(v=>({midi:v===0?null:60,beats:v===2?2:1}));
 if(l.mode==='pitch'){mode='compose';params={notes:[...new Set(p.pairs[0])].sort((a,b)=>a-b),slots:4};}
 if(l.mode==='keyboard'){mode='compose';const targetNotes={C:60,D:62,E:64,F:65,G:67,'C-low':60,'C-high':72,low:48,high:72};const notes=[...new Set(p.targets.map(t=>targetNotes[t]).filter(Number.isFinite))];params={notes:notes.length?notes:[60],slots:4};}
 if(['pulse','rest','read'].includes(l.mode)){mode='compose';params={notes:[60],slots:p.pattern.length,starter:rhythmEvents,focus:'rest',lengthChoice:p.pattern.includes(2),notation:!!p.notation};}
 if(l.mode==='echo'){mode='compose';params={notes:p.notes,slots:4,starter:p.sequences[0].slice(0,4)};}
 if(l.mode==='duration'){mode='read';params={pattern:p.targets.includes(2)?[2,'_',1,0]:[1,0,1,0],bpm:p.bpm};}
 if(l.mode==='timbre'){mode='compose';params={notes:[60],slots:4,starter:[60,60,null,60],instrumentChoice:true};}
 if(l.mode==='tempo'){mode='pulse';params={pattern:[1,1,1,1],bpm:p.tempos[0]};}
 if(l.mode==='dynamics'){mode='compose';params={notes:[60],slots:4,starter:[60,60,60,null],expression:true};}
 if(l.mode==='contour'){mode='compose';params={notes:[...new Set(p.sequences.flat())],slots:4,starter:[...p.sequences[0],null]};}
 if(l.mode==='conductor'){mode='rest';params={pattern:p.pattern,bpm:p.bpm};}
 return mode?[l,{...l,title:l.title+' · 내 소리로',mode,params,activityRole:'apply'}]:[l];
}
function nextLesson(completed){for(let i=1;i<=160;i++)if(!completed?.[i])return i;return 160;}
// Edition 8 adds experiences to existing application slots; primary lessons and reviews stay stable.
const expansionSpecs={
 singback:{name:'내 목소리 메아리',friend:'sella',icon:'♬',ids:[2,22,27,56,106,156],goal:'짧은 소리를 듣고 편안한 목소리로 흥얼거리며 답해요.',rule:'선생님이 먼저 라라 노래해 주세요. 듣고 나도 편안하게 불러 봐요!',teacher:true},
 bodybeat:{name:'몸으로 쿵짝',friend:'sami',icon:'👏',ids:[6,9,43,73,91,152],goal:'손뼉과 무릎으로 박을 느끼고 내 움직임도 만들어요.',rule:'손뼉, 무릎! 선생님을 보고 따라 하고 내 동작도 골라 봐요.',teacher:true},
 rhythmecho:{name:'리듬 메아리 북',friend:'sami',icon:'🥁',ids:[7,34,46,82,87,97],goal:'짧은 리듬의 간격을 기억하고 북으로 따라 해요.',rule:'북이 들려주는 쿵 쿵을 들어요. 불빛이 사라지면 같은 간격으로 두드려 봐요!'},
 form:{name:'다시 만난 음악 길',friend:'ilo',icon:'☀',ids:[36,68,93,101,131,133],goal:'같은 음악과 다른 음악이 나타나는 순서를 들어요.',rule:'해 노래와 달 노래를 들어요. 어떤 순서로 나왔는지 길을 골라 봐요!'},
 dialogue:{name:'주고받는 소리 인사',friend:'ilo',icon:'↔',ids:[24,41,42,113,117,118],goal:'친구의 소리를 듣고 내가 고른 소리로 대답해요.',rule:'일오가 먼저 인사해요. 세 소리를 골라 네 대답을 만들고 들어 봐요. 정답은 여러 가지야!'},
 soundstory:{name:'이야기 소리 극장',friend:'sella',icon:'☂',ids:[17,49,64,79,139,149],goal:'장면에 어울리는 소리를 고르고 느낌을 말이나 몸으로 표현해요.',rule:'그림 속 장면에 내 소리를 입혀요. 왜 골랐는지 말이나 몸으로 알려 줘요!',teacher:true}
};
const expansions={};
for(const [mode,spec] of Object.entries(expansionSpecs)){
 MODES[mode]={name:spec.name,friend:spec.friend,icon:spec.icon,added:true,teacher:!!spec.teacher,description:spec.goal};
 spec.ids.forEach((id,index)=>{
  const level=index<2?1:index<4?2:3;
  expansions[id]={...lesson(id),mode,title:spec.name+' · '+level+'단계',goal:spec.goal,activityRole:'apply',params:{level,rule:spec.rule,bpm:80,notes:level===1?[67,69]:[65,67,69],sequences:level===1?[[67,69],[69,67],[67,67]]:level===2?[[67,69,67],[69,67,65],[65,67,69]]:[[65,67,69,67],[69,67,65,67],[67,67,69,67]],rhythms:level===1?[[0,1,2],[0,1,3],[0,2,3]]:level===2?[[0,.5,1.5,3],[0,1,1.5,3],[0,.5,2,3]]:[[0,.5,1,2,3],[0,1,1.5,2,3],[0,.5,1.5,2.5,3]],forms:level===1?['AB','BA','AA']:level===2?['ABA','AAB','ABB']:['ABBA','ABAB','AABA'],body:level===1?['👏','🦵','👏','🦵']:level===2?['👏','👏','🦵','✋']:['👏','🦵','✋','👏'],scenes:level===1?['☔','🌱','🌙']:level===2?['🌬','🌊','🚂']:['🎭','🎉','🌳'],sceneNames:level===1?['비 오는 삼이팡','새싹이 쑥쑥','달빛 아래 쉼']:level===2?['살랑살랑 바람','출렁이는 바다','기차의 여행']:['내 이야기의 시작','함께하는 축제','숲에서 만난 친구'],bpmLabel:'편안한 속도로'}};
 });
}
function materialsForMode(mode){return [...lessons.filter(l=>l.mode===mode),...Object.values(expansions).filter(l=>l.mode===mode)].sort((a,b)=>a.id-b.id);}
const api={edition:8,MONTHS,MODES,weeks,lessons,expansions,materialsForMode,phases,lesson,phaseAt,reviewDeck,activityDeck,nextLesson,totalMinutes:1600,assumption:'한 달 4수업주 × 주 5차시 = 20차시. 8개월 32수업주, 첫 12주 60차시. 휴원일에는 날짜를 건너뛰고 차시 순서를 이어갑니다.'};
root.SellaCurriculum=api;
if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
