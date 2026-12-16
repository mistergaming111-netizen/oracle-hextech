import { useEffect, useState } from 'react';
import { L } from './i18n';
import { loadStats, onStatsChange } from './storage';

/* ---------- Cosmétiques ---------- */

export type CosmeticKind = 'border' | 'title' | 'theme';

export interface Cosmetic {
  id: string;
  kind: CosmeticKind;
  name: string;
  price: number;
  /** classe CSS (bordures) */
  css?: string;
}

export const BORDERS: Cosmetic[] = [
  { id: 'border:gold', kind: 'border', name: L('Or de Piltover', 'Piltover Gold'), price: 0, css: 'hx-frame-gold' },
  { id: 'border:arcane', kind: 'border', name: L('Arcane', 'Arcane'), price: 600, css: 'hx-frame-arcane' },
  { id: 'border:chemtech', kind: 'border', name: L('Fumées de Zaun', 'Zaun Fumes'), price: 900, css: 'hx-frame-chemtech' },
  { id: 'border:mist', kind: 'border', name: L('Brume Noire', 'Black Mist'), price: 1400, css: 'hx-frame-mist' },
  { id: 'border:star', kind: 'border', name: L('Poussière d’étoile', 'Stardust'), price: 2200, css: 'hx-frame-star' },
  { id: 'border:prism', kind: 'border', name: L('Prisme hextech', 'Hextech Prism'), price: 3500, css: 'hx-frame-prism' },
];

export const TITLES: Cosmetic[] = [
  { id: 'title:summoner', kind: 'title', name: L('Invocateur', 'Summoner'), price: 0 },
  { id: 'title:yordle', kind: 'title', name: L('Ami des Yordles', 'Friend of Yordles'), price: 300 },
  { id: 'title:scholar', kind: 'title', name: L('Érudit de Piltover', 'Piltover Scholar'), price: 500 },
  { id: 'title:mist', kind: 'title', name: L('Gardien de la Brume', 'Mistwarden'), price: 800 },
  { id: 'title:noxus', kind: 'title', name: L('Fléau de Noxus', 'Scourge of Noxus'), price: 1200 },
  { id: 'title:targon', kind: 'title', name: L('Voix de Targon', 'Voice of Targon'), price: 1800 },
  { id: 'title:void', kind: 'title', name: L('Maître du Néant', 'Void Master'), price: 2600 },
  { id: 'title:legend', kind: 'title', name: L('Légende de la Faille', 'Legend of the Rift'), price: 5000 },
];

/* ---------- Profil ---------- */

export interface Profile {
  name: string;
  avatar: string | null;
  border: string;
  title: string;
}

const PROFILE_KEY = 'hx:profile:v1';
const OWNED_KEY = 'hx:owned:v1';
const SPENT_KEY = 'hx:spent';
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function onProfileChange(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function loadProfile(): Profile {
  const def: Profile = { name: L('Invocateur', 'Summoner'), avatar: null, border: 'border:gold', title: 'title:summoner' };
  try {
    return { ...def, ...(JSON.parse(localStorage.getItem(PROFILE_KEY) ?? '{}') as Partial<Profile>) };
  } catch {
    return def;
  }
}

export function saveProfile(p: Partial<Profile>) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...loadProfile(), ...p }));
  emit();
}

/* ---------- Niveau (XP = score Hextech cumulé) ---------- */

export function xpForLevel(level: number): number {
  return 150 + (level - 1) * 60;
}

export function levelInfo(xp: number) {
  let level = 1;
  let rest = xp;
  while (rest >= xpForLevel(level)) {
    rest -= xpForLevel(level);
    level += 1;
  }
  return { level, current: rest, needed: xpForLevel(level), ratio: rest / xpForLevel(level) };
}

/* ---------- Essence (monnaie de la boutique) ---------- */

export function spentEssence(): number {
  return Number(localStorage.getItem(SPENT_KEY) ?? '0') || 0;
}

/** Essence disponible : points gagnés moins dépenses. */
export function essence(): number {
  return Math.max(0, loadStats().score - spentEssence());
}

export function ownedSet(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(OWNED_KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

export function isOwned(id: string, price = 1): boolean {
  return price === 0 || ownedSet().has(id);
}

export function grant(id: string) {
  const s = ownedSet();
  s.add(id);
  localStorage.setItem(OWNED_KEY, JSON.stringify([...s]));
  emit();
}

/** Achète un cosmétique : renvoie false si l'essence manque. */
export function buy(id: string, price: number): boolean {
  if (isOwned(id, price)) return true;
  if (essence() < price) return false;
  localStorage.setItem(SPENT_KEY, String(spentEssence() + price));
  grant(id);
  return true;
}

export function cosmeticById(id: string): Cosmetic | undefined {
  return [...BORDERS, ...TITLES].find((c) => c.id === id);
}

/** Hook : profil + niveau + essence, mis à jour en direct. */
export function useProfile() {
  const read = () => {
    const stats = loadStats();
    return { profile: loadProfile(), level: levelInfo(stats.score), essence: essence(), owned: ownedSet(), score: stats.score };
  };
  const [state, setState] = useState(read);
  useEffect(() => {
    const on = () => setState(read());
    const a = onProfileChange(on);
    const b = onStatsChange(on);
    return () => {
      a();
      b();
    };
  }, []);
  return state;
}
