import { LAYOUT } from './config.js';

export function drawBrann(ctx, t, s){
  const im = (typeof window !== 'undefined')? (window.__assets && window.__assets.img? window.__assets.img('brann') : null) : null;
  const x = LAYOUT.brann.x, y = LAYOUT.brann.y - 70; // sit lower on bench
  ctx.save(); ctx.translate(x,y);
  if(im){ const h = 220; const w = Math.round(h * (197/220)); const sx = -165; // center at ~165
    const bob = Math.sin(t*2)*1;
    ctx.save(); ctx.translate(0,bob); ctx.drawImage(im, -Math.round(w/2), -h, w, h); ctx.restore();
    if(s.dialogue && s.dialogue.active && s.dialogue.speaker==='BRANN'){
      ctx.save(); ctx.translate(0,-h+36 + Math.sin(t*2)*2);
      ctx.fillStyle='rgba(243,230,207,0.95)'; roundRect(ctx,-36,-26,72,20,6); ctx.fill(); ctx.fillStyle='#3a2f2a'; ctx.font='12px Georgia'; ctx.textAlign='center'; ctx.fillText('...',0,-12); ctx.restore();
    }
    ctx.restore(); return; }

  // fallback drawing (bench + sitter)
  // bench
  ctx.fillStyle = '#3a2f2a'; ctx.fillRect(-50, -10, 100, 12); ctx.fillRect(-42,2,8,24); ctx.fillRect(34,2,8,24); ctx.fillRect(-50, -28, 100, 10);

  // body
  ctx.save(); ctx.translate(0,-12);
  ctx.fillStyle = '#3b2b24'; ctx.beginPath(); ctx.ellipse(0,0,18,26,0,0,Math.PI*2); ctx.fill();
  // head
  ctx.fillStyle = '#2a1f1c'; ctx.beginPath(); ctx.arc(0,-28,10,0,Math.PI*2); ctx.fill();
  // hat
  ctx.fillStyle = '#2a2320'; ctx.fillRect(-12,-38,24,6);
  // beard
  ctx.fillStyle = 'rgba(220,220,220,0.9)'; ctx.fillRect(-8,-18,16,18);
  // pipe
  ctx.fillStyle = '#523a2a'; ctx.fillRect(8,-4,10,4);
  // smoke rings
  for(let i=0;i<3;i++){
    const oy = -10 - i*8 - (t*10)%6;
    ctx.strokeStyle = `rgba(220,220,220,${0.5 - i*0.12})`; ctx.beginPath(); ctx.arc(20,oy,6 + i*3,0,Math.PI*2); ctx.stroke();
  }
  ctx.restore();

  if(s.dialogue && s.dialogue.active && s.dialogue.speaker === 'BRANN'){
    ctx.save(); ctx.translate(0,-70 + Math.sin(t*2)*2);
    ctx.fillStyle = 'rgba(243,230,207,0.95)'; roundRect(ctx,-36,-26,72,20,6); ctx.fill(); ctx.fillStyle = '#3a2f2a'; ctx.font = '12px Georgia'; ctx.textAlign='center'; ctx.fillText('...',0,-12);
    ctx.restore();
  }

  ctx.restore();
}

function roundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }

