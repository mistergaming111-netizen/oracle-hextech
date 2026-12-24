import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Flag, ScrollText, Skull, Tag } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { Hint } from '../components/Hint';
import { ModeShell } from '../components/ModeShell';
import { VictoryPanel } from '../components/VictoryPanel';
import { Masked } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { CLASSIC_COLUMNS, compareChampions, VERDICT_EMOJI, type CellResult, type Verdict } from '../lib/compare';
import { L } from '../lib/i18n';
import { formatDateFr, playKey } from '../lib/random';
import { pointsForAttempts } from '../lib/storage';

const FLIP_DELAY = 0.32;
const FLIP_DURATION = 0.5;
const HARDCORE_MAX = 6;

const VERDICT_STYLE: Record<Verdict, string> = {
  exact: 'bg-gradient-to-b from-[#22c55e] to-ok border-[#86efac]/60 shadow-[0_0_22px_-6px_rgba(22,163,74,.9)]',
  partial: 'bg-gradient-to-b from-[#f59e0b] to-mid border-[#fcd34d]/60 shadow-[0_0_22px_-6px_rgba(217,119,6,.9)]',
  wrong: 'bg-gradient-to-b from-[#ef4444] to-ko border-[#fca5a5]/40',
};

export function ClassicMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('classic');
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [revealing, setRevealing] = useState(false);
  const [shake, setShake] = useState(0);
  const timer = useRef<number>();
  const hardcore = g.extra.hardcore === '1';

  useEffect(() => {
    setFresh(new Set());
    setRevealing(false);
  }, [g.seed]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onGuess = (c: Champion) => {
    sfx.click();
    setFresh((f) => new Set(f).add(c.id));
    setRevealing(true);
    const correct = g.guess(c, hardcore ? ['hardcore'] : [], hardcore ? 2 : 1);
    if (!correct) setShake((s) => s + 1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRevealing(false), (8 * FLIP_DELAY + FLIP_DURATION) * 1000 + 150);
  };

  const rows = useMemo(() => g.guesses.map((c) => ({ c, cells: compareChampions(c, g.target) })), [g.guesses, g.target]);
  const attempts = g.guesses.length;
  const showResult = g.done && !revealing;

  // Hardcore : la partie est perdue après 6 essais ratés.
  const { giveUp, done } = g;
  useEffect(() => {
    if (hardcore && !done && !revealing && attempts >= HARDCORE_MAX) giveUp();
  }, [hardcore, done, revealing, attempts, giveUp]);

  const shareText = useMemo(() => {
    const lines = [...rows].reverse().map((r) => r.cells.map((x) => VERDICT_EMOJI[x.verdict]).join(''));
    const head = `Oracle Hextech ✦ ${L('Classique', 'Classic')} ${g.daily ? formatDateFr(playKey()) : '∞'}${hardcore ? ' 💀 Hardcore' : ''}`;
    const res = g.won ? `${L('Trouvé en', 'Found in')} ${attempts} ${L('essai', 'guess')}${attempts > 1 ? L('s', 'es') : ''}` : `${L('Abandon après', 'Gave up after')} ${attempts} ${L('essais', 'guesses')}`;
    const shown = lines.length > 8 ? [...lines.slice(0, 7), `… +${lines.length - 7}`] : lines;
    return [head, res, ...shown].join('\n');
  }, [rows, g.daily, g.won, attempts, hardcore]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <div className="mx-auto max-w-2xl space-y-4">
        {!g.done && (
          <>
            <ChampionSearch onSelect={onGuess} exclude={g.guesses.map((c) => c.id)} shake={shake} />
            <div className="flex items-center justify-between gap-2 text-xs text-gold-2/70">
              <span>
                {L('Essais', 'Guesses')} : <span className={`font-mono font-bold ${hardcore ? 'text-ko' : 'text-gold-1'}`}>{attempts}{hardcore && ` / ${HARDCORE_MAX}`}</span>
              </span>
              {attempts === 0 && (
                <button
                  className={`hx-btn-ghost ${hardcore ? '!border-ko !bg-ko/20 !text-gold-1' : ''}`}
                  aria-pressed={hardcore}
                  onClick={() => {
                    sfx.click();
                    g.setExtra('hardcore', hardcore ? '0' : '1');
                  }}
                  data-testid="hardcore-btn"
                >
                  <Skull className="h-3.5 w-3.5" /> Hardcore {hardcore ? L('activé', 'on') : ''}
                </button>
              )}
              {attempts > 0 && (
                <button className="hx-btn-ghost" onClick={g.giveUp}>
                  <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
                </button>
              )}
            </div>
          </>
        )}
        {hardcore && !g.done && (
          <div className="border border-ko/60 bg-ko/10 px-4 py-2 text-center text-xs text-gold-1/85" data-testid="hardcore-banner">
            <Skull className="mr-1.5 inline h-3.5 w-3.5 text-ko" />
            {L(`Hardcore : ${HARDCORE_MAX} essais maximum, aucun indice, points ×2.`, `Hardcore: ${HARDCORE_MAX} guesses max, no hints, points ×2.`)}
          </div>
        )}
        <div className={`flex gap-3 ${hardcore && !g.done ? 'hidden' : ''}`}>
          <Hint icon={Tag} label="Titre" unlockAt={4} current={attempts} forceOpen={g.done}>
            <span className="font-display italic text-gold-1">« {g.target.title} »</span>
          </Hint>
          <Hint icon={ScrollText} label={L('Extrait de lore', 'Lore excerpt')} unlockAt={7} current={attempts} forceOpen={g.done}>
            <Masked text={g.target.loreSnippet} champion={g.target} />
          </Hint>
        </div>
      </div>

      {showResult && (
        <div className="mt-8">
          <VictoryPanel
            champion={g.target}
            won={g.won}
            attempts={attempts}
            daily={g.daily}
            shareText={shareText}
            onNext={() => (g.daily ? g.setDaily(false) : g.next())}
            points={g.won ? Math.round(pointsForAttempts(attempts) * (g.daily ? 1.5 : 1) * (hardcore ? 2 : 1)) : 0}
          />
        </div>
      )}

      <ClassicGrid rows={rows} fresh={fresh} targetId={g.target.id} />

      <Legend />
    </ModeShell>
  );
}

