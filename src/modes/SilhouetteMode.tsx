import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { ChampionImage } from '../components/ChampionImage';
import { Corners } from '../components/Deco';
import { GuessScaffold } from '../components/GuessScaffold';
import type { ModeMeta } from '../data/modes';
import { useGuessGame } from '../hooks/useGuessGame';
import { L } from '../lib/i18n';

/** Paliers de lumière : de l'ombre pure aux couleurs complètes. */
const LIGHT_STEPS = [
  'grayscale(1) brightness(0.16) contrast(7)',
  'grayscale(1) brightness(0.32) contrast(3.6)',
  'grayscale(1) brightness(0.55) contrast(2.2)',
  'grayscale(0.75) brightness(0.8) contrast(1.4)',
  'grayscale(0.35) brightness(0.95)',
  'none',
];

export function SilhouetteMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('silhouette');
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const step = g.done ? LIGHT_STEPS.length - 1 : Math.min(wrong, LIGHT_STEPS.length - 1);

  const board = (
    <div className="mx-auto max-w-sm">
      <div className="hx-panel relative p-2 sm:p-3">
        <Corners size={22} />
        <div className="relative aspect-[308/560] overflow-hidden bg-void" data-testid="silhouette-frame">
          <ChampionImage
            key={g.target.id}
            id={g.target.id}
            variant="loading"
            eager
            className="absolute inset-0"
            imgClassName="transition-[filter] duration-1000"
            imgStyle={{ filter: LIGHT_STEPS[step] }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_35%,rgb(var(--void)/.85))]" />
          {!g.done && (
            <motion.div
              className="pointer-events-none absolute inset-0 bg-magic/10 mix-blend-screen"
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            />
          )}
        </div>
        <div className="mt-3 flex items-center gap-2 px-1">
          <Moon className="h-4 w-4 text-gold-3" />
          <div className="flex flex-1 gap-1" aria-label={L('Niveau de lumière', 'Light level')}>
            {LIGHT_STEPS.map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 transition ${i <= step ? 'bg-gradient-to-r from-gold-3 to-magic' : 'bg-gold-4/30'}`} />
            ))}
          </div>
          <Sun className="h-4 w-4 text-gold-3" />
        </div>
      </div>
      {!g.done && <p className="mt-4 text-center text-xs text-gold-2/60">{L('Chaque erreur ramène un peu de lumière.', 'Every miss brings back some light.')}</p>}
    </div>
  );

  return <GuessScaffold meta={meta} g={g} board={board} shareExtra={g.won && wrong === 0 ? L('dans le noir complet 🌑', 'in total darkness 🌑') : undefined} flags={wrong === 0 ? ['dark'] : []} />;
}
