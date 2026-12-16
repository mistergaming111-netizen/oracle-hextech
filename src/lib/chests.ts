import { L } from './i18n';
import { BORDERS, TITLES, grant, ownedSet, type Cosmetic } from './profile';
import { todayKey } from './random';
import { addBonusPoints } from './storage';
import { unlock } from './achievements';
import { bonusChests, setBonusChests } from './bonus';

export { bonusChests, giveBonusChest } from './bonus';

const LAST_KEY = 'hx:chest:last';

export type ChestReward = { kind: 'essence'; amount: number; label: string } | { kind: 'cosmetic'; item: Cosmetic; label: string };

export function freeChestAvailable(): boolean {
  return localStorage.getItem(LAST_KEY) !== todayKey();
}

export function chestsAvailable(): number {
  return (freeChestAvailable() ? 1 : 0) + bonusChests();
}

/** Ouvre un coffre : quotidien d'abord, sinon un bonus. Renvoie null s'il n'y en a aucun. */
export function openChest(): ChestReward | null {
  if (freeChestAvailable()) localStorage.setItem(LAST_KEY, todayKey());
  else if (bonusChests() > 0) setBonusChests(bonusChests() - 1);
  else return null;
  unlock('chest_first');
  window.dispatchEvent(new Event('hx:chests'));

  const owned = ownedSet();
  const locked = [...BORDERS, ...TITLES].filter((c) => c.price > 0 && c.price <= 2600 && !owned.has(c.id));
  const roll = Math.random();
  if (roll < 0.25 && locked.length) {
    const item = locked[Math.floor(Math.random() * locked.length)];
    grant(item.id);
    return { kind: 'cosmetic', item, label: item.kind === 'border' ? L('Nouvelle bordure', 'New border') : L('Nouveau titre', 'New title') };
  }
  const amount = roll > 0.94 ? 750 : [80, 120, 150, 200, 260, 320][Math.floor(Math.random() * 6)];
  addBonusPoints(amount);
  return { kind: 'essence', amount, label: amount >= 750 ? L('Jackpot hextech !', 'Hextech jackpot!') : L('Essence bleue', 'Blue essence') };
}
