import { useEffect, useState } from 'react';
import { getLang } from '../lib/i18n';

export type Textes = Record<string, { lore: string[]; tips: string[] }>;
let cache: Textes | null = null;
/** Histoires et conseils officiels, chargés seulement par les modes qui s'en servent. */
export const loadTextes = async (): Promise<Textes> => (cache ??= (getLang() === 'en' ? await import('../data/textes_en.json') : await import('../data/textes_fr.json')).default as Textes);

export function useTextes(): Textes | null {
  const [t, setT] = useState(cache);
  useEffect(() => {
    let live = true;
    // Trois essais avant de se passer des textes : sans eux, certains défis changent.
    const go = (left: number) => { loadTextes().then((x) => live && setT(x)).catch(() => { if (!live) return; if (left) window.setTimeout(() => go(left - 1), 2500); else setT({}); }); };
    if (!t) go(2);
    return () => { live = false; };
  }, [t]);
  return t;
}
