/* Local 2D review films. Seeking is not evidence of watching or learning mastery. */
(function(root){
'use strict';
const G=root.SellaGames,A=root.SellaAudio,V=root.SellaCourseVideos;if(!G||!V)return;
const previous=G.create,copy=x=>JSON.parse(JSON.stringify(x));
function coverageComplete(ranges,start,end){let at=start;for(const [a,b]of ranges.slice().sort((a,b)=>a[0]-b[0])){if(a>at+.12)return false;if(b>at)at=b;if(at>=end-.12)return true;}return false;}
function create(host,l,players=[{id:'review'}],callbacks={},saved=[]){
 const e=V.episodes[l.id],c=root.SellaTheoryContent.content(l.id),reviewOnly=!!l.params.comicReviewOnly,prior=saved[0]?.comic,revision=e.revision||V.revision;
 let state=prior?.lesson===l.id&&(prior.revision===revision||prior.done)?copy(prior):{lesson:l.id,revision:revision,scene:0,elapsed:0,done:false};
 state.revision=revision;state.scene=Math.max(0,Math.min(e.cuts.length-1,Number(state.scene)||0));state.elapsed=Math.min(e.cuts[state.scene].duration*1000,Math.max(0,Number(state.elapsed)||0));
 let inner=null,video=null,dry=null,releaseDry=null,alive=true,epoch=0,rows=copy(saved),untrack=null,timer=null,last=null,notified=-1,viewed=new Set(),ranges=[],pending=null;
 const $=s=>host.querySelector(s),stamp=rows=>rows.map(s=>({...s,comic:copy(state)}));
 const snapshot=()=>inner?stamp(inner.snapshot()):stamp(players.map((_,i)=>({...rows[i],successes:rows[i]?.successes||0,round:rows[i]?.round||0})));
 const persist=()=>callbacks.onDraft?.(0,snapshot()[0]);
 function phase(name,text){host.dataset.playState=name;callbacks.onPhase?.(name,text);}
 function release(){dry?.pause();releaseDry?.();releaseDry=null;untrack?.();untrack=null;clearInterval(timer);timer=null;last=null;}
 function update(){
  if(!video||!alive)return;const noBed=root.SellaMusic?.enabled===false;video.muted=!!A.muted||noBed;if(dry){dry.muted=!!A.muted||!noBed;if(Math.abs(dry.currentTime-video.currentTime)>.12)dry.currentTime=video.currentTime;}const t=video.currentTime;
  if(last!==null&&!video.paused&&!video.seeking&&t>=last&&t-last<1.2)ranges.push([last,t]);last=video.paused?null:t;
  const i=Math.max(0,e.cuts.findLastIndex(x=>t>=x.start));state.scene=i;state.elapsed=Math.max(0,(t-e.cuts[i].start)*1000);
  if(notified!==i){notified=i;callbacks.onComicScene?.(i,c.scenes[i]);phase('demo',c.scenes[i].text);}
  for(const [j,cut]of e.cuts.entries())if(!viewed.has(j)&&coverageComplete(ranges,cut.start,cut.start+cut.duration)){viewed.add(j);callbacks.onComicSceneComplete?.(j);}
  const meter=$('[data-cv-progress]');if(meter)meter.value=t/e.duration;
  const label=$('[data-cv-scene]');if(label)label.textContent=(i+1)+'/'+e.cuts.length;
 }
 function suspend(){epoch++;if(inner)return inner.suspend();if(!video)return;update();video.pause();release();const b=$('[data-cv-play]');if(b)b.textContent='▶ 이어 보기';persist();}
 async function demo(){
  if(!alive)return;if(inner)return inner.demo();if(state.done&&!reviewOnly){mountGame();return;}if(state.done){explain();return;}
  const own=++epoch;root.SellaSoloGuide?.cancel();root.SellaMusic?.setScene(null);A.stop();await A.unlock?.();if(!alive||!video||own!==epoch)return;
  release();video.muted=!!A.muted||root.SellaMusic?.enabled===false;untrack=A.trackMedia?.(video,'course-video');
  try{await video.play();if(!alive||own!==epoch)return;if(dry){dry.currentTime=video.currentTime;dry.muted=!!A.muted||root.SellaMusic?.enabled!==false;releaseDry=A.trackMedia?.(dry,'course-video');dry.play().catch(()=>{if(alive&&own===epoch)$('[data-cv-status]').textContent='시범 소리를 다시 불러오려면 멈춘 뒤 이어 보기를 눌러 주세요.';});}update();last=video.currentTime;timer=setInterval(update,80);$('[data-cv-play]').textContent='Ⅱ 잠깐 멈추기';$('[data-cv-status]').textContent='';}
  catch{if(own===epoch){release();if(alive)$('[data-cv-status]').textContent='재생 버튼을 다시 눌러 주세요.';}}
 }
 function mountGame(){
  video?.pause();release();video?.removeAttribute('src');video?.load();video=null;dry?.removeAttribute('src');dry?.load();dry=null;
  host.innerHTML='<button class="tc-replay-game" data-cv-replay>↻ 이론 만화 다시 보기</button><div data-cv-game></div>';
  const material={...l,params:{...l.params,comicIntro:false}};
  inner=previous($('[data-cv-game]'),material,players,{...callbacks,onDraft(i,d){callbacks.onDraft?.(i,{...d,comic:copy(state)});}},stamp(rows.length?rows:players.map(()=>({}))));
  $('[data-cv-replay]').onclick=explain;inner.demo();
 }
 function finish(){
  // Native played ranges include the final fraction between timer ticks.
  if(video?.played)for(let i=0;i<video.played.length;i++)ranges.push([video.played.start(i),video.played.end(i)]);
  update();state.done=true;state.elapsed=e.cuts.at(-1).duration*1000;release();persist();callbacks.onComicComplete?.();
  if(reviewOnly){$('[data-cv-play]').textContent='▶ 처음부터 다시 보기';phase('complete','만화가 끝났어요. 아래에서 의견을 남겨 주세요.');}else mountGame();
 }
 function mount(){
  host.innerHTML='<section class="cv-player"><video playsinline preload="metadata" aria-label="'+G.esc(e.story.title)+'"></video><p data-cv-status role="status"></p><div class="cv-controls"><button data-cv-play>▶ 만화 보기</button><progress data-cv-progress max="1" value="0" aria-label="만화 진행"></progress><span data-cv-scene>1/'+e.cuts.length+'</span><button data-cv-replay>↻ 다시 보기</button><button data-cv-retry hidden>다시 불러오기</button></div></section>';
  dry?.pause();dry=new Audio(e.drySrc||e.src.replace('film.mp4','demonstration.m4a'));dry.preload='auto';
  video=$('video');const media=video,current=()=>alive&&video===media;video.poster=e.poster;video.src=e.src;video.muted=!!A.muted||root.SellaMusic?.enabled===false;
  pending=e.cuts[state.scene].start+state.elapsed/1000;
  video.addEventListener('loadedmetadata',()=>{if(!current())return;if(pending!==null){video.currentTime=Math.min(pending,e.duration-.01);pending=null;}update();});
  video.addEventListener('seeking',()=>{if(current())last=null;});video.addEventListener('seeked',()=>{if(!current())return;last=video.paused?null:video.currentTime;update();});
  video.addEventListener('ended',()=>{if(current())finish();});video.addEventListener('pause',()=>{if(current()&&media.paused)release();});
  video.addEventListener('error',()=>{if(!current())return;release();$('[data-cv-status]').textContent='영상을 불러오지 못했어요. 다시 불러오기를 눌러 주세요.';$('[data-cv-retry]').hidden=false;phase('error','영상 불러오기 실패 · 완료 처리하지 않았습니다.');});
  $('[data-cv-play]').onclick=()=>video.paused?demo():suspend();$('[data-cv-replay]').onclick=explain;
  $('[data-cv-retry]').onclick=()=>{pending=e.cuts[state.scene].start+state.elapsed/1000;video.load();$('[data-cv-retry]').hidden=true;demo();};update();
 }
 function explain(){if(!alive)return;if(inner){rows=inner.snapshot();inner.destroy();inner=null;}video?.pause();release();state={lesson:l.id,revision:revision,scene:0,elapsed:0,done:false};viewed=new Set();ranges=[];notified=-1;mount();persist();demo();}
 function seek(i){if(!reviewOnly||!alive||!Number.isInteger(i)||i<0||i>=e.cuts.length)return;suspend();state.done=false;state.scene=i;state.elapsed=0;pending=e.cuts[i].start;if(video.readyState){video.currentTime=pending;pending=null;}notified=-1;callbacks.onComicScene?.(i,c.scenes[i]);}
 function hidden(){if(root.document.hidden)suspend();}
 function destroy(){if(!alive)return;suspend();alive=false;inner?.destroy();video?.removeAttribute('src');video?.load();video=null;dry?.pause();dry?.removeAttribute('src');dry?.load();dry=null;root.document.removeEventListener('visibilitychange',hidden);}
 root.document.addEventListener('visibilitychange',hidden);if(!state.done||reviewOnly){state.done=false;mount();}
 return {demo,explain,suspend,destroy,seek,snapshot,get state(){return snapshot();},get comic(){return copy(state);},get content(){return c;},get ready(){return inner?.ready||false;},get busy(){return inner?.busy||!!video&&!video.paused;},get playState(){return inner?.playState||'concept';},get round(){return inner?.round||0;}};
}
G.create=(host,l,players,callbacks,saved)=>l.params?.comicIntro&&V.episodes[l.id]?create(host,l,players,callbacks,saved):previous(host,l,players,callbacks,saved);
root.SellaCourseVideoPlayer={create,coverageComplete,revision:V.revision};
})(window);
