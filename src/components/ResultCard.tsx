import { motion } from 'framer-motion';
import { Check, RotateCcw, Share2, Trophy } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { ModeMeta } from '../data/modes';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { formatDateFr, playKey } from '../lib/random';
import { copyText } from '../lib/share';
import { Confetti } from './Confetti';
import { Corners } from './Deco';
import { Suite } from './Suite';

interface Props {
  meta: ModeMeta;
  daily: boolean;
  won: boolean;
  title: string;
  points: number;
  /** lignes du texte partagé, sous l'en-tête */
  lines: string[];
  onNext: () => void;
  children?: ReactNode;
}

/** Fin de partie commune aux modes sans champion à révéler. */
export function ResultCard({ meta, daily, won, title, points, lines, onNext, children }: Props) {
  const [copied, setCopied] = useState(false);
  const text = [`Oracle Hextech ✦ ${meta.name} ${daily ? formatDateFr(playKey()) : '∞'}`, ...lines].join('\n');
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="hx-panel relative mx-auto mt-8 max-w-3xl overflow-hidden p-6 text-center sm:p-10" data-testid="result-card">
      <Confetti fire={won} />
      <Corners size={22} />
      <Trophy className={`mx-auto h-10 w-10 ${won ? 'text-magic' : 'text-gold-4'}`} />
      <p className="hx-gold-text mt-3 font-display text-3xl font-black sm:text-4xl">{title}</p>
      <p className="mt-2 font-mono text-magic">+{points} {L('points Hextech', 'Hextech points')}</p>
      {children}
      <pre className="mx-auto mt-5 w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 font-mono text-xs text-gold-1/70">{text}</pre>
      <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          className="hx-btn"
          onClick={async () => {
            sfx.click();
            if (await copyText(text)) {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {copied ? L('Copié !', 'Copied!') : L('Partager', 'Share')}
        </button>
        <button className="hx-btn hx-btn-magic" onClick={onNext} data-testid="result-next">
          <RotateCcw className="h-4 w-4" /> {daily ? L('Continuer en Infini', 'Continue in Endless') : L('Rejouer', 'Play again')}
        </button>
      </div>
      <Suite />
    </motion.div>
  );
}
