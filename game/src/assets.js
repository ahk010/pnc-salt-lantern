const ASSETS = {
  harbor: '../assets/harbor.jpg',
  lamp: '../assets/lamp.jpg',
  nell: '../assets/nell.png',
  brann: '../assets/brann.png'
};

const cache = {};
const status = {};

export function loadAssets(){
  Object.keys(ASSETS).forEach(k=>{
    const img = new Image(); img.src = ASSETS[k]; status[k] = false;
    img.onload = ()=>{ cache[k]=img; status[k]=true; };
    img.onerror = (e)=>{ console.warn('Asset failed to load:', ASSETS[k]); status[k]=false; };
  });
}

export function img(name){ return cache[name] || null; }
export function assetsReady(){ return Object.keys(ASSETS).every(k=>status[k]); }
