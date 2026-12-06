export const VIEW = { width: 1280, height: 560 };

export const PALETTE = {
  skyDeep: '#1b2440',
  duskPurple: '#6b4a6b',
  sunsetOrange: '#f0a35e',
  sea: '#2c4a5e',
  lighthouseCream: '#f3e6cf',
  rust: '#a34a3a',
  silhouette: '#2a1f1c',
  lampWarm: '#ffcf7a',
  panel: '#231815',
  ink: '#0b0a08',
  cream: '#f3e6cf',
  gold: '#ffdf9a'
};

export const LAYOUT = {
  horizonY: 300,
  shoreY: 450,
  lighthouse: { x: 920, baseY: 470, topY: 60 },
  door: { x: 920, y: 415 },
  boat: { x: 360, y: 500 },
  nest: { x: 1120, y: 505 },
  brann: { x: 170, y: 525 },
  nellStart: { x: 560, y: 530 },
  bench: { x: 170, y: 525 }
};

export function clamp(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); }

// deterministic seeded pseudo-random using sine hashing
export function seeded(i){
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
