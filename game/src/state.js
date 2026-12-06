export const state = {
  scene: 'harbor',
  time: 0,
  inventory: ['tinderbox','wick'],
  flags: {
    talked: 0,
    boatSearched: false,
    nestSearched: false,
    doorOiled: false,
    doorOpen: false,
    lampWick: false,
    lampLit: false,
    gullFled: false
  },
  hover: null,
  held: null,
  mouse: { x: 0, y: 0 },
  nell: { x: 560, y: 530, pose: 'idle', walkTarget: null },
  dialogue: { speaker: '', text: '', shown: 0, active: false }
};

export function resetState(){
  state.scene = 'harbor';
  state.time = 0;
  state.inventory.length = 0;
  state.inventory.push('tinderbox','wick');
  Object.assign(state.flags, {
    talked: 0,
    boatSearched: false,
    nestSearched: false,
    doorOiled: false,
    doorOpen: false,
    lampWick: false,
    lampLit: false,
    gullFled: false
  });
  state.hover = null;
  state.held = null;
  state.mouse.x = 0; state.mouse.y = 0;
  state.nell.x = 560; state.nell.y = 530; state.nell.pose = 'idle'; state.nell.walkTarget = null;
  state.dialogue.speaker = '';
  state.dialogue.text = '';
  state.dialogue.shown = 0;
  state.dialogue.active = false;
}

export function hasItem(id){
  return state.inventory.indexOf(id) !== -1;
}

export function addItem(id){
  if(hasItem(id)) return false;
  state.inventory.push(id);
  return true;
}

export function removeItem(id){
  const i = state.inventory.indexOf(id);
  if(i === -1) return false;
  state.inventory.splice(i,1);
  return true;
}
