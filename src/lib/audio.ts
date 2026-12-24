import { audioCtx, busNode, isMuted, note, puff } from './mixer';

export { isMuted, setMuted } from './mixer';

/*
 * Palette sonore Hextech : cristal, laiton et vapeur.
 * Les cloches sont en synthèse FM (partiels inharmoniques), les impacts mêlent un sous-grave et un souffle.
 */
const now = () => (isMuted() ? null : audioCtx());

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.08, slideTo?: number, attack?: number) {
  const c = now();
  if (c) note('sfx', freq, c.currentTime + start, dur, gain, type, slideTo, attack);
}
function steam(start: number, dur: number, gain: number, from: number, to?: number, q?: number) {
  const c = now();
  if (c) puff('sfx', c.currentTime + start, dur, gain, from, to, q);
}
/** Cristal frappé : porteuse sinus modulée par un partiel inharmonique qui s'éteint plus vite qu'elle. */
function crystal(freq: number, start: number, dur: number, gain: number, ratio = 2.76, depth = 2.2) {
  const c = now();
  if (!c) return;
  const t = c.currentTime + start;
  const car = c.createOscillator();
  const mod = c.createOscillator();
  const mg = c.createGain();
  const g = c.createGain();
  car.frequency.value = freq;
  mod.frequency.value = freq * ratio;
  mg.gain.setValueAtTime(freq * depth, t);
  mg.gain.exponentialRampToValueAtTime(1, t + dur * 0.45);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  mod.connect(mg).connect(car.frequency);
  car.connect(g).connect(busNode('sfx'));
  car.start(t);
  mod.start(t);
  car.stop(t + dur + 0.05);
  mod.stop(t + dur + 0.05);
}
/** Accord de cuivres : dents de scie désaccordées derrière un filtre qui s'ouvre. */
function brass(freqs: number[], start: number, dur: number, gain: number) {
  const c = now();
  if (!c) return;
  const t = c.currentTime + start;
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.Q.value = 1.4;
  f.frequency.setValueAtTime(260, t);
  f.frequency.exponentialRampToValueAtTime(2600, t + Math.min(0.28, dur * 0.4));
  f.frequency.exponentialRampToValueAtTime(420, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.05);
  g.gain.setValueAtTime(gain, t + dur * 0.55);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  f.connect(g).connect(busNode('sfx'));
  for (const hz of freqs)
    for (const d of [-7, 7]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz;
      o.detune.value = d;
      o.connect(f);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
}
/** Choc sourd : le marteau de la forge. */
function thud(start: number, gain = 0.16) {
  tone(120, start, 0.3, 'sine', gain, 38, 0.004);
  steam(start, 0.07, gain * 0.5, 900, 220, 0.7);
}

/** Petite vibration sur téléphone, coupée avec le son. */
const buzz = (p: number | number[]) => {
  if (!isMuted() && 'vibrate' in navigator && window.matchMedia('(pointer: coarse)').matches) navigator.vibrate(p);
};

export const sfx = {
  /** Petit cliquet de laiton. */
  click() {
    steam(0, 0.025, 0.13, 3400, 2200, 3);
    tone(420, 0, 0.05, 'square', 0.026, 300, 0.002);
  },
  hover() {
    steam(0, 0.018, 0.014, 5200, 4600, 4);
  },
  tile(verdict: 'exact' | 'partial' | 'wrong') {
    if (verdict === 'exact') crystal(1174.66, 0, 0.5, 0.06);
    else if (verdict === 'partial') crystal(698.46, 0, 0.32, 0.045, 1.41, 1.6);
    else {
      tone(150, 0, 0.13, 'square', 0.025, 92);
      steam(0, 0.06, 0.03, 420, 200, 1);
    }
  },
  /** Condensateur qui lâche : grésillement puis chute. */
  wrong() {
    buzz([30, 40, 30]);
    tone(180, 0, 0.32, 'sawtooth', 0.1, 58);
    tone(191, 0, 0.26, 'square', 0.04, 61);
    steam(0, 0.05, 0.15, 1800, 500, 1);
    steam(0.07, 0.05, 0.11, 1300, 380, 1);
  },
  /** Cristal qui s'allume : charge montante, double tintement, impact grave. */
  correct() {
    buzz(18);
    tone(220, 0, 0.14, 'sawtooth', 0.02, 880);
    crystal(880, 0.09, 0.7, 0.07);
    crystal(1318.51, 0.15, 0.9, 0.055);
    tone(73.42, 0.09, 0.35, 'sine', 0.12, 55, 0.005);
  },
  /** Victoire : roulement, accord de cuivres en ré majeur et pluie de cristaux. */
  victory() {
    buzz([20, 50, 20, 50, 60]);
    thud(0, 0.14);
    thud(0.14, 0.1);
    brass([146.83, 220, 293.66], 0, 0.42, 0.035);
    brass([174.61, 261.63, 349.23], 0.32, 0.42, 0.035);
    thud(0.66, 0.2);
    brass([146.83, 220, 293.66, 369.99, 440], 0.66, 1.9, 0.032);
    [1174.66, 1479.98, 1760, 2349.32, 2959.96].forEach((f, i) => crystal(f, 0.72 + i * 0.09, 1.5, 0.03));
  },
  tick() {
    tone(2400, 0, 0.025, 'square', 0.012, 1900, 0.002);
  },
  /** Défaite : la machine s'arrête. */
  defeat() {
    brass([146.83, 174.61, 220], 0, 0.6, 0.03);
    brass([110, 130.81, 164.81], 0.45, 1.2, 0.03);
    steam(0.5, 0.9, 0.05, 2400, 300, 0.6);
  },
  /** Coup de marteau sur l'enclume. */
  forge() {
    thud(0, 0.16);
    crystal(1567.98, 0.005, 0.6, 0.04, 1.51, 1.2);
  },
  /** Fournée prête, récompense encaissée. */
  collect() {
    [1046.5, 1396.91, 1864.66].forEach((f, i) => crystal(f, i * 0.055, 0.6, 0.045));
    steam(0, 0.25, 0.04, 900, 4200, 0.8);
  },
  /** Jet de vapeur : départ d'une mission, réglage d'une cuve. */
  vent() {
    steam(0, 0.5, 0.1, 700, 5200, 0.8);
  },
  flip() {
    steam(0, 0.05, 0.05, 2600, 3800, 2);
    tone(620, 0, 0.05, 'triangle', 0.03, 780, 0.003);
  },
  /** Châtiment : éclair qui s'abat. */
  smite() {
    steam(0, 0.12, 0.22, 6000, 900, 0.6);
    tone(1400, 0, 0.22, 'sawtooth', 0.05, 90, 0.003);
    thud(0.05, 0.24);
  },
  /** Pièce d'or du dernier coup. */
  coin() {
    crystal(1975.53, 0, 0.16, 0.035, 1.5, 0.8);
    crystal(2637.02, 0.05, 0.3, 0.035, 1.5, 0.8);
  },
};
