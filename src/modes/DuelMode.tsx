import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Crown, RotateCcw, SkipForward, Swords, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { Confetti } from '../components/Confetti';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { Masked } from '../components/WrongGuesses';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { pick } from '../lib/random';

type Clue = 'splash' | 'emoji' | 'quote' | 'silhouette';
const CLUES: Clue[] = ['splash', 'emoji', 'quote', 'silhouette'];
const MAX_LEVEL = 4;
const MAX_GUESSES = 8;
const ZOOM = [3.5, 2.6, 1.9, 1.4, 1];
const LIGHT = ['grayscale(1) brightness(0.16) contrast(7)', 'grayscale(1) brightness(0.32) contrast(3.6)', 'grayscale(1) brightness(0.55) contrast(2.2)', 'grayscale(0.6) brightness(0.85)', 'none'];

const hasQuote = (c: Champion) => c.quote.length > 8 && !/^(\*|\.\.\.|Ok)/.test(c.quote);

interface Round {
  target: Champion;
  clue: Clue;
  origin: { x: number; y: number };
}

function newRound(): Round {
  const clue = pick(CLUES);
  const pool = clue === 'quote' ? CHAMPIONS.filter(hasQuote) : CHAMPIONS;
  return { target: pick(pool), clue, origin: { x: 20 + Math.random() * 60, y: 15 + Math.random() * 50 } };
}

const CLUE_NAME: Record<Clue, () => string> = {
  splash: () => 'Splash Art',
  emoji: () => L('Émojis', 'Emojis'),
  quote: () => L('Citation', 'Quote'),
  silhouette: () => 'Silhouette',
};

function ClueView({ round, level, revealed }: { round: Round; level: number; revealed: boolean }) {
  const { target, clue, origin } = round;
  const lv = revealed ? MAX_LEVEL : level;
  if (clue === 'splash')
    return (
      <div className="relative aspect-[1215/717] overflow-hidden bg-void">
        <ChampionImage
          id={target.id}
          variant="splash"
          eager
          className="absolute inset-0"
          imgClassName="transition-transform duration-700"
          imgStyle={{ transform: `scale(${ZOOM[lv]})`, transformOrigin: `${origin.x}% ${origin.y}%` }}
        />
      </div>
    );
  if (clue === 'silhouette')
    return (
      <div className="relative mx-auto aspect-[308/560] max-h-[420px] overflow-hidden bg-void">
        <ChampionImage id={target.id} variant="loading" eager className="absolute inset-0" imgClassName="transition-[filter] duration-700" imgStyle={{ filter: LIGHT[lv] }} />
      </div>
    );
  if (clue === 'emoji')
    return (
      <div className="flex flex-wrap justify-center gap-3 py-6">
        {target.emojis.map((e, i) => (
          <span key={i} className={`hx-hex flex h-16 w-[72px] items-center justify-center text-3xl ${i <= lv ? 'bg-gradient-to-br from-void-teal to-void' : 'bg-gold-4/20 text-transparent'}`}>
            {i <= lv ? e : '•'}
          </span>
        ))}
      </div>
    );
  return (
    <div className="space-y-3 px-2 py-6 text-center">
      <p className="font-display text-xl italic text-gold-1 sm:text-2xl">
        « <Masked text={target.quote} champion={target} /> »
      </p>
      <div className="flex flex-wrap justify-center gap-2 text-xs">
        {lv >= 1 && <span className="hx-chip">{tv(target.regions[0])}</span>}
        {lv >= 2 && <span className="hx-chip">{target.positions.join(' / ')}</span>}
        {lv >= 3 && <span className="hx-chip">{target.releaseYear}</span>}
        {lv >= 4 && <span className="hx-chip">{target.title}</span>}
      </div>
    </div>
  );
}

