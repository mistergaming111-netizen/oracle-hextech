import { L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useEffect, useState } from 'react';
import { onUnlock, type Achievement } from '../lib/achievements';
import { sfx } from '../lib/audio';

/** Notification animée à chaque succès débloqué (file d'attente). */
export function AchievementToast() {
  const [queue, setQueue] = useState<Achievement[]>([]);
  const current = queue[0];

  useEffect(() => onUnlock((a) => setQueue((q) => [...q, a])), []);

  useEffect(() => {
    if (!current) return;
    sfx.correct();
    const t = window.setTimeout(() => setQueue((q) => q.slice(1)), 3800);
    return () => window.clearTimeout(t);
  }, [current]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[120] flex justify-center px-3" aria-live="polite">
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="hx-panel pointer-events-auto relative flex items-center gap-4 overflow-hidden border-gold-2 py-3 pl-3 pr-6 shadow-gold"
            data-testid="achievement-toast"
          >
            <span className="hx-shimmer absolute inset-0" />
            <span className="hx-hex relative flex h-14 w-16 shrink-0 items-center justify-center bg-gradient-to-b from-gold-1 via-gold-2 to-gold-4">
              <span className="hx-hex flex h-[50px] w-[58px] items-center justify-center bg-void text-2xl">{current.icon}</span>
            </span>
            <span className="relative">
              <span className="flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.25em] text-magic">
                <Award className="h-3.5 w-3.5" /> {L('Succès débloqué', 'Achievement unlocked')}
              </span>
              <span className="block font-display text-lg font-bold uppercase tracking-[0.1em] text-gold-1">{current.name}</span>
              <span className="block text-xs text-gold-1/65">{current.description}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
