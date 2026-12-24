import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { givePacks } from './cards';
import { isFree } from './conquest';
import { addOre } from './foundry';
import { L } from './i18n';
import { gainEssence } from './profile';
import { todayKey } from './random';
import { get, set } from './store';

/** Huit parts de même taille à l'écran, mais pas de même probabilité : elle est affichée sous la roue. */
export const SLICES: { name: string; short: string; w: number; give: () => void }[] = [
  { name: L('60 essence', '60 essence'), short: '60', w: 24, give: () => gainEssence(60) },
  { name: L('Un paquet de cartes', 'A card pack'), short: L('Paquet', 'Pack'), w: 14, give: () => givePacks(1) },
  { name: L('120 essence', '120 essence'), short: '120', w: 20, give: () => gainEssence(120) },
  { name: L('2 cristaux azur', '2 azure crystals'), short: L('Cristal', 'Crystal'), w: 14, give: () => addOre('blue', 2) },
  { name: L('1 500 essence, le gros lot', '1,500 essence, the jackpot'), short: '1500', w: 2, give: () => (gainEssence(1500), unlock('wheel_jackpot')) },
  { name: L('90 essence', '90 essence'), short: '90', w: 14, give: () => gainEssence(90) },
  { name: L('Un coffre Hextech', 'A Hextech chest'), short: L('Coffre', 'Chest'), w: 6, give: () => giveBonusChest() },
  { name: L('250 essence', '250 essence'), short: '250', w: 6, give: () => gainEssence(250) },
];
const state = () => { const s = get('wheel', { day: '', n: 0 }); return s.day === todayKey() ? s : { day: todayKey(), n: 0 }; };
export const spinsLeft = () => Math.max(0, 1 + Number(isFree('Bandle')) - state().n);
export function spin(): number | null {
  if (!spinsLeft()) return null;
  set('wheel', { day: todayKey(), n: state().n + 1 });
  let x = Math.random() * SLICES.reduce((n, s) => n + s.w, 0);
  const i = SLICES.findIndex((s) => (x -= s.w) < 0);
  return i < 0 ? 0 : i;
}
