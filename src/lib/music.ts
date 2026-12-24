import { useEffect, useState } from 'react';
import { L } from './i18n';
import { audioCtx, busNode, noiseBuffer } from './mixer';

/** Quatre morceaux originaux, générés en direct : nappes, arpèges, basse et percussions de métal. */
export type TrackId = 'archives' | 'zaun' | 'freljord' | 'noxus';
interface Track {
  id: TrackId;
  name: string;
  note: string;
  bpm: number;
  /** accords en numéros MIDI, une mesure de 8 croches chacun */
  chords: number[][];
  pad: number;
  /** filtre de la nappe : fermé, ouvert */
  tone: [number, number];
  /** indices de l'accord joués par l'arpège, par croche (null = silence) */
  arp: (number | null)[];
  arpGain: number;
  arpType: OscillatorType;
  bass: (0 | 1)[];
  kick: (0 | 1)[];
  metal: (0 | 1)[];
  /** gamme des carillons */
  bells: number[];
  bellChance: number;
}
const O: (0 | 1)[] = [0, 0, 0, 0, 0, 0, 0, 0];
const N = null;
export const TRACKS: Track[] = [
  {
    id: 'archives', name: L('Archives de cristal', 'Crystal archives'), note: L('Nappes calmes et carillons', 'Calm pads and chimes'), bpm: 58,
    chords: [[50, 57, 60, 64], [46, 53, 58, 62], [48, 55, 59, 64], [45, 52, 57, 60]], pad: 0.05, tone: [420, 1300], arp: [N, N, N, N, N, N, N, N], arpGain: 0, arpType: 'sine', bass: O, kick: O, metal: O, bells: [74, 76, 79, 81, 83, 86, 88], bellChance: 0.3,
  },
  {
    id: 'zaun', name: L('Sous-sols de Zaun', 'Zaun undercity'), note: L('Machines, basse et vapeur', 'Machines, bass and steam'), bpm: 96,
    chords: [[41, 48, 53, 56], [41, 48, 53, 56], [44, 51, 56, 60], [43, 50, 55, 58]], pad: 0.022, tone: [260, 900], arp: [0, N, 2, 1, N, 2, 3, N], arpGain: 0.03, arpType: 'square', bass: [1, 0, 0, 1, 0, 0, 1, 0], kick: [1, 0, 0, 0, 1, 0, 0, 0], metal: [0, 0, 1, 0, 0, 0, 1, 1], bells: [77, 80, 84], bellChance: 0.06,
  },
  {
    id: 'freljord', name: L('Veillée au Freljord', 'Freljord vigil'), note: L('Lent, froid, presque un chœur', 'Slow, cold, almost a choir'), bpm: 50,
    chords: [[40, 47, 55, 59], [43, 50, 55, 62], [38, 45, 54, 57], [36, 48, 52, 59]], pad: 0.062, tone: [520, 1000], arp: [0, N, 2, N, 3, N, 2, N], arpGain: 0.022, arpType: 'triangle', bass: O, kick: O, metal: O, bells: [71, 74, 78, 83], bellChance: 0.16,
  },
  {
    id: 'noxus', name: L('Marche de guerre', 'War march'), note: L('Tambours et cuivres graves', 'Drums and low brass'), bpm: 84,
    chords: [[38, 45, 50, 53], [38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 52]], pad: 0.05, tone: [240, 1500], arp: [N, N, N, N, N, N, N, N], arpGain: 0, arpType: 'sine', bass: [1, 0, 1, 1, 0, 0, 1, 0], kick: [1, 0, 0, 1, 0, 0, 1, 0], metal: [0, 0, 0, 0, 1, 0, 0, 0], bells: [74], bellChance: 0,
  },
];
const KEY = 'hx:music';
const TRACK = 'hx:music:track';
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

export const getTrack = (): TrackId => (TRACKS.some((t) => t.id === localStorage.getItem(TRACK)) ? (localStorage.getItem(TRACK) as TrackId) : 'archives');
let playing = false;
let out: GainNode | null = null;
let echo: GainNode | null = null;
let timer = 0;
let step = 0;
let at = 0;
const listeners = new Set<(on: boolean) => void>();
const emit = () => listeners.forEach((l) => l(playing));

