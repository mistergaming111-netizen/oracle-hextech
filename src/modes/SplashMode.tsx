import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { Contrast, Eye, Flag, Palette } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { SPLASH_KINDS, SplashLab, STEPS } from '../components/SplashLab';
import { VariantBar } from '../components/VariantBar';
import { VictoryPanel } from '../components/VictoryPanel';
import { GuessTrail } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { formatDateFr, playKey, shuffle } from '../lib/random';
import { compactTrail } from '../lib/trail';
import { pointsForAttempts } from '../lib/storage';
import { soloSkins } from '../lib/solo';
import { variantFor } from '../lib/variants';

export function SplashMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('splash');
  const [bw, setBw] = useState(false);
  const [shake, setShake] = useState(0);

  // Un skin au hasard parmi tous ceux du champion, et un deuxième pour le défi « Deux skins ».
  const { skin, twin } = useMemo(() => {
    const [a, b] = shuffle(soloSkins(g.target), g.rngFactory());
    return { skin: a, twin: b ?? a };
  }, [g.rngFactory, g.target]);
  const kind = variantFor('splash', SPLASH_KINDS, g.daily, g.seed);
  const kindName = SPLASH_KINDS.find((k) => k.key === kind)!.name;

  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const step = g.done ? STEPS - 1 : Math.min(wrong, STEPS - 1);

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
      `Oracle Hextech ✦ Splash Art (${kindName}) ${g.daily ? formatDateFr(playKey()) : '∞'}`,
      g.won ? `${L('Trouvé en', 'Found in')} ${g.guesses.length} ${L('essai(s)', 'guess(es)')}${bw ? L(' · Noir & Blanc 🖤', ' · Black & White 🖤') : ''}` : L('Champion révélé', 'Champion revealed'),
      trail,
    ].join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, bw, kindName]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <VariantBar mode="splash" list={SPLASH_KINDS} daily={g.daily} now={kind} onChange={g.next} />
      <div className="mx-auto max-w-3xl">
        <div className="hx-panel relative p-2 sm:p-3">
          <Corners size={22} />
          <div className="relative aspect-[1215/717] overflow-hidden bg-void" data-testid="splash-frame">
            <SplashLab key={`${g.target.id}-${skin.num}-${kind}`} id={g.target.id} skin={skin.num} twin={twin.num} kind={kind} seed={g.seed} step={step} done={g.done} bw={bw} />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgb(var(--void)/.9)]" />
            <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)' }} />
            <motion.div
              key={step}
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 border border-gold-3 bg-void/85 px-2.5 py-1 font-mono text-xs font-bold text-gold-1"
              data-testid="zoom-level"
            >
              <Eye className="h-3.5 w-3.5 text-magic" /> {step + 1}/{STEPS}
            </motion.div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={i} className={`h-1.5 w-10 transition-colors ${i <= wrong || g.done ? 'bg-gradient-to-r from-magic-deep to-magic' : 'bg-gold-4/40'}`} />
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
