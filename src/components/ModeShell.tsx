import { motion } from 'framer-motion';
import { CalendarDays, HelpCircle, Undo2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useCountdown } from '../hooks/useCountdown';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { formatDateFr, isArchive, playKey } from '../lib/random';
import { ChampionImage } from './ChampionImage';
import { Ornament } from './Deco';
import { EpochFilter } from './EpochFilter';
import { Modal } from './Modal';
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
  /** masque le sélecteur Jour / Infini (Duel, Défi entre amis) */
  noSwitch?: boolean;
}

export function ModeShell({ meta, daily, onDailyChange, children, aside, yesterday, epoch = true, noSwitch }: Props) {
  const countdown = useCountdown();
  const [help, setHelp] = useState(false);
  const Icon = meta.icon;
  const archive = isArchive();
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
          <span className="font-mono text-xs tracking-[0.3em] text-gold-4">{noSwitch ? (meta.route === 'duel' || meta.route === 'defi' ? '2P' : 'SOLO') : daily ? formatDateFr(playKey()) : '∞'}</span>
        </div>
        <h1 className="hx-title hx-gold-text text-3xl font-black sm:text-5xl">{meta.name}</h1>
        <p className="mt-2 max-w-xl text-sm text-gold-1/70 sm:text-base">{meta.tagline}</p>
        <Ornament className="my-5" />
        {archive ? (
          <div className="flex flex-col items-center gap-2" data-testid="archive-banner">
            <span className="flex items-center gap-2 border border-magic/60 bg-magic-deep/30 px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-1">
              <CalendarDays className="h-4 w-4 text-magic" /> {L('Archive · défi du', 'Archive · challenge of')} {formatDateFr(playKey())}
            </span>
            <a href={`#/${meta.route}`} className="hx-btn-ghost" onClick={() => sfx.click()}>
              <Undo2 className="h-3.5 w-3.5" /> {L('Revenir au défi du jour', "Back to today's challenge")}
            </a>
          </div>
        ) : (
          !noSwitch &&
          meta.key && (
            <>
              <ModeSwitch id={meta.key} daily={daily} onChange={onDailyChange} />
              <p className="mt-3 h-4 text-xs text-gold-2/60">
                {daily ? (
                  <>
                    {L('Même défi pour tous · prochain dans', 'Same challenge for everyone · next in')} <span className="font-mono text-magic">{countdown}</span>
                  </>
                ) : (
                  L('Parties illimitées · entraîne-toi sans limite', 'Unlimited games · practise as much as you like')
                )}
              </p>
              {!daily && epoch && <EpochFilter />}
            </>
          )
        )}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            className="hx-btn-ghost"
            onClick={() => {
              sfx.click();
              setHelp(true);
            }}
            data-testid="help-btn"
          >
            <HelpCircle className="h-3.5 w-3.5" /> {L('Comment jouer', 'How to play')}
          </button>
          {daily && !archive && yesterday && (
            <span className="flex items-center gap-2 border border-gold-4/40 bg-void/50 py-1 pl-1 pr-3 text-xs text-gold-2/70" data-testid="yesterday">
              <ChampionImage id={yesterday.id} alt={yesterday.name} className="h-6 w-6" />
              {L('Hier :', 'Yesterday:')} <strong className="text-gold-1">{yesterday.name}</strong>
            </span>
          )}
        </div>
        {aside}
      </motion.header>
      <Modal open={help} onClose={() => setHelp(false)} title={`${L('Comment jouer', 'How to play')} · ${meta.name}`}>
        <ol className="space-y-3 p-6">
          {meta.rules.map((r, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-gold-1/85">
              <span className="hx-diamond flex h-7 w-7 shrink-0 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4 font-mono text-xs font-bold text-void">{i + 1}</span>
              <span>{r}</span>
            </li>
          ))}
          {!noSwitch && (
            <li className="border-t border-gold-4/40 pt-3 text-xs text-gold-2/60">
              {L(
                'Mode Jour : même défi pour tous, renouvelé à minuit, partageable. Mode Infini : entraînement sans limite. Les défis manqués se rejouent dans les Archives.',
                'Daily: the same challenge for everyone, renewed at midnight, shareable. Infinite: unlimited practice. Missed challenges can be replayed in the Archives.',
              )}
            </li>
          )}
        </ol>
      </Modal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
