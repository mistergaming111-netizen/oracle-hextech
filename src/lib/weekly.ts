import { CHAMPION_BY_ID } from '../data/champions';
import type { Region } from '../data/types';
import { L } from './i18n';

/** Régions mises à l'honneur, une par semaine, en rotation. */
const ROTATION: Region[] = ['Noxus', 'Demacia', 'Ionia', 'Freljord', 'Shurima', 'Zaun', 'Piltover', 'Îles Obscures', 'Le Néant', 'Bilgewater', 'Targon', 'Bandle', 'Ixtal'];
export const WEEKLY_GOAL = 8;

/** Numéro de semaine ISO, ex. « 2026-W51 ». */
export function weekKey(d = new Date()): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function weeklyRegion(key = weekKey()): Region {
  const [y, w] = key.split('-W').map(Number);
  return ROTATION[(y * 53 + w) % ROTATION.length];
}

export function weeklyTitle(): string {
  return `${L('Semaine', 'Week of')} ${weeklyRegion()}`;
}

function storeKey() {
  return `hx:weekly:${weekKey()}`;
}

export function weeklyFound(): string[] {
  try {
    return JSON.parse(localStorage.getItem(storeKey()) ?? '[]') as string[];
  } catch {
    return [];
  }
}

/** Ajoute les champions trouvés qui appartiennent à la région de la semaine. Renvoie true si l'objectif vient d'être atteint. */
export function trackWeekly(ids: string[]): boolean {
  const region = weeklyRegion();
  const found = new Set(weeklyFound());
  const before = found.size;
  ids.forEach((id) => {
    if (CHAMPION_BY_ID[id]?.regions.includes(region)) found.add(id);
  });
  if (found.size === before) return false;
  localStorage.setItem(storeKey(), JSON.stringify([...found]));
  return before < WEEKLY_GOAL && found.size >= WEEKLY_GOAL;
}

/** Jours restants avant la fin de la semaine (dimanche soir). */
export function daysLeftInWeek(): number {
  const day = new Date().getDay() || 7;
  return 7 - day + 1;
}
