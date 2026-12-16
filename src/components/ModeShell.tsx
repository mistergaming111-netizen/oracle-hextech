import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { Champion } from '../data/types';
import { sfx } from '../lib/audio';
import { ChampionImage } from './ChampionImage';
import { Modal } from './Modal';
import type { ModeMeta } from '../data/modes';
import { useCountdown } from '../hooks/useCountdown';
import { formatDateFr, todayKey } from '../lib/random';
import { Ornament } from './Deco';
import { EpochFilter } from './EpochFilter';
import { ModeSwitch } from './ModeSwitch';

interface Props {
  meta: ModeMeta;
  daily: boolean;
  onDailyChange: (d: boolean) => void;
  children: ReactNode;
  aside?: ReactNode;
  yesterday?: Champion;
  /** affiche le filtre d'époque en Mode Infini */
  epoch?: boolean;
}

export function ModeShell({ meta, daily, onDailyChange, children, aside, yesterday, epoch = true }: Props) {
  const countdown = useCountdown();
  const [help, setHelp] = useState(false);
  const Icon = meta.icon;
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 pb-24 pt-8 sm:pt-12">
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <div className="mb-3 flex items-center gap-3 text-gold-3">
          <span className="font-mono text-xs tracking-[0.3em] text-gold-4">MODE {meta.numeral}</span>
          <span className="hx-diamond flex h-9 w-9 items-center justify-center bg-gradient-to-b from-gold-3 to-gold-4">
            <span className="hx-diamond flex h-8 w-8 items-center justify-center bg-void">
              <Icon className="h-4 w-4 text-magic" />
            </span>
          </span>
          <span className="font-mono text-xs tracking-[0.3em] text-gold-4">{daily ? formatDateFr(todayKey()) : '∞'}</span>
        </div>
        <h1 className="hx-title hx-gold-text text-3xl font-black sm:text-5xl">{meta.name}</h1>
        <p className="mt-2 max-w-xl text-sm text-gold-1/70 sm:text-base">{meta.tagline}</p>
        <Ornament className="my-5" />
        <ModeSwitch id={meta.key} daily={daily} onChange={onDailyChange} />
        <p className="mt-3 h-4 text-xs text-gold-2/60">
          {daily ? (
            <>
              Même champion pour tous · prochain dans <span className="font-mono text-magic">{countdown}</span>
            </>
          ) : (
            'Parties illimitées · entraîne-toi sans limite'
          )}
        </p>
        {!daily && epoch && <EpochFilter />}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            className="hx-btn-ghost"
            onClick={() => {
              sfx.click();
              setHelp(true);
            }}
            data-testid="help-btn"
          >
            <HelpCircle className="h-3.5 w-3.5" /> Comment jouer
          </button>
          {daily && yesterday && (
            <span className="flex items-center gap-2 border border-gold-4/40 bg-void/50 py-1 pl-1 pr-3 text-xs text-gold-2/70" data-testid="yesterday">
              <ChampionImage id={yesterday.id} alt={yesterday.name} className="h-6 w-6" />
              Hier : <strong className="text-gold-1">{yesterday.name}</strong>
            </span>
          )}
        </div>
        {aside}
      </motion.header>
      <Modal open={help} onClose={() => setHelp(false)} title={`Comment jouer · ${meta.name}`}>
        <ol className="space-y-3 p-6">
          {meta.rules.map((r, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-gold-1/85">
              <span className="hx-diamond flex h-7 w-7 shrink-0 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4 font-mono text-xs font-bold text-void">{i + 1}</span>
              <span>{r}</span>
            </li>
          ))}
          <li className="border-t border-gold-4/40 pt-3 text-xs text-gold-2/60">
            Mode Jour : même défi pour tous, renouvelé à minuit, partageable. Mode Infini : entraînement sans limite avec « Champion Suivant ».
          </li>
        </ol>
      </Modal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
