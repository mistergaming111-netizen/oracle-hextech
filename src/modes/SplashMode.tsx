import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { Contrast, Flag, Palette, ZoomIn } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { VictoryPanel } from '../components/VictoryPanel';
import { GuessTrail } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { formatDateFr, pick, playKey } from '../lib/random';
import { compactTrail } from '../lib/trail';
import { pointsForAttempts } from '../lib/storage';

export const ZOOM_STEPS = [3.5, 2.6, 1.9, 1.4, 1];

export function SplashMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('splash');
  const [bw, setBw] = useState(false);
  const [shake, setShake] = useState(0);

  // Skin aléatoire (tous les skins du champion) et zone de zoom, tirés de la même graine.
  const { origin, skin } = useMemo(() => {
    const rng = g.rngFactory();
    const sk = pick(g.target.skins, rng);
    return { origin: { x: 18 + rng() * 64, y: 12 + rng() * 50 }, skin: sk };
  }, [g.rngFactory, g.target]);

  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const zoom = g.done ? 1 : ZOOM_STEPS[Math.min(wrong, ZOOM_STEPS.length - 1)];

  const onGuess = (c: Champion) => {
    if (g.guess(c, bw ? ['bw'] : [])) sfx.correct();
    else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const shareText = useMemo(() => {
    const trail = compactTrail([...g.guesses].reverse().map((c) => c.id === g.target.id));
    return [
      `Oracle Hextech ✦ Splash Art ${g.daily ? formatDateFr(playKey()) : '∞'}`,
      g.won ? `${L('Trouvé en', 'Found in')} ${g.guesses.length} ${L('essai(s)', 'guess(es)')}${bw ? L(' · Noir & Blanc 🖤', ' · Black & White 🖤') : ''}` : L('Champion révélé', 'Champion revealed'),
      trail,
    ].join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, bw]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <div className="mx-auto max-w-3xl">
        <div className="hx-panel relative p-2 sm:p-3">
          <Corners size={22} />
          <div className="relative aspect-[1215/717] overflow-hidden bg-void" data-testid="splash-frame">
            <ChampionImage
              key={`${g.target.id}-${skin.num}`}
              id={g.target.id}
              skin={skin.num}
              variant="splash"
              eager
              className="absolute inset-0"
              imgClassName={`transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] ${bw && !g.done ? 'grayscale-full' : ''}`}
              imgStyle={{ transform: `scale(${zoom})`, transformOrigin: `${origin.x}% ${origin.y}%` }}
            />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgb(var(--void)/.9)]" />
            <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)' }} />
            <motion.div
              key={zoom}
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute left-3 top-3 flex items-center gap-1.5 border border-gold-3 bg-void/85 px-2.5 py-1 font-mono text-xs font-bold text-gold-1"
              data-testid="zoom-level"
            >
              <ZoomIn className="h-3.5 w-3.5 text-magic" /> {Math.round(zoom * 100)}%
            </motion.div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {ZOOM_STEPS.map((z, i) => (
            <span key={z} className={`h-1.5 w-10 transition-colors ${i <= wrong || g.done ? 'bg-gradient-to-r from-magic-deep to-magic' : 'bg-gold-4/40'}`} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-xl space-y-4">
        {!g.done && (
          <>
            <ChampionSearch onSelect={onGuess} exclude={g.guesses.map((c) => c.id)} shake={shake} />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                className={`hx-btn-ghost ${bw ? '!border-magic !text-magic' : ''}`}
                aria-pressed={bw}
                onClick={() => {
                  sfx.click();
                  setBw((b) => !b);
                }}
                data-testid="bw-btn"
              >
                <Contrast className="h-3.5 w-3.5" /> {L('Noir & Blanc', 'Black & White')} {bw ? L('activé', 'on') : ''}
              </button>
              {g.guesses.length > 0 && (
                <button className="hx-btn-ghost" onClick={g.giveUp}>
                  <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <GuessTrail guesses={g.guesses} targetId={g.target.id} />

      {g.done && (
        <div className="mt-10">
          <VictoryPanel
            champion={g.target}
            won={g.won}
            attempts={g.guesses.length}
            daily={g.daily}
            shareText={shareText}
            onNext={() => (g.daily ? g.setDaily(false) : g.next())}
            points={g.won ? Math.round(pointsForAttempts(g.guesses.length) * (g.daily ? 1.5 : 1)) : 0}
            skin={skin.num}
          >
            <p className="flex items-center justify-center gap-2 border border-gold-4/40 bg-void/50 px-4 py-3 text-center text-sm text-gold-1/85" data-testid="skin-name">
              <Palette className="h-4 w-4 text-magic" /> Skin : <strong className="font-display tracking-wide text-gold-1">{skin.name === 'Classique' ? `${g.target.name} classique` : skin.name}</strong>
            </p>
          </VictoryPanel>
        </div>
      )}
    </ModeShell>
  );
}
