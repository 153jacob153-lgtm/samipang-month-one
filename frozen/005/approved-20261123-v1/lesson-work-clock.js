/* Work-only timers preserve remaining time while the child rests. */
(function(root){let paused=false,next=0;const tasks=new Map();const now=()=>performance.now();
function arm(t){t.started=now();t.timer=setTimeout(()=>{tasks.delete(t.id);t.fn();},t.remaining);}
const api={set(fn,ms){const t={id:++next,fn,remaining:ms,timer:null,started:now()};tasks.set(t.id,t);if(!paused)arm(t);return t.id;},clear(id){const t=tasks.get(id);if(t){clearTimeout(t.timer);tasks.delete(id);}},pause(){if(paused)return;paused=true;for(const t of tasks.values()){clearTimeout(t.timer);t.remaining=Math.max(0,t.remaining-(now()-t.started));}},resume(){if(!paused)return;paused=false;for(const t of tasks.values())arm(t);}};root.SellaWorkClock=api;
})(window);
