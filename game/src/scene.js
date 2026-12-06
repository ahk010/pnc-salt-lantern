import { VIEW, PALETTE, LAYOUT, seeded } from './config.js';
import { img } from './assets.js';
import { drawGull } from './character.js';

function paintSky(ctx, t){
  const g = ctx.createLinearGradient(0,0,0,300);
  g.addColorStop(0, PALETTE.skyDeep);
  g.addColorStop(0.6, PALETTE.duskPurple);
  g.addColorStop(1, PALETTE.sunsetOrange);
  ctx.fillStyle = g;
  ctx.fillRect(0,0,VIEW.width,300);

  // warm halo
  const hx = 1010, hy = 245, hr = 220;
  const rg = ctx.createRadialGradient(hx,hy,20,hx,hy,hr);
  rg.addColorStop(0, `rgba(240,163,94,0.55)`);
  rg.addColorStop(1, `rgba(240,163,94,0)`);
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(hx,hy,hr,0,Math.PI*2); ctx.fill();

  // sun disk
  ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = 'rgba(255,210,150,0.95)'; ctx.beginPath(); ctx.arc(hx-20,hy-20,28,0,Math.PI*2); ctx.fill(); ctx.restore();

  // clouds layers
  for(let layer=0;layer<4;layer++){
    const baseY = 60 + layer*40;
    const color = layer<2 ? 'rgba(107,74,107,0.55)' : 'rgba(240,163,94,0.28)';
    ctx.save(); ctx.filter = 'blur(12px)'; ctx.globalAlpha = 0.9 - layer*0.18;
    const shift = (t*20*(layer%2?0.6:0.9)) % (VIEW.width+400) - 200;
    for(let i=0;i<6;i++){
      const cx = (i*260 + shift) - (layer*30);
      const cy = baseY + (i%2?10:-10);
      ctx.beginPath(); ctx.ellipse(cx, cy, 160 - layer*20, 40 + layer*8, Math.sin(i+layer)*0.3, 0, Math.PI*2); ctx.fillStyle = color; ctx.fill();
    }
    ctx.restore();
  }
}

function paintSea(ctx, t){
  const y0 = 300, y1 = 450;
  const g = ctx.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0, '#243b52');
  g.addColorStop(1, '#16222f');
  ctx.fillStyle = g; ctx.fillRect(0,y0,VIEW.width,y1-y0);

  // horizontal wave lines
  ctx.save(); ctx.lineWidth = 1;
  for(let i=0;i<40;i++){
    const yy = y0 + 15 + i*( (y1-y0-30)/40 ) + Math.sin(t*1.2 + i)*3;
    const len = 20 + (i%7)*10;
    ctx.beginPath(); ctx.globalAlpha = 0.06 + (i%2?0.04:0.1);
    ctx.strokeStyle = (i%2? 'rgba(240,163,94,0.12)' : 'rgba(255,255,255,0.08)');
    const x0 = (i*37)%VIEW.width;
    ctx.moveTo(x0, yy); ctx.lineTo(x0+len, yy); ctx.stroke();
  }
  ctx.restore();
}

function paintDistant(ctx){
  // left headland
  ctx.save(); ctx.fillStyle = PALETTE.silhouette; ctx.beginPath(); ctx.moveTo(0,300); ctx.lineTo(60,260); ctx.lineTo(140,280); ctx.lineTo(220,240); ctx.lineTo(340,300); ctx.lineTo(0,300); ctx.fill(); ctx.restore();
  // gulls
  ctx.save(); ctx.strokeStyle = PALETTE.cream; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(420,180); ctx.lineTo(440,170); ctx.lineTo(460,180); ctx.moveTo(500,160); ctx.lineTo(520,150); ctx.lineTo(540,160); ctx.stroke(); ctx.restore();
}

