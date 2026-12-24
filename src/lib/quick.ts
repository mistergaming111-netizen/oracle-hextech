import { CHAMPIONS } from '../data/champions';
import type { Champion, Region } from '../data/types';
import { L } from './i18n';
import { tv } from './labels';
import { pick, shuffle } from './random';

/** Question éclair à quatre choix, posée par la conquête et la course au fantôme. */
export interface Quick {
  id: string;
  text: string;
  /** ce qui est montré : portrait, icône de sort, grand texte */
  face?: string;
  icon?: string;
  big?: string;
  options: { id: string; name?: string; face?: string }[];
  answer: string;
}
type Kind = 'face' | 'name' | 'title' | 'spell' | 'spellName' | 'region' | 'oldest' | 'quote' | 'emoji';
const KINDS: Kind[] = ['face', 'name', 'title', 'spell', 'spellName', 'region', 'oldest', 'quote', 'emoji'];
const LANDS = [...new Set(CHAMPIONS.flatMap((c) => c.regions))].filter((r) => r !== 'Runeterra') as Region[];
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
const spoils = (t: string, c: Champion) => norm(c.name).length > 2 && norm(t).includes(norm(c.name).slice(0, 5));

export function quick(pool: Champion[], rng: () => number = Math.random, avoid?: string): Quick {
  for (let guard = 0; guard < 40; guard++) {
    const c = pick(pool, rng);
    if (c.id === avoid && pool.length > 1) continue;
    const kind = pick(KINDS, rng);
    const others = shuffle(CHAMPIONS.filter((x) => x.id !== c.id && (kind === 'face' || kind === 'name' ? x.gender === c.gender : true)), rng);
    const four = (list = others.slice(0, 3)) => shuffle([c, ...list], rng);
    const both = (list?: Champion[]) => four(list).map((x) => ({ id: x.id, name: x.name, face: x.id }));
    if (kind === 'face') return { id: c.id, text: L('Qui est-ce ?', 'Who is this?'), face: c.id, options: four().map((x) => ({ id: x.id, name: x.name })), answer: c.id };
    if (kind === 'name') return { id: c.id, text: L('Trouve son portrait', 'Find the portrait'), big: c.name, options: four().map((x) => ({ id: x.id, face: x.id })), answer: c.id };
    if (kind === 'title') return { id: c.id, text: L('Qui porte ce titre ?', 'Who holds this title?'), big: c.title, options: both(), answer: c.id };
    if (kind === 'spell') return { id: c.id, text: L('À qui est cette compétence ?', 'Whose ability is this?'), icon: c.abilities[pick(['Q', 'W', 'E', 'R'] as const, rng)].icon, options: both(), answer: c.id };
    if (kind === 'spellName') {
      const s = c.abilities[pick(['P', 'Q', 'W', 'E', 'R'] as const, rng)].name;
      if (spoils(s, c)) continue;
      return { id: c.id, text: L('Qui possède cette compétence ?', 'Who has this ability?'), big: s, options: both(), answer: c.id };
    }
    if (kind === 'region') {
      const home = c.regions.filter((r) => r !== 'Runeterra');
      // Inutile de demander la région quand tout le groupe vient du même endroit.
      if (home.length !== 1 || pool.every((x) => x.regions.includes(home[0]))) continue;
      return { id: c.id, text: L('De quelle région vient ce champion ?', 'Which region is this champion from?'), face: c.id, big: c.name, options: shuffle([home[0], ...shuffle(LANDS.filter((r) => r !== home[0]), rng).slice(0, 3)], rng).map((r) => ({ id: r, name: tv(r) })), answer: home[0] };
    }
    if (kind === 'oldest') {
      const late = others.filter((x) => x.releaseYear > c.releaseYear).slice(0, 3);
      if (late.length < 3) continue;
      return { id: c.id, text: L('Lequel est sorti le premier ?', 'Which one came out first?'), options: both(late), answer: c.id };
    }
    if (kind === 'quote') {
      if (c.quote.length < 12 || spoils(c.quote, c)) continue;
      return { id: c.id, text: L('Qui dit cela ?', 'Who says this?'), big: `« ${c.quote} »`, options: both(), answer: c.id };
    }
    if (kind === 'emoji') return { id: c.id, text: L('Qui se cache derrière ces symboles ?', 'Who hides behind these symbols?'), big: c.emojis.join(' '), options: both(), answer: c.id };
  }
  const c = pool[0];
  return { id: c.id, text: L('Qui est-ce ?', 'Who is this?'), face: c.id, options: shuffle([c, ...CHAMPIONS.filter((x) => x.id !== c.id).slice(0, 3)], rng).map((x) => ({ id: x.id, name: x.name })), answer: c.id };
}
