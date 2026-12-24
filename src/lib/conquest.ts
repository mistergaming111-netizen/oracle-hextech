import { CHAMPIONS } from '../data/champions';
import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { L } from './i18n';
import { gainEssence } from './profile';
import { todayKey } from './random';
import { get, set } from './store';
import type { Region } from '../data/types';

export type Land = Exclude<Region, 'Runeterra'>;
const LINKS: [Land, Land][] = [
  ['Freljord', 'Demacia'], ['Freljord', 'Noxus'], ['Freljord', 'Ionia'], ['Demacia', 'Noxus'], ['Demacia', 'Bandle'], ['Noxus', 'Piltover'], ['Noxus', 'Ionia'],
  ['Piltover', 'Zaun'], ['Zaun', 'Shurima'], ['Shurima', 'Targon'], ['Shurima', 'Ixtal'], ['Shurima', 'Le Néant'], ['Ixtal', 'Le Néant'], ['Ixtal', 'Bilgewater'],
  ['Targon', 'Bandle'], ['Ionia', 'Bilgewater'], ['Bilgewater', 'Îles Obscures'], ['Le Néant', 'Îles Obscures'],
];
/** Champion qui défend la région, et bonus permanent une fois qu'elle est libérée. */
export const LORD: Record<Land, { id: string; gift: string }> = {
  Demacia: { id: 'Garen', gift: L('Arène : ton équipe a 8 % de vie en plus.', 'Arena: your team has 8% more health.') },
  Noxus: { id: 'Swain', gift: L('Arène : ton équipe frappe 8 % plus fort.', 'Arena: your team hits 8% harder.') },
  Freljord: { id: 'Lissandra', gift: L('Les missions de la Fonderie rapportent 20 % de plus.', 'Foundry missions earn 20% more.') },
  Ionia: { id: 'Irelia', gift: L('Chaque victoire en ligue rapporte 4 points de plus.', 'Every ranked win earns 4 more points.') },
  Piltover: { id: 'Caitlyn', gift: L('Les cristaux mûrissent 15 % plus vite.', 'Crystals ripen 15% faster.') },
  Zaun: { id: 'Singed', gift: L('Une fournée pure sur trois, au lieu d’une sur cinq.', 'One pure batch in three instead of one in five.') },
  Targon: { id: 'Pantheon', gift: L('Deux fois plus de cartes légendaires dans les paquets.', 'Twice as many legendary cards in packs.') },
  Shurima: { id: 'Azir', gift: L('Les contrats du jour rapportent 25 % de plus.', 'Daily contracts pay 25% more.') },
  Ixtal: { id: 'Qiyana', gift: L('Fusionner des cartes coûte 25 % de moins.', 'Merging cards costs 25% less.') },
  'Le Néant': { id: 'Belveth', gift: L('Une défaite en ligue coûte 5 points de moins.', 'A ranked loss costs 5 fewer points.') },
  Bilgewater: { id: 'Gangplank', gift: L('Les paquets de cartes coûtent 20 % de moins.', 'Card packs cost 20% less.') },
  'Îles Obscures': { id: 'Viego', gift: L('Ta série de victoires survit à une défaite par jour.', 'Your win streak survives one loss a day.') },
  Bandle: { id: 'Teemo', gift: L('Un deuxième tour de roue gratuit chaque jour.', 'A second free wheel spin every day.') },
};
export const ALL_LANDS = Object.keys(LORD) as Land[];
export const near = (r: Land) => LINKS.flatMap(([a, b]) => (a === r ? [b] : b === r ? [a] : []));
/** Trois épreuves, puis le gardien. */
export const STAGES = 3;
interface State { won: Partial<Record<Land, string>>; step: Partial<Record<Land, number>> }
export const lands = () => get<State>('lands', { won: {}, step: {} });
export const isFree = (r: Land) => !!lands().won[r];
export const freed = () => Object.keys(lands().won).length;
export const stepOf = (r: Land) => lands().step[r] ?? 0;
export const reachable = (r: Land) => !isFree(r) && (freed() === 0 || near(r).some(isFree));
export const people = (r: Land) => CHAMPIONS.filter((c) => c.regions.includes(r));
export function passStage(r: Land) {
  const s = lands();
  set('lands', { ...s, step: { ...s.step, [r]: Math.min(STAGES, stepOf(r) + 1) } });
  gainEssence(30);
}
export function liberate(r: Land) {
  const s = lands();
  if (s.won[r]) return;
  set('lands', { ...s, won: { ...s.won, [r]: todayKey() } });
  gainEssence(250);
  giveBonusChest();
  unlock('land_1');
  if (freed() >= 6) unlock('land_6');
  if (freed() >= ALL_LANDS.length) unlock('land_all');
}
