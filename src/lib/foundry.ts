import { useEffect, useState } from 'react';
import { CHAMPION_BY_ID } from '../data/champions';
import type { Position, Region } from '../data/types';
import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { isFree } from './conquest';
import { L } from './i18n';
import { gainEssence, grant, onProfileChange, spendEssence } from './profile';
import { hashString, mulberry32, shuffle, todayKey } from './random';
import type { ModeKey, ResultInput } from './storage';

/* Tout ce qui rapporte de l'essence en dehors des parties : cuves, missions, contrats, passe, cadeau, maîtrise. */

const read = <T,>(key: string, def: T): T => {
  try {
    return { ...def, ...(JSON.parse(localStorage.getItem(key) ?? '{}') as Partial<T>) };
  } catch {
    return def;
  }
};
const listeners = new Set<() => void>();
const write = (key: string, v: unknown) => {
  localStorage.setItem(key, JSON.stringify(v));
  listeners.forEach((l) => l());
};
/** Re-rendu quand quelque chose change, et chaque seconde si demandé (comptes à rebours). */
export function useFoundry(tick = false) {
  const [, set] = useState(0);
  useEffect(() => {
    const on = () => set((n) => n + 1);
    listeners.add(on);
    const off = onProfileChange(on);
    const t = tick ? window.setInterval(on, 1000) : 0;
    return () => {
      listeners.delete(on);
      off();
      window.clearInterval(t);
    };
  }, [tick]);
}
export function fmtLeft(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h) return `${h} h ${String(m).padStart(2, '0')}`;
  return m ? `${m} min ${String(s % 60).padStart(2, '0')}` : `${s} s`;
}

/* ---------- Cuves à cristaux ---------- */

export interface Ore {
  id: string;
  name: string;
  minutes: number;
  price: number;
  gives: number;
  color: string;
  dark: string;
}
export const ORES: Ore[] = [
  { id: 'raw', name: L('Éclat brut', 'Raw shard'), minutes: 10, price: 18, gives: 48, color: '#7fe6ff', dark: '#1d6f96' },
  { id: 'blue', name: L('Cristal azur', 'Azure crystal'), minutes: 60, price: 48, gives: 138, color: '#2fd6c3', dark: '#0a6a74' },
  { id: 'amber', name: L('Cristal ambré', 'Amber crystal'), minutes: 240, price: 120, gives: 350, color: '#ffc457', dark: '#a0620d' },
  { id: 'violet', name: L('Cristal arcanique', 'Arcane crystal'), minutes: 480, price: 200, gives: 600, color: '#b78bff', dark: '#5a2fb0' },
  { id: 'star', name: L('Cœur d’étoile', 'Star core'), minutes: 1200, price: 380, gives: 1180, color: '#ff8fb8', dark: '#a42a6a' },
];
export const oreById = (id: string) => ORES.find((s) => s.id === id)!;
export interface Vat {
  ore: string;
  /** moment où le cristal est mûr */
  ready: number;
  tuned: boolean;
}
interface Vats {
  vats: (Vat | null)[];
  bag: Record<string, number>;
  done: number;
}
const VATS = 'hx:vats';
export const MAX_VATS = 8;
export const vats = () => read<Vats>(VATS, { vats: [null, null, null], bag: { raw: 3 }, done: 0 });
export const vatPrice = () => [450, 900, 1700, 2900, 4500][vats().vats.length - 3] ?? 0;
export function addOre(id: string, n = 1) {
  const g = vats();
  write(VATS, { ...g, bag: { ...g.bag, [id]: (g.bag[id] ?? 0) + n } });
}
export function buyVat(): boolean {
  const g = vats();
  if (g.vats.length >= MAX_VATS || !spendEssence(vatPrice())) return false;
  write(VATS, { ...g, vats: [...g.vats, null] });
  return true;
}
/** Lance une cuve avec un cristal du stock, ou l'achète si le stock est vide. */
export function fill(i: number, id: string): boolean {
  const g = vats();
  if (g.vats[i]) return false;
  const inBag = g.bag[id] ?? 0;
  if (!inBag && !spendEssence(oreById(id).price)) return false;
  const next = [...g.vats];
  next[i] = { ore: id, ready: Date.now() + oreById(id).minutes * 60_000 * (isFree('Piltover') ? 0.85 : 1), tuned: false };
  write(VATS, { ...g, vats: next, bag: { ...g.bag, [id]: Math.max(0, inBag - 1) } });
  return true;
}
/** Régler la pression fait gagner un quart du temps restant, une fois par fournée. */
export function tune(i: number) {
  const g = vats();
  const p = g.vats[i];
  if (!p || p.tuned) return;
  const next = [...g.vats];
  next[i] = { ...p, tuned: true, ready: Math.round(p.ready - Math.max(0, p.ready - Date.now()) * 0.25) };
  write(VATS, { ...g, vats: next });
}
export function empty(i: number): number {
  const g = vats();
  const p = g.vats[i];
  if (!p || p.ready > Date.now()) return 0;
  const next = [...g.vats];
  next[i] = null;
  const done = g.done + 1;
  write(VATS, { ...g, vats: next, done });
  // Une fournée sur cinq est exceptionnellement pure.
  const n = Math.round(oreById(p.ore).gives * (Math.random() < (isFree('Zaun') ? 0.34 : 0.2) ? 1.5 : 1));
  gainEssence(n);
  unlock('forge_first');
  if (done >= 50) unlock('forge_50');
  return n;
}
export const vatsReady = () => vats().vats.filter((p) => p && p.ready <= Date.now()).length;

