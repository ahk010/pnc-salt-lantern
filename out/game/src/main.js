import { VIEW } from './config.js';
import { state, resetState } from './state.js';
import { paintHarbor, paintLampRoom } from './scene.js';
import { drawNell, drawGull } from './character.js';
import { drawBrann } from './npc.js';
import { hotspotsFor, hotspotAt, drawHotspots } from './hotspots.js';
import { say, advanceDialogue, updateDialogue, dialogueActive, setDialogue } from './dialogue.js';
import { renderInventory, ITEMS } from './inventory.js';
import { loadAssets } from './assets.js';
import { applyShot } from './shots.js';
import { startAudio, playClick, playLamp, toggleMute } from './audio.js';
import { interact, useItemOn } from './interactions.js';

function fitCanvas(canvas){ const scale = Math.min(window.innerWidth / 1280, (window.innerHeight - 160) / 560); const w = Math.round(1280 * scale); const h = Math.round(560 * scale); canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }

function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }

function init(){
  const canvas = document.getElementById('stage'); const ctx = canvas.getContext('2d'); canvas.width = 1280; canvas.height = 560;
  fitCanvas(canvas); window.addEventListener('resize', ()=>fitCanvas(canvas));

  loadAssets(); window.__assets = { img: (n)=>{ try{ return (typeof img!=='undefined')? img(n):null; }catch(e){return null;} } };

  renderInventory(state);

  // audio start on first user gesture
  function bootstrapAudio(){ try{ startAudio(); window.removeEventListener('pointerdown', bootstrapAudio); window.removeEventListener('keydown', bootstrapAudio); }catch(e){} }
  window.addEventListener('pointerdown', bootstrapAudio); window.addEventListener('keydown', bootstrapAudio);

  let lastTime = performance.now(); let lastLit = !!state.flags.lampLit;

  function updateWalk(dt){ if(state.nell.walkTarget==null) return; const speed = 220; const dx = state.nell.walkTarget - state.nell.x; const dir = Math.sign(dx) || 1; state.nell.facing = dir; const step = dir * speed * dt; if(Math.abs(step) >= Math.abs(dx)){ state.nell.x = state.nell.walkTarget; state.nell.walkTarget = null; const pid = state.nell.pending; state.nell.pending = null; // arrival behavior
      if(pid){ const h = hotspotsFor(state.scene).find(z=>z.id===pid); if(h){ if(h.id==='boat' || h.id==='nest'){ state.nell.pose='kneel'; setTimeout(()=>{ interact(h); state.nell.pose='idle'; },600); } else if(h.npc){ interact(h); } else { interact(h); } }
      }
      state.nell.pose='idle';
    } else { state.nell.x += step; state.nell.pose='walk'; }
  }

  function frame(now){ const dt = Math.min(0.05, (now - lastTime)/1000); lastTime = now; state.time += dt; updateDialogue(dt); updateWalk(dt);

    // render
    ctx.clearRect(0,0,1280,560);
    if(state.scene === 'harbor') paintHarbor(ctx, state.time, state); else paintLampRoom(ctx, state.time, state);

    // gull silhouettes
    drawGull(ctx, 420 + Math.sin(state.time*0.4)*12, 170 + Math.cos(state.time*0.3)*6, state.time, true);
    drawGull(ctx, 480 + Math.sin(state.time*0.2)*8, 150 + Math.cos(state.time*0.25)*4, state.time, true);

    if(state.scene === 'harbor') drawBrann(ctx, state.time, state);
    drawNell(ctx, state.time, state);
    drawHotspots(ctx, state.time, state);

    // detect lamp lit change
    if(!lastLit && state.flags.lampLit){ try{ playLamp(); }catch(e){} }
    lastLit = !!state.flags.lampLit;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // pointer move -> hover
  window.addEventListener('mousemove', (e)=>{
    const rect = canvas.getBoundingClientRect(); const sx = canvas.width/rect.width; const sy = canvas.height/rect.height; const x = (e.clientX - rect.left)*sx; const y = (e.clientY - rect.top)*sy;
    const h = hotspotAt(state.scene, x, y); state.hover = h || null;
    const tip = document.getElementById('tooltip'); if(h){ tip.style.display='block'; tip.style.left=(e.clientX+12)+'px'; tip.style.top=(e.clientY+12)+'px'; tip.textContent = state.held? `Use ${ITEMS[state.held].name} on ${h.label}` : h.label; document.body.style.cursor = state.held? 'crosshair':'pointer'; } else { tip.style.display='none'; document.body.style.cursor = state.held? 'crosshair':'default'; }
  });

  // click handling
  canvas.addEventListener('click', (e)=>{
    playClick(); const rect = canvas.getBoundingClientRect(); const sx = canvas.width/rect.width; const x = (e.clientX - rect.left)*sx; const y = (e.clientY - rect.top)*sx; // y unused for hotspot hit
    if(dialogueActive()){ advanceDialogue(); return; }
    const h = hotspotAt(state.scene, (e.clientX - rect.left)* (canvas.width/rect.width), (e.clientY - rect.top)* (canvas.height/rect.height));
    if(h){ if(state.held && !h.npc){ useItemOn(state.held, h); return; } state.nell.walkTarget = h.walkX; state.nell.pose='walk'; state.nell.pending = h.id; }
    else { const p = { x: (e.clientX - rect.left)* (canvas.width/rect.width), y: (e.clientY - rect.top)* (canvas.height/rect.height) }; state.nell.walkTarget = clamp(p.x, 80, 1200); state.nell.pose='walk'; state.nell.pending = null; }
  });

  // keyboard
  window.addEventListener('keydown', (e)=>{
    if(e.code === 'Space'){ e.preventDefault(); if(dialogueActive()) advanceDialogue(); return; }
    if(e.key === '1' || e.key === '2' || e.key === '3'){ const list = hotspotsFor(state.scene).filter(h=>!h.npc); const idx = parseInt(e.key,10)-1; if(list[idx]){ const h = list[idx]; state.nell.walkTarget = h.walkX; state.nell.pose='walk'; state.nell.pending = h.id; } }
    if(e.key === 'Escape'){ state.held = null; renderInventory(state); }
    if(e.key === 'm' || e.key === 'M'){ try{ toggleMute(); }catch(e){} }
  });

  // initial shot / dialogue
  renderInventory(state); applyShot(); const params = new URLSearchParams(location.search); if(!params.get('shot')) say('BRANN', "Three nights the lamp's been dark, Nell. The storm won't wait for us.");

  // expose
  window.__game = { state, VIEW, say, resetState, interact, useItemOn, renderInventory, hotspotsFor, applyShot, setDialogue };
}

document.addEventListener('DOMContentLoaded', init);
