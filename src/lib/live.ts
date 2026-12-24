import { unlock } from './achievements';
import { addCards } from './cards';
import { isFree } from './conquest';
import { gainEssence } from './profile';
import { playRanked, type LpEvent } from './ranked';
import { todayKey } from './random';
import { earnTokens } from './season';
import { onResult, type ResultInput } from './storage';
import { get, set } from './store';

/* Ce qui se passe après chaque partie : ligue, série de victoires, flamme quotidienne, cartes et événement. */

export interface Aftermath { won: boolean; lp: LpEvent; combo: number; bonus: number; card: string | null }
const listeners = new Set<(a: Aftermath) => void>();
export const onAftermath = (l: (a: Aftermath) => void) => (listeners.add(l), () => void listeners.delete(l));

export const combo = () => get('combo', 0);
/** +10 % d'essence par victoire d'affilée, plafonné à +50 %. */
export const comboRate = (n: number) => Math.min(5, Math.max(0, n - 1)) * 0.1;

const dayBefore = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return todayKey(d); };
interface Days { last: string; n: number; best: number }
const days = () => get<Days>('days', { last: '', n: 0, best: 0 });
/** Jours d'affilée. Un seul jour d'oubli est pardonné : la flamme ne s'éteint qu'après deux. */
export const flame = () => (days().last >= dayBefore(2) ? days().n : 0);
export const flameToday = () => days().last === todayKey();
function burn() {
  if (flameToday()) return;
  const n = flame() + 1;
  set('days', { last: todayKey(), n, best: Math.max(n, days().best) });
  gainEssence(Math.min(100, 20 + n * 5));
  if (n >= 7) unlock('flame_7');
  if (n >= 30) unlock('flame_30');
}

export function startLive() {
  onResult((r: ResultInput) => {
    if (r.flags?.includes('archive')) return;
    burn();
    const lp = playRanked(r);
    const before = combo();
    const saved = !r.won && before > 1 && isFree('Îles Obscures') && get('combo:saved', '') !== todayKey();
    if (saved) set('combo:saved', todayKey());
    const now = r.won ? before + 1 : saved ? before : 0;
    set('combo', now);
    const bonus = r.won ? Math.round(Math.max(0, r.points) * comboRate(now)) : 0;
    if (bonus) gainEssence(bonus);
    if (now >= 5) unlock('combo_5');
    if (now >= 10) unlock('combo_10');
    const card = r.won && r.championId ? r.championId : null;
    if (card) addCards([card]);
    earnTokens((r.won ? 2 : 1) + Number(r.daily));
    listeners.forEach((l) => l({ won: r.won, lp, combo: now, bonus, card }));
  });
}
