import { hashString, playKey } from './random';
import { get, set } from './store';

/** Une façon de poser le défi d'un mode. En Mode Jour elle change chaque jour ; en Infini on choisit, ou on laisse le hasard faire. */
export interface Variant<K extends string = string> { key: K; name: string; hint: string }

const dayNumber = (key: string) => { const [y, m, d] = key.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };

/** Variante du jour : on parcourt toute la liste avant d'en revoir une. */
export function dailyVariant<K extends string>(mode: string, list: readonly Variant<K>[]): K {
  return list[(dayNumber(playKey()) + (hashString(mode) % list.length)) % list.length].key;
}
export const chosen = (mode: string) => get<string>(`var:${mode}`, 'mix');
export const choose = (mode: string, key: string) => set(`var:${mode}`, key);

export function variantFor<K extends string>(mode: string, list: readonly Variant<K>[], daily: boolean, seed: number): K {
  if (daily) return dailyVariant(mode, list);
  const c = chosen(mode);
  return (list.find((v) => v.key === c) ?? list[hashString(`${mode}-${seed}`) % list.length]).key;
}

/** Ce qui vient d'être joué en Infini : on ne le repropose qu'après avoir vu les trois quarts du lot. */
export function unseen<T>(mode: string, pool: readonly T[], id: (t: T) => string): T {
  const seen = get<string[]>(`seen:${mode}`, []);
  const recent = new Set(seen.slice(-Math.floor(pool.length * 0.75)));
  const left = pool.filter((t) => !recent.has(id(t)));
  const from = left.length ? left : pool;
  const t = from[Math.floor(Math.random() * from.length)];
  // Écrit sans prévenir les composants : le tirage se fait pendant un rendu.
  localStorage.setItem(`hx:seen:${mode}`, JSON.stringify( [...seen.filter((x) => x !== id(t)), id(t)].slice(-400)));
  return t;
}
