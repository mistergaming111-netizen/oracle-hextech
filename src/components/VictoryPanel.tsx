import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Copy, Flag, Share2, Trophy } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import type { Champion } from '../data/types';
import { useCountdown } from '../hooks/useCountdown';
import { sfx } from '../lib/audio';
import { copyText } from '../lib/share';
import { ChampionImage } from './ChampionImage';
import { Confetti } from './Confetti';
import { Corners } from './Deco';
import { Suite } from './Suite';

interface Props {
  champion: Champion;
  won: boolean;
  attempts: number;
  daily: boolean;
  shareText: string;
  onNext: () => void;
  points?: number;
  skin?: number;
  children?: ReactNode;
}

export function VictoryPanel({ champion, won, attempts, daily, shareText, onNext, points, skin = 0, children }: Props) {
  const countdown = useCountdown();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (won) sfx.victory();
  }, [won]);

  const share = async () => {
    sfx.click();
    if (await copyText(shareText)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      className="hx-panel relative mx-auto w-full max-w-3xl overflow-hidden"
      data-testid="victory-panel"
    >
      <Corners />
      <Confetti fire={won} />
      <div className="relative h-56 sm:h-72">
        <ChampionImage id={champion.id} alt={champion.name} variant="splash" skin={skin} eager className="absolute inset-0" imgClassName="object-[50%_20%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-void-3 via-void-3/40 to-transparent" />
        {won && (
          <motion.div
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
            style={{ background: 'radial-gradient(circle at 50% 60%, rgb(var(--magic)/.55), transparent 60%)' }}
          />
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 sm:gap-4 sm:p-7">
          <ChampionImage id={champion.id} alt={champion.name} className="h-16 w-16 shrink-0 border-2 border-gold-3 shadow-gold sm:h-24 sm:w-24" />
          <div className="min-w-0">
            <p className={`flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.3em] ${won ? 'text-magic text-shadow-magic' : 'text-ko'}`}>
              {won ? <Trophy className="h-4 w-4" /> : <Flag className="h-4 w-4" />}
              {won ? L('Victoire', 'Victory') : L('Champion révélé', 'Champion revealed')}
            </p>
            <h2 className="hx-title hx-gold-text break-words text-2xl font-black leading-tight tracking-[0.1em] sm:text-4xl sm:tracking-hex">{champion.name}</h2>
            <p className="text-sm italic leading-snug text-gold-1/70">{champion.title}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-7">
        <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-3">
          <Stat label={L('Essais', 'Guesses')} value={String(attempts)} />
          <Stat label={L('Score Hextech', 'Hextech score')} value={points !== undefined ? `+${points}` : '—'} accent />
          <Stat label={daily ? L('Prochain défi', 'Next challenge') : 'Mode'} value={daily ? countdown : L('Infini', 'Endless')} className="col-span-2 sm:col-span-1" />
        </div>
        {children}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button className="hx-btn" onClick={share} data-testid="share-btn">
            {copied ? <Check className="h-4 w-4" /> : 'share' in navigator ? <Share2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? L('Copié !', 'Copied!') : L('Partager', 'Share')}
          </button>
          {!daily ? (
            <button className="hx-btn hx-btn-magic" onClick={onNext} data-testid="next-btn">
              {L('Champion suivant', 'Next champion')} <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button className="hx-btn hx-btn-magic" onClick={onNext} data-testid="next-btn">
              {L('Continuer en Infini', 'Continue in Endless')} <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
        <pre className="mx-auto w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 text-center font-mono text-xs leading-relaxed text-gold-1/70">{shareText}</pre>
        <Suite />
      </div>
    </motion.div>
  );
}

function Stat({ label, value, accent, className = '' }: { label: string; value: string; accent?: boolean; className?: string }) {
  return (
    <div className={`border border-gold-4/50 bg-void/50 px-3 py-3 ${className}`}>
      <div className={`font-mono text-xl font-bold sm:text-2xl ${accent ? 'text-magic' : 'text-gold-1'}`}>{value}</div>
      <div className="mt-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-2/60">{label}</div>
    </div>
  );
}
