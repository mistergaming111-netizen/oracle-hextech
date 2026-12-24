import { L } from './i18n';
import { COSMETICS, grant, ownedSet, type Cosmetic, type CosmeticKind } from './profile';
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

  return draw(0.25);
}

/** Coffre de maître de la boutique : un cosmétique à coup sûr tant qu'il en reste. */
export const openMaster = () => draw(1);

const LABELS: Record<CosmeticKind, string> = {
  border: L('Nouvelle bordure', 'New border'), title: L('Nouveau titre', 'New title'), burst: L('Nouvel éclat de victoire', 'New victory burst'),
  trail: L('Nouvelle traînée', 'New trail'), banner: L('Nouvelle bannière', 'New banner'), theme: '',
};

function draw(chance: number): ChestReward {
  const owned = ownedSet();
  const locked = COSMETICS().filter((c) => c.price > 0 && c.price <= 3500 && !owned.has(c.id));
  if (Math.random() < chance && locked.length) {
    const item = locked[Math.floor(Math.random() * locked.length)];
    grant(item.id);
    return { kind: 'cosmetic', item, label: LABELS[item.kind] };
  }
  const amount = chance === 1 ? 1300 : Math.random() > 0.94 ? 750 : [80, 120, 150, 200, 260, 320][Math.floor(Math.random() * 6)];
  addBonusPoints(amount);
  return { kind: 'essence', amount, label: amount >= 750 ? L('Jackpot hextech !', 'Hextech jackpot!') : L('Essence bleue', 'Blue essence') };
}