export function DuelMode({ meta }: { meta: ModeMeta }) {
  const [phase, setPhase] = useState<'setup' | 'play' | 'over'>('setup');
  const [names, setNames] = useState([L('Joueur 1', 'Player 1'), L('Joueur 2', 'Player 2')]);
  const [goal, setGoal] = useState(5);
  const [scores, setScores] = useState([0, 0]);
  const [turn, setTurn] = useState(0);
  const [round, setRound] = useState<Round>(newRound);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [roundWinner, setRoundWinner] = useState<number | null | 'none'>(null);
  const [shake, setShake] = useState(0);
  const level = Math.min(MAX_LEVEL, guessed.length);
  const starter = useMemo(() => (scores[0] + scores[1]) % 2, [scores]);

  const start = () => {
    sfx.click();
    setScores([0, 0]);
    setTurn(0);
    setRound(newRound());
    setGuessed([]);
    setRoundWinner(null);
    setPhase('play');
  };

  const guess = (c: Champion) => {
    if (roundWinner !== null) return;
    if (c.id === round.target.id) {
      sfx.correct();
      setRoundWinner(turn);
      const next = scores.map((s, i) => (i === turn ? s + 1 : s));
      setScores(next);
      if (next[turn] >= goal) {
        window.setTimeout(() => {
          sfx.victory();
          unlock('duel_play');
          setPhase('over');
        }, 1600);
      }
      return;
    }
    sfx.wrong();
    setShake((s) => s + 1);
    const list = [...guessed, c.id];
    setGuessed(list);
    if (list.length >= MAX_GUESSES) setRoundWinner('none');
    else setTurn((t) => 1 - t);
  };

  const skip = () => {
    sfx.click();
    setGuessed((g) => [...g, `skip-${g.length}`]);
    setTurn((t) => 1 - t);
  };

  const nextRound = () => {
    sfx.click();
    setRound(newRound());
    setGuessed([]);
    setRoundWinner(null);
    setTurn(1 - starter);
  };

  const winner = scores[0] >= goal ? 0 : scores[1] >= goal ? 1 : null;

  return (
    <ModeShell meta={meta} daily={false} onDailyChange={() => {}} noSwitch epoch={false}>
      {phase === 'setup' && (
        <div className="hx-panel relative mx-auto max-w-xl space-y-5 p-6 sm:p-8" data-testid="duel-setup">
          <Corners size={22} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <label key={i} className="block">
                <span className={`mb-2 block font-display text-xs font-bold uppercase tracking-[0.2em] ${i === 0 ? 'text-magic' : 'text-gold-2'}`}>{L('Joueur', 'Player')} {i + 1}</span>
                <input className="hx-input !py-2.5" value={names[i]} maxLength={16} onChange={(e) => setNames((n) => n.map((x, k) => (k === i ? e.target.value : x)))} data-testid={`duel-name-${i}`} />
              </label>
            ))}
          </div>
          <div>
            <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">{L('Points pour gagner', 'Points to win')}</p>
            <div className="flex gap-2">
              {[3, 5, 7].map((n) => (
                <button key={n} onClick={() => setGoal(n)} className={`flex-1 border py-2 font-mono text-sm font-bold transition ${goal === n ? 'border-magic bg-magic/15 text-gold-1' : 'border-gold-4/60 text-gold-2 hover:border-gold-2'}`}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <button className="hx-btn hx-btn-magic w-full" onClick={start} data-testid="duel-start">
            <Swords className="h-4 w-4" /> {L('Lancer le duel', 'Start the duel')}
          </button>
        </div>
      )}

      {phase !== 'setup' && (
        <div className="mx-auto max-w-3xl">
          <div className="mb-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3" data-testid="duel-score">
            {[0, 1].map((i) => (
              <div
                key={i}
                className={`flex items-center gap-3 border p-3 transition ${i === 1 ? 'order-3 flex-row-reverse text-right' : ''} ${turn === i && phase === 'play' && roundWinner === null ? (i === 0 ? 'border-magic bg-magic/10 shadow-magic' : 'border-gold-2 bg-gold-3/10 shadow-gold') : 'border-gold-4/50'}`}
              >
                <span className={`font-mono text-3xl font-bold ${i === 0 ? 'text-magic' : 'text-gold-2'}`}>{scores[i]}</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-1">{names[i] || `${L('Joueur', 'Player')} ${i + 1}`}</p>
                  {turn === i && phase === 'play' && roundWinner === null && <p className="text-[12px] uppercase tracking-wider text-gold-2/70">{L('À toi de jouer', 'Your turn')}</p>}
                </div>
              </div>
            ))}
            <span className="order-2 font-mono text-xs text-gold-4">/{goal}</span>
          </div>

          {phase === 'play' && (
            <>
              <div className="hx-panel relative p-3" data-testid="duel-clue">
                <Corners size={18} />
                <p className="mb-2 text-center font-mono text-[12px] uppercase tracking-[0.3em] text-gold-3">
                  {L('Indice', 'Clue')} : {CLUE_NAME[round.clue]()} · {L('niveau', 'level')} {level + 1}/{MAX_LEVEL + 1}
                </p>
                <ClueView key={`${round.target.id}-${round.clue}`} round={round} level={level} revealed={roundWinner !== null} />
              </div>
              <AnimatePresence mode="wait">
                {roundWinner === null ? (
                  <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto mt-6 max-w-xl space-y-3">
                    <ChampionSearch onSelect={guess} exclude={guessed} shake={shake} />
                    <div className="flex justify-center">
                      <button className="hx-btn-ghost" onClick={skip}>
                        <SkipForward className="h-3.5 w-3.5" /> {L('Passer mon tour', 'Pass my turn')}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-col items-center gap-3 text-center" data-testid="duel-round-result">
                    <p className="font-display text-lg uppercase tracking-[0.16em] text-gold-1">
                      {roundWinner === 'none' ? L('Personne n’a trouvé…', 'Nobody found it…') : `${names[roundWinner]} ${L('marque le point !', 'scores!')}`}
                    </p>
                    <p className="text-sm text-gold-1/70">
                      {L('C’était', 'It was')} <strong className="text-gold-1">{round.target.name}</strong>
                    </p>
                    {winner === null && (
                      <button className="hx-btn hx-btn-magic" onClick={nextRound} data-testid="duel-next">
                        {L('Manche suivante', 'Next round')} <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {phase === 'over' && winner !== null && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="hx-panel relative overflow-hidden p-8 text-center" data-testid="duel-over">
              <Confetti fire />
              <Corners size={22} />
              <Crown className="mx-auto h-12 w-12 text-magic" />
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-gold-3">{L('Vainqueur du duel', 'Duel winner')}</p>
              <p className="hx-title hx-gold-text mt-1 text-4xl font-black">{names[winner]}</p>
              <p className="mt-2 font-mono text-2xl text-gold-1">
                {scores[0]} – {scores[1]}
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button className="hx-btn hx-btn-magic" onClick={start}>
                  <RotateCcw className="h-4 w-4" /> {L('Revanche', 'Rematch')}
                </button>
                <button className="hx-btn" onClick={() => setPhase('setup')}>
                  <Trophy className="h-4 w-4" /> {L('Nouveaux joueurs', 'New players')}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </ModeShell>
  );
}
