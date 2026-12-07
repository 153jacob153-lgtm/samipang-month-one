(function(root){
'use strict';
// Captions and device narration share one script; old recordings are not used here.
root.SellaPitchGuide={
 rule:{text:'소리가 올라갔으면 위로! 내려갔으면 아래로! 알맞은 버튼을 눌러 봐.',captionMs:6500,maxMs:18000},
 watch:{text:'잘 봐! 삼이가 소리를 들려줄게. 귀도 쫑긋!',captionMs:2600,maxMs:10000},
 question:{text:'위로일까? 아래로일까? 알맞은 버튼을 눌러 봐!' ,captionMs:3000,maxMs:10000},
 retry:{text:'괜찮아! 삼이랑 다시 들어보자. 귀를 쫑긋!',captionMs:2300,maxMs:10000},
 complete:{text:'우와! 별 세 개를 모았어! 정말 잘했어!',captionMs:2400,maxMs:10000},
 success:{text:'맞았어! 정말 잘 들었네! 삼이랑 한 번 더 해 볼까?',captionMs:2400,maxMs:10000}
};
})(window);
