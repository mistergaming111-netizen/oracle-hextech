/** Nappe d'ambiance Hextech générée en Web Audio : accords lents filtrés + carillons cristallins. */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timers: number[] = [];
let playing = false;
const listeners = new Set<(on: boolean) => void>();

const CHORDS = [
  [146.83, 220.0, 261.63, 329.63], // Ré m9
  [116.54, 174.61, 233.08, 293.66], // Si♭ maj7
  [130.81, 196.0, 246.94, 329.63], // Do add9
  [110.0, 164.81, 220.0, 261.63], // La m
];
const BELLS = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51];

function pad(freqs: number[], t: number, dur: number) {
  if (!ctx || !master) return;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(500, t);
  filter.frequency.linearRampToValueAtTime(1300, t + dur / 2);
  filter.frequency.linearRampToValueAtTime(500, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.11, t + 2.5);
  g.gain.setValueAtTime(0.11, t + dur - 2.5);
  g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
  filter.connect(g).connect(master);
  freqs.forEach((f) => {
    [-6, 6].forEach((detune) => {
      const o = ctx!.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = detune;
      const og = ctx!.createGain();
      og.gain.value = 0.05;
      o.connect(og).connect(filter);
      o.start(t);
      o.stop(t + dur + 0.6);
    });
  });
}

function bell(t: number) {
  if (!ctx || !master) return;
  const f = BELLS[Math.floor(Math.random() * BELLS.length)];
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.value = f;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
  const delay = ctx.createDelay();
  delay.delayTime.value = 0.38;
  const fb = ctx.createGain();
  fb.gain.value = 0.35;
  o.connect(g);
  g.connect(master);
  g.connect(delay);
  delay.connect(fb).connect(delay);
  delay.connect(master);
  o.start(t);
  o.stop(t + 3);
}

function schedule() {
  if (!ctx) return;
  let i = 0;
  const DUR = 9;
  const loop = () => {
    if (!playing || !ctx) return;
    pad(CHORDS[i % CHORDS.length], ctx.currentTime + 0.05, DUR);
    for (let k = 0; k < 3; k++) if (Math.random() < 0.75) bell(ctx.currentTime + 1 + Math.random() * (DUR - 2));
    i++;
    timers.push(window.setTimeout(loop, (DUR - 1.5) * 1000));
  };
  loop();
}

export function startMusic() {
  if (playing) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
    }
    void ctx.resume();
    master!.gain.cancelScheduledValues(ctx.currentTime);
    master!.gain.setValueAtTime(0.55, ctx.currentTime);
    playing = true;
    localStorage.setItem('hx:music', '1');
    schedule();
    listeners.forEach((l) => l(true));
  } catch {
    /* audio indisponible */
  }
}

export function stopMusic() {
  playing = false;
  localStorage.setItem('hx:music', '0');
  timers.forEach((t) => window.clearTimeout(t));
  timers = [];
  if (ctx && master) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
  listeners.forEach((l) => l(false));
}

export function isMusicOn() {
  return playing;
}

export function musicWanted() {
  return localStorage.getItem('hx:music') === '1';
}

export function onMusicChange(l: (on: boolean) => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
