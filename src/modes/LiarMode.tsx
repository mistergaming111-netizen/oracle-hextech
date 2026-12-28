import { ChampionImage } from '../components/ChampionImage';
import { RoundQuiz, type QuizRound } from '../components/RoundQuiz';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { ABILITY_LABELS, ALL_POSITIONS, ALL_REGIONS, type AbilityKey, type Champion } from '../data/types';
import { LINES } from '../lib/gammes';
import { L } from '../lib/i18n';
import { tv, tvList } from '../lib/labels';
import { mulberry32, pick, shuffle } from '../lib/random';
import type { ModeKey } from '../lib/storage';

const ROUNDS = 5;
const SPECIES = [...new Set(CHAMPIONS.flatMap((c) => c.species))];
const RESOURCES = [...new Set(CHAMPIONS.map((c) => c.resource))];
const KEYS: AbilityKey[] = ['P', 'Q', 'W', 'E', 'R'];

interface Fact {
  truth: string;
  lie: string;
}

type Gen = (c: Champion, rng: () => number) => Fact | null;

/** Générateurs d'affirmations : chacun produit une version vraie et une version fausse. */
const GENERATORS: Gen[] = [
  (c, rng) => {
    const other = pick(ALL_REGIONS.filter((r) => r !== 'Runeterra' && !c.regions.includes(r)), rng);
    if (c.regions[0] === 'Runeterra') return null;
    return { truth: `${L('Originaire de', 'Comes from')} ${tv(c.regions[0])}`, lie: `${L('Originaire de', 'Comes from')} ${tv(other)}` };
  },
  (c, rng) => {
    const other = pick(ALL_POSITIONS.filter((p) => !c.positions.includes(p)), rng);
    return { truth: `${L('Joue principalement', 'Mainly plays')} ${c.positions[0]}`, lie: `${L('Joue principalement', 'Mainly plays')} ${other}` };
  },
  (c, rng) => {
    const delta = (1 + Math.floor(rng() * 4)) * (rng() < 0.5 ? -1 : 1);
    const year = Math.min(2026, Math.max(2009, c.releaseYear + delta));
    if (year === c.releaseYear) return null;
    return { truth: `${L('Sortie en', 'Released in')} ${c.releaseYear}`, lie: `${L('Sortie en', 'Released in')} ${year}` };
  },
  (c, rng) => {
    const other = pick(SPECIES.filter((s) => !c.species.includes(s)), rng);
    return { truth: `${L('Espèce', 'Species')} : ${tvList(c.species)}`, lie: `${L('Espèce', 'Species')} : ${tv(other)}` };
  },
  (c, rng) => {
    const other = pick(RESOURCES.filter((r) => r !== c.resource), rng);
    return { truth: `${L('Ressource', 'Resource')} : ${tv(c.resource)}`, lie: `${L('Ressource', 'Resource')} : ${tv(other)}` };
  },
  (c) => {
    const ranged = c.rangeType === 'Distance';
    const say = (r: boolean) => (r ? L('Combat à distance', 'Fights at range') : L('Combat au corps à corps', 'Fights in melee'));
    return { truth: say(ranged), lie: say(!ranged) };
  },
  (c, rng) => {
    const other = pick(CHAMPIONS.filter((x) => x.id !== c.id), rng);
    return { truth: `${L('Surnom', 'Title')} : « ${c.title} »`, lie: `${L('Surnom', 'Title')} : « ${other.title} »` };
  },
  (c, rng) => {
    const k = pick(KEYS, rng);
    const other = pick(CHAMPIONS.filter((x) => x.id !== c.id), rng);
    const label = ABILITY_LABELS[k];
    return {
      truth: `${L('Sa compétence', 'Their ability')} ${label} : « ${c.abilities[k].name} »`,
      lie: `${L('Sa compétence', 'Their ability')} ${label} : « ${other.abilities[k].name} »`,
    };
  },
  (c, rng) => {
    const mine = c.skins.filter((s) => s.num > 0);
    const other = pick(CHAMPIONS.filter((x) => x.id !== c.id && x.skins.length > 1), rng);
    if (!mine.length) return null;
    // Le nom du champion est retiré du skin : sinon la fausse se verrait tout de suite.
    const strip = (s: string, n: string) => s.replace(n, '…').trim();
    const a = strip(pick(mine, rng).name, c.name);
    const b = strip(pick(other.skins.filter((s) => s.num > 0), rng).name, other.name);
    if (!a.includes('…') || !b.includes('…') || a === b || mine.some((s) => strip(s.name, c.name) === b)) return null;
    return { truth: `${L('A un skin nommé', 'Has a skin named')} « ${a} »`, lie: `${L('A un skin nommé', 'Has a skin named')} « ${b} »` };
  },
  (c, rng) => {
    const yes = LINES.filter((l) => l.champs.has(c.id));
    const no = LINES.filter((l) => !l.champs.has(c.id) && l.champs.size > 8);
    if (!yes.length) return null;
    const say = (n: string) => `${L('A un skin de la gamme', 'Has a skin in the line')} « ${n} »`;
    return { truth: say(pick(yes, rng).name), lie: say(pick(no, rng).name) };
  },
  (c, rng) => {
    const home = c.regions.filter((r) => r !== 'Runeterra');
    const friends = CHAMPIONS.filter((x) => x.id !== c.id && home.some((r) => x.regions.includes(r)));
    const others = CHAMPIONS.filter((x) => x.id !== c.id && !x.regions.some((r) => c.regions.includes(r)));
    if (!friends.length) return null;
    const say = (x: Champion) => `${L('Vient de la même région que', 'Comes from the same region as')} ${x.name}`;
    return { truth: say(pick(friends, rng)), lie: say(pick(others, rng)) };
  },
  (c, rng) => {
    const after = CHAMPIONS.filter((x) => x.releaseYear > c.releaseYear);
    const before = CHAMPIONS.filter((x) => x.releaseYear < c.releaseYear);
    if (!after.length || !before.length) return null;
    const say = (x: Champion) => `${L('Sorti avant', 'Released before')} ${x.name}`;
    return { truth: say(pick(after, rng)), lie: say(pick(before, rng)) };
  },
];

