import { CHAMPIONS } from '../data/champions';
import type { Champion, Region } from '../data/types';
import { soloSkins } from './solo';
import { EMOJI_KINDS, emojiSet } from './emojis';
import { LINES } from './gammes';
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
  /** silhouette ou skin : champion, numéro de skin */
  shape?: { id: string; r: number };
  art?: { id: string; skin: number };
  big?: string;
  options: { id: string; name?: string; face?: string }[];
  answer: string;
}
type Kind = 'face' | 'name' | 'title' | 'spell' | 'spellName' | 'region' | 'oldest' | 'quote' | 'emoji' | 'shape' | 'skin' | 'line' | 'role';
const KINDS: Kind[] = ['face', 'name', 'title', 'spell', 'spellName', 'region', 'oldest', 'quote', 'emoji', 'shape', 'skin', 'line', 'role'];
const LANDS = [...new Set(CHAMPIONS.flatMap((c) => c.regions))].filter((r) => r !== 'Runeterra') as Region[];
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
const spoils = (t: string, c: Champion) => norm(c.name).length > 2 && norm(t).includes(norm(c.name).slice(0, 5));

/** Comme `quick`, mais sans revenir sur un champion vu récemment dans la même partie. */
export function freshQuick(pool: Champion[], seen: string[]): Quick {
  const recent = seen.slice(-Math.floor(pool.length * 0.6));
  const left = pool.filter((c) => !recent.includes(c.id));
  const q = quick(left.length ? left : pool);
  seen.push(q.id);
  return q;
}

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
    if (kind === 'emoji') return { id: c.id, text: L('Qui se cache derrière ces symboles ?', 'Who hides behind these symbols?'), big: emojiSet(c, pick(EMOJI_KINDS, rng).key, rng).join(' '), options: both(), answer: c.id };
    if (kind === 'shape') return { id: c.id, text: L('À qui est cette ombre ?', 'Whose shadow is this?'), shape: { id: c.id, r: rng() }, options: four().map((x) => ({ id: x.id, name: x.name })), answer: c.id };
    if (kind === 'skin') {
      const s = pick(soloSkins(c), rng);
      if (!s.num) continue;
      return { id: c.id, text: L('Quel est ce skin ?', 'Which skin is this?'), art: { id: c.id, skin: s.num }, options: shuffle([{ id: c.id, name: s.name }, ...others.filter((x) => x.skins.length > 1).slice(0, 3).map((x) => ({ id: x.id, name: pick(x.skins.slice(1), rng).name }))], rng), answer: c.id };
    }
    if (kind === 'line') {
      const l = LINES.filter((x) => x.champs.has(c.id));
      if (!l.length) continue;
      const line = pick(l, rng);
      const no = others.filter((x) => !line.champs.has(x.id)).slice(0, 3);
      return { id: c.id, text: L('Qui a un skin dans cette gamme ?', 'Who has a skin in this line?'), big: line.name, options: both(no), answer: c.id };
    }
    if (kind === 'role') {
      if (c.positions.length !== 1) continue;
      const no = others.filter((x) => !x.positions.includes(c.positions[0])).slice(0, 3);
      return { id: c.id, text: L('Qui se joue à ce poste ?', 'Who plays this position?'), big: c.positions[0], options: both(no), answer: c.id };
    }
  }
  const c = pool[0];
  return { id: c.id, text: L('Qui est-ce ?', 'Who is this?'), face: c.id, options: shuffle([c, ...CHAMPIONS.filter((x) => x.id !== c.id).slice(0, 3)], rng).map((x) => ({ id: x.id, name: x.name })), answer: c.id };
}
