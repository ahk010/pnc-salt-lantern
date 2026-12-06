let ctx=null, master=null, gullInterval=null, muted=false;
export function startAudio(){ try{ if(ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.25; master.connect(ctx.destination);
    // wind: noise buffer
    const buf = ctx.createBuffer(1, ctx.sampleRate*2, ctx.sampleRate); const data = buf.getChannelData(0); for(let i=0;i<data.length;i++) data[i] = (Math.random()*2-1)*0.5;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type='lowpass'; fl.frequency.value = 420;
    const g = ctx.createGain(); g.gain.value = 0.05; src.connect(fl); fl.connect(g); g.connect(master); src.start();
    // gulls
    scheduleGull(); }catch(e){ console.warn('Audio unavailable',e); }}

function scheduleGull(){ if(gullInterval) clearInterval(gullInterval); function tick(){ playGull(); const delay = 6000 + Math.random()*6000; gullInterval = setTimeout(tick, delay); } tick(); }

export function playGull(){ try{ if(!ctx) return; const o1 = ctx.createOscillator(); const o2 = ctx.createOscillator(); const g = ctx.createGain(); g.gain.value = 0.001; o1.type='sine'; o2.type='sine'; o1.frequency.value = 1400; o2.frequency.value = 900; o1.connect(g); o2.connect(g); g.connect(master); const now = ctx.currentTime; g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.08, now+0.02); g.gain.exponentialRampToValueAtTime(0.001, now+0.35); o1.start(now); o2.start(now); o1.stop(now+0.36); o2.stop(now+0.36); }catch(e){} }
export function playClick(){ try{ if(!ctx) return; const o = ctx.createOscillator(); o.type='triangle'; const g = ctx.createGain(); o.connect(g); g.connect(master); o.frequency.value = 880; const now=ctx.currentTime; g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.05, now+0.005); g.gain.exponentialRampToValueAtTime(0.0001, now+0.12); o.start(now); o.stop(now+0.13); }catch(e){} }
export function playLamp(){ try{ if(!ctx) return; const freqs=[392,494,587]; const now=ctx.currentTime; const g = ctx.createGain(); g.gain.value=0.0001; g.connect(master); freqs.forEach((f)=>{ const o = ctx.createOscillator(); o.type='sine'; o.frequency.value=f; o.connect(g); o.start(now); o.stop(now+1.2); }); g.gain.linearRampToValueAtTime(0.08, now+0.25); g.gain.exponentialRampToValueAtTime(0.001, now+1.1); }catch(e){} }
export function toggleMute(){ try{ if(!master) return muted = !muted; master.gain.value = muted?0.25:0; muted = !muted; return muted; }catch(e){} }