/* ---------- Missions ---------- */

export interface Mission {
  id: string;
  name: string;
  region: Region;
  role: Position;
}
export const MISSIONS: Mission[] = [
  { id: 'walls', name: L('Patrouille sur les remparts', 'Rampart patrol'), region: 'Demacia', role: 'Top' },
  { id: 'arena', name: L('Tournoi des fosses', 'Pit tournament'), region: 'Noxus', role: 'Top' },
  { id: 'temple', name: L('Le temple aux mille marches', 'Temple of a thousand steps'), region: 'Ionia', role: 'Mid' },
  { id: 'heist', name: L('Livraison sans questions', 'No-questions delivery'), region: 'Zaun', role: 'ADC' },
  { id: 'pass', name: L('Le col des avalanches', 'Avalanche pass'), region: 'Freljord', role: 'Jungle' },
  { id: 'tomb', name: L('Le tombeau qui chante', 'The singing tomb'), region: 'Shurima', role: 'Mid' },
  { id: 'reef', name: L('Chasse au large', 'Deep-sea hunt'), region: 'Bilgewater', role: 'ADC' },
  { id: 'fog', name: L('Lanternes dans la brume', 'Lanterns in the mist'), region: 'Îles Obscures', role: 'Support' },
];
export const MISSION_HOURS = [1, 4, 8];
const MISSION_BASE: Record<number, number> = { 1: 70, 4: 225, 8: 400 };
export interface Running {
  id: string;
  team: string[];
  hours: number;
  back: number;
}
const MISSION = 'hx:mission';
export const mission = (): Running | null => read<{ now: Running | null }>(MISSION, { now: null }).now;
/** Affinité d'un champion : 1 pour la région, 1 pour le poste. */
export const affinity = (champ: string, id: string) => {
  const c = CHAMPION_BY_ID[champ];
  const m = MISSIONS.find((x) => x.id === id)!;
  return c ? Number(c.regions.includes(m.region)) + Number(c.positions.includes(m.role)) : 0;
};
export const missionGain = (team: string[], id: string, hours: number) => Math.round(MISSION_BASE[hours] * (0.4 + team.length * 0.2) * (1 + team.reduce((n, c) => n + affinity(c, id), 0) * 0.15) * (isFree('Freljord') ? 1.2 : 1));
export function sendMission(id: string, team: string[], hours: number) {
  write(MISSION, { now: { id, team, hours, back: Date.now() + hours * 3_600_000 } });
}
export interface Loot {
  essence: number;
  ore: Ore | null;
  chest: boolean;
}
export function endMission(): Loot | null {
  const t = mission();
  if (!t || t.back > Date.now()) return null;
  write(MISSION, { now: null });
  const essence = missionGain(t.team, t.id, t.hours);
  const ore = Math.random() < 0.6 ? ORES[Math.min(ORES.length - 1, Math.floor(Math.random() * (1 + t.hours / 2)))] : null;
  const chest = Math.random() < t.hours * 0.045;
  gainEssence(essence);
  if (ore) addOre(ore.id);
  if (chest) giveBonusChest();
  unlock('mission_first');
  return { essence, ore, chest };
}

