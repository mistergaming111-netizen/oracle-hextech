import GROUPS from '../data/groupes.json';
import type { Champion, Skin } from '../data/types';

/** Illustrations où l'on voit plusieurs personnages : jamais utilisées pour faire deviner un champion. */
const CROWDED = new Set(GROUPS as string[]);
export const isSolo = (id: string, num: number) => !CROWDED.has(`${id}_${num}`);
/** Skins dont l'illustration ne montre que ce champion. */
export function soloSkins(c: Champion): Skin[] {
  const list = c.skins.filter((s) => isSolo(c.id, s.num));
  return list.length ? list : c.skins;
}
