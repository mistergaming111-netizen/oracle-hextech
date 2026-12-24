import { useEffect, useState } from 'react';
import { L } from './i18n';
import { loadStats, onStatsChange } from './storage';

/* ---------- Cosmétiques ---------- */

export type CosmeticKind = 'border' | 'title' | 'theme' | 'burst' | 'trail' | 'banner';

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
  { id: 'border:frost', kind: 'border', name: L('Givre éternel', 'Eternal Frost'), price: 1100, css: 'hx-frame-frost' },
  { id: 'border:sand', kind: 'border', name: L('Disque solaire', 'Sun Disc'), price: 1700, css: 'hx-frame-sand' },
  { id: 'border:blood', kind: 'border', name: L('Pacte de sang', 'Blood Pact'), price: 1900, css: 'hx-frame-blood' },
  { id: 'border:gear', kind: 'border', name: L('Engrenage', 'Clockwork'), price: 2600, css: 'hx-frame-gear' },
  { id: 'border:void', kind: 'border', name: L('Faille du Néant', 'Void Rift'), price: 3000, css: 'hx-frame-void' },
  { id: 'border:challenger', kind: 'border', name: L('Couronne d’azur', 'Azure Crown'), price: 7500, css: 'hx-frame-crown' },
  // Au bout du passe mensuel : jamais en vente.
  { id: 'border:season', kind: 'border', name: L('Contremaître', 'Foreman'), price: -1, css: 'hx-frame-season' },
  // Récompenses d'événement.
  { id: 'border:winter', kind: 'border', name: L('Pain d’épices', 'Gingerbread'), price: -1, css: 'hx-frame-winter' },
  { id: 'border:spring', kind: 'border', name: L('Couronne de fleurs', 'Flower Crown'), price: -1, css: 'hx-frame-spring' },
  { id: 'border:summer', kind: 'border', name: L('Lagon', 'Lagoon'), price: -1, css: 'hx-frame-summer' },
  { id: 'border:fright', kind: 'border', name: L('Lanterne creuse', 'Hollow Lantern'), price: -1, css: 'hx-frame-fright' },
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
  { id: 'title:ward', kind: 'title', name: L('Pose jamais de balise', 'Never wards'), price: 350 },
  { id: 'title:afk', kind: 'title', name: L('Parti chercher un café', 'Gone for coffee'), price: 450 },
  { id: 'title:cs', kind: 'title', name: L('Dix sbires par minute', 'Ten minions a minute'), price: 900 },
  { id: 'title:smith', kind: 'title', name: L('Apprenti forgeron', 'Apprentice smith'), price: 1000 },
  { id: 'title:poro', kind: 'title', name: L('Nourrisseur de poros', 'Poro feeder'), price: 1300 },
  { id: 'title:thief', kind: 'title', name: L('Voleur de dragons', 'Dragon thief'), price: 1500 },
  { id: 'title:frost', kind: 'title', name: L('Cœur de givre', 'Heart of frost'), price: 2000 },
  { id: 'title:penta', kind: 'title', name: L('À un kill du penta', 'One kill from a penta'), price: 2400 },
  { id: 'title:sun', kind: 'title', name: L('Élu du disque solaire', 'Chosen of the Sun Disc'), price: 3400 },
  { id: 'title:oracle', kind: 'title', name: L('L’Oracle', 'The Oracle'), price: 9000 },
  { id: 'title:winter', kind: 'title', name: L('Gardien des poros', 'Poro keeper'), price: -1 },
  { id: 'title:spring', kind: 'title', name: L('Cueilleur de pétales', 'Petal picker'), price: -1 },
  { id: 'title:summer', kind: 'title', name: L('Capitaine de bouée', 'Float captain'), price: -1 },
  { id: 'title:fright', kind: 'title', name: L('Revenant poli', 'Polite revenant'), price: -1 },
];

