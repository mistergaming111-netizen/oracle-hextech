import type { Champion } from '../data/types';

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

export const CLASSIC_COLUMNS = ['Champion', 'Genre', 'Postes', 'Espèce', 'Ressource', 'Portée', 'Régions', 'Année'];

export function compareChampions(guess: Champion, target: Champion): CellResult[] {
  return [
    { key: 'gender', label: 'Genre', values: [guess.gender], verdict: guess.gender === target.gender ? 'exact' : 'wrong' },
    { key: 'positions', label: 'Postes', values: guess.positions, verdict: setCompare(guess.positions, target.positions) },
    { key: 'species', label: 'Espèce', values: guess.species, verdict: setCompare(guess.species, target.species) },
    { key: 'resource', label: 'Ressource', values: [guess.resource], verdict: guess.resource === target.resource ? 'exact' : 'wrong' },
    { key: 'range', label: 'Portée', values: [guess.rangeType], verdict: guess.rangeType === target.rangeType ? 'exact' : 'wrong' },
    { key: 'regions', label: 'Régions', values: guess.regions, verdict: setCompare(guess.regions, target.regions) },
    {
      key: 'year',
      label: 'Année',
      values: [String(guess.releaseYear)],
      verdict: guess.releaseYear === target.releaseYear ? 'exact' : 'wrong',
      arrow: guess.releaseYear === target.releaseYear ? undefined : guess.releaseYear < target.releaseYear ? 'up' : 'down',
    },
  ];
}

export const VERDICT_EMOJI: Record<Verdict, string> = { exact: '🟩', partial: '🟧', wrong: '🟥' };
