import { tv } from '../lib/labels';
import { getLang, L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, Clock, Coffee, Copy, RotateCcw, Trophy, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { LORE_QUESTIONS, type LoreQuestion } from '../data/lore';
import PLUS from '../data/lore_plus.json';
import type { ModeMeta } from '../data/modes';
import { useCountdown } from '../hooks/useCountdown';
import { useTextes, type Textes } from '../hooks/useTextes';
import { sfx } from '../lib/audio';
import { autoLore } from '../lib/loreAuto';
import { dailyRng, formatDateFr, shuffle, playKey } from '../lib/random';
import { copyText } from '../lib/share';
import { loadRun, recordResult, saveDaily } from '../lib/storage';

const COUNT = 10;
const TIME = 20;

interface Round {
  q: LoreQuestion;
  order: number[];
}

interface Saved {
  timed: boolean;
  answers: (number | null)[];
  points: number;
  done: boolean;
}

type Both = { theme: LoreQuestion['theme']; answer: number; fr: Omit<LoreQuestion, 'id' | 'theme' | 'answer'>; en: Omit<LoreQuestion, 'id' | 'theme' | 'answer'> };
const WRITTEN: LoreQuestion[] = [...LORE_QUESTIONS, ...(PLUS as unknown as Both[]).map((q, i) => ({ id: `p${i}`, theme: q.theme, answer: q.answer, ...(getLang() === 'en' ? q.en : q.fr) }))];
/** Questions posées récemment en Infini : elles attendent leur tour. */
const asked: string[] = [];

/** Sept questions écrites, trois tirées des fiches officielles. */
function buildRounds(rng: () => number, textes: Textes, daily: boolean): Round[] {
  const pool = daily ? WRITTEN : WRITTEN.filter((q) => !asked.includes(q.id));
  const mine = shuffle(pool.length >= 7 ? pool : WRITTEN, rng).slice(0, 7);
  if (!daily) { asked.push(...mine.map((q) => q.id)); asked.splice(0, Math.max(0, asked.length - Math.floor(WRITTEN.length * 0.75))); }
  return shuffle([...mine, ...autoLore(COUNT - mine.length, textes, rng)], rng)
    .map((q) => ({ q, order: shuffle([0, 1, 2, 3], rng) }));
}

export function LoreMode({ meta }: { meta: ModeMeta }) {
  const [daily, setDaily] = useState(true);
  const [seedTick, setSeedTick] = useState(0);
  const textes = useTextes();
  const rounds = useMemo(() => buildRounds(daily ? dailyRng('lore') : Math.random, textes ?? {}, daily), [daily, seedTick, textes]);
  const savedDaily = useMemo(() => (daily ? loadRun<Saved>('lore') : null), [daily]);

  const [phase, setPhase] = useState<'intro' | 'play' | 'done'>(savedDaily?.done ? 'done' : 'intro');
  const [timed, setTimed] = useState(savedDaily?.timed ?? true);
  const [answers, setAnswers] = useState<(number | null)[]>(savedDaily?.answers ?? []);
  const [points, setPoints] = useState(savedDaily?.points ?? 0);
  const [selected, setSelected] = useState<number | null | undefined>(undefined);
  const [left, setLeft] = useState(TIME);
  const tickRef = useRef<number>();

  const idx = answers.length;
  const round = rounds[Math.min(idx, rounds.length - 1)];
  const answered = selected !== undefined;

  const reset = useCallback((d: boolean) => {
    const s = d ? loadRun<Saved>('lore') : null;
    setPhase(s?.done ? 'done' : 'intro');
    setAnswers(s?.answers ?? []);
    setPoints(s?.points ?? 0);
    setSelected(undefined);
    setLeft(TIME);
  }, []);

  const changeDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    setDaily(d);
    reset(d);
  };

  useEffect(() => {
    if (daily && phase !== 'intro') saveDaily<Saved>('lore', { timed, answers, points, done: phase === 'done' });
  }, [daily, timed, answers, points, phase]);

  const answer = useCallback(
    (choice: number | null) => {
      if (selected !== undefined) return;
      window.clearInterval(tickRef.current);
      setSelected(choice);
      const correct = choice === round.q.answer;
      if (correct) {
        sfx.correct();
        setPoints((p) => p + (timed ? 30 + left * 2 : 30));
      } else sfx.wrong();
    },
    [selected, round, timed, left],
  );

  // Chronomètre
  useEffect(() => {
    if (phase !== 'play' || !timed || answered) return;
    tickRef.current = window.setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          window.clearInterval(tickRef.current);
          return 0;
        }
        if (l <= 6) sfx.tick();
        return l - 1;
      });
    }, 1000);
    return () => window.clearInterval(tickRef.current);
  }, [phase, timed, answered, idx]);

  useEffect(() => {
    if (left === 0 && phase === 'play' && timed && !answered) answer(null);
  }, [left, phase, timed, answered, answer]);

  const next = () => {
    sfx.click();
    const nextAnswers = [...answers, selected ?? null];
    setAnswers(nextAnswers);
    setSelected(undefined);
    setLeft(TIME);
    if (nextAnswers.length >= COUNT) {
      setPhase('done');
      const correct = nextAnswers.filter((a, i) => a === rounds[i].q.answer).length;
      recordResult({ mode: 'lore', won: correct >= 6, daily, points, value: correct, attempts: undefined });
      if (correct >= 6) sfx.victory();
    }
  };

  const start = (t: boolean) => {
    sfx.click();
    setTimed(t);
    setAnswers([]);
    setPoints(0);
    setSelected(undefined);
    setLeft(TIME);
    setPhase('play');
  };

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={changeDaily}>
      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div key="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="hx-panel relative mx-auto max-w-2xl p-8 text-center">
            <Corners />
            <h2 className="hx-title text-xl font-bold">{L('Les archives de Runeterra', 'The archives of Runeterra')}</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-gold-1/75">
              {L(`${COUNT} questions sur l'histoire, les rivalités légendaires, les factions et les grands événements. Une explication détaillée suit chaque réponse.`, `${COUNT} questions about history, legendary rivalries, factions and major events. A detailed explanation follows each answer.`)}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button className="hx-btn hx-btn-magic flex-col !py-5" disabled={!textes} onClick={() => start(true)} data-testid="lore-timed">
                <Clock className="h-6 w-6" />
                Chrono
                <span className="font-sans text-[12px] font-medium normal-case tracking-normal text-gold-1/60">{TIME} s {L('par question · bonus de vitesse', 'per question · speed bonus')}</span>
              </button>
              <button className="hx-btn flex-col !py-5" disabled={!textes} onClick={() => start(false)} data-testid="lore-relax">
                <Coffee className="h-6 w-6" />
                {L('Détente', 'Relaxed')}
                <span className="font-sans text-[12px] font-medium normal-case tracking-normal text-gold-1/60">{L('Prends ton temps, lis le lore', 'Take your time, read the lore')}</span>
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'play' && round && (
          <motion.div key={`q-${idx}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40, pointerEvents: 'none' }} transition={{ duration: 0.35 }} className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex gap-1">
                {rounds.map((r, i) => (
                  <span
                    key={r.q.id}
                    className={`h-2 w-5 sm:w-8 ${
                      i < idx ? (answers[i] === r.q.answer ? 'bg-ok' : 'bg-ko') : i === idx ? 'bg-gold-2' : 'bg-gold-4/30'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-sm text-gold-2">
                <span className="text-gold-1">{idx + 1}</span>/{COUNT} · <span className="text-magic">{points}</span> pts
              </span>
            </div>

            <div className="hx-panel relative p-6 sm:p-8" data-testid="lore-question">
              <Corners />
              <div className="flex items-start justify-between gap-4">
                <span className="hx-chip">{tv(round.q.theme)}</span>
                {timed && (
                  <span className={`flex items-center gap-1 font-mono text-lg font-bold ${left <= 5 ? 'text-ko' : 'text-magic'}`}>
                    <Clock className="h-4 w-4" /> {String(left).padStart(2, '0')}
                  </span>
                )}
              </div>
              {timed && (
                <div className="mt-3 h-1 w-full bg-void">
                  <div className={`h-full transition-all duration-1000 ease-linear ${left <= 5 ? 'bg-ko' : 'bg-gradient-to-r from-magic-deep to-magic'}`} style={{ width: `${(left / TIME) * 100}%` }} />
                </div>
              )}
              <h2 className="mt-5 font-display text-xl font-bold leading-snug text-gold-1 sm:text-2xl">{round.q.question}</h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {round.order.map((ci, i) => {
                  const isAnswer = ci === round.q.answer;
                  const isChosen = selected === ci;
                  const st = !answered ? 'idle' : isAnswer ? 'right' : isChosen ? 'wrong' : 'dim';
                  return (
                    <button
                      key={ci}
                      disabled={answered}
                      onClick={() => answer(ci)}
                      className={`group flex items-center gap-3 border p-4 text-left text-sm transition ${
                        st === 'idle'
                          ? 'border-gold-4 bg-void/60 hover:border-magic hover:bg-magic-deep/20'
                          : st === 'right'
                            ? 'border-ok bg-ok/20'
                            : st === 'wrong'
                              ? 'hx-shake border-ko bg-ko/20'
                              : 'border-gold-4/30 opacity-50'
                      }`}
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-xs font-bold ${st === 'right' ? 'border-ok text-ok' : st === 'wrong' ? 'border-ko text-ko' : 'border-gold-3 text-gold-2 group-hover:border-magic group-hover:text-magic'}`}>
                        {st === 'right' ? <Check className="h-4 w-4" /> : st === 'wrong' ? <X className="h-4 w-4" /> : 'ABCD'[i]}
                      </span>
                      <span className="text-gold-1/90">{round.q.choices[ci]}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {answered && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                    <div className="mt-6 border-l-2 border-magic bg-magic-deep/15 p-4">
                      <p className={`mb-1 font-display text-sm font-bold uppercase tracking-[0.18em] ${selected === round.q.answer ? 'text-ok' : 'text-ko'}`}>
                        {selected === round.q.answer ? L('Exact !', 'Correct!') : selected === null ? L('Temps écoulé', 'Time’s up') : L('Raté', 'Missed')}
                      </p>
                      <p className="text-sm leading-relaxed text-gold-1/85" data-testid="lore-explanation">
                        {round.q.explanation}
                      </p>
                    </div>
                    <div className="mt-5 flex justify-end">
                      <button className="hx-btn hx-btn-magic" onClick={next} data-testid="lore-next">
                        {idx + 1 >= COUNT ? L('Voir le bilan', 'See results') : L('Question suivante', 'Next question')} <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {phase === 'done' && (
          <LoreResults
            key="done"
            rounds={rounds}
            answers={answers}
            points={points}
            daily={daily}
            onReplay={() => {
              if (daily) changeDaily(false);
              else {
                setSeedTick((t) => t + 1);
                reset(false);
              }
            }}
          />
        )}
      </AnimatePresence>
    </ModeShell>
  );
}

function LoreResults({ rounds, answers, points, daily, onReplay }: { rounds: Round[]; answers: (number | null)[]; points: number; daily: boolean; onReplay: () => void }) {
  const countdown = useCountdown();
  const [copied, setCopied] = useState(false);
  const correct = answers.filter((a, i) => a === rounds[i]?.q.answer).length;
  const rank = correct === 10 ? L('Archiviste suprême', 'Supreme archivist') : correct >= 8 ? L('Érudit de Piltover', 'Piltover scholar') : correct >= 6 ? L('Lettré de Demacia', 'Demacian scribe') : correct >= 4 ? L('Apprenti de Zaun', 'Zaunite apprentice') : L('Recrue de la Brume', 'Mist recruit');
  const share = [`Oracle Hextech ✦ Lore ${daily ? formatDateFr(playKey()) : '∞'}`, `${correct}/10 · ${points} pts · ${rank}`, answers.map((a, i) => (a === rounds[i]?.q.answer ? '🟩' : '🟥')).join('')].join('\n');

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="hx-panel relative mx-auto max-w-2xl p-8 text-center" data-testid="lore-results">
      <Corners />
      <Trophy className="mx-auto h-10 w-10 text-gold-2" />
      <p className="mt-3 font-mono text-6xl font-bold text-gold-1">
        {correct}
        <span className="text-2xl text-gold-4">/10</span>
      </p>
      <p className="hx-title mt-2 text-lg font-bold text-magic">{rank}</p>
      <p className="mt-1 font-mono text-sm text-gold-2">+{points} points Hextech</p>
      <div className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-1.5">
        {rounds.map((r, i) => (
          <span key={r.q.id} title={r.q.question} className={`flex h-8 w-8 items-center justify-center font-mono text-xs font-bold ${answers[i] === r.q.answer ? 'bg-ok' : 'bg-ko'}`}>
            {i + 1}
          </span>
        ))}
      </div>
      {daily && <p className="mt-6 text-xs text-gold-2/60">{L('Nouveau quiz dans', 'New quiz in')} <span className="font-mono text-magic">{countdown}</span></p>}
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          className="hx-btn"
          onClick={async () => {
            sfx.click();
            if (await copyText(share)) {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? L('Copié !', 'Copied!') : L('Partager', 'Share')}
        </button>
        <button className="hx-btn hx-btn-magic" onClick={onReplay} data-testid="lore-replay">
          <RotateCcw className="h-4 w-4" /> {daily ? L('Jouer en Infini', 'Play Endless') : L('Nouveau quiz', 'New quiz')}
        </button>
      </div>
    </motion.div>
  );
}
