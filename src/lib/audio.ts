/** Sons synthétisés en Web Audio — aucun fichier externe. */
let ctx: AudioContext | null = null;
let muted = typeof localStorage !== 'undefined' && localStorage.getItem('hx:muted') === '1';
const listeners = new Set<(m: boolean) => void>();

function ac(): AudioContext | null {
  if (muted) return null;
  try {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new Ctor();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.08, slideTo?: number) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  click() {
    tone(1250, 0, 0.06, 'triangle', 0.04, 900);
  },
  hover() {
    tone(2200, 0, 0.03, 'sine', 0.015);
  },
  tile(verdict: 'exact' | 'partial' | 'wrong') {
    if (verdict === 'exact') tone(880, 0, 0.18, 'triangle', 0.07, 1320);
    else if (verdict === 'partial') tone(620, 0, 0.16, 'triangle', 0.055, 700);
    else tone(220, 0, 0.16, 'sawtooth', 0.03, 160);
  },
  wrong() {
    tone(196, 0, 0.22, 'sawtooth', 0.04, 110);
  },
  correct() {
    tone(660, 0, 0.12, 'triangle', 0.07);
    tone(990, 0.08, 0.18, 'triangle', 0.07);
  },
  victory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.5, 'triangle', 0.07));
    tone(1567.98, 0.5, 0.9, 'sine', 0.05);
    tone(130.81, 0, 1.2, 'sine', 0.06);
  },
  tick() {
    tone(1800, 0, 0.04, 'square', 0.015);
  },
  defeat() {
    [392, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.4, 'sawtooth', 0.035));
  },
};

export function isMuted() {
  return muted;
}

export function setMuted(m: boolean) {
  muted = m;
  localStorage.setItem('hx:muted', m ? '1' : '0');
  listeners.forEach((l) => l(m));
}

export function onMuteChange(l: (m: boolean) => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
