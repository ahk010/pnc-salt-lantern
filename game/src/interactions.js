import { state, hasItem, addItem, removeItem } from './state.js';
import { say } from './dialogue.js';
import { renderInventory as renderInv, ITEMS } from './inventory.js';

export function interact(h){
  if(!h) return;
  const id = h.id;
  if(id==='door'){
    if(state.flags.doorOiled && hasItem('key')){ openDoor(); return; }
    if(state.flags.doorOiled && !hasItem('key')){ say('NELL', "The hinges are oiled, but the lock still wants the brass key. That gull took it."); return; }
    say('NELL', h.look);
  } else if(id==='boat'){
    if(!state.flags.boatSearched){ state.flags.boatSearched = true; addItem('oil'); renderInv(state); say('NELL', "An oil can — still half full. And a gull's feather. The little thief has been busy."); }
    else say('NELL', "The old tub leaks worse than Brann's knees.");
  } else if(id==='nest'){
    if(!state.flags.nestSearched){ state.flags.nestSearched = true; state.flags.gullFled = true; addItem('key'); renderInv(state); say('NELL', "My brass key! That gull has been hoarding it since Tuesday."); }
    else say('NELL', "Only feathers and broken shells now.");
  } else if(id==='brann'){
    talkToBrann();
  } else if(id==='lamp'){
    if(state.flags.lampLit) say('NELL', "The light holds steady. Brann was right about you.");
    else if(state.flags.lampWick) say('NELL', "The new wick is in. Now for a spark.");
    else say('NELL', "The wick's burnt to a crisp. I need a new one.");
  } else if(id==='stairs'){
    say('NELL', "The iron steps ring like a bell. Brann says the wind talks back up here.");
  } else if(id==='window'){
    say('NELL', "The storm is close. Every wave looks like a white horse.");
  } else {
    say('NELL', h.look || "I see nothing.");
  }
}

export function talkToBrann(){
  state.flags.talked = (state.flags.talked||0) + 1;
  if(state.flags.lampLit){ say('BRANN', "The light's alive again. Harrow's Reach will sleep easy tonight."); say('BRANN', "Go on home, girl. I'll keep the first watch."); return; }
  if(hasItem('key')){ say('BRANN', "My brass key! That gull's had it since Tuesday. Keep it safe."); return; }
  if(state.flags.doorOiled && !hasItem('key')){ say('BRANN', "You've oiled the door, but the lock still wants my brass key. Check the gull's nest."); return; }
  if(state.flags.boatSearched && !hasItem('oil')){ say('BRANN', "The oil can's in the boat, is it? Good. Don't let that gull near it."); return; }
  if(state.flags.talked === 1){ say('BRANN', "Three nights the lamp's been dark, Nell. The storm won't wait for us."); return; }
  say('BRANN', "The lamp won't light itself, girl. Find the oil and my key.");
}

export function useItemOn(itemId, h){
  if(!h) return;
  const id = h.id;
  if(id==='door'){
    if(itemId==='oil'){
      if(!state.flags.doorOiled){ state.flags.doorOiled=true; removeItem('oil'); renderInv(state); say('NELL', "A drop on each hinge... there. The door should open now."); }
      else say('NELL', "The hinges are already swimming in oil.");
    } else if(itemId==='key'){
      if(state.flags.doorOiled) openDoor(); else say('NELL', "The lock won't budge. The hinges need oil first.");
    } else { say('NELL', "That won't help with the door."); }
  } else if(id==='lamp'){
    if(itemId==='wick'){
      if(!state.flags.lampWick){ state.flags.lampWick=true; removeItem('wick'); renderInv(state); say('NELL', "The new wick is in. Now it needs a spark."); } else say('NELL', "The wick is already in.");
    } else if(itemId==='tinderbox'){
      if(state.flags.lampWick && !state.flags.lampLit){ state.flags.lampLit=true; say('NELL', "A spark... the wick catches! The light is alive!"); setTimeout(()=>{ say('BRANN', "The light's alive again. Harrow's Reach will sleep easy tonight."); },1800); }
      else if(!state.flags.lampWick){ say('NELL', "There's no wick in the lamp. A spark would just die."); }
      else say('NELL', "It's already burning.");
    } else {
      say('NELL', "The lens is dry, but oil won't light it.");
    }
  } else if(id==='boat' || id==='nest'){
    say('NELL', "That belongs in the lamp room, not out here.");
  } else if(id==='brann'){
    say('BRANN', "That's not for an old man's pipe.");
  } else {
    say('NELL', "That doesn't work here.");
  }
}

function openDoor(){ state.flags.doorOpen=true; say('NELL', "Oil on the hinges, key in the lock... it's turning!"); setTimeout(()=>{ state.scene='lamp'; state.nell.x=640; state.nell.y=535; state.nell.pose='idle'; state.nell.walkTarget=null; say('NELL', "The lamp room. Cold as a tomb."); },1500); }
