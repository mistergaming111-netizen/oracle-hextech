import { AnimatePresence, motion } from 'framer-motion';
import { Gem, Heart, Play, Zap } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ModeShell } from '../components/ModeShell';
import type { ModeMeta } from '../data/modes';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { endGig, gigBest, gigRunsLeft } from '../lib/foundry';
import { L } from '../lib/i18n';

const SMITE = 900;
const LIVES = 3;
type Out = 'steal' | 'early' | 'late';
const BEASTS = [
  { name: L('Dragon de braise', 'Ember drake'), a: '#ff8a4c', b: '#7a1f12' },
  { name: L('Dragon des marées', 'Tidal drake'), a: '#5fd0ff', b: '#134a7c' },
  { name: L('Dragon de roche', 'Stone drake'), a: '#d9b36a', b: '#5a3f1a' },
  { name: L('Dragon des vents', 'Gale drake'), a: '#c9d8ff', b: '#4a5690' },
  { name: L('Ver des profondeurs', 'Depth worm'), a: '#c78bff', b: '#3f1a78' },
];

/** Dragon géométrique, en facettes de cristal. */
function Beast({ kind, hurt }: { kind: number; hurt: number }) {
  const { a, b } = BEASTS[kind];
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="beast" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <motion.g key={hurt} animate={{ x: [0, 5, -3, 0] }} transition={{ duration: 0.14 }}>
        <motion.g animate={{ rotate: [0, -9, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '140px 110px' }}>
          <path d="M140 112 L60 18 L22 74 L46 82 L34 118 L78 112 L92 142 Z" fill={b} stroke={a} strokeWidth="2" />
          <path d="M140 112 L60 18 M140 112 L46 82 M140 112 L78 112" stroke={a} strokeWidth="1.5" opacity=".7" />
        </motion.g>
        <motion.g animate={{ rotate: [0, 9, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '180px 110px' }}>
          <path d="M180 112 L260 18 L298 74 L274 82 L286 118 L242 112 L228 142 Z" fill={b} stroke={a} strokeWidth="2" />
          <path d="M180 112 L260 18 M180 112 L274 82 M180 112 L242 112" stroke={a} strokeWidth="1.5" opacity=".7" />
        </motion.g>
        <path d="M160 88 L206 118 L196 178 L160 212 L124 178 L114 118 Z" fill="url(#beast)" />
        <path d="M160 88 L160 212 M114 118 L160 146 L206 118 M124 178 L160 146 L196 178" stroke={b} strokeWidth="2" opacity=".7" fill="none" />
        <path d="M160 132 L176 152 L160 178 L144 152 Z" fill="#fff" opacity=".85" />
        <path d="M160 96 L134 74 L122 34 L146 52 L160 44 L174 52 L198 34 L186 74 Z" fill="url(#beast)" stroke={b} strokeWidth="2" />
        <path d="M142 66 L156 72 L145 76 Z M178 66 L164 72 L175 76 Z" fill="#fff" />
        <path d="M160 212 L176 222 L166 238 L150 226 Z" fill={a} />
      </motion.g>
    </svg>
  );
}

export function SmiteMode({ meta }: { meta: ModeMeta }) {
  const [phase, setPhase] = useState<'intro' | 'fight' | 'pause' | 'over'>('intro');
  const [round, setRound] = useState(0);
  const [hp, setHp] = useState({ now: 5000, max: 5000, tick: 0 });
  const [lives, setLives] = useState(LIVES);
  const [steals, setSteals] = useState(0);
  const [out, setOut] = useState<Out | null>(null);
  const [end, setEnd] = useState({ steals: 0, paid: 0, record: false });
  const live = useRef({ hp: 5000, on: false, streak: 0, gain: 0, steals: 0, lives: LIVES });
  const timers = useRef<number[]>([]);
  const later = (f: () => void, ms: number) => timers.current.push(window.setTimeout(f, ms));
  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const resolve = useCallback((r: Out) => {
    const g = live.current;
    if (!g.on) return;
    g.on = false;
    clear();
    setOut(r);
    setPhase('pause');
    if (r === 'steal') {
      g.streak++;
      g.steals++;
      g.gain += 8 + Math.min(10, g.streak);
      setSteals(g.steals);
      sfx.smite();
      later(() => sfx.correct(), 180);
      if (g.streak >= 5) unlock('smite_5');
      if (g.streak >= 12) unlock('smite_12');
    } else {
      g.streak = 0;
      g.lives--;
      setLives(g.lives);
      sfx.wrong();
    }
    later(() => {
      if (g.lives > 0) return setRound((n) => n + 1);
      const record = g.steals > gigBest('smite');
      setEnd({ steals: g.steals, paid: endGig('smite', g.steals, g.gain), record });
      sfx.defeat();
      setPhase('over');
    }, 1300);
  }, []);

  // Un combat : l'équipe grignote les PV par à-coups, puis le jungler adverse tente sa chance.
  useEffect(() => {
    if (!round) return;
    const g = live.current;
    const max = 4200 + Math.min(8, round) * 350;
    g.hp = max;
    g.on = true;
    setHp({ now: max, max, tick: 0 });
    setOut(null);
    setPhase('fight');
    let waiting = false;
    const speed = 1 + Math.min(14, round) * 0.05;
    const hit = () => {
      if (!g.on) return;
      const burst = Math.random() < 0.16;
      const dmg = (burst ? 420 + Math.random() * 330 : 50 + Math.random() * 260) * speed;
      g.hp = Math.max(70, Math.round(g.hp - (g.hp < SMITE ? dmg * 0.3 : dmg)));
      setHp((h) => ({ now: g.hp, max, tick: h.tick + 1 }));
      sfx.tick();
      if (g.hp <= SMITE && !waiting) {
        waiting = true;
        later(() => resolve('late'), Math.max(330, 900 - round * 34) + Math.random() * 160);
      }
      later(hit, 110 + Math.random() * 190);
    };
    later(hit, 600);
  }, [round, resolve]);

  const smite = useCallback(() => {
    const g = live.current;
    if (!g.on) return;
    resolve(g.hp <= SMITE ? 'steal' : 'early');
  }, [resolve]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || !live.current.on) return;
      e.preventDefault();
      if (!e.repeat) smite();
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [smite]);

  const start = () => {
    sfx.click();
    clear();
    live.current = { hp: 5000, on: false, streak: 0, gain: 0, steals: 0, lives: LIVES };
    setLives(LIVES);
    setSteals(0);
    // Un numéro de combat jamais utilisé relance l'effet, même après une partie d'un seul combat.
    setRound(0);
    window.setTimeout(() => setRound(1), 0);
  };
  const beast = Math.max(0, round - 1) % BEASTS.length;
  const low = hp.now <= SMITE;
  const runs = gigRunsLeft('smite');
  const SAY: Record<Out, string> = { steal: L('Volé !', 'Stolen!'), early: L('Trop tôt', 'Too early'), late: L('Trop tard', 'Too late') };

  return (
    <ModeShell meta={meta} daily={false} onDailyChange={() => {}} noSwitch>
      <div className="hx-panel relative mx-auto max-w-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between font-mono text-lg text-gold-1">
          <span className="flex gap-1" aria-label={L(`${lives} vies`, `${lives} lives`)}>{Array.from({ length: LIVES }, (_, i) => <Heart key={i} className={`h-5 w-5 ${i < lives ? 'fill-ko text-ko' : 'text-gold-4'}`} />)}</span>
          <span data-testid="smite-steals">{L('Volés', 'Stolen')} <strong className="text-magic">{steals}</strong></span>
        </div>
        <button onPointerDown={smite} disabled={phase !== 'fight'} className="relative mt-3 block w-full touch-manipulation select-none overflow-hidden border border-gold-4/50 bg-gradient-to-b from-void-teal/60 to-void" data-testid="smite-arena" data-low={low && phase === 'fight'}>
          <span className="block h-56 sm:h-72"><Beast kind={beast} hurt={hp.tick} /></span>
          <AnimatePresence>
            {out && phase === 'pause' && (
              <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className={`absolute inset-0 flex items-center justify-center font-display text-5xl font-black ${out === 'steal' ? 'bg-magic/25 text-white' : 'bg-ko/25 text-white'}`}>{SAY[out]}</motion.span>
            )}
          </AnimatePresence>
          <span className="block px-4 pb-4">
            <span className="mb-1 flex justify-between text-sm text-gold-1"><strong>{BEASTS[beast].name}</strong><span className="font-mono text-lg font-bold" data-testid="smite-hp">{hp.now}</span></span>
            <span className="relative block h-7 border-2 border-gold-3 bg-void">
              <span className={`absolute inset-y-0 left-0 transition-[width] duration-100 ${low ? 'bg-magic' : 'bg-ko'}`} style={{ width: `${(hp.now / hp.max) * 100}%` }} />
              <span className="absolute -bottom-1.5 -top-1.5 w-[3px] bg-gold-1" style={{ left: `${(SMITE / hp.max) * 100}%` }} />
            </span>
          </span>
        </button>
        <button className="hx-btn hx-btn-magic mt-4 w-full justify-center !py-5 text-lg disabled:opacity-40" disabled={phase !== 'fight'} onPointerDown={smite} data-testid="smite-btn"><Zap className="h-5 w-5" /> {L('Châtiment (900)', 'Smite (900)')}</button>
        {(phase === 'intro' || phase === 'over') && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-void/90 p-5 text-center" data-testid={`smite-${phase}`}>
            {phase === 'over' ? (
              <>
                <p className="hx-gold-text font-display text-4xl font-black">{L(`${end.steals} monstres volés`, `${end.steals} monsters stolen`)}</p>
                <p className="flex items-center gap-2 text-gold-1">{end.record && <strong className="text-magic">{L('Nouveau record.', 'New record.')}</strong>}<Gem className="h-4 w-4 text-magic" /> +{end.paid}</p>
              </>
            ) : (
              <p className="hx-gold-text font-display text-4xl font-black">{L('Attends 900 PV', 'Wait for 900 HP')}</p>
            )}
            <button className="hx-btn hx-btn-magic !px-8 !py-4" onClick={start} data-testid="smite-start"><Play className="h-4 w-4" /> {phase === 'over' ? L('Encore', 'Again') : L('Commencer', 'Start')}</button>
            <Rate runs={runs} best={gigBest('smite')} />
          </div>
        )}
      </div>
    </ModeShell>
  );
}

export function Rate({ runs, best }: { runs: number; best: number }) {
  return <p className="text-sm text-gold-2/80">{runs ? L(`Encore ${runs} à plein tarif aujourd’hui.`, `${runs} full-rate runs left today.`) : L('Plein tarif épuisé : un quart de l’essence jusqu’à demain.', 'Full rate used up: a quarter of the essence until tomorrow.')} {L('Record :', 'Best:')} {best}.</p>;
}
