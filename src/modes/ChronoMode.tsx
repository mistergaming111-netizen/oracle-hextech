import { motion, Reorder } from 'framer-motion';
import { ArrowDown, ArrowUp, Check, GripVertical, RotateCcw, Share2, Trophy } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Confetti } from '../components/Confetti';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { dailyRng, formatDateFr, playKey, shuffle } from '../lib/random';
import { copyText } from '../lib/share';
import { loadDaily, recordResult, saveDaily } from '../lib/storage';
import { Suite } from '../components/Suite';

const COUNT = 5;
const MAX_TRIES = 3;
const POINTS = [160, 110, 70];

interface Saved {
  order: string[];
  tries: string[][];
  done: boolean;
}

/** 5 champions aux années de sortie toutes différentes. */
function pickChampions(rng: () => number): Champion[] {
  const out: Champion[] = [];
  const years = new Set<number>();
  for (const c of shuffle(CHAMPIONS, rng)) {
    if (years.has(c.releaseYear)) continue;
    years.add(c.releaseYear);
    out.push(c);
    if (out.length === COUNT) break;
  }
  return out;
}

export function ChronoMode({ meta }: { meta: ModeMeta }) {
  const [daily, setDailyState] = useState(true);
  const [tick, setTick] = useState(0);
  const champs = useMemo(() => pickChampions(daily ? dailyRng('chrono') : Math.random), [daily, tick]);
  const solution = useMemo(() => [...champs].sort((a, b) => a.releaseYear - b.releaseYear).map((c) => c.id), [champs]);
  const initial = useMemo(() => {
    const s = daily ? loadDaily<Saved>('chrono') : null;
    return s ?? { order: champs.map((c) => c.id), tries: [], done: false };
  }, [daily, champs]);
  const [order, setOrder] = useState<string[]>(initial.order);
  const [tries, setTries] = useState<string[][]>(initial.tries);
  const recorded = useRef(initial.done);
  const [copied, setCopied] = useState(false);

  const last = tries[tries.length - 1];
  const won = !!last && last.every((id, i) => id === solution[i]);
  const done = won || tries.length >= MAX_TRIES;

  useEffect(() => {
    setOrder(initial.order);
    setTries(initial.tries);
    recorded.current = initial.done;
  }, [initial]);

  useEffect(() => {
    if (daily) saveDaily<Saved>('chrono', { order, tries, done });
  }, [daily, order, tries, done]);

  useEffect(() => {
    if (!done || recorded.current) return;
    recorded.current = true;
    const points = won ? Math.round(POINTS[tries.length - 1] * (daily ? 1.5 : 1)) : 0;
    recordResult({ mode: 'chrono', won, daily, attempts: tries.length, points, value: won ? MAX_TRIES - tries.length + 1 : 0 });
    if (won) sfx.victory();
    else sfx.defeat();
  }, [done, won, tries.length, daily]);

  const setDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    setDailyState(d);
    if (!d) setTick((t) => t + 1);
  };

  const validate = () => {
    if (done) return;
    const ok = order.every((id, i) => id === solution[i]);
    setTries((t) => [...t, order]);
    if (ok) sfx.correct();
    else sfx.wrong();
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= order.length || done) return;
    sfx.click();
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
  };

  const replay = () => {
    sfx.click();
    if (daily) setDaily(false);
    else setTick((t) => t + 1);
  };

  const shareText = [
    `Oracle Hextech ✦ ${meta.name} ${daily ? formatDateFr(playKey()) : '∞'}`,
    won ? `${L('Classé en', 'Sorted in')} ${tries.length}/${MAX_TRIES}` : L('Chronologie ratée', 'Timeline failed'),
    ...tries.map((t) => t.map((id, i) => (id === solution[i] ? '🟩' : '🟥')).join('')),
  ].join('\n');

  const lockedCorrect = (id: string, i: number) => !!last && last[i] === id && solution[i] === id;

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <div className="mx-auto max-w-xl">
        <div className="mb-3 flex items-center justify-between font-mono text-xs text-gold-2/70">
          <span>{L('Plus ancien', 'Oldest')} ↑</span>
          <span>
            {L('Tentative', 'Attempt')} <span className="text-magic">{Math.min(tries.length + (done ? 0 : 1), MAX_TRIES)}</span>/{MAX_TRIES}
          </span>
        </div>
        <Reorder.Group axis="y" values={order} onReorder={(o) => !done && setOrder(o)} className="space-y-2" data-testid="chrono-list">
          {order.map((id, i) => {
            const c = CHAMPION_BY_ID[id];
            const ok = done ? solution[i] === id : lockedCorrect(id, i);
            return (
              <Reorder.Item
                key={id}
                value={id}
                dragListener={!done}
                className={`hx-panel relative flex cursor-grab select-none items-center gap-3 p-2.5 active:cursor-grabbing ${ok ? '!border-ok bg-ok/10' : done ? '!border-ko/70' : ''}`}
                whileDrag={{ scale: 1.03, zIndex: 10, boxShadow: '0 20px 40px -12px rgba(0,0,0,.8)' }}
                data-testid="chrono-item"
              >
                <GripVertical className="h-5 w-5 shrink-0 text-gold-4" />
                <span className="w-5 text-center font-mono text-sm text-gold-3">{i + 1}</span>
                <ChampionImage id={c.id} alt={c.name} className="h-12 w-12 shrink-0 border border-gold-4" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-1">{c.name}</p>
                  <p className="truncate text-xs italic text-gold-2/60">{c.title}</p>
                </div>
                {done ? (
                  <span className={`font-mono text-sm font-bold ${ok ? 'text-ok' : 'text-ko'}`}>{c.releaseYear}</span>
                ) : (
                  <div className="flex flex-col">
                    <button className="p-2 text-gold-3 hover:text-magic disabled:opacity-20" onClick={() => move(i, -1)} disabled={i === 0} aria-label={L('Monter', 'Move up')}>
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gold-3 hover:text-magic disabled:opacity-20" onClick={() => move(i, 1)} disabled={i === order.length - 1} aria-label={L('Descendre', 'Move down')}>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                )}
                {ok && <Check className="h-4 w-4 shrink-0 text-ok" />}
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
        <p className="mt-3 text-center font-mono text-xs text-gold-2/70">↓ {L('Plus récent', 'Newest')}</p>

        {!done && (
          <div className="mt-6 flex flex-col items-center gap-2">
            <button className="hx-btn hx-btn-magic" onClick={validate} data-testid="chrono-validate">
              <Check className="h-4 w-4" /> {L('Valider l’ordre', 'Check the order')}
            </button>
            {last && (
              <p className="text-xs text-gold-2/70">
                {last.filter((id, i) => id === solution[i]).length}/{COUNT} {L('bien placés', 'correctly placed')}
              </p>
            )}
          </div>
        )}

        {done && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="hx-panel relative mt-8 p-6 text-center" data-testid="chrono-result">
            <Confetti fire={won} />
            <Corners size={20} />
            <Trophy className={`mx-auto h-9 w-9 ${won ? 'text-magic' : 'text-gold-4'}`} />
            <p className="mt-2 font-display text-xl uppercase tracking-[0.18em] text-gold-1">{won ? L('Chronologie parfaite', 'Perfect timeline') : L('Raté de peu', 'So close')}</p>
            {won && <p className="mt-1 font-mono text-sm text-magic">+{Math.round(POINTS[tries.length - 1] * (daily ? 1.5 : 1))} pts</p>}
            <pre className="mx-auto mt-4 w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 font-mono text-xs text-gold-1/70">{shareText}</pre>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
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
              <button className="hx-btn hx-btn-magic" onClick={replay}>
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
