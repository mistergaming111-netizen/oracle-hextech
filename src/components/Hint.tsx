import { L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { sfx } from '../lib/audio';

interface Props {
  icon: LucideIcon;
  label: string;
  unlockAt: number;
  current: number;
  forceOpen?: boolean;
  children: ReactNode;
}

/** Indice verrouillé qui se déverrouille après N essais, puis se révèle au clic. */
export function Hint({ icon: Icon, label, unlockAt, current, forceOpen, children }: Props) {
  const [revealed, setRevealed] = useState(false);
  const unlocked = current >= unlockAt || !!forceOpen;
  const remaining = Math.max(0, unlockAt - current);
  const open = (revealed && unlocked) || !!forceOpen;

  return (
    <div className="flex-1">
      <button
        disabled={!unlocked}
        onClick={() => {
          sfx.click();
          setRevealed((r) => !r);
        }}
        className={`group flex w-full flex-col items-center gap-1.5 border px-3 py-3 transition ${
          unlocked
            ? open
              ? 'border-magic bg-magic-deep/30 shadow-magic'
              : 'border-gold-3 bg-void-3/80 hover:border-magic hover:bg-magic-deep/20'
            : 'cursor-not-allowed border-gold-4/40 bg-void/50 opacity-70'
        }`}
        aria-expanded={open}
      >
        <span className={`relative flex h-9 w-9 items-center justify-center ${unlocked ? 'text-magic' : 'text-gold-4'}`}>
          {unlocked && !open && <span className="hx-pulse-ring absolute inset-0 rounded-full border border-magic" />}
          {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-2">{label}</span>
        <span className="font-mono text-[10px] text-gold-1/50">{unlocked ? (open ? L('Masquer', 'Hide') : L('Révéler', 'Reveal')) : `${L('dans', 'in')} ${remaining} ${L('essai', 'guess')}${remaining > 1 ? L('s', 'es') : ''}`}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="border border-t-0 border-magic/50 bg-void/70 px-4 py-3 text-center text-sm text-gold-1/90">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
