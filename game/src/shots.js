import { state, resetState } from './state.js';
import { setDialogue, completeDialogue } from './dialogue.js';
import { renderInventory } from './inventory.js';
import { hotspotsFor } from './hotspots.js';

function setInventory(list){ state.inventory = list.slice(); }

export function applyShot(){ const params = new URLSearchParams(location.search); const shot = params.get('shot'); if(!shot) return; resetState();
  if(shot==='cover'){
    state.flags.talked = 1; setInventory(['tinderbox','wick']); state.nell.x=560; state.nell.y=535; state.nell.pose='idle'; setDialogue('BRANN', "Three nights the lamp's been dark, Nell. The storm won't wait for us."); state.hover = hotspotsFor('harbor').find(h=>h.id==='boat');
  } else if(shot==='boat'){
    state.flags.boatSearched = true; setInventory(['tinderbox','wick','oil']); state.nell.x=485; state.nell.y=535; state.nell.pose='kneel'; setDialogue('NELL', "An oil can — still half full. And a gull's feather. The little thief has been busy."); state.hover = hotspotsFor('harbor').find(h=>h.id==='nest');
  } else if(shot==='door'){
    state.flags.doorOiled = true; state.flags.nestSearched = true; setInventory(['tinderbox','wick','key','oil']); state.nell.x=855; state.nell.y=535; state.nell.pose='reach'; setDialogue('NELL', "Oil on the hinges, key in the lock... it's turning!"); state.hover = hotspotsFor('harbor').find(h=>h.id==='door');
  } else if(shot==='lit'){
    state.scene='lamp'; state.flags.lampWick=true; state.flags.lampLit=true; setInventory(['tinderbox','wick','key']); state.nell.x=640; state.nell.y=535; state.nell.pose='idle'; setDialogue('BRANN', "The light's alive again. Harrow's Reach will sleep easy tonight."); state.hover = hotspotsFor('lamp').find(h=>h.id==='lamp');
  }
  completeDialogue(); renderInventory(state);
}
