import { ChampionImage } from '../components/ChampionImage';
import { RoundQuiz, type QuizRound } from '../components/RoundQuiz';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { LINES } from '../lib/gammes';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { pick, shuffle } from '../lib/random';
import type { ModeKey } from '../lib/storage';

/** Points communs possibles : chaque champion en porte plusieurs, sous la forme « famille:valeur ». */
const traits = (c: Champion): string[] => [
  ...c.regions.filter((r) => r !== 'Runeterra').map((r) => `region:${r}`),
  ...c.positions.map((p) => `role:${p}`),
  ...c.species.filter((s) => s !== 'Humain' && s !== 'Inconnu').map((s) => `species:${s}`),
  ...(c.resource === 'Mana' ? [] : [`resource:${c.resource}`]),
  `era:${c.releaseYear}`,
];
const TEXT: Record<string, (v: string) => string> = {
  region: (v) => L(`Les trois autres viennent de : ${tv(v)}.`, `The other three come from ${tv(v)}.`),
  role: (v) => L(`Les trois autres se jouent ${v}.`, `The other three are played ${v}.`),
  species: (v) => L(`Point commun des trois autres : ${tv(v)}.`, `What the other three share: ${tv(v)}.`),
  resource: (v) => L(`Ressource des trois autres : ${tv(v)}.`, `Resource of the other three: ${tv(v)}.`),
  era: (v) => L(`Les trois autres sont sortis en ${v}.`, `The other three came out in ${v}.`),
};
const BY: Record<string, Champion[]> = {};
for (const c of CHAMPIONS) for (const t of traits(c)) (BY[t] ??= []).push(c);
const FAMILIES = Object.keys(TEXT).map((f) => Object.keys(BY).filter((t) => t.startsWith(`${f}:`) && BY[t].length >= 3));

/** Vrai si un seul des quatre peut être l'intrus, quel que soit le critère retenu. */
function clear(four: Champion[]): boolean {
  const odd = new Set<string>();
  for (const t of new Set(four.flatMap(traits))) {
    const out = four.filter((c) => !traits(c).includes(t));
    if (out.length === 1) odd.add(out[0].id);
  }
  return odd.size === 1;
}

/** Trois skins d'une même gamme, et un quatrième venu d'ailleurs. */
function lineRound(rng: () => number, used: Set<string>): QuizRound | null {
  const [a, b] = shuffle(LINES.filter((l) => new Set(l.skins.map((s) => s.c.id)).size >= 5), rng);
  const free = <T extends { c: Champion }>(list: T[]) => { const seen = new Set(used); return shuffle(list, rng).filter((s) => !seen.has(s.c.id) && seen.add(s.c.id)); };
  const trio = free(a.skins).slice(0, 3);
  const odd = free(b.skins).find((s) => !a.champs.has(s.c.id));
  if (trio.length < 3 || !odd) return null;
  [...trio, odd].forEach((s) => used.add(s.c.id));
  return {
    question: L('Trois skins viennent de la même gamme. Et l’autre ?', 'Three skins come from the same line. Which does not?'),
    prompt: null,
    options: shuffle([...trio, odd], rng).map((s) => ({ label: s.c.name, correct: s === odd, detail: s.name, image: <ChampionImage id={s.c.id} skin={s.num} variant="splash" eager className="mb-2 h-28 w-full border border-gold-4/50 sm:h-36" imgClassName="object-[50%_20%]" /> })),
    reveal: L(`Gamme des trois autres : ${a.name}.`, `The other three are from: ${a.name}.`),
  };
}

function build(rng: () => number): QuizRound[] {
  const rounds: QuizRound[] = [];
  const used = new Set<string>();
  for (let i = 0; i < 20 && rounds.length < 2; i++) { const r = lineRound(rng, used); if (r) rounds.push(r); }
  for (let guard = 0; rounds.length < 5 && guard < 3000; guard++) {
    const t = pick(FAMILIES[(rounds.length + guard) % FAMILIES.length], rng);
    const trio = shuffle(BY[t].filter((c) => !used.has(c.id)), rng).slice(0, 3);
    const odd = pick(CHAMPIONS, rng);
    if (trio.length < 3 || used.has(odd.id) || traits(odd).includes(t) || !clear([...trio, odd])) continue;
    [...trio, odd].forEach((c) => used.add(c.id));
    const [family, value] = t.split(':');
    rounds.push({
      prompt: null,
      options: shuffle([...trio, odd], rng).map((c) => ({
        label: c.name,
        correct: c.id === odd.id,
        image: <ChampionImage id={c.id} variant="splash" eager className="mb-2 h-28 w-full border border-gold-4/50 sm:h-36" imgClassName="object-[50%_20%]" />,
      })),
      reveal: TEXT[family](value),
    });
  }
  return shuffle(rounds, rng);
}

export function OddMode({ meta }: { meta: ModeMeta }) {
  return <RoundQuiz meta={meta as ModeMeta & { key: ModeKey }} build={build} question={L('Qui est l’intrus ?', 'Who is the odd one out?')} />;
}
