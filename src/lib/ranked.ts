import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { givePacks } from './cards';
import { isFree } from './conquest';
import { L } from './i18n';
import { gainEssence } from './profile';
import { todayKey } from './random';
import type { ModeKey, ResultInput } from './storage';
import { get, set } from './store';

/*
 * Ligue : une échelle de points continue. Sept rangs de quatre divisions (100 points chacune),
 * puis trois rangs sans division. Passer un rang se joue en deux victoires sur trois.
 */
export const TIERS = [
  { name: L('Fer', 'Iron'), hi: '#a49a94', lo: '#4a4340' }, { name: 'Bronze', hi: '#d99a6c', lo: '#6b3d22' }, { name: L('Argent', 'Silver'), hi: '#dfe9f0', lo: '#66798a' }, { name: L('Or', 'Gold'), hi: '#ffe08a', lo: '#a8741a' },
  { name: L('Platine', 'Platinum'), hi: '#8ff0e0', lo: '#23776f' }, { name: L('Émeraude', 'Emerald'), hi: '#7ff2a4', lo: '#157a45' }, { name: L('Diamant', 'Diamond'), hi: '#b5cbff', lo: '#4457c4' },
  { name: L('Maître', 'Master'), hi: '#e2a6ff', lo: '#7a2bb0' }, { name: L('Grand maître', 'Grandmaster'), hi: '#ff9c8f', lo: '#a81f2c' }, { name: 'Challenger', hi: '#fff0b0', lo: '#2c8fd6' },
];
const APEX = 2800;
const FLOORS = [0, 400, 800, 1200, 1600, 2000, 2400, APEX, 3100, 3500];
export const REWARD = [100, 180, 300, 450, 650, 900, 1300, 1800, 2400, 3200];
const PLACE = [0, 150, 350, 620, 900, 1240];
export const PLACEMENTS = 5;
export interface Rank { tier: number; div: number; pts: number; name: string }
export function rankOf(lp: number): Rank {
  let tier = 0;
  while (tier < 9 && lp >= FLOORS[tier + 1]) tier++;
  const over = lp - FLOORS[tier];
  if (tier >= 7) return { tier, div: 0, pts: lp - APEX, name: TIERS[tier].name };
  const div = 4 - Math.floor(over / 100);
  return { tier, div, pts: over % 100, name: `${TIERS[tier].name} ${['', 'I', 'II', 'III', 'IV'][div]}` };
}
export interface Match { at: string; mode: ModeKey; won: boolean; d: number }
export interface League { season: string; lp: number; peak: number; placed: number; wins: number; promo: null | { w: number; l: number }; log: Match[]; gift: null | { season: string; tier: number } }
const month = () => todayKey().slice(0, 7);
const FRESH: League = { season: '', lp: 0, peak: 0, placed: 0, wins: 0, promo: null, log: [], gift: null };
/** Nouvelle saison le premier du mois : récompense du meilleur rang et départ un peu plus bas. */
export function league(): League {
  const l = { ...FRESH, ...get<Partial<League>>('league', {}) };
  if (l.season === month()) return l;
  const next: League = l.placed >= PLACEMENTS ? { ...FRESH, season: month(), lp: Math.round(l.lp * 0.65), placed: 3, wins: 2, log: l.log, gift: { season: l.season, tier: rankOf(l.peak).tier } } : { ...l, season: month() };
  localStorage.setItem('hx:league', JSON.stringify(next));
  return next;
}
export const daysLeft = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() - n.getDate() + 1; };
export function takeSeasonGift() {
  const l = league();
  if (!l.gift) return;
  set('league', { ...l, gift: null });
  gainEssence(REWARD[l.gift.tier]);
  if (l.gift.tier >= 3) giveBonusChest();
  givePacks(1 + Math.floor(l.gift.tier / 2));
}
export interface LpEvent { d: number; before: number; after: number; placing: number; promo: 'start' | 'won' | 'lost' | 'go' | null; up: boolean }
/** Compte une partie terminée en ligue. */
export function playRanked(r: ResultInput): LpEvent {
  const l = league();
  const log = (d: number) => [{ at: new Date().toISOString(), mode: r.mode, won: r.won, d }, ...l.log].slice(0, 40);
  if (l.placed < PLACEMENTS) {
    const placed = l.placed + 1;
    const wins = l.wins + Number(r.won);
    const lp = placed === PLACEMENTS ? Math.max(l.lp, PLACE[wins]) : l.lp;
    set('league', { ...l, placed, wins, lp, peak: Math.max(l.peak, lp), log: log(0) });
    if (placed === PLACEMENTS) reach(lp);
    return { d: 0, before: l.lp, after: lp, placing: placed, promo: null, up: placed === PLACEMENTS };
  }
  const { tier } = rankOf(l.lp);
  const n = r.attempts ?? 9;
  const gain = 20 + (n === 1 ? 10 : n === 2 ? 7 : n === 3 ? 4 : 0) + (r.daily ? 5 : 0) + (isFree('Ionia') ? 4 : 0);
  const loss = Math.max(3, (tier < 2 ? 9 : tier < 5 ? 13 : 16) - (isFree('Le Néant') ? 5 : 0));
  let lp = l.lp;
  let promo = l.promo;
  let what: LpEvent['promo'] = null;
  if (promo) {
    promo = { w: promo.w + Number(r.won), l: promo.l + Number(!r.won) };
    if (promo.w === 2) (lp = FLOORS[tier + 1] + 15), (promo = null), (what = 'won');
    else if (promo.l === 2) (lp = FLOORS[tier + 1] - 45), (promo = null), (what = 'lost');
    else what = 'go';
  } else if (r.won) {
    lp += gain;
    if (tier < 7 && lp >= FLOORS[tier + 1]) (lp = FLOORS[tier + 1] - 1), (promo = { w: 0, l: 0 }), (what = 'start');
  } else lp = Math.max(tier >= 7 ? APEX : FLOORS[tier], lp - loss);
  const d = lp - l.lp;
  set('league', { ...l, lp, promo, peak: Math.max(l.peak, lp), log: log(d) });
  if (lp > l.lp) reach(lp);
  return { d, before: l.lp, after: lp, placing: 0, promo: what, up: rankOf(lp).tier > tier };
}
function reach(lp: number) {
  const { tier } = rankOf(lp);
  if (tier >= 3) unlock('rank_gold');
  if (tier >= 6) unlock('rank_diamond');
  if (tier >= 9) unlock('rank_top');
}
