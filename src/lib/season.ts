import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { givePacks } from './cards';
import { L } from './i18n';
import { gainEssence, grant } from './profile';
import { get, set } from './store';

export type SeasonId = 'winter' | 'spring' | 'summer' | 'fright';
export interface Season { id: SeasonId; name: string; token: string; tokens: string; from: [number, number]; to: [number, number]; text: string }
/** Bornes [mois, jour] comprises. L'hiver enjambe le nouvel an. */
export const SEASONS: Season[] = [
  { id: 'winter', name: L('Veillée des poros', 'Poro Vigil'), token: L('biscuit', 'biscuit'), tokens: L('biscuits', 'biscuits'), from: [12, 5], to: [1, 8], text: L('Le Freljord descend sur la Faille : joue pour nourrir les poros.', 'The Freljord comes to the Rift: play to feed the poros.') },
  { id: 'spring', name: L('Fête des fleurs', 'Blossom Festival'), token: L('pétale', 'petal'), tokens: L('pétales', 'petals'), from: [3, 20], to: [4, 25], text: L('Ionia est en fleurs : ramasse les pétales porte-bonheur.', 'Ionia is in bloom: gather the lucky petals.') },
  { id: 'summer', name: L('Marée d’été', 'Summer Tide'), token: L('coquillage', 'shell'), tokens: L('coquillages', 'shells'), from: [7, 1], to: [8, 31], text: L('Bilgewater ferme ses tavernes et sort les bouées.', 'Bilgewater closes its taverns and brings out the floats.') },
  { id: 'fright', name: L('Nuit du Harrowing', 'Harrowing Night'), token: L('citrouille', 'pumpkin'), tokens: L('citrouilles', 'pumpkins'), from: [10, 15], to: [11, 3], text: L('La Brume Noire recouvre les côtes : récolte avant l’aube.', 'The Black Mist covers the coast: harvest before dawn.') },
];
export function season(d = new Date()): Season | null {
  const n = (d.getMonth() + 1) * 100 + d.getDate();
  return SEASONS.find((s) => { const a = s.from[0] * 100 + s.from[1], b = s.to[0] * 100 + s.to[1]; return a <= b ? n >= a && n <= b : n >= a || n <= b; }) ?? null;
}
/** Année de début, pour que l'événement reprenne à zéro l'an prochain. */
const edition = (s: Season, d = new Date()) => `${s.id}:${s.from[0] > s.to[0] && d.getMonth() + 1 <= s.to[0] ? d.getFullYear() - 1 : d.getFullYear()}`;
export const seasonDays = (s: Season, d = new Date()) => { const end = new Date(d.getFullYear() + Number(s.from[0] > s.to[0] && d.getMonth() + 1 >= s.from[0]), s.to[0] - 1, s.to[1] + 1); return Math.max(1, Math.ceil((end.getTime() - d.getTime()) / 86_400_000)); };
export const GIFTS: { at: number; name: string; give: (s: Season) => void }[] = [
  { at: 3, name: L('120 essence', '120 essence'), give: () => gainEssence(120) },
  { at: 8, name: L('Un paquet de cartes', 'A card pack'), give: () => givePacks(1) },
  { at: 16, name: L('Un coffre Hextech', 'A Hextech chest'), give: () => giveBonusChest() },
  { at: 28, name: L('Titre de l’événement', 'Event title'), give: (s) => grant(`title:${s.id}`) },
  { at: 45, name: L('Trois paquets de cartes', 'Three card packs'), give: () => givePacks(3) },
  { at: 70, name: L('Bordure de l’événement', 'Event border'), give: (s) => (grant(`border:${s.id}`), unlock('season_full')) },
];
export const seasonState = (s: Season) => get(`season:${edition(s)}`, { n: 0, taken: 0 });
export const seasonReady = () => { const s = season(); if (!s) return 0; const x = seasonState(s); return GIFTS.filter((g) => g.at <= x.n).length - x.taken; };
export function earnTokens(n: number) {
  const s = season();
  if (s) set(`season:${edition(s)}`, { ...seasonState(s), n: seasonState(s).n + n });
}
export function takeSeason(): string | null {
  const s = season();
  if (!s || seasonReady() < 1) return null;
  const x = seasonState(s);
  GIFTS[x.taken].give(s);
  set(`season:${edition(s)}`, { ...x, taken: x.taken + 1 });
  return GIFTS[x.taken].name;
}
export const decorOn = () => get('decor', true);