/* ---------- Contrats du jour ---------- */

interface ContractDef {
  id: string;
  text: string;
  goal: number;
  reward: number;
  gain: (r: ResultInput) => number;
}
const played = (...m: ModeKey[]) => (r: ResultInput) => (m.includes(r.mode) ? 1 : 0);
const won = (...m: ModeKey[]) => (r: ResultInput) => (r.won && m.includes(r.mode) ? 1 : 0);
const foundIn = (r: ResultInput) => (r.won && r.championId ? 1 : 0) + (r.foundIds?.length ?? 0);
const CONTRACTS: ContractDef[] = [
  { id: 'win3', text: L('Gagne 3 parties', 'Win 3 games'), goal: 3, reward: 110, gain: (r) => (r.won ? 1 : 0) },
  { id: 'daily3', text: L('Termine 3 défis du jour', 'Finish 3 daily challenges'), goal: 3, reward: 130, gain: (r) => (r.daily ? 1 : 0) },
  { id: 'found5', text: L('Trouve 5 champions, dans n’importe quel mode', 'Find 5 champions in any mode'), goal: 5, reward: 120, gain: foundIn },
  { id: 'eye', text: L('Gagne 2 fois en Splash, Silhouette ou Pixel', 'Win twice in Splash, Silhouette or Pixel'), goal: 2, reward: 120, gain: won('splash', 'silhouette', 'pixel') },
  { id: 'smith', text: L('Joue 2 fois en Recette, Juste prix ou Objets', 'Play Recipe, Price Check or Items twice'), goal: 2, reward: 100, gain: played('recipe', 'price', 'item') },
  { id: 'quick', text: L('Gagne en 3 essais ou moins', 'Win in 3 guesses or fewer'), goal: 1, reward: 140, gain: (r) => (r.won && (r.attempts ?? 99) <= 3 ? 1 : 0) },
  { id: 'grid', text: L('Remplis 7 cases de la Grille', 'Fill 7 cells of the Grid'), goal: 1, reward: 150, gain: (r) => (r.mode === 'grid' && (r.value ?? 0) >= 7 ? 1 : 0) },
  { id: 'lore', text: L('Obtiens 7 sur 10 au quiz Lore', 'Score 7 out of 10 in the Lore quiz'), goal: 1, reward: 120, gain: (r) => (r.mode === 'lore' && (r.value ?? 0) >= 7 ? 1 : 0) },
  { id: 'rush', text: L('Nomme 8 champions en Survie', 'Name 8 champions in Survival'), goal: 8, reward: 130, gain: (r) => (r.mode === 'rush' ? (r.foundIds?.length ?? 0) : 0) },
  { id: 'classic', text: L('Gagne une partie de Classique', 'Win a Classic game'), goal: 1, reward: 110, gain: won('classic') },
  { id: 'quiz', text: L('Joue 2 fois à L’intrus ou Qui ment ?', 'Play Odd One Out or Spot the Lie twice'), goal: 2, reward: 100, gain: played('odd', 'liar') },
  { id: 'runes', text: L('Déchiffre un nom en Runes', 'Decipher a name in Runes'), goal: 1, reward: 120, gain: won('runes') },
];
interface ContractState {
  progress: number[];
  claimed: boolean[];
}
const cKey = () => `hx:contracts:${todayKey()}`;
const contractDefs = () => shuffle(CONTRACTS, mulberry32(hashString(`contrats-${todayKey()}`))).slice(0, 3);
const contractState = () => read<ContractState>(cKey(), { progress: [0, 0, 0], claimed: [false, false, false] });
export const contracts = () => {
  const s = contractState();
  return contractDefs().map((q, i) => ({ ...q, reward: Math.round(q.reward * (isFree('Shurima') ? 1.25 : 1)), done: Math.min(q.goal, s.progress[i]), claimed: s.claimed[i] }));
};
/** Récompense d'un contrat. Les trois réunis offrent un coffre. */
export function claimContract(i: number): boolean {
  const q = contracts()[i];
  if (!q || q.claimed || q.done < q.goal) return false;
  const s = contractState();
  const claimed = s.claimed.map((c, k) => c || k === i);
  write(cKey(), { ...s, claimed });
  gainEssence(q.reward);
  if (claimed.every(Boolean)) {
    giveBonusChest();
    unlock('contracts_all');
  }
  return true;
}
export const contractsReady = () => contracts().filter((q) => !q.claimed && q.done >= q.goal).length;

