import RAW from '../data/gammes.json';
import { artId, CHAMPION_BY_ID } from '../data/champions';
import type { Champion } from '../data/types';
import { getLang } from './i18n';
import { isSolo } from './solo';

/** Une gamme de skins (PROJET, Lune de sang…) et ceux qui en font partie. */
export interface Line {
  name: string;
  /** famille : « Festival lunaire : Pyrotechnie » et « Festival lunaire » n'en font qu'une */
  root: string;
  /** skins montrables : un seul personnage sur l'illustration */
  skins: { c: Champion; num: number; name: string }[];
  /** tous les champions qui ont un skin dans la famille, montrable ou non */
  champs: Set<string>;
}
const DATA = RAW as { fr: string; en: string; skins: string[] }[];
/** Gammes que Riot a coupées en deux sous des noms différents. */
const SAME: Record<string, string> = { 'Groupe de la Rose noire': 'Psychoguerriers', 'Royaume des mechas': 'Mecha', 'Fleur spirituelle onsen': 'Fleur spirituelle', 'Rose fanée': 'Rose de cristal', 'Pentakill III': 'Pentakill' };
const rootOf = (g: { fr: string }) => { const r = g.fr.split(/\s*:\s*/)[0]; return SAME[r] ?? r; };
const owner = (k: string) => k.slice(0, k.lastIndexOf('_'));
export const LINES: Line[] = DATA.map((g) => {
  const skins = g.skins.flatMap((k) => {
    const c = CHAMPION_BY_ID[owner(k)];
    const num = Number(k.slice(k.lastIndexOf('_') + 1));
    const s = c?.skins.find((x) => x.num === num);
    return s && isSolo(c.id, num) ? [{ c, num, name: s.name }] : [];
  });
  const root = rootOf(g);
  return { name: getLang() === 'en' ? g.en : g.fr, root, skins, champs: new Set(DATA.filter((x) => rootOf(x) === root).flatMap((x) => x.skins.map(owner))) };
}).filter((l) => new Set(l.skins.map((s) => s.c.id)).size >= 4);
export const tileUrl = (id: string, num: number) => `https://ddragon.leagueoflegends.com/cdn/img/champion/tiles/${artId(id)}_${num}.jpg`;
