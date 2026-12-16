import type { Champion } from '../data/types';

export type Epoch = 'all' | 'old' | 'mid' | 'new';

export const EPOCHS: { id: Epoch; label: string; hint: string }[] = [
  { id: 'all', label: 'Tous', hint: 'Tous les champions' },
  { id: 'old', label: 'Anciens', hint: 'Sortis jusqu\'en 2012' },
  { id: 'mid', label: 'Classiques', hint: 'Sortis entre 2013 et 2017' },
  { id: 'new', label: 'Récents', hint: 'Sortis depuis 2018' },
];

const KEY = 'hx:epoch';
const listeners = new Set<(e: Epoch) => void>();

export function getEpoch(): Epoch {
  const v = localStorage.getItem(KEY);
  return v === 'old' || v === 'mid' || v === 'new' ? v : 'all';
}

export function setEpoch(e: Epoch) {
  localStorage.setItem(KEY, e);
  listeners.forEach((l) => l(e));
}

export function onEpochChange(l: (e: Epoch) => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function filterByEpoch(list: Champion[], e: Epoch): Champion[] {
  if (e === 'old') return list.filter((c) => c.releaseYear <= 2012);
  if (e === 'mid') return list.filter((c) => c.releaseYear >= 2013 && c.releaseYear <= 2017);
  if (e === 'new') return list.filter((c) => c.releaseYear >= 2018);
  return list;
}