/** Éclats projetés à la victoire. */
export const BURSTS: Cosmetic[] = [
  { id: 'burst:shard', kind: 'burst', name: L('Éclats hextech', 'Hextech shards'), price: 0 },
  { id: 'burst:gear', kind: 'burst', name: L('Rouages', 'Gears'), price: 700 },
  { id: 'burst:petal', kind: 'burst', name: L('Pétales d’Ionia', 'Ionian petals'), price: 900 },
  { id: 'burst:coin', kind: 'burst', name: L('Pluie d’or', 'Gold rain'), price: 1300 },
  { id: 'burst:flake', kind: 'burst', name: L('Flocons', 'Snowflakes'), price: 1500 },
  { id: 'burst:ember', kind: 'burst', name: L('Braises', 'Embers'), price: 1800 },
  { id: 'burst:star', kind: 'burst', name: L('Étoiles de Targon', 'Targon stars'), price: 2400 },
  { id: 'burst:rune', kind: 'burst', name: L('Runes flottantes', 'Drifting runes'), price: 3200 },
];

/** Traînée derrière la souris ou le doigt. */
export const TRAILS: Cosmetic[] = [
  { id: 'trail:none', kind: 'trail', name: L('Aucune traînée', 'No trail'), price: 0 },
  { id: 'trail:shard', kind: 'trail', name: L('Poussière de cristal', 'Crystal dust'), price: 600 },
  { id: 'trail:ember', kind: 'trail', name: L('Étincelles de forge', 'Forge sparks'), price: 1000 },
  { id: 'trail:flake', kind: 'trail', name: L('Souffle de givre', 'Frost breath'), price: 1200 },
  { id: 'trail:petal', kind: 'trail', name: L('Pétales', 'Petals'), price: 1400 },
  { id: 'trail:star', kind: 'trail', name: L('Constellation', 'Constellation'), price: 2800 },
];

/** Fond de la carte d'invocateur. */
export const BANNERS: Cosmetic[] = [
  { id: 'banner:splash', kind: 'banner', name: L('Portrait du champion', 'Champion artwork'), price: 0 },
  { id: 'banner:circuit', kind: 'banner', name: L('Circuit', 'Circuit'), price: 500, css: 'hx-banner-circuit' },
  { id: 'banner:hex', kind: 'banner', name: L('Alvéoles', 'Honeycomb'), price: 800, css: 'hx-banner-hex' },
  { id: 'banner:rays', kind: 'banner', name: L('Rayons de Shurima', 'Rays of Shurima'), price: 1400, css: 'hx-banner-rays' },
  { id: 'banner:mist', kind: 'banner', name: L('Brume vivante', 'Living mist'), price: 2200, css: 'hx-banner-mist' },
];
export const COSMETICS = () => [...BORDERS, ...TITLES, ...BURSTS, ...TRAILS, ...BANNERS];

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

/** Paie une somme : renvoie false si l'essence manque. */
export function spendEssence(n: number): boolean {
  if (essence() < n) return false;
  localStorage.setItem(SPENT_KEY, String(spentEssence() + n));
  emit();
  return true;
}

/** Essence gagnée hors des parties (Fonderie, contrats…) : elle n'augmente pas le niveau. */
export function gainEssence(n: number) {
  localStorage.setItem(SPENT_KEY, String(spentEssence() - Math.round(n)));
  emit();
}

/** Achète un cosmétique : renvoie false si l'essence manque. */
export function buy(id: string, price: number): boolean {
  if (isOwned(id, price)) return true;
  if (!spendEssence(price)) return false;
  grant(id);
  return true;
}

export function cosmeticById(id: string): Cosmetic | undefined {
  return COSMETICS().find((c) => c.id === id);
}

export type Slot = 'burst' | 'trail' | 'banner';
const SLOT_DEF: Record<Slot, string> = { burst: 'shard', trail: 'none', banner: 'splash' };
/** Effet équipé, sans le préfixe. */
export const equipped = (s: Slot) => localStorage.getItem(`hx:${s}`) ?? SLOT_DEF[s];
export function equip(s: Slot, id: string) {
  localStorage.setItem(`hx:${s}`, id.split(':')[1]);
  emit();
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