function build(rng: () => number): QuizRound[] {
  return shuffle(CHAMPIONS, rng)
    .slice(0, ROUNDS)
    .map((c) => {
      const facts: Fact[] = [];
      const lieIndex = Math.floor(rng() * 3);
      // Un tirage à part pour chaque affirmation : si l'une ne marche pas dans une langue, les autres ne bougent pas.
      for (const [gen, seed] of shuffle(GENERATORS, rng).map((g) => [g, rng() * 2 ** 31] as const)) {
        const f = gen(c, mulberry32(seed));
        if (f) facts.push(f);
        if (facts.length === 3) break;
      }
      const options = facts.map((f, i) =>
        i === lieIndex ? { label: f.lie, correct: true, detail: `${L('En réalité', 'Actually')} : ${f.truth}` } : { label: f.truth, correct: false, detail: L('Vrai', 'True') },
      );
      return {
        prompt: (
          <div className="flex items-center justify-center gap-4">
            <ChampionImage id={c.id} alt={c.name} className="h-20 w-20 border-2 border-gold-3 shadow-gold sm:h-24 sm:w-24" />
            <div>
              <p className="hx-title hx-gold-text text-2xl font-black sm:text-3xl">{c.name}</p>
              <p className="text-sm italic text-gold-1/70">{c.title}</p>
            </div>
          </div>
        ),
        options,
      };
    });
}

export function LiarMode({ meta }: { meta: ModeMeta }) {
  return <RoundQuiz meta={meta as ModeMeta & { key: ModeKey }} build={build} layout="list" question={L('Quelle affirmation est fausse ?', 'Which statement is false?')} />;
}
