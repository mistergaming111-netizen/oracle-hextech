import { L } from '../lib/i18n';
export type Gender = 'Homme' | 'Femme' | 'Autre';
export type Position = 'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support';
export type RangeType = 'Mêlée' | 'Distance';
export type Region =
  | 'Piltover'
  | 'Zaun'
  | 'Ionia'
  | 'Noxus'
  | 'Demacia'
  | 'Freljord'
  | 'Îles Obscures'
  | 'Shurima'
  | 'Targon'
  | 'Bilgewater'
  | 'Bandle'
  | 'Ixtal'
  | 'Le Néant'
  | 'Runeterra';

export type AbilityKey = 'P' | 'Q' | 'W' | 'E' | 'R';

export interface Ability {
  name: string;
  description: string;
  /** URL de l'icône Data Dragon */
  icon: string;
}

export interface Skin {
  num: number;
  name: string;
}

export interface Champion {
  /** Identifiant Data Dragon (ex. KaiSa, MonkeyKing, FiddleSticks) */
  id: string;
  name: string;
  title: string;
  gender: Gender;
  positions: Position[];
  species: string[];
  resource: string;
  rangeType: RangeType;
  regions: Region[];
  releaseYear: number;
  quote: string;
  abilities: Record<AbilityKey, Ability>;
  loreSnippet: string;
  emojis: string[];
  skins: Skin[];
}

export const ABILITY_LABELS: Record<AbilityKey, string> = {
  P: L('Passif', 'Passive'),
  Q: L('A / Q', 'Q'),
  W: L('Z / W', 'W'),
  E: 'E',
  R: 'R',
};

export const ALL_POSITIONS: Position[] = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];

export const ALL_REGIONS: Region[] = [
  'Demacia',
  'Noxus',
  'Ionia',
  'Piltover',
  'Zaun',
  'Freljord',
  'Shurima',
  'Targon',
  'Bilgewater',
  'Îles Obscures',
  'Bandle',
  'Ixtal',
  'Le Néant',
  'Runeterra',
];
