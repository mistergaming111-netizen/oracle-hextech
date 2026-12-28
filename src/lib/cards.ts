import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import { unlock } from './achievements';
import { isFree } from './conquest';
import { L } from './i18n';
import { spendEssence } from './profile';
import { hashString, todayKey } from './random';
import { get, set } from './store';

export type Rarity = 0 | 1 | 2;
export const RARITY = [L('Commune', 'Common'), L('Épique', 'Epic'), L('Légendaire', 'Legendary')];
const LEGENDS = new Set(['Jinx', 'Ahri', 'Yasuo', 'LeeSin', 'Lux', 'Teemo', 'Thresh', 'Ekko', 'Vi', 'MissFortune', 'Garen', 'Darius', 'Ashe', 'Zed', 'Akali', 'Ezreal', 'Kaisa', 'AurelionSol', 'Aatrox', 'Mordekaiser']);
export const rarityOf = (id: string): Rarity => (LEGENDS.has(id) ? 2 : hashString(`carte-${id}`) % 10 < 3 ? 1 : 0);
const POOL = [0, 1, 2].map((r) => CHAMPIONS.filter((c) => rarityOf(c.id) === r).map((c) => c.id));

export interface Card { n: number; s: number }
export const cards = () => get<Record<string, Card>>('cards', {});
export const cardCount = () => Object.keys(cards()).length;
/** Exemplaires et essence pour passer à l'étoile suivante (1 → 5). */
const NEED = [0, 2, 3, 5, 8];
const COST = [0, 100, 250, 600, 1200];
export const needFor = (s: number) => NEED[s] ?? 0;
export const costFor = (s: number) => Math.round((COST[s] ?? 0) * (isFree('Ixtal') ? 0.75 : 1));
export const canMerge = (id: string) => { const c = cards()[id]; return !!c && c.s < 5 && c.n > needFor(c.s); };
export const merges = () => Object.keys(cards()).filter(canMerge).length;
/** Toutes les fusions possibles d'un coup, des moins chères aux plus chères, dans la limite de l'essence disponible. */
export function mergePlan(essence: number) {
  const all = { ...cards() };
  const total = () => Object.keys(all).reduce((n, id) => { let c = all[id]; while (c.s < 5 && c.n > needFor(c.s)) { c = { n: c.n - needFor(c.s), s: c.s + 1 }; n++; } return n; }, 0);
  const possible = total();
  const ids: string[] = [];
  let cost = 0;
  let steps = 0;
  for (;;) {
    const next = Object.keys(all).filter((id) => all[id].s < 5 && all[id].n > needFor(all[id].s)).sort((a, b) => costFor(all[a].s) - costFor(all[b].s))[0];
    if (!next || cost + costFor(all[next].s) > essence) break;
    cost += costFor(all[next].s);
    all[next] = { n: all[next].n - needFor(all[next].s), s: all[next].s + 1 };
    if (!ids.includes(next)) ids.push(next);
    steps++;
  }
  return { all, ids, cost, steps, possible };
}
export function mergeAll(essence: number): string[] {
  const p = mergePlan(essence);
  if (!p.steps || !spendEssence(p.cost)) return [];
  set('cards', p.all);
  unlock('card_merge');
  if (p.ids.some((id) => p.all[id].s === 5)) unlock('card_5');
  return p.ids;
}
/** Un exemplaire est toujours gardé : seuls les doubles sont consommés. */
export function merge(id: string): boolean {
  const all = cards();
  const c = all[id];
  if (!canMerge(id) || !spendEssence(costFor(c.s))) return false;
  set('cards', { ...all, [id]: { n: c.n - needFor(c.s), s: c.s + 1 } });
  unlock('card_merge');
  if (c.s + 1 === 5) unlock('card_5');
  return true;
}
export function addCards(ids: string[]) {
  const all = { ...cards() };
  for (const id of ids) if (CHAMPION_BY_ID[id]) all[id] = { s: all[id]?.s ?? 1, n: (all[id]?.n ?? 0) + 1 };
  set('cards', all);
  const n = Object.keys(all).length;
  if (n >= 30) unlock('card_30');
  if (n >= 100) unlock('card_100');
  if (n >= CHAMPIONS.length) unlock('card_all');
}

/* Paquets */
export const PACK = 5;
const PITY = 12;
export const packPrice = () => Math.round(160 * (isFree('Bilgewater') ? 0.8 : 1));
export const freePack = () => get('pack:day', '') !== todayKey();
export const spare = () => get('packs', 0);
export const givePacks = (n: number) => set('packs', spare() + n);
export const packsReady = () => Number(freePack()) + spare();
export const legendRate = () => (isFree('Targon') ? 0.05 : 0.025);
export const pityLeft = () => PITY - get('pity', 0);
export interface Pull { id: string; r: Rarity; fresh: boolean }
/** Ouvre un paquet : celui du jour, puis la réserve, puis payant. */
export function openPack(): Pull[] | null {
  if (freePack()) set('pack:day', todayKey());
  else if (spare()) set('packs', spare() - 1);
  else if (!spendEssence(packPrice())) return null;
  const own = cards();
  const luck = get('pity', 0) + 1;
  const out: Pull[] = [];
  const pull = (r: Rarity) => {
    const id = POOL[r][Math.floor(Math.random() * POOL[r].length)];
    out.push({ id, r, fresh: !own[id] && !out.some((p) => p.id === id) });
  };
  for (let i = 0; i < PACK; i++) {
    const x = Math.random();
    pull(luck >= PITY && i === PACK - 1 && !out.some((p) => p.r === 2) ? 2 : x < legendRate() ? 2 : x < 0.24 || (i === PACK - 1 && out.every((p) => !p.r)) ? 1 : 0);
  }
  set('pity', out.some((p) => p.r === 2) ? 0 : luck);
  addCards(out.map((p) => p.id));
  out.sort((a, b) => a.r - b.r);
  return out;
}