function shot(c: AudioContext, freq: number, t: number, dur: number, gain: number, type: OscillatorType, slide?: number, wet = false) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur * 0.6);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out!);
  if (wet) g.connect(echo!);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function pad(c: AudioContext, tr: Track, chord: number[], t: number, dur: number) {
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(tr.tone[0], t);
  f.frequency.linearRampToValueAtTime(tr.tone[1], t + dur / 2);
  f.frequency.linearRampToValueAtTime(tr.tone[0], t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(tr.pad, t + dur * 0.3);
  g.gain.linearRampToValueAtTime(0.0001, t + dur * 1.2);
  f.connect(g).connect(out!);
  for (const m of chord)
    for (const d of [-6, 6]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz(m);
      o.detune.value = d;
      const q = c.createGain();
      q.gain.value = 0.5;
      o.connect(q).connect(f);
      o.start(t);
      o.stop(t + dur * 1.25);
    }
}
function hit(c: AudioContext, t: number, freq: number, dur: number, gain: number) {
  const s = c.createBufferSource();
  s.buffer = noiseBuffer(c);
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = 6;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out!);
  s.start(t, Math.random());
  s.stop(t + dur + 0.05);
}

function schedule() {
  const c = audioCtx();
  if (!playing || !c || !out) return;
  if (at < c.currentTime) at = c.currentTime + 0.08;
  const tr = TRACKS.find((t) => t.id === getTrack())!;
  const eighth = 30 / tr.bpm;
  while (at < c.currentTime + 0.5) {
    const i = step % 8;
    const chord = tr.chords[Math.floor(step / 8) % tr.chords.length];
    if (i === 0) pad(c, tr, chord, at, eighth * 8);
    const a = tr.arp[i];
    if (a !== null) shot(c, hz(chord[a] + 24), at, eighth * 2.2, tr.arpGain, tr.arpType, undefined, true);
    if (tr.bass[i]) shot(c, hz(chord[0] - 12), at, eighth * 1.4, 0.12, 'triangle');
    if (tr.kick[i]) shot(c, 110, at, 0.28, 0.24, 'sine', 40);
    if (tr.metal[i]) hit(c, at, tr.id === 'noxus' ? 900 : 4200, tr.id === 'noxus' ? 0.18 : 0.09, 0.12);
    if (Math.random() < tr.bellChance) shot(c, hz(tr.bells[Math.floor(Math.random() * tr.bells.length)]), at + Math.random() * 0.1, 2.6, 0.03, 'sine', undefined, true);
    at += eighth;
    step++;
  }
}

export function startMusic() {
  if (playing) return;
  const c = audioCtx();
  if (!c) return;
  if (!out) {
    out = c.createGain();
    out.connect(busNode('music'));
    echo = c.createGain();
    echo.gain.value = 0.4;
    const d = c.createDelay();
    d.delayTime.value = 0.39;
    const fb = c.createGain();
    fb.gain.value = 0.38;
    echo.connect(d).connect(fb).connect(d);
    d.connect(out);
  }
  out.gain.cancelScheduledValues(c.currentTime);
  out.gain.setTargetAtTime(1, c.currentTime, 0.3);
  playing = true;
  step = 0;
  at = 0;
  localStorage.setItem(KEY, '1');
  timer = window.setInterval(schedule, 120);
  schedule();
  emit();
}
export function stopMusic() {
  playing = false;
  localStorage.setItem(KEY, '0');
  window.clearInterval(timer);
  const c = audioCtx();
  if (c && out) out.gain.setTargetAtTime(0.0001, c.currentTime, 0.3);
  emit();
}
/** Change de morceau à la prochaine mesure. */
export function setTrack(id: TrackId) {
  localStorage.setItem(TRACK, id);
  step = 0;
  emit();
}
export const isMusicOn = () => playing;
export const musicWanted = () => localStorage.getItem(KEY) === '1';
export function onMusicChange(l: (on: boolean) => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
export function useMusic() {
  const [s, set] = useState({ on: playing, track: getTrack() });
  useEffect(() => onMusicChange((on) => set({ on, track: getTrack() })), []);
  return s;
}