/* ---------- Passe du mois ---------- */

export type Prize = { kind: 'essence'; n: number } | { kind: 'ore'; id: string; n: number } | { kind: 'chest' } | { kind: 'boost' } | { kind: 'border' };
export const PASS_STEP = 300;
export const PASS: Prize[] = [
  { kind: 'essence', n: 80 }, { kind: 'ore', id: 'raw', n: 2 }, { kind: 'essence', n: 100 }, { kind: 'chest' }, { kind: 'ore', id: 'blue', n: 2 },
  { kind: 'essence', n: 140 }, { kind: 'boost' }, { kind: 'essence', n: 160 }, { kind: 'ore', id: 'amber', n: 1 }, { kind: 'chest' },
  { kind: 'essence', n: 200 }, { kind: 'ore', id: 'amber', n: 2 }, { kind: 'essence', n: 240 }, { kind: 'chest' }, { kind: 'boost' },
  { kind: 'essence', n: 300 }, { kind: 'ore', id: 'violet', n: 2 }, { kind: 'chest' }, { kind: 'ore', id: 'star', n: 1 }, { kind: 'border' },
];
const pKey = () => `hx:pass:${todayKey().slice(0, 7)}`;
export const pass = () => {
  const p = read(pKey(), { points: 0, taken: 0 });
  return { ...p, tier: Math.min(PASS.length, Math.floor(p.points / PASS_STEP)) };
};
/** Encaisse le palier suivant, dans l'ordre. */
export function claimPass(): Prize | null {
  const p = pass();
  if (p.taken >= p.tier) return null;
  const prize = PASS[p.taken];
  write(pKey(), { points: p.points, taken: p.taken + 1 });
  if (prize.kind === 'essence') gainEssence(prize.n);
  else if (prize.kind === 'ore') addOre(prize.id, prize.n);
  else if (prize.kind === 'chest') giveBonusChest();
  else if (prize.kind === 'boost') startBoost(12);
  else {
    grant('border:season');
    unlock('pass_full');
  }
  return prize;
}
export const passReady = () => pass().tier - pass().taken;

/* ---------- Maîtrise des champions ---------- */

const MASTERY = 'hx:mastery';
const STEPS = [1, 3, 6, 10, 15, 25, 40];
export const mastery = () => read<Record<string, number>>(MASTERY, {});
export const masteryLevel = (n: number) => STEPS.filter((s) => n >= s).length;
export const nextStep = (n: number) => STEPS.find((s) => s > n) ?? null;
function trackMastery(ids: string[]) {
  if (!ids.length) return;
  const m = mastery();
  let bonus = 0;
  for (const id of ids) {
    const before = masteryLevel(m[id] ?? 0);
    m[id] = (m[id] ?? 0) + 1;
    const after = masteryLevel(m[id]);
    if (after > before && after > 1) bonus += after * 25;
    if (after >= 5) unlock('mastery_5');
    if (after >= 7) unlock('mastery_7');
  }
  write(MASTERY, m);
  if (bonus) gainEssence(bonus);
}

