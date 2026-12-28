import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, RotateCcw, Share2, Trophy, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ModeMeta } from '../data/modes';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { dailyRng, formatDateFr, playKey } from '../lib/random';
import { copyText } from '../lib/share';
import { loadRun, recordResult, saveDaily, type ModeKey } from '../lib/storage';
import { Confetti } from './Confetti';
import { Corners } from './Deco';
import { ModeShell } from './ModeShell';
import { Suite } from './Suite';

export interface QuizOption {
  label: string;
  correct: boolean;
  /** visuel au-dessus du texte */
  image?: ReactNode;
  /** texte affiché après la réponse (ex. la vérité pour une affirmation fausse) */
  detail?: string;
}

export interface QuizRound {
  /** question propre à cette manche, sinon celle du mode */
  question?: string;
  prompt: ReactNode;
  options: QuizOption[];
  /** explication affichée après la réponse */
  reveal?: ReactNode;
}

interface Saved {
  answers: number[];
  points: number;
  done: boolean;
}

interface Props {
  meta: ModeMeta & { key: ModeKey };
  build: (rng: () => number) => QuizRound[];
  question: string;
  /** disposition des options : liste verticale ou grille 2×2 */
  layout?: 'list' | 'grid';
}

const SPEED_WINDOW = 15000;