/** Grille du Classique (en-têtes + lignes), réutilisée par le Défi entre amis. */
export function ClassicGrid({ rows, fresh, targetId }: { rows: { c: Champion; cells: CellResult[] }[]; fresh: Set<string>; targetId: string }) {
  if (!rows.length) return null;
  return (
    <>
      <p className="mt-8 text-center text-[12px] uppercase tracking-[0.25em] text-gold-2/50 md:hidden">← {L('Fais glisser pour voir toutes les colonnes', 'Swipe to see every column')} →</p>
      <div className="mt-2 overflow-x-auto pb-4 md:mt-8" data-testid="classic-grid">
        <div className="mx-auto w-max min-w-full">
          <div className="flex justify-center gap-1.5 sm:gap-2">
            {CLASSIC_COLUMNS().map((c) => (
              <div key={c} className="w-[74px] border-b-2 border-gold-3 pb-2 text-center text-[12px] font-bold uppercase tracking-[0.14em] text-gold-2 sm:w-[86px]">
                {c}
              </div>
            ))}
          </div>
          <div className="mt-2 space-y-1.5 sm:space-y-2">
            {rows.map(({ c, cells }) => (
              <GuessRow key={c.id} champion={c} cells={cells} animate={fresh.has(c.id)} correct={c.id === targetId} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function GuessRow({ champion, cells, animate, correct }: { champion: Champion; cells: CellResult[]; animate: boolean; correct: boolean }) {
  return (
    <div className="perspective flex justify-center gap-1.5 sm:gap-2">
      <motion.div
        initial={animate ? { rotateY: 90, opacity: 0 } : false}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: FLIP_DURATION, ease: 'easeOut' }}
        className={`relative h-[74px] w-[74px] border-2 sm:h-[86px] sm:w-[86px] ${correct ? 'border-ok' : 'border-gold-3'}`}
      >
        <ChampionImage id={champion.id} alt={champion.name} className="h-full w-full" />
        <span className="absolute inset-x-0 bottom-0 truncate bg-void/80 px-1 text-center text-[11px] font-bold uppercase tracking-wider text-gold-1">{champion.name}</span>
      </motion.div>
      {cells.map((cell, i) => (
        <motion.div
          key={cell.key}
          initial={animate ? { rotateY: 90, opacity: 0 } : false}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: FLIP_DURATION, delay: animate ? (i + 1) * FLIP_DELAY : 0, ease: 'easeOut' }}
          onAnimationStart={() => {
            if (animate) window.setTimeout(() => sfx.tile(cell.verdict), ((i + 1) * FLIP_DELAY + FLIP_DURATION * 0.6) * 1000);
          }}
          className={`relative flex h-[74px] w-[74px] flex-col items-center justify-center border px-1 text-center sm:h-[86px] sm:w-[86px] ${VERDICT_STYLE[cell.verdict]}`}
          title={cell.label}
        >
          {cell.arrow && (
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
              {cell.arrow === 'up' ? <ArrowUp className="h-14 w-14" strokeWidth={3} /> : <ArrowDown className="h-14 w-14" strokeWidth={3} />}
            </span>
          )}
          <span className={`relative leading-tight text-white drop-shadow ${cell.key === 'year' ? 'font-mono text-base font-bold' : 'text-[12px] font-bold sm:text-[12px]'}`}>
            {cell.values.map((v) => (
              <span key={v} className="block">
                {v}
              </span>
            ))}
            {cell.arrow && <span className="block text-sm">{cell.arrow === 'up' ? '⬆️' : '⬇️'}</span>}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function Legend() {
  const items: [string, string][] = [
    ['bg-ok', L('Correct', 'Correct')],
    ['bg-mid', L('Partiel', 'Partial')],
    ['bg-ko', L('Incorrect', 'Wrong')],
  ];
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-gold-2/70">
      {items.map(([c, l]) => (
        <span key={l} className="flex items-center gap-2">
          <span className={`h-3.5 w-3.5 ${c}`} /> {l}
        </span>
      ))}
      <span className="flex items-center gap-1">
        <ArrowUp className="h-3.5 w-3.5" /> {L('Plus récent', 'Newer')}
      </span>
      <span className="flex items-center gap-1">
        <ArrowDown className="h-3.5 w-3.5" /> {L('Plus ancien', 'Older')}
      </span>
    </div>
  );
}
