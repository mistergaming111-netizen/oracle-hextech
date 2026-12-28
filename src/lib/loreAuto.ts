import { CHAMPIONS } from '../data/champions';
import type { LoreQuestion } from '../data/lore';
import type { Champion, Region } from '../data/types';
import { maskName } from '../components/WrongGuesses';
import type { Textes } from '../hooks/useTextes';
import { L } from './i18n';
import { tv } from './labels';
import { mulberry32, pick, shuffle } from './random';

/* Questions tirées des fiches officielles : des milliers de combinaisons, en plus des questions écrites à la main. */

type Make = (t: Textes, rng: () => number) => Omit<LoreQuestion, 'id' | 'choices' | 'answer'> & { list: [string, string, string, string]; right: string } | null;
const four = (c: Champion, rng: () => number, ok: (x: Champion) => boolean = () => true) => {
  // Des voisins crédibles d'abord : même genre ou même région.
  const near = shuffle(CHAMPIONS.filter((x) => x.id !== c.id && ok(x) && (x.gender === c.gender || x.regions[0] === c.regions[0])), rng);
  return near.slice(0, 3);
};
const names = (c: Champion, o: Champion[]) => [c, ...o].map((x) => x.name) as [string, string, string, string];
const about = (c: Champion) => `${c.name}, ${c.title.charAt(0).toLowerCase() + c.title.slice(1)}. ${c.loreSnippet}`;
const HOMES = [...new Set(CHAMPIONS.flatMap((c) => c.regions))].filter((r) => r !== 'Runeterra') as Region[];

const MAKERS: Make[] = [
  (t, rng) => {
    const c = pick(CHAMPIONS, rng);
    const s = t[c.id]?.lore.filter((x) => x.length > 80 && maskName(x, c) !== x);
    if (!s?.length) return null;
    const text = maskName(pick(s, rng), c).split('\u2063').join('…');
    return { theme: 'Histoire', question: L(`De qui parle ce passage ? « ${text} »`, `Who is this passage about? “${text}”`), list: names(c, four(c, rng)), right: c.name, explanation: about(c) };
  },
  (_, rng) => {
    const c = pick(CHAMPIONS, rng);
    return { theme: 'Histoire', question: L(`Quel titre porte ${c.name} ?`, `What is ${c.name}’s title?`), list: [c, ...four(c, rng)].map((x) => x.title) as [string, string, string, string], right: c.title, explanation: about(c) };
  },
  (_, rng) => {
    const c = pick(CHAMPIONS.filter((x) => x.regions.length === 1 && x.regions[0] !== 'Runeterra'), rng);
    const home = c.regions[0];
    return { theme: 'Régions', question: L(`À quelle région ${c.name} est-il rattaché dans Runeterra ?`, `Which region of Runeterra is ${c.name} tied to?`).replace('est-il rattaché', c.gender === 'Femme' ? 'est-elle rattachée' : 'est-il rattaché'), list: [home, ...shuffle(HOMES.filter((r) => r !== home), rng).slice(0, 3)].map(tv) as [string, string, string, string], right: tv(home), explanation: about(c) };
  },
  (_, rng) => {
    const home = pick(HOMES.filter((r) => CHAMPIONS.filter((c) => c.regions.includes(r)).length >= 3), rng);
    const inside = shuffle(CHAMPIONS.filter((c) => c.regions.includes(home)), rng).slice(0, 3);
    const odd = pick(CHAMPIONS.filter((c) => !c.regions.includes(home) && !c.regions.includes('Runeterra')), rng);
    return { theme: 'Régions', question: L(`Un seul de ces champions n’a rien à voir avec cette région : ${tv(home)}. Lequel ?`, `Only one of these champions has nothing to do with this region: ${tv(home)}. Which one?`), list: names(odd, inside), right: odd.name, explanation: `${odd.name} : ${odd.regions.map(tv).join(', ')}. ${odd.loreSnippet}` };
  },
];

export function autoLore(n: number, t: Textes, rng: () => number): LoreQuestion[] {
  const out: LoreQuestion[] = [];
  const kinds = shuffle(MAKERS, rng);
  // Chaque question a son propre tirage : en rejeter une dans une langue ne décale pas les autres.
  Array.from({ length: n }, () => mulberry32(rng() * 2 ** 31)).forEach((own, k) => {
    for (let i = 0; i < 12; i++) {
      const q = kinds[(k + i) % kinds.length](t, own);
      if (!q || new Set(q.list).size < 4 || q.question.length > 420) continue;
      const { list, right, ...rest } = q;
      out.push({ ...rest, id: `auto-${k}`, choices: list, answer: list.indexOf(right) });
      break;
    }
  });
  return out;
}
