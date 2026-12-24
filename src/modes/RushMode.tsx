import { tv } from '../lib/labels';
import { L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, FastForward, Flame, MapPin, Play, RotateCcw, Swords, Tag, Timer, Zap } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useCountdown } from '../hooks/useCountdown';
import { usePool } from '../hooks/useEpoch';
import { sfx } from '../lib/audio';
import { dailyRng, formatDateFr, shuffle, playKey } from '../lib/random';
import { copyText } from '../lib/share';
import { loadDaily, recordResult, saveDaily } from '../lib/storage';
import { Suite } from '../components/Suite';

const START_MS = 60_000;
const BONUS_MS = 4_000;
const SKIP_MS = 3_000;

interface Saved {
  score: number;
  found: string[];
  maxCombo: number;
  done: boolean;
}

function multiplier(combo: number) {
  return Math.min(4, 1 + Math.floor(combo / 3) * 0.5);
}

export function RushMode({ meta }: { meta: ModeMeta }) {
  const [daily, setDaily] = useState(true);
  const [runId, setRunId] = useState(0);
  const pool = usePool(daily);
  const queue = useMemo(() => shuffle(pool, daily ? dailyRng('rush') : Math.random), [daily, runId, pool]);
  const saved = useMemo(() => (daily ? loadDaily<Saved>('rush') : null), [daily]);

  const [phase, setPhase] = useState<'intro' | 'play' | 'over'>(saved?.done ? 'over' : 'intro');
  const [idx, setIdx] = useState(0);
  const [ms, setMs] = useState(START_MS);
  const [score, setScore] = useState(saved?.score ?? 0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(saved?.maxCombo ?? 0);
  const [found, setFound] = useState<string[]>(saved?.found ?? []);
  const [shake, setShake] = useState(0);
  const [flash, setFlash] = useState<{ id: number; text: string; ok: boolean } | null>(null);
  const endRef = useRef(0);
  const rafRef = useRef(0);
  const lastTick = useRef(0);

  const current = queue[idx % queue.length];

  const finish = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setMs(0);
    setPhase('over');
    sfx.defeat();
  }, []);

  // Boucle du chronomètre (précise au dixième)
  useEffect(() => {
    if (phase !== 'play') return;
    const loop = () => {
      const left = endRef.current - performance.now();
      if (left <= 0) {
        finish();
        return;
      }
      setMs(left);
      const sec = Math.ceil(left / 1000);
      if (sec <= 10 && sec !== lastTick.current) {
        lastTick.current = sec;
        sfx.tick();
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, finish]);

  // Enregistrement de fin de partie
  const recorded = useRef(false);
  useEffect(() => {
    if (phase === 'over' && !recorded.current && found.length + score > 0) {
      recorded.current = true;
      recordResult({
        mode: 'rush',
        won: found.length >= 5,
        daily,
        points: Math.round(score / 10),
        value: score,
        foundIds: found,
        flags: [...(found.length >= 10 ? ['found10'] : []), ...(maxCombo >= 18 ? ['combo4'] : [])],
      });
    }
    if (phase === 'over' && daily) saveDaily<Saved>('rush', { score, found, maxCombo, done: true });
  }, [phase, daily, score, found, maxCombo]);

  const start = () => {
    sfx.click();
    recorded.current = false;
    setIdx(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setFound([]);
    setMs(START_MS);
    lastTick.current = 0;
    endRef.current = performance.now() + START_MS;
    setPhase('play');
  };

  const showFlash = (text: string, ok: boolean) => setFlash({ id: Date.now(), text, ok });

  const onGuess = (c: Champion) => {
    if (phase !== 'play') return;
    if (c.id === current.id) {
      const nextCombo = combo + 1;
      const gained = Math.round(100 * multiplier(combo));
      sfx.correct();
      setScore((s) => s + gained);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setFound((f) => [...f, c.id]);
      endRef.current += BONUS_MS;
      showFlash(`+${gained} · +4 s`, true);
      setIdx((i) => i + 1);
    } else {
      sfx.wrong();
      setCombo(0);
      setShake((s) => s + 1);
      showFlash(L('Combo brisé', 'Combo broken'), false);
    }
  };

  const skip = () => {
    sfx.click();
    endRef.current -= SKIP_MS;
    setCombo(0);
    showFlash(`${current.name} · −3 s`, false);
    setIdx((i) => i + 1);
  };

  const changeDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    cancelAnimationFrame(rafRef.current);
    setDaily(d);
    const s = d ? loadDaily<Saved>('rush') : null;
    setPhase(s?.done ? 'over' : 'intro');
    setScore(s?.score ?? 0);
    setFound(s?.found ?? []);
    setMaxCombo(s?.maxCombo ?? 0);
    setMs(START_MS);
  };

  const secs = Math.max(0, ms / 1000);
  const mult = multiplier(combo);

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={changeDaily}>
      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div key="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="hx-panel relative mx-auto max-w-2xl p-8 text-center">
            <Corners />
            <Timer className="mx-auto h-12 w-12 text-magic" />
            <h2 className="hx-title mt-3 text-2xl font-bold">60 secondes</h2>
            <ul className="mx-auto mt-5 max-w-sm space-y-2 text-left text-sm text-gold-1/80">
              <li className="flex gap-2"><Zap className="h-4 w-4 shrink-0 text-magic" /> {L('Trouve le champion à partir de son titre, sa région et son rôle.', 'Find the champion from their title, region and role.')}</li>
              <li className="flex gap-2"><Timer className="h-4 w-4 shrink-0 text-magic" /> {L('Chaque bonne réponse ajoute', 'Each correct answer adds')} <strong className="text-gold-1">+4 s</strong>.</li>
              <li className="flex gap-2"><Flame className="h-4 w-4 shrink-0 text-mid" /> {L('Enchaîne pour faire grimper le multiplicateur jusqu’à', 'Chain answers to raise the multiplier up to')} <strong className="text-gold-1">×4</strong>.</li>
              <li className="flex gap-2"><FastForward className="h-4 w-4 shrink-0 text-gold-3" /> {L('Passer coûte 3 s et brise le combo.', 'Skipping costs 3 s and breaks the combo.')}</li>
            </ul>
            <button className="hx-btn hx-btn-magic mt-8 !px-10 !py-4 text-base" onClick={start} data-testid="rush-start">
              <Play className="h-5 w-5" /> {L('Lancer la survie', 'Start survival')}
            </button>
            {daily && <p className="mt-4 text-xs text-gold-2/60">{L('Mode Jour : une seule tentative, même ordre de champions pour tous.', 'Daily: a single attempt, same champion order for everyone.')}</p>}
          </motion.div>
        )}

        {phase === 'play' && (
          <motion.div key="play" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-2xl">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className={`hx-panel py-3 ${secs <= 10 ? 'border-ko' : ''}`}>
                <div className={`font-mono text-3xl font-bold tabular-nums ${secs <= 10 ? 'text-ko' : 'text-magic text-shadow-magic'}`} data-testid="rush-timer">
                  {secs.toFixed(1)}
                </div>
                <div className="text-[12px] uppercase tracking-[0.2em] text-gold-2/60">secondes</div>
              </div>
              <div className="hx-panel py-3">
                <div className="font-mono text-3xl font-bold tabular-nums text-gold-1" data-testid="rush-score">{score}</div>
                <div className="text-[12px] uppercase tracking-[0.2em] text-gold-2/60">score</div>
              </div>
              <div className="hx-panel py-3">
                <motion.div key={mult} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className={`font-mono text-3xl font-bold tabular-nums ${mult > 1 ? 'text-mid' : 'text-gold-1'}`}>
                  ×{mult}
                </motion.div>
                <div className="text-[12px] uppercase tracking-[0.2em] text-gold-2/60">combo {combo}</div>
              </div>
            </div>
            <div className="mt-2 h-1.5 w-full bg-void">
              <div className={`h-full ${secs <= 10 ? 'bg-ko' : 'bg-gradient-to-r from-magic-deep via-magic to-gold-2'}`} style={{ width: `${Math.min(100, (ms / START_MS) * 100)}%` }} />
            </div>

            <div className="relative mt-6">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={current.id + idx}
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
                  transition={{ duration: 0.25 }}
                  className="hx-panel relative p-6"
                  data-testid="rush-clues"
                >
                  <Corners />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Clue icon={Tag} label="Titre" value={current.title} />
                    <Clue icon={MapPin} label={L('Région', 'Region')} value={current.regions.map(tv).join(' · ')} />
                    <Clue icon={Swords} label={L('Rôle', 'Role')} value={current.positions.join(' · ')} />
                  </div>
                </motion.div>
              </AnimatePresence>
              <AnimatePresence>
                {flash && (
                  <motion.div
                    key={flash.id}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: -30 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    onAnimationComplete={() => window.setTimeout(() => setFlash((f) => (f?.id === flash.id ? null : f)), 400)}
                    className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-sm font-bold ${flash.ok ? 'text-ok' : 'text-ko'}`}
                  >
                    {flash.text}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex gap-2">
              <div className="flex-1">
                <ChampionSearch onSelect={onGuess} shake={shake} placeholder={L('Vite ! Quel champion ?', 'Quick! Which champion?')} />
              </div>
              <button className="hx-btn-ghost shrink-0" onClick={skip} title="Passer (−3 s)" data-testid="rush-skip">
                <FastForward className="h-4 w-4" /> <span className="hidden sm:inline">{L('Passer', 'Skip')}</span>
              </button>
            </div>

            {found.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                {found.map((id) => (
                  <motion.div key={id} initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <ChampionImage id={id} alt={id} className="h-9 w-9 border border-ok" />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {phase === 'over' && <RushOver key="over" score={score} found={found} maxCombo={maxCombo} daily={daily} onReplay={() => (daily ? changeDaily(false) : (setRunId((r) => r + 1), start()))} />}
      </AnimatePresence>
    </ModeShell>
  );
}

function Clue({ icon: Icon, label, value }: { icon: typeof Tag; label: string; value: string }) {
  return (
    <div className="border border-gold-4/50 bg-void/60 p-3 text-center">
      <p className="flex items-center justify-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.2em] text-gold-3">
        <Icon className="h-3.5 w-3.5 text-magic" /> {label}
      </p>
      <p className="mt-1.5 font-display text-base font-semibold text-gold-1">{value}</p>
    </div>
  );
}

function RushOver({ score, found, maxCombo, daily, onReplay }: { score: number; found: string[]; maxCombo: number; daily: boolean; onReplay: () => void }) {
  const countdown = useCountdown();
  const [copied, setCopied] = useState(false);
  const share = [`Oracle Hextech ✦ ${L('Survie', 'Survival')} ${daily ? formatDateFr(playKey()) : '∞'}`, `⚡ ${score} pts · ${found.length} champions · ${L('combo max', 'max combo')} ${maxCombo}`, '🟩'.repeat(Math.min(found.length, 20))].join('\n');
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="hx-panel relative mx-auto max-w-2xl p-8 text-center" data-testid="rush-over">
      <Corners />
      <p className="hx-title text-sm font-bold text-magic">{L('Temps écoulé', 'Time’s up')}</p>
      <p className="mt-2 font-mono text-6xl font-bold text-gold-1">{score}</p>
      <p className="mt-1 text-sm text-gold-2">
        {found.length} champion{found.length > 1 ? 's' : ''} · combo max <span className="font-mono text-mid">{maxCombo}</span>
      </p>
      <div className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-1.5">
        {found.map((id) => (
          <ChampionImage key={id} id={id} alt={id} className="h-10 w-10 border border-gold-3" />
        ))}
      </div>
      {daily && <p className="mt-6 text-xs text-gold-2/60">{L('Nouvelle survie dans', 'New survival in')} <span className="font-mono text-magic">{countdown}</span></p>}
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
        <button className="hx-btn hx-btn-magic" onClick={onReplay} data-testid="rush-replay">
          <RotateCcw className="h-4 w-4" /> {daily ? L('Jouer en Infini', 'Play Endless') : L('Rejouer', 'Play again')}
        </button>
      </div>
      <Suite />
    </motion.div>
  );
}
