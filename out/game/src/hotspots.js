import { LAYOUT } from './config.js';

const harbor = [
  { id:'door', label:"The lighthouse door", look:"The hinges are rusted solid. It needs oil before that key will turn.", x:935, y:245, radius:52, walkX:860 },
  { id:'boat', label:"The old rowboat", look:"An oil can — still half full. And a gull's feather. The little thief has been busy.", x:405, y:380, radius:78, walkX:485 },
  { id:'nest', label:"The gull's nest", look:"My brass key! That gull has been hoarding it since Tuesday.", x:1225, y:135, radius:52, walkX:1120 },
  { id:'brann', label:"Old Brann", x:165, y:400, radius:80, walkX:270, npc:true }
];

const lamp = [
  { id:'lamp', label:"The great lamp", look: "The great lens is cold and dusty.", x:640, y:240, radius:90, walkX:640 },
  { id:'stairs', label:"The iron stair", look: "Rusty steps coil up into shadow.", x:225, y:260, radius:75, walkX:330 },
  { id:'window', label:"The storm window", look: "A stout pane looking out to the sea.", x:1040, y:230, radius:78, walkX:950 }
];

export function hotspotsFor(scene){ return scene==='lamp'? lamp.slice() : harbor.slice(); }

export function hotspotAt(scene,x,y){
  const list = hotspotsFor(scene);
  let found = null; let best = 1e9;
  for(const h of list){
    const dx = x - h.x, dy = y - h.y; const d = Math.sqrt(dx*dx+dy*dy);
    if(d <= h.radius && d < best){ if(found && found.npc && !h.npc) continue; found = h; best = d; }
  }
  return found;
}

export function drawHotspots(ctx,t,s){
  const list = hotspotsFor(s.scene);
  list.forEach((h,idx)=>{
    if(h.npc) return; // NPC handled separately
    const r = h.radius + Math.sin(t*2 + idx)*3;
    ctx.save();
    // faint radial glow
    const rg = ctx.createRadialGradient(h.x,h.y,0,h.x,h.y,r*1.6); rg.addColorStop(0,'rgba(255,207,122,0.18)'); rg.addColorStop(1,'rgba(255,207,122,0)'); ctx.fillStyle=rg; ctx.beginPath(); ctx.arc(h.x,h.y,r*1.6,0,Math.PI*2); ctx.fill();

    // outer dashed hand-drawn circle
    ctx.beginPath(); ctx.setLineDash([8,7]); ctx.lineWidth=3; ctx.strokeStyle='rgba(255,207,122,0.65)'; ctx.arc(h.x,h.y,r,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);

    // inner solid circle
    ctx.beginPath(); ctx.lineWidth=2; ctx.strokeStyle='rgba(255,207,122,0.35)'; ctx.arc(h.x,h.y,r*0.66,0,Math.PI*2); ctx.stroke();

    // diamond marker
    ctx.beginPath(); ctx.fillStyle='rgba(243,230,207,0.95)'; ctx.moveTo(h.x, h.y - r - 8); ctx.lineTo(h.x+10, h.y - r); ctx.lineTo(h.x, h.y - r + 10); ctx.lineTo(h.x-10, h.y - r); ctx.closePath(); ctx.fill();

    // hover label
    if(s.hover && s.hover.id === h.id){
      ctx.save(); ctx.shadowColor = 'rgba(255,207,122,0.9)'; ctx.shadowBlur = 20; ctx.strokeStyle = 'rgba(255,207,122,0.9)'; ctx.beginPath(); ctx.arc(h.x,h.y,r+6,0,Math.PI*2); ctx.stroke(); ctx.restore();

      // label plate
      const w = Math.min(320, h.label.length*12 + 60);
      ctx.fillStyle = 'rgba(42,31,28,0.9)'; roundRect(ctx, h.x - w/2, h.y - r - 54, w, 34,8); ctx.fill();
      ctx.strokeStyle = 'rgba(255,207,122,0.18)'; ctx.lineWidth=1.2; roundRect(ctx, h.x - w/2, h.y - r - 54, w, 34,8); ctx.stroke();
      ctx.fillStyle = 'rgba(243,230,207,0.98)'; ctx.font='18px Georgia'; ctx.textAlign='center'; const labelText = (s.held && window.__game && window.__game.ITEMS && window.__game.ITEMS[s.held])? `Use ${window.__game.ITEMS[s.held].name} on ${h.label}` : h.label; ctx.fillText(labelText, h.x, h.y - r - 30);
    }

    ctx.restore();
  });

  // NPC highlight
  const br = list.find(x=>x.npc);
  if(br){ if(s.hover && s.hover.id === br.id){ ctx.save(); ctx.strokeStyle='rgba(255,207,122,0.9)'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(br.x,br.y,br.radius,br.radius*0.6,0,0,Math.PI*2); ctx.stroke(); ctx.restore();
      // label
      ctx.save(); ctx.fillStyle='rgba(42,31,28,0.9)'; roundRect(ctx, br.x-90, br.y - br.radius - 46, 180,28,6); ctx.fill(); ctx.strokeStyle='rgba(255,207,122,0.14)'; ctx.stroke(); ctx.fillStyle='rgba(243,230,207,0.98)'; ctx.font='16px Georgia'; ctx.textAlign='center'; ctx.fillText('Talk to Old Brann', br.x, br.y - br.radius - 26); ctx.restore(); }
  }
}

function roundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
