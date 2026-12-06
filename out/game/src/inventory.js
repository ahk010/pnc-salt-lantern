export const ITEMS = {
  tinderbox: { id:'tinderbox', name:'Tinderbox', desc:'A small iron tinderbox.' },
  wick: { id:'wick', name:'Spare wick', desc:'A length of lamp wick.' },
  key: { id:'key', name:'Brass key', desc:'A small brass key.' },
  oil: { id:'oil', name:'Oil can', desc:'A small oil can.' }
};

export function drawItemIcon(ctx,id,size){
  const s = size || 48; ctx.clearRect(0,0,s,s);
  if(id==='tinderbox'){
    ctx.fillStyle='#2b2b2b'; ctx.fillRect(6,10,36,28); ctx.fillStyle='#f0a35e'; ctx.fillRect(18,18,6,6);
  } else if(id==='wick'){
    ctx.strokeStyle='#efe6cf'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(10,24); ctx.quadraticCurveTo(24,18,38,24); ctx.stroke();
  } else if(id==='key'){
    ctx.strokeStyle='#d4b45a'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(18,24,8,0,Math.PI*2); ctx.stroke(); ctx.fillRect(24,24,12,4);
  } else if(id==='oil'){
    ctx.fillStyle='#7a6a4a'; ctx.fillRect(12,12,24,20); ctx.fillStyle='#2b2b2b'; ctx.fillRect(30,10,6,10); ctx.fillStyle='#fff1b8'; ctx.fillRect(20,18,6,6);
  }
}

export function renderInventory(s){
  window.__game = window.__game || {}; window.__game.ITEMS = ITEMS;
  const order = ['tinderbox','wick','key','oil'];
  const slots = document.getElementById('slots'); slots.innerHTML='';
  order.forEach((id)=>{
    const btn = document.createElement('button'); btn.className='slot-btn slot-empty'; btn.setAttribute('aria-label', ITEMS[id].name); btn.dataset.item=id;
    btn.style.position='relative'; btn.style.boxSizing='border-box'; btn.style.overflow='hidden'; btn.style.padding='0'; btn.style.width='70px'; btn.style.height='70px';
    if(s.inventory.indexOf(id)!==-1){ btn.classList.remove('slot-empty'); btn.classList.add('slot-filled');
      const c = document.createElement('canvas'); c.width=56; c.height=56; c.style.position='absolute'; c.style.top='4px'; c.style.left='7px'; drawItemIcon(c.getContext('2d'),id,56); c.style.width='56px'; c.style.height='56px'; btn.appendChild(c);
      const nm = document.createElement('div'); nm.className='slot-name'; nm.textContent = ITEMS[id].name; nm.style.position='absolute'; nm.style.bottom='4px'; nm.style.left='0'; nm.style.right='0'; nm.style.fontSize='12px'; btn.appendChild(nm);
    } else { btn.textContent=''; }
    btn.addEventListener('click',(e)=>{ e.stopPropagation(); // update state.held
      if(window && window.__game && window.__game.state){ const st = window.__game.state; if(st.held===id) st.held=null; else st.held=id; renderInventory(st); }
    });
    slots.appendChild(btn);
  });
}

let selected = null;
export function selectItem(id){ if(selected===id) { selected=null; hideHeld(); } else { selected=id; showHeld(id); } updateCursor(); renderSelection(); }

function selectBtn(id){ if(selected===id) { selected=null; hideHeld(); } else { selected=id; showHeld(id); } updateCursor(); renderSelection(); }

function renderSelection(){ const slots = document.querySelectorAll('#slots .slot-btn'); slots.forEach((btn)=>{ if(btn.dataset.item===selected){ btn.classList.add('slot-selected'); } else btn.classList.remove('slot-selected'); }); }

function showHeld(id){ const el = document.getElementById('held'); if(!id){ el.style.display='none'; return; } el.style.display='block'; el.textContent = ITEMS[id].name; }
function hideHeld(){ const el = document.getElementById('held'); el.style.display='none'; }

function updateCursor(){ document.body.style.cursor = selected? 'crosshair':'default'; }

export function useItemOn(id,target){ // placeholder
  const tip = document.getElementById('tooltip'); tip.style.display='block'; tip.textContent = "That doesn't work here."; setTimeout(()=>{ tip.style.display='none'; },1200);
}