/** Moteur commun des quiz en 5 manches (Skin, Qui ment ?) avec Mode Jour sauvegardé. */
export function RoundQuiz({ meta, build, question, layout = 'grid' }: Props) {
  const mode = meta.key;
  const [daily, setDailyState] = useState(true);
  const [tick, setTick] = useState(0);
  const rounds = useMemo(() => build(daily ? dailyRng(mode) : Math.random), [daily, tick, build, mode]);
  const saved = useMemo(() => (daily ? loadRun<Saved>(mode) : null), [daily, mode]);
  const [answers, setAnswers] = useState<number[]>(saved?.answers ?? []);
  const [points, setPoints] = useState(saved?.points ?? 0);
  const [picked, setPicked] = useState<number | null>(null);
  const started = useRef(Date.now());
  const recorded = useRef(!!saved?.done);
  const [copied, setCopied] = useState(false);

  const index = answers.length;
  const done = index >= rounds.length;
  const correct = answers.filter((a, i) => rounds[i]?.options[a]?.correct).length;

  useEffect(() => {
    // La réponse en cours est gardée avec ses points : recharger la page ne permet pas de la rejouer.
    if (daily) saveDaily<Saved>(mode, { answers: picked === null ? answers : [...answers, picked], points, done });
  }, [daily, mode, answers, points, done, picked]);

  useEffect(() => {
    started.current = Date.now();
  }, [index, tick, daily]);

  useEffect(() => {
    if (done && !recorded.current) {
      recorded.current = true;
      recordResult({ mode, won: correct >= 3, daily, points, value: correct, flags: correct === rounds.length ? ['perfect'] : [] });
      if (correct >= 3) sfx.victory();
      else sfx.defeat();
    }
  }, [done, correct, daily, mode, points, rounds.length]);

  const setDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    setDailyState(d);
    const s = d ? loadRun<Saved>(mode) : null;
    setAnswers(s?.answers ?? []);
    setPoints(s?.points ?? 0);
    setPicked(null);
    recorded.current = !!s?.done;
    if (!d) setTick((t) => t + 1);
  };

  const answer = (i: number) => {
    if (picked !== null || done) return;
    const ok = rounds[index].options[i].correct;
    const speed = Math.max(0, 1 - (Date.now() - started.current) / SPEED_WINDOW);
    setPicked(i);
    if (ok) {
      sfx.correct();
      setPoints((p) => p + Math.round((40 + 40 * speed) * (daily ? 1.5 : 1)));
    } else sfx.wrong();
  };

  const nextRound = useCallback(() => {
    if (picked === null) return;
    sfx.click();
    setAnswers((a) => [...a, picked]);
    setPicked(null);
  }, [picked]);

  const replay = () => {
    sfx.click();
    if (daily) {
      setDaily(false);
      return;
    }
    setAnswers([]);
    setPoints(0);
    setPicked(null);
    recorded.current = false;
    setTick((t) => t + 1);
  };

  const shareText = [
    `Oracle Hextech ✦ ${meta.name} ${daily ? formatDateFr(playKey()) : '∞'}`,
    `${correct}/${rounds.length} · ${points} pts`,
    answers.map((a, i) => (rounds[i]?.options[a]?.correct ? '🟩' : '🟥')).join(''),
  ].join('\n');

  const round = rounds[Math.min(index, rounds.length - 1)];

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between font-mono text-xs text-gold-2/70">
          <div className="flex gap-1.5" aria-label={L('Progression', 'Progress')}>
            {rounds.map((r, i) => {
              const a = answers[i];
              const state = a === undefined ? (i === index ? 'now' : 'todo') : r.options[a].correct ? 'ok' : 'ko';
              return (
                <span
                  key={i}
                  className={`hx-diamond h-3.5 w-3.5 ${state === 'ok' ? 'bg-ok' : state === 'ko' ? 'bg-ko' : state === 'now' ? 'bg-magic shadow-magic' : 'bg-gold-4/40'}`}
                />
              );
            })}
          </div>
          <span>
            <span className="text-magic">{points}</span> pts
          </span>
        </div>

        {!done ? (
          <AnimatePresence mode="wait">
            <motion.div key={`${tick}-${index}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, pointerEvents: 'none' }} transition={{ duration: 0.3 }} className="hx-panel relative p-4 sm:p-6" data-testid="quiz-round">
              <Corners size={20} />
              <p className="mb-3 text-center font-mono text-[12px] uppercase tracking-[0.3em] text-gold-3">
                {L('Manche', 'Round')} {index + 1}/{rounds.length} : {round.question ?? question}
              </p>
              {round.prompt}
              <div className={`mt-5 grid gap-2.5 ${layout === 'grid' ? 'sm:grid-cols-2' : ''}`}>
                {round.options.map((o, i) => {
                  const show = picked !== null;
                  const state = !show ? 'idle' : o.correct ? 'ok' : i === picked ? 'ko' : 'dim';
                  return (
                    <motion.button
                      key={i}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => answer(i)}
                      disabled={show}
                      data-testid="quiz-option"
                      className={`group relative flex items-start gap-3 border px-4 py-3 text-left text-sm transition ${
                        state === 'ok'
                          ? 'border-ok bg-ok/20 text-white'
                          : state === 'ko'
                            ? 'hx-shake border-ko bg-ko/20 text-white'
                            : state === 'dim'
                              ? 'border-gold-4/30 text-gold-1/40'
                              : 'border-gold-4/60 bg-void/50 text-gold-1 hover:border-gold-2 hover:bg-void-3'
                      }`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-current font-mono text-[12px]">
                        {state === 'ok' ? <Check className="h-3 w-3" /> : state === 'ko' ? <X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1">
                        {o.image}
                        {o.label}
                        {show && o.detail && <span className="mt-1 block text-xs text-gold-1/70">{o.detail}</span>}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              {picked !== null && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex flex-col items-center gap-3">
                  {round.reveal && <div className="text-center text-sm text-gold-1/80">{round.reveal}</div>}
                  <button className="hx-btn hx-btn-magic" onClick={nextRound} data-testid="quiz-next" autoFocus>
                    {index + 1 < rounds.length ? L('Manche suivante', 'Next round') : L('Voir le résultat', 'See results')} <ChevronRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="hx-panel relative overflow-hidden p-6 text-center sm:p-10" data-testid="quiz-result">
            <Confetti fire={correct >= 4} />
            <Corners size={22} />
            <Trophy className={`mx-auto h-10 w-10 ${correct >= 3 ? 'text-magic' : 'text-gold-4'}`} />
            <p className="mt-3 font-mono text-5xl font-bold text-gold-1">
              {correct}
              <span className="text-2xl text-gold-2/60">/{rounds.length}</span>
            </p>
            <p className="mt-2 font-display text-lg uppercase tracking-[0.2em] text-gold-2">
              {correct === rounds.length ? L('Parfait !', 'Perfect!') : correct >= 3 ? L('Bien joué', 'Well played') : L('Retente ta chance', 'Try again')}
            </p>
            <p className="mt-1 font-mono text-sm text-magic">+{points} {L('points Hextech', 'Hextech points')}</p>
            <pre className="mx-auto mt-5 w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 font-mono text-xs text-gold-1/70">{shareText}</pre>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                className="hx-btn"
                onClick={async () => {
                  sfx.click();
                  if (await copyText(shareText)) {
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1800);
                  }
                }}
              >
                {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {copied ? L('Copié !', 'Copied!') : L('Partager', 'Share')}
              </button>
              <button className="hx-btn hx-btn-magic" onClick={replay} data-testid="quiz-replay">
                <RotateCcw className="h-4 w-4" /> {daily ? L('Continuer en Infini', 'Continue in Infinite') : L('Rejouer', 'Play again')}
              </button>
            </div>
            <Suite />
          </motion.div>
        )}
      </div>
    </ModeShell>
  );
}
