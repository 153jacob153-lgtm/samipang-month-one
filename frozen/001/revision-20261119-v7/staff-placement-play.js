/* Reusable lesson4 placement activity; caller owns narration and progression. */
window.StaffPlacementPlay=({host,target,onAnswer=()=>{}})=>{
 const positions=window.PilotStaffData;
 if(!['line','space'].includes(target))throw Error('Unknown staff target');
 let enabled=false,complete=false,alive=true;
 host.innerHTML='<div class="staff-placement" aria-label="음표 머리 놓기"><div class="staff-touch-board"><div class="staff-board-art"></div><div class="staff-positions"></div></div><div class="staff-preview" hidden></div><p role="status"></p></div>';
 const preview=host.querySelector('.staff-preview'),status=host.querySelector('[role=status]');
 host.querySelector('.staff-board-art').innerHTML=positions[0].svg.replace('<svg ', '<svg preserveAspectRatio="none" ').replace(/<ellipse[^>]*\/>/g,'').replace(/<text[^>]*>[^<]*<\/text>/g,'');
 const buttons=positions.map(item=>{
  const b=host.ownerDocument.createElement('button');b.textContent='';b.className='staff-touch-target';b.style.left=(item.pos%2?70:35)+'%';b.style.top=((194-item.pos*17)/245*100)+'%';b.setAttribute('aria-label',`아래에서 ${item.pos+1}번째 자리`);b.disabled=true;
  b.onclick=()=>{if(!alive||!enabled||complete)return;preview.hidden=false;preview.innerHTML=item.svg;preview.setAttribute('aria-label','놓은 음표 머리 확대 보기');buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const correct=item.answer===target;status.textContent=correct?'이 자리에 놓았어요!':'머리 가운데로 줄이 지나가는지 살펴봐요.';if(correct){host.querySelector('.staff-touch-board').hidden=true;complete=true;buttons.forEach(x=>x.disabled=true)}onAnswer({pos:item.pos,answer:item.answer,correct})};host.querySelector('.staff-positions').append(b);return b;
 });
 return {setEnabled(value){enabled=!!value;buttons.forEach(b=>b.disabled=!enabled||complete||!alive)},destroy(){alive=false;buttons.forEach(b=>{b.disabled=true;b.onclick=null})}};
};
