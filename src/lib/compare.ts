import type { Champion } from '../data/types';
import { L } from './i18n';
import { tv } from './labels';

export type Verdict = 'exact' | 'partial' | 'wrong';

export interface CellResult {
  key: string;
  label: string;
  verdict: Verdict;
  values: string[];
  arrow?: 'up' | 'down';
}

function setCompare(a: readonly string[], b: readonly string[]): Verdict {
  const sa = new Set(a);
  const sb = new Set(b);
  const same = sa.size === sb.size && [...sa].every((x) => sb.has(x));
  if (same) return 'exact';
  return [...sa].some((x) => sb.has(x)) ? 'partial' : 'wrong';
}

export const CLASSIC_COLUMNS = () => ['Champion', L('Genre', 'Gender'), L('Postes', 'Positions'), L('Espèce', 'Species'), L('Ressource', 'Resource'), L('Portée', 'Range'), L('Régions', 'Regions'), L('Année', 'Year')];

export function compareChampions(guess: Champion, target: Champion): CellResult[] {
  return [
    { key: 'gender', label: L('Genre', 'Gender'), values: [tv(guess.gender)], verdict: guess.gender === target.gender ? 'exact' : 'wrong' },
    { key: 'positions', label: L('Postes', 'Positions'), values: guess.positions, verdict: setCompare(guess.positions, target.positions) },
    { key: 'species', label: L('Espèce', 'Species'), values: guess.species.map(tv), verdict: setCompare(guess.species, target.species) },
    { key: 'resource', label: L('Ressource', 'Resource'), values: [tv(guess.resource)], verdict: guess.resource === target.resource ? 'exact' : 'wrong' },
    { key: 'range', label: L('Portée', 'Range'), values: [tv(guess.rangeType)], verdict: guess.rangeType === target.rangeType ? 'exact' : 'wrong' },
    { key: 'regions', label: L('Régions', 'Regions'), values: guess.regions.map(tv), verdict: setCompare(guess.regions, target.regions) },
    {
      key: 'year',
      label: L('Année', 'Year'),
      values: [String(guess.releaseYear)],
      verdict: guess.releaseYear === target.releaseYear ? 'exact' : 'wrong',
      arrow: guess.releaseYear === target.releaseYear ? undefined : guess.releaseYear < target.releaseYear ? 'up' : 'down',
    },
  ];
}

export const VERDICT_EMOJI: Record<Verdict, string> = { exact: '🟩', partial: '🟧', wrong: '🟥' };
