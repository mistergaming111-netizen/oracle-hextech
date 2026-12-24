import { audioCtx, busNode, noiseBuffer, puff } from './mixer';

/** Machinerie de fond : un noyau qui ronronne, des grésillements et quelques soupapes. */
const KEY = 'hx:hum';
let gain: GainNode | null = null;
let timer = 0;
let on = false;

export const humWanted = () => localStorage.getItem(KEY) === '1';

function build(c: AudioContext) {
  gain = c.createGain();
  gain.gain.value = 0;
  gain.connect(busNode('hum'));
  for (const [f, g] of [[49, 0.12], [98.6, 0.05], [147.2, 0.02]]) {
    const o = c.createOscillator();
    const og = c.createGain();
    o.frequency.value = f;
    og.gain.value = g;
    o.connect(og).connect(gain);
    o.start();
  }
  // Battement lent du noyau
  const lfo = c.createOscillator();
  const depth = c.createGain();
  lfo.frequency.value = 0.18;
  depth.gain.value = 0.25;
  lfo.connect(depth).connect(gain.gain);
  lfo.start();
  const air = c.createBufferSource();
  air.buffer = noiseBuffer(c);
  air.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 320;
  const ag = c.createGain();
  ag.gain.value = 0.05;
  air.connect(f).connect(ag).connect(gain);
  air.start();
}
export function startHum() {
  localStorage.setItem(KEY, '1');
  const c = audioCtx();
  if (!c || on) return;
  if (!gain) build(c);
  on = true;
  gain!.gain.setTargetAtTime(0.75, c.currentTime, 0.8);
  const spark = () => {
    const t = c.currentTime;
    if (Math.random() < 0.55) for (let i = 0; i < 3; i++) puff('hum', t + Math.random() * 0.2, 0.03, 0.05, 5200, 3000, 3);
    else puff('hum', t, 0.8, 0.05, 1800, 4200, 0.7);
    timer = window.setTimeout(spark, 3500 + Math.random() * 7000);
  };
  timer = window.setTimeout(spark, 2500);
}
export function stopHum() {
  localStorage.setItem(KEY, '0');
  on = false;
  window.clearTimeout(timer);
  const c = audioCtx();
  if (c && gain) gain.gain.setTargetAtTime(0, c.currentTime, 0.4);
}