/* ---------- Bonus temporaire ---------- */

const BOOST = 'hx:boost';
export const boostLeft = () => Math.max(0, Number(localStorage.getItem(BOOST) ?? 0) - Date.now());
export function startBoost(hours: number) {
  localStorage.setItem(BOOST, String(Date.now() + boostLeft() + hours * 3_600_000));
  listeners.forEach((l) => l());
}

/* ---------- Cadeau du jour ---------- */

export const GIFTS: { label: string; give: () => void; kind: 'essence' | 'ore' | 'chest' }[] = [
  { kind: 'essence', label: '75', give: () => gainEssence(75) },
  { kind: 'ore', label: L('2 azur', '2 azure'), give: () => addOre('blue', 2) },
  { kind: 'essence', label: '150', give: () => gainEssence(150) },
  { kind: 'chest', label: L('Coffre', 'Chest'), give: () => giveBonusChest() },
  { kind: 'essence', label: '240', give: () => gainEssence(240) },
  { kind: 'ore', label: L('2 ambre', '2 amber'), give: () => addOre('amber', 2) },
  { kind: 'chest', label: L('Coffre et surcharge', 'Chest and overcharge'), give: () => (giveBonusChest(), startBoost(24)) },
];
const GIFT = 'hx:gift';
/** Sept cadeaux, un par jour de visite. Sauter un jour ne fait rien perdre. */
export const gift = () => {
  const g = read(GIFT, { day: 0, last: '' });
  return { next: g.day % 7, ready: g.last !== todayKey(), total: g.day };
};
export function takeGift(): boolean {
  const g = gift();
  if (!g.ready) return false;
  GIFTS[g.next].give();
  write(GIFT, { day: g.total + 1, last: todayKey() });
  if (g.total + 1 >= 7) unlock('gift_7');
  return true;
}

/* ---------- Jeux d'adresse payés en essence ---------- */

export type Gig = 'cs' | 'smite';
const RUNS = 3;
const gKey = (g: Gig) => `hx:gig:${g}:${todayKey()}`;
const done = (g: Gig) => Number(localStorage.getItem(gKey(g)) ?? 0) || 0;
export const gigRunsLeft = (g: Gig) => Math.max(0, RUNS - done(g));
export const gigBest = (g: Gig) => Number(localStorage.getItem(`hx:gig:${g}:best`) ?? 0) || 0;
/** Les trois premières parties du jour paient plein tarif, les suivantes un quart. */
export function endGig(g: Gig, score: number, essence: number): number {
  const n = Math.round(essence * (gigRunsLeft(g) ? 1 : 0.25));
  localStorage.setItem(gKey(g), String(done(g) + 1));
  localStorage.setItem(`hx:gig:${g}:best`, String(Math.max(gigBest(g), score)));
  gainEssence(n);
  return n;
}

/* ---------- Suivi d'une partie terminée ---------- */

export function trackGame(r: ResultInput) {
  const s = contractState();
  const progress = contractDefs().map((q, i) => s.progress[i] + q.gain(r));
  if (progress.some((p, i) => p !== s.progress[i])) write(cKey(), { ...s, progress });
  const pts = Math.max(0, Math.round(r.points));
  if (pts) {
    const p = pass();
    write(pKey(), { points: p.points + pts, taken: p.taken });
    if (boostLeft()) gainEssence(pts);
  }
  trackMastery([...(r.won && r.championId ? [r.championId] : []), ...(r.foundIds ?? [])]);
}
/** Ce qui attend le joueur à la Fonderie. */
export const foundryNews = () => Number(gift().ready) + vatsReady() + contractsReady() + passReady() + Number(!!mission() && mission()!.back <= Date.now());
