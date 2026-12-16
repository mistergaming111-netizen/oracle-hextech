import { ChampionImage } from '../components/ChampionImage';
import { RoundQuiz, type QuizRound } from '../components/RoundQuiz';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { ModeKey } from '../lib/storage';
import { L } from '../lib/i18n';
import { pick, shuffle } from '../lib/random';

const ROUNDS = 5;

/** Skins nommés (hors skin de base) de chaque champion qui en a au moins 2. */
const POOL = CHAMPIONS.map((c) => ({ c, skins: c.skins.filter((s) => s.num > 0 && s.name && s.name.toLowerCase() !== 'default') })).filter((x) => x.skins.length >= 2);

function build(rng: () => number): QuizRound[] {
  const champs = shuffle(POOL, rng).slice(0, ROUNDS);
  return champs.map(({ c, skins }) => {
    const answer = pick(skins, rng);
    // Pièges : jusqu'à 2 autres skins du même champion, complétés par des skins d'autres champions.
    const same = shuffle(skins.filter((s) => s.num !== answer.num), rng).slice(0, 2).map((s) => s.name);
    const others = shuffle(POOL.filter((x) => x.c.id !== c.id), rng)
      .slice(0, 3 - same.length)
      .map((x) => pick(x.skins, rng).name);
    const options = shuffle(
      [{ label: answer.name, correct: true }, ...[...same, ...others].filter((n) => n !== answer.name).slice(0, 3).map((label) => ({ label, correct: false }))],
      rng,
    );
    return {
      prompt: (
        <div className="relative aspect-[1215/717] overflow-hidden border border-gold-4/60 bg-void" data-testid="skin-frame">
          <ChampionImage key={`${c.id}-${answer.num}`} id={c.id} variant="splash" skin={answer.num} eager className="absolute inset-0" />
        </div>
      ),
      options,
      reveal: (
        <span>
          {L('C’était', 'It was')} <strong className="text-gold-1">{answer.name}</strong> · {c.name}
        </span>
      ),
    };
  });
}

export function SkinMode({ meta }: { meta: ModeMeta }) {
  return <RoundQuiz meta={meta as ModeMeta & { key: ModeKey }} build={build} question={L('Quel est ce skin ?', 'Which skin is this?')} />;
}
