import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { Gem, Gift, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sfx } from '../lib/audio';
import { chestsAvailable, freeChestAvailable, openChest, type ChestReward } from '../lib/chests';
import { L } from '../lib/i18n';
import { Corners } from './Deco';

export function useChests() {
  const [n, setN] = useState(chestsAvailable);
  useEffect(() => {
    const on = () => setN(chestsAvailable());
    window.addEventListener('hx:chests', on);
    window.addEventListener('focus', on);
    return () => {
      window.removeEventListener('hx:chests', on);
      window.removeEventListener('focus', on);
    };
  }, []);
  return n;
}

function ChestSvg({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="chest-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(var(--void-teal))" />
          <stop offset="1" stopColor="rgb(var(--void))" />
        </linearGradient>
        <linearGradient id="chest-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(var(--gold-1))" />
          <stop offset="1" stopColor="rgb(var(--gold-4))" />
        </linearGradient>
      </defs>
      <rect x="14" y="46" width="92" height="46" fill="url(#chest-wood)" stroke="url(#chest-gold)" strokeWidth="3" />
      <path d="M14 60h92M60 46v46" stroke="url(#chest-gold)" strokeWidth="2" opacity=".6" />
      <motion.g animate={open ? { rotate: -38, y: -6 } : { rotate: 0, y: 0 }} style={{ originX: 0, originY: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
        <path d="M14 46V30q0-14 14-14h64q14 0 14 14v16z" fill="url(#chest-wood)" stroke="url(#chest-gold)" strokeWidth="3" />
        <path d="M60 16v30" stroke="url(#chest-gold)" strokeWidth="2" opacity=".6" />
      </motion.g>
      <path d="M52 50h16l-3 14h-10z" fill="rgb(var(--magic))" stroke="url(#chest-gold)" strokeWidth="2" />
    </svg>
  );
}

/** Carte « Coffre Hextech » avec animation d'ouverture. */
export function ChestOpener({ compact = false }: { compact?: boolean }) {
  const count = useChests();
  const [reward, setReward] = useState<ChestReward | null>(null);
  const [opening, setOpening] = useState(false);
  const controls = useAnimationControls();

  const open = async () => {
    if (opening || count === 0) return;
    setOpening(true);
    setReward(null);
    sfx.tick();
    await controls.start({ rotate: [0, -6, 6, -8, 8, -4, 0], scale: [1, 1.04, 1.04, 1.08, 1.08, 1.1, 1], transition: { duration: 0.9 } });
    const r = openChest();
    sfx.victory();
    setReward(r);
    setOpening(false);
  };

  return (
    <div className={`hx-panel relative overflow-hidden ${compact ? 'p-4' : 'p-6'} text-center`} data-testid="chest-card">
      <Corners size={18} />
      <p className="flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">
        <Gift className="h-4 w-4 text-magic" /> {L('Coffre Hextech', 'Hextech Chest')}
      </p>
      <div className="relative mx-auto mt-3 h-28 w-32">
        <AnimatePresence>
          {reward && (
            <motion.div initial={{ scale: 0, opacity: 0.9 }} animate={{ scale: 2.4, opacity: 0 }} transition={{ duration: 0.9 }} className="absolute inset-0 rounded-full bg-magic/50 blur-xl" />
          )}
        </AnimatePresence>
        <motion.button animate={controls} onClick={open} disabled={count === 0 || opening} className="relative h-full w-full disabled:cursor-not-allowed" aria-label={L('Ouvrir le coffre', 'Open the chest')} data-testid="chest-open">
          <ChestSvg open={!!reward} />
          {count > 0 && !reward && (
            <motion.span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center bg-magic px-1 font-mono text-xs font-bold text-void" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
              {count}
            </motion.span>
          )}
        </motion.button>
      </div>
      <AnimatePresence mode="wait">
        {reward ? (
          <motion.div key="r" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-2" data-testid="chest-reward">
            <p className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.2em] text-magic">
              <Sparkles className="h-3.5 w-3.5" /> {reward.label}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-gold-1">
              {reward.kind === 'essence' ? (
                <span className="inline-flex items-center gap-1.5">
                  <Gem className="h-4 w-4 text-magic" /> +{reward.amount}
                </span>
              ) : (
                reward.item.name
              )}
            </p>
          </motion.div>
        ) : (
          <motion.p key="h" className="mt-2 text-xs text-gold-2/70">
            {count > 0
              ? L('Clique sur le coffre pour l’ouvrir !', 'Click the chest to open it!')
              : freeChestAvailable()
                ? ''
                : L('Prochain coffre gratuit demain. Termine 5 défis du jour ou le défi de la semaine pour en gagner plus.', 'Next free chest tomorrow. Finish 5 daily challenges or the weekly challenge to earn more.')}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