function paintLighthouse(ctx, t, s){
  const x = LAYOUT.lighthouse.x; const baseY = LAYOUT.lighthouse.baseY; const topY = LAYOUT.lighthouse.topY;
  // tower body - trapezoid
  const bottomW = 160, topW = 90;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x - bottomW/2, baseY); ctx.lineTo(x + bottomW/2, baseY); ctx.lineTo(x + topW/2, topY); ctx.lineTo(x - topW/2, topY); ctx.closePath();
  ctx.fillStyle = PALETTE.lighthouseCream; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth=2; ctx.stroke();

  // rust bands
  for(let i=0;i<5;i++){
    const by = baseY - i*60 - 30;
    ctx.fillStyle = PALETTE.rust; ctx.fillRect(x - bottomW/2, by, bottomW, 8);
  }

  // weathering dots
  for(let i=0;i<60;i++){
    const xi = x - bottomW/2 + seeded(i)*bottomW;
    const yi = topY + seeded(i+100)* (baseY-topY);
    const a = 0.08 + seeded(i+200)*0.5;
    ctx.fillStyle = `rgba(163,74,58,${a})`;
    ctx.beginPath(); ctx.ellipse(xi, yi, 1+seeded(i+400)*2, 0.6, 0, 0, Math.PI*2); ctx.fill();
  }

  // lantern room
  const lrTop = 70, lrBot = 130;
  ctx.fillStyle = '#2b2b33'; ctx.fillRect(x - 40, lrTop, 80, lrBot-lrTop);
  // frames
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; for(let i=0;i<5;i++){ ctx.fillRect(x-36 + i*16, lrTop+6, 6, lrBot-lrTop-12); }
  // railing
  ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(x, lrTop+10, 58, 0, Math.PI*2); ctx.stroke();

  // conical roof
  ctx.beginPath(); ctx.moveTo(x-50, topY+10); ctx.lineTo(x, topY-30); ctx.lineTo(x+50, topY+10); ctx.closePath(); ctx.fillStyle = PALETTE.silhouette; ctx.fill();

  // base door and steps
  ctx.fillStyle = '#3b2b24'; ctx.beginPath(); ctx.ellipse(x, baseY-55, 40, 48, 0, Math.PI, 2*Math.PI); ctx.fill();
  ctx.fillStyle = '#241a17'; ctx.fillRect(x-44, baseY-55, 88, 6);
  ctx.restore();

  // light if lit
  if(s.flags && s.flags.lampLit){
    ctx.save();
    const cx = x, cy = lrTop+20;
    const rg = ctx.createRadialGradient(cx,cy,10,cx,cy,260);
    rg.addColorStop(0, 'rgba(255,207,122,0.85)'); rg.addColorStop(0.6,'rgba(255,207,122,0.25)'); rg.addColorStop(1,'rgba(255,207,122,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx,cy,260,0,Math.PI*2); ctx.fill();

    // rotating beams
    ctx.translate(cx,cy);
    for(let b=0;b<2;b++){
      ctx.save(); ctx.rotate(t*0.6 + b*Math.PI); ctx.globalAlpha = 0.18;
      ctx.beginPath(); ctx.moveTo(-20,0); ctx.lineTo(420, -60); ctx.lineTo(420, 60); ctx.closePath();
      const g2 = ctx.createLinearGradient(0,0,420,0); g2.addColorStop(0,'rgba(255,207,122,0.8)'); g2.addColorStop(1,'rgba(255,207,122,0)'); ctx.fillStyle = g2; ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
}

function paintShore(ctx, t){
  const y0 = 450, y1 = 560;
  // sand/pebble grad
  const g = ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,'#3a3530'); g.addColorStop(1,'#17120f'); ctx.fillStyle = g; ctx.fillRect(0,y0,VIEW.width,y1-y0);

  // pebbles
  for(let i=0;i<80;i++){
    const xi = seeded(i+10)*VIEW.width;
    const yi = y0 + seeded(i+200)* (y1-y0-10);
    const rw = 6 + seeded(i+300)*18, rh = 4 + seeded(i+400)*10;
    ctx.save(); ctx.beginPath(); ctx.ellipse(xi, yi, rw, rh, seeded(i+500)*1.2, 0, Math.PI*2); ctx.fillStyle = `rgba(255,255,255,${0.02+seeded(i+600)*0.12})`; ctx.fill(); ctx.restore();
  }

  // nest rock
  const rx = LAYOUT.nest.x, ry = LAYOUT.nest.y;
  ctx.save(); ctx.fillStyle = '#2f2b28'; ctx.beginPath(); ctx.moveTo(rx,ry-30); ctx.lineTo(rx+50,ry-10); ctx.lineTo(rx+30,ry+35); ctx.lineTo(rx-30,ry+20); ctx.closePath(); ctx.fill();
  // nest
  ctx.fillStyle = '#5b4b3a'; for(let i=0;i<18;i++){ ctx.beginPath(); ctx.ellipse(rx + (seeded(i+2)-0.5)*30, ry-20 + (seeded(i+20)-0.5)*10, 18 - seeded(i+40)*10, 4, seeded(i+60)*2, 0, Math.PI*2); ctx.fill(); }
  ctx.restore();

  // bench left
  const bx = LAYOUT.brann.x, by = LAYOUT.brann.y;
  ctx.save(); ctx.fillStyle = '#3a2f2a'; ctx.fillRect(bx-40, by-12, 80, 10); ctx.fillRect(bx-30, by-2, 6, 22); ctx.fillRect(bx+24, by-2, 6, 22); ctx.restore();

  // small props: crate and rope
  ctx.save(); ctx.fillStyle = '#3b2a24'; ctx.fillRect(420, y0+20, 36, 26); ctx.strokeStyle='#2b1f1c'; ctx.beginPath(); ctx.arc(460,y0+36,20,0,Math.PI*2); ctx.stroke(); ctx.restore();
}

export function paintHarbor(ctx, t, s){
  const im = img('harbor');
  if(im){ ctx.drawImage(im,0,0,VIEW.width,VIEW.height); } else { paintSky(ctx,t); paintDistant(ctx); paintSea(ctx,t); paintLighthouse(ctx,t,s); paintShore(ctx,t); }

  // overlay subtle wave lines (always)
  for(let i=0;i<8;i++){
    const yy = 260 + i*10 + Math.sin(t*1.2 + i)*2;
    ctx.beginPath(); ctx.strokeStyle = (i%2? 'rgba(240,163,94,0.06)':'rgba(255,255,255,0.04)'); ctx.lineWidth=1; ctx.moveTo(80,yy); ctx.lineTo(VIEW.width-80,yy); ctx.stroke();
  }

  // vignette
  ctx.save(); const rg = ctx.createRadialGradient(VIEW.width/2,VIEW.height/2,80, VIEW.width/2,VIEW.height/2,700); rg.addColorStop(0,'rgba(0,0,0,0)'); rg.addColorStop(1,'rgba(10,8,12,0.28)'); ctx.fillStyle=rg; ctx.fillRect(0,0,VIEW.width,VIEW.height); ctx.restore();

  // lamp dark/bright overlay
  const lx = 931, ly = 50;
  if(!s.flags.lampLit){ ctx.save(); ctx.fillStyle='rgba(15,18,28,0.55)'; ctx.beginPath(); ctx.ellipse(lx,ly,22,26,0,0,Math.PI*2); ctx.fill(); ctx.restore(); }
  else { ctx.save(); const rg2 = ctx.createRadialGradient(lx,ly,10,lx,ly,140); rg2.addColorStop(0,'rgba(255,207,122,0.9)'); rg2.addColorStop(1,'rgba(255,207,122,0)'); ctx.fillStyle=rg2; ctx.beginPath(); ctx.arc(lx,ly,140,0,Math.PI*2); ctx.fill();
    // beams
    ctx.translate(lx,ly);
    for(let b=0;b<2;b++){ ctx.save(); ctx.rotate(t*0.5 + b*Math.PI); ctx.globalAlpha=0.14; ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(430,-80); ctx.lineTo(430,80); ctx.closePath(); const g2 = ctx.createLinearGradient(0,0,430,0); g2.addColorStop(0,'rgba(255,207,122,0.9)'); g2.addColorStop(1,'rgba(255,207,122,0)'); ctx.fillStyle=g2; ctx.fill(); ctx.restore(); }
    ctx.restore(); }

  // distant gulls
  drawGull(ctx,420,170,t,false); drawGull(ctx,480,150,t,false);
}



function paintLampInterior(ctx, t, s){
  const w = VIEW.width, h = VIEW.height;
  const im = img('lamp');
  if(im){ ctx.drawImage(im,0,0,w,h); } else { const g = ctx.createLinearGradient(0,0,0,h); g.addColorStop(0,'#2b2430'); g.addColorStop(1,'#1a1720'); ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    ctx.save(); ctx.strokeStyle = '#2b2b2b'; for(let i=0;i<12;i++){ ctx.beginPath(); const r = 80 + i*8; ctx.arc(200,200,r,Math.PI/2,Math.PI*1.5); ctx.stroke(); } ctx.restore();
    const cx = w/2, cy = 180; for(let i=0;i<6;i++){ ctx.beginPath(); ctx.fillStyle = i%2? 'rgba(200,180,150,0.06)' : 'rgba(150,170,180,0.06)'; ctx.arc(cx,cy,60 - i*6,0,Math.PI*2); ctx.fill(); }
    ctx.save(); ctx.fillStyle='#0f1720'; ctx.fillRect(w-220,60,160,220); ctx.restore(); ctx.save(); ctx.fillStyle='#261e23'; ctx.fillRect(0,h-80,w,80); ctx.restore(); }

  // vignette
  ctx.save(); const vr = ctx.createRadialGradient(w/2,h/2,100,w/2,h/2,700); vr.addColorStop(0,'rgba(0,0,0,0)'); vr.addColorStop(1,'rgba(10,8,12,0.28)'); ctx.fillStyle=vr; ctx.fillRect(0,0,w,h); ctx.restore();

  // lamp lit effects
  if(s.flags && s.flags.lampLit){ const lx=640, ly=240; const rg = ctx.createRadialGradient(lx,ly,10,lx,ly,220); rg.addColorStop(0,'rgba(255,207,122,0.9)'); rg.addColorStop(1,'rgba(255,207,122,0)'); ctx.fillStyle=rg; ctx.beginPath(); ctx.arc(lx,ly,220,0,Math.PI*2); ctx.fill(); ctx.save(); ctx.fillStyle='rgba(255,190,110,0.10)'; ctx.fillRect(0,0,w,h); ctx.restore(); }

  // lightning flash
  const period=7; const phase = (t % period); if(phase<0.15){ const alpha = 0.12 + Math.sin(phase/0.15*Math.PI)*0.08; ctx.save(); ctx.fillStyle = `rgba(220,240,255,${alpha})`; ctx.fillRect(w-220,60,160,220); ctx.restore(); }

  // dust motes
  for(let i=0;i<10;i++){ const sx = seeded(i+10)*w + Math.sin(t*0.2 + i)*6; const sy = seeded(i+50)*h*0.7 + Math.cos(t*0.15 + i)*4; ctx.fillStyle = 'rgba(220,220,220,0.08)'; ctx.beginPath(); ctx.arc(sx,sy,1.2 + seeded(i+100)*1.6,0,Math.PI*2); ctx.fill(); }
}


export function paintLampRoom(ctx, t, s){
  paintLampInterior(ctx,t,s);
}
