import { state } from './state.js';

const queue = [];
let current = null;
let shownChars = 0;
let speed = 60; // chars per second

export function say(speaker, text){ queue.push({speaker, text}); if(!current) next(); }
function next(){ if(queue.length===0){ current=null; shownChars=0; updateDom(); return; } current = queue.shift(); shownChars = 0; updateDom(); }

export function setDialogue(speaker, text){ // clear queue and set current immediately
  queue.length = 0; current = { speaker, text }; shownChars = text.length; // show full immediately
  // update state.dialogue
  state.dialogue = { active: true, speaker, text };
  updateDom();
}

export function advanceDialogue(){ if(!current) { next(); return; } const full = current.text; if(shownChars < full.length){ shownChars = full.length; updateDom(); } else { next(); } }

export function completeDialogue(){ if(!current) return; shownChars = current.text.length; updateDom(); }

export function updateDialogue(dt){ if(!current) return; shownChars = Math.min(current.text.length, shownChars + dt*speed); updateDom(); }

export function dialogueActive(){ return current != null; }

function updateDom(){ const sp = document.getElementById('speaker'); const ln = document.getElementById('line'); if(current){ sp.textContent = (current.speaker||'').toUpperCase(); ln.textContent = current.text.slice(0, Math.floor(shownChars)); document.querySelector('.dialogue').classList.add('active'); } else { sp.textContent=''; ln.textContent=''; document.querySelector('.dialogue').classList.remove('active'); } }

// expose for tests
export function _peek(){ return current; }
