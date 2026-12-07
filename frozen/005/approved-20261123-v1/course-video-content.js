/* Verified local films replace the six-scene preview without rewriting lesson progress. */
(function(root){
'use strict';
const T=root.SellaTheoryContent,V=root.SellaCourseVideos;if(!T||!V)return;
const legacy=T.content;
function content(id){const base=legacy(id),e=V.episodes[id];if(!e)return base;return {...base,story:e.story,storyRevision:e.revision||V.revision,visualRevision:e.revision||V.revision,scenes:e.cuts.map(c=>({speaker:c.speaker,text:c.text,kind:c.kind,ms:c.duration*1000})),duration:e.duration*1000,video:e,sceneSchemaVersion:e.cuts.length};}
root.SellaTheoryContent={...T,content,legacyContent:legacy,all:()=>root.SellaLearningCourse.lessons.map(l=>content(l.lesson))};
})(window);
