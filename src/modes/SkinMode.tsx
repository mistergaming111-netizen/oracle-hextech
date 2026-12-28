import { ChampionImage } from '../components/ChampionImage';
import { RoundQuiz, type QuizRound } from '../components/RoundQuiz';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { Champion, Skin } from '../data/types';
import { LINES } from '../lib/gammes';
import { L } from '../lib/i18n';
import { pick, shuffle } from '../lib/random';
import { soloSkins } from '../lib/solo';
import type { ModeKey } from '../lib/storage';

const ROUNDS = 5;

/** Skins nommés (hors skin de base) de chaque champion qui en a au moins 2. */
const POOL = CHAMPIONS.map((c) => ({ c, skins: soloSkins(c).filter((s) => s.num > 0 && s.name) })).filter((x) => x.skins.length >= 2);
type Entry = (typeof POOL)[number];
type Make = (e: Entry, rng: () => number) => QuizRound | null;

const pic = (id: string, num: number) => <ChampionImage id={id} variant="splash" skin={num} eager className="mb-2 aspect-[1215/717] w-full border border-gold-4/50" />;
const frame = (c: Champion, s: Skin) => (
  <div className="relative aspect-[1215/717] overflow-hidden border border-gold-4/60 bg-void" data-testid="skin-frame">
    <ChampionImage key={`${c.id}-${s.num}`} id={c.id} variant="splash" skin={s.num} eager className="absolute inset-0" />
  </div>
);
const was = (name: string, c: Champion) => <span>{L('C’était', 'It was')} <strong className="text-gold-1">{name}</strong> ({c.name})</span>;

/** L'image est montrée, il faut son nom. */
const byName: Make = ({ c, skins }, rng) => {
  const answer = pick(skins, rng);
  const same = shuffle(skins.filter((s) => s.num !== answer.num), rng).slice(0, 2).map((s) => s.name);
  const others = shuffle(POOL.filter((x) => x.c.id !== c.id), rng).slice(0, 3 - same.length).map((x) => pick(x.skins, rng).name);
  return {
    question: L('Quel est ce skin ?', 'Which skin is this?'),
    prompt: frame(c, answer),
    options: shuffle([{ label: answer.name, correct: true }, ...[...same, ...others].map((label) => ({ label, correct: false }))], rng),
    reveal: was(answer.name, c),
  };
};
/** Le nom est donné, il faut l'image parmi quatre tenues du même champion. */
const byPicture: Make = ({ c, skins }, rng) => {
  if (skins.length < 4) return null;
  const four = shuffle(skins, rng).slice(0, 4);
  const answer = pick(four, rng);
  return {
    question: L('Trouve la bonne image', 'Find the right picture'),
    prompt: <p className="hx-title hx-gold-text py-4 text-center text-2xl font-black sm:text-3xl">{answer.name}</p>,
    options: four.map((s, i) => ({ label: L(`Image ${i + 1}`, `Picture ${i + 1}`), correct: s.num === answer.num, image: pic(c.id, s.num), detail: s.name })),
  };
};
/** Quatre champions : un seul a un skin dans cette gamme. */
const byLine: Make = (_, rng) => {
  const line = pick(LINES, rng);
  const yes = pick(line.skins, rng);
  const no = shuffle(POOL.filter((x) => !line.champs.has(x.c.id)), rng).slice(0, 3);
  return {
    question: L('Qui a un skin dans cette gamme ?', 'Who has a skin in this line?'),
    prompt: <p className="hx-title hx-gold-text py-4 text-center text-2xl font-black sm:text-3xl">{line.name}</p>,
    options: shuffle([{ c: yes.c, correct: true }, ...no.map((x) => ({ c: x.c, correct: false }))], rng).map((o) => ({ label: o.c.name, correct: o.correct, image: pic(o.c.id, 0) })),
    reveal: <span className="block"><span className="mx-auto mb-2 block max-w-sm">{pic(yes.c.id, yes.num)}</span>{was(yes.name, yes.c)}</span>,
  };
};
/** L'image est montrée, il faut dire de quelle gamme elle vient. */
const whichLine: Make = (_, rng) => {
  const line = pick(LINES, rng);
  const s = pick(line.skins, rng);
  const key = `${s.c.id}_${s.num}`;
  const others = shuffle(LINES.filter((l) => l.root !== line.root && !l.skins.some((x) => `${x.c.id}_${x.num}` === key)), rng).slice(0, 3);
  return {
    question: L('De quelle gamme vient ce skin ?', 'Which line is this skin from?'),
    prompt: frame(s.c, { num: s.num, name: s.name }),
    options: shuffle([line, ...others], rng).map((l) => ({ label: l.name, correct: l === line })),
    reveal: was(s.name, s.c),
  };
};

function build(rng: () => number): QuizRound[] {
  const champs = shuffle(POOL, rng);
  const order = [byName, ...shuffle<Make>([byPicture, byLine, whichLine, byName], rng)];
  const out: QuizRound[] = [];
  for (const e of champs) {
    if (out.length === ROUNDS) break;
    const r = order[out.length](e, rng);
    if (r) out.push(r);
  }
  return out;
}

export function SkinMode({ meta }: { meta: ModeMeta }) {
  return <RoundQuiz meta={meta as ModeMeta & { key: ModeKey }} build={build} question={L('Quel est ce skin ?', 'Which skin is this?')} />;
}
