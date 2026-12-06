import { seeded } from './config.js';

export function drawNell(ctx, t, s){
  const im = (typeof window !== 'undefined')? (window.__assets && window.__assets.img? window.__assets.img('nell') : null) : null;
  const x = s.nell.x, y = s.nell.y;
  // adjust brann bench seating: lower brann baseline
  if(s.nell && s.nell._benchAdjust){ /* marker, noop */ }
  const facing = s.nell.facing || 1;
  ctx.save(); ctx.translate(x,y);
  ctx.scale(facing,1);
  // if image available, draw it
  if(im){ const h = 150; const w = Math.round(h * (157/360)); const sx = -Math.round(w/2); let dy = -h; // top relative to foot
    let scaleY = 1; let yoff = 0; if(s.nell.pose==='walk'){ yoff = - (Math.sin(t*12)*2); } else if(s.nell.pose==='kneel'){ scaleY = 0.82; yoff = 8; } else if(s.nell.pose==='reach'){ yoff = -4; } else { yoff = -Math.sin(t*2)*0.5; }
    ctx.save(); ctx.translate(0,yoff); ctx.scale(1,scaleY); ctx.drawImage(im, sx, -h, w, h); ctx.restore();
    // lamp glow (approx position)
    const lampX = (facing>0)? x + 28 - x : x - 28 - x; // unused but keep parity
    const gx = (facing>0)? 28: -28; const gy = -75 + yoff;
    ctx.beginPath(); ctx.fillStyle = `rgba(255,207,122,${0.22 + 0.03*Math.sin(t*3)})`; ctx.arc(gx,gy,26 + Math.sin(t*4)*2,0,Math.PI*2); ctx.fill(); ctx.restore(); return; }

  // body bobbing
  const bob = (s.nell.pose==='walk')? (Math.sin(t*12)*2) : Math.sin(t*2)*0.5;
  ctx.translate(0, -bob);

  // coat
  ctx.save();
  const grd = ctx.createLinearGradient(-18,-80,18,40); grd.addColorStop(0,'#1e2a2c'); grd.addColorStop(1,'#2c3a3a');
  ctx.fillStyle = grd; ctx.beginPath(); ctx.moveTo(-22,0); ctx.lineTo(22,0); ctx.lineTo(14,60); ctx.lineTo(-14,60); ctx.closePath(); ctx.fill();
  // torn hem
  ctx.beginPath(); ctx.moveTo(-14,60); ctx.lineTo(-8,56); ctx.lineTo(0,62); ctx.lineTo(8,56); ctx.lineTo(14,60); ctx.fill();
  ctx.restore();

  // belt
  ctx.fillStyle = '#2b1b18'; ctx.fillRect(-10,10,20,6);

  // head and hair bun
  ctx.save(); ctx.fillStyle = '#2a1f1c'; ctx.beginPath(); ctx.ellipse(0,-40,12,14,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = '#4a3a33'; ctx.beginPath(); ctx.ellipse(0,-50,6,4,0,0,Math.PI*2); ctx.fill();
  // face warm highlight
  ctx.fillStyle = 'rgba(255,220,180,0.28)'; ctx.beginPath(); ctx.ellipse(4,-42,4,6, -0.3,0,Math.PI*2); ctx.fill();
  ctx.restore();

  // legs
  ctx.save(); ctx.fillStyle = '#1b1614';
  if(s.nell.pose==='walk'){
    const swing = Math.sin(t*12);
    ctx.save(); ctx.translate(-6,38); ctx.rotate(swing*0.25); ctx.fillRect(-6,0,12,22); ctx.restore();
    ctx.save(); ctx.translate(6,38); ctx.rotate(-swing*0.25); ctx.fillRect(-6,0,12,22); ctx.restore();
  } else if(s.nell.pose==='kneel'){
    ctx.save(); ctx.translate(-6,42); ctx.fillRect(-6,0,12,10); ctx.restore(); ctx.save(); ctx.translate(6,42); ctx.fillRect(-6,0,12,22); ctx.restore();
  } else {
    ctx.fillRect(-6,32,12,28);
  }
  ctx.restore();

  // scarf
  ctx.save(); ctx.fillStyle = '#b6543f'; ctx.translate(0,-28);
  const sway = Math.sin(t*8) * ((s.nell.pose==='walk')? 10:4);
  ctx.beginPath(); ctx.ellipse(-6 + sway*0.2, -2 + sway*0.03, 8,4, -0.3,0,Math.PI*2); ctx.fill();
  // tails
  ctx.beginPath(); ctx.moveTo(6,0); ctx.quadraticCurveTo(20 + sway, -6 + sway*0.2, 30 + sway, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-6,2); ctx.quadraticCurveTo(-28 + sway*0.2, 10 + sway*0.4, -38 + sway*0.4, 18); ctx.fill();
  ctx.restore();

  // lamp in right hand
  ctx.save(); ctx.translate(10,-18); ctx.fillStyle = '#7a5b3a'; ctx.beginPath(); ctx.ellipse(0,0,6,8,0,0,Math.PI*2); ctx.fill();
  // glow
  ctx.beginPath(); ctx.fillStyle = `rgba(255,207,122,${0.18 + 0.02*Math.sin(t*4)})`; ctx.arc(0,0,22 + Math.sin(t*3)*2,0,Math.PI*2); ctx.fill();
  ctx.restore();

  ctx.restore();
}

export function drawGull(ctx, x, y, t, flying){
  // render as simple V-shape silhouette when flying
  if(flying){
    ctx.save(); ctx.strokeStyle = 'rgba(40,30,26,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x-10,y); ctx.quadraticCurveTo(x,y-8,x+10,y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+6,y+6); ctx.quadraticCurveTo(x+16,y-2,x+26,y+6); ctx.stroke(); ctx.restore();
    return;
  }
  ctx.save(); ctx.translate(x,y);
  // body
  ctx.fillStyle = '#e8e8ea'; ctx.beginPath(); ctx.ellipse(0,0,10,6,0,0,Math.PI*2); ctx.fill();
  // wing
  ctx.fillStyle = '#6b6b6b'; ctx.beginPath(); ctx.ellipse(-2,0,8,4, -0.6,0,Math.PI*2); ctx.fill();
  // beak
  ctx.fillStyle = '#ffb04d'; ctx.beginPath(); ctx.moveTo(10,0); ctx.lineTo(14,2); ctx.lineTo(10,4); ctx.fill();
  // head nod
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-6,-2,2,2,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
