import { AnimatePresence, motion } from 'framer-motion';
import { Fragment } from 'react';
import type { Champion } from '../data/types';
import { ChampionImage } from './ChampionImage';

export function GuessTrail({ guesses, targetId }: { guesses: Champion[]; targetId: string }) {
  if (!guesses.length) return null;
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2" data-testid="guess-trail">
      <AnimatePresence initial={false}>
        {guesses.map((c) => {
          const ok = c.id === targetId;
          return (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.6, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`flex items-center gap-2 border py-1 pl-1 pr-3 text-sm ${
                ok ? 'border-ok bg-ok/25 text-white shadow-[0_0_20px_-4px_rgba(22,163,74,.8)]' : 'border-ko/70 bg-ko/15 text-gold-1/80'
              }`}
            >
              <ChampionImage id={c.id} alt={c.name} className={`h-8 w-8 ${ok ? '' : 'opacity-70 grayscale'}`} />
              <span className={ok ? 'font-bold' : 'line-through decoration-ko/80'}>{c.name}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

const MASK = '\u2063';

/** Remplace le nom du champion par un marqueur invisible (rendu ensuite par <Masked />). */
export function maskName(text: string, champion: Champion): string {
  const esc = (n: string) => n.replace(/[.*+?^${}()|[\]\\']/g, '\\$&').replace(/\\?['’]/g, "['’]");
  // Le nom entier d'abord, puis chacun de ses mots (Willump, Fortune…), majuscule comprise pour épargner les mots courants.
  const whole = [champion.name, champion.name.split(/[ .]/)[0]].filter((n) => n.length > 2);
  const words = champion.name.split(/[ .&]+/).filter((n) => n.length > 1 && /^\p{Lu}/u.test(n));
  // Pas de « lookbehind » : les Safari d'avant 2023 ne le connaissent pas.
  const hide = (t: string, n: string, flags: string) => t.replace(new RegExp(`(^|[^\\p{L}])${esc(n)}${n.length > 3 ? 's?' : ''}(?!\\p{L})`, flags), (_, before: string) => before + MASK);
  return words.reduce((t, n) => hide(t, n, 'gu'), whole.reduce((t, n) => hide(t, n, 'giu'), text));
}

/** Texte dont le nom du champion est remplacé par une étiquette « Champion » stylée. */
export function Masked({ text, champion }: { text: string; champion: Champion }) {
  const parts = maskName(text, champion).split(MASK);
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 && (
            <span className="mx-0.5 inline-block -translate-y-px border border-magic/50 bg-magic-deep/40 px-1.5 align-middle font-display text-[0.7em] font-bold not-italic leading-relaxed tracking-[0.2em] text-magic">
              CHAMPION
            </span>
          )}
        </Fragment>
      ))}
    </>
  );
}
