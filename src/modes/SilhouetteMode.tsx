import { Moon, Palette, Sun } from 'lucide-react';
import { useMemo } from 'react';
import { Corners } from '../components/Deco';
import { GuessScaffold } from '../components/GuessScaffold';
import { pickShape, ShadowArt, SHADOW_STEPS } from '../components/ShadowArt';
import type { ModeMeta } from '../data/modes';
import { useGuessGame } from '../hooks/useGuessGame';
import { L } from '../lib/i18n';

export function SilhouetteMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('silhouette');
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const step = g.done ? SHADOW_STEPS - 1 : Math.min(wrong, SHADOW_STEPS - 1);
  const shape = useMemo(() => pickShape(g.target.id, g.rngFactory()()), [g.target, g.rngFactory]);
  const skin = g.target.skins.find((s) => s.num === (shape?.[0] ?? 0));

  const board = (
    <div className="mx-auto max-w-3xl">
      <div className="hx-panel relative p-2 sm:p-3">
        <Corners size={22} />
        <div className="relative aspect-[1215/717] overflow-hidden bg-void" data-testid="silhouette-frame">
          <ShadowArt key={`${g.seed}`} id={g.target.id} shape={shape} step={step} done={g.done} seed={g.seed} />
        </div>
        <div className="mt-3 flex items-center gap-2 px-1">
          <Moon className="h-4 w-4 text-gold-3" />
          <div className="flex flex-1 gap-1" aria-label={L('Niveau de lumière', 'Light level')}>
            {Array.from({ length: SHADOW_STEPS }, (_, i) => (
              <span key={i} className={`h-1.5 flex-1 transition ${i <= step ? 'bg-gradient-to-r from-gold-3 to-magic' : 'bg-gold-4/30'}`} />
            ))}
          </div>
          <Sun className="h-4 w-4 text-gold-3" />
        </div>
      </div>
      {!g.done && <p className="mt-4 text-center text-base text-gold-1/80">{L('Apparence classique ou skin ? Chaque erreur ramène un peu de lumière.', 'Base look or a skin? Every miss brings back some light.')}</p>}
    </div>
  );

  return (
    <GuessScaffold meta={meta} g={g} board={board} skin={shape?.[0] ?? 0} shareExtra={g.won && wrong === 0 ? L('dans le noir complet 🌑', 'in total darkness 🌑') : undefined} flags={wrong === 0 ? ['dark'] : []}
      victoryExtra={skin && skin.num > 0 ? <p className="flex items-center justify-center gap-2 border border-gold-4/40 bg-void/50 px-4 py-3 text-center text-sm text-gold-1/85"><Palette className="h-4 w-4 text-magic" /> Skin : <strong className="font-display tracking-wide text-gold-1">{skin.name}</strong></p> : undefined} />
  );
}
