import { useMemo } from 'react';
import { Corners } from '../components/Deco';
import { GuessScaffold } from '../components/GuessScaffold';
import { PIXEL_KINDS, PixelArt } from '../components/PixelArt';
import { VariantBar } from '../components/VariantBar';
import { loadingUrl } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { useGuessGame } from '../hooks/useGuessGame';
import { L } from '../lib/i18n';
import { pick } from '../lib/random';
import { soloSkins } from '../lib/solo';
import { variantFor } from '../lib/variants';

/** Taille des pixels (en px source) à chaque palier. */
const PIXEL_STEPS = [48, 32, 20, 12, 6, 1];

export function PixelMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('pixel');
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const step = g.done ? PIXEL_STEPS.length - 1 : Math.min(wrong, PIXEL_STEPS.length - 1);
  const kind = variantFor('pixel', PIXEL_KINDS, g.daily, g.seed);
  const skin = useMemo(() => pick(soloSkins(g.target), g.rngFactory()), [g.target, g.rngFactory]);

  const board = (
    <>
      <VariantBar mode="pixel" list={PIXEL_KINDS} daily={g.daily} now={kind} onChange={g.next} />
      <div className="mx-auto max-w-sm">
        <div className="hx-panel relative p-2 sm:p-3">
          <Corners size={22} />
          <div className="relative aspect-[308/560] overflow-hidden bg-void" data-testid="pixel-frame">
            <PixelArt key={g.seed} src={loadingUrl(g.target.id, skin.num)} block={PIXEL_STEPS[step]} kind={kind} />
          </div>
          <div className="mt-3 flex items-center justify-between px-1 font-mono text-[12px] text-gold-2/70">
            <span>
              {L('Taille', 'Size')} : <span className="text-magic">{PIXEL_STEPS[step] > 1 ? `${PIXEL_STEPS[step]} px` : L('net', 'sharp')}</span>
            </span>
            <span>
              {step + 1}/{PIXEL_STEPS.length}
            </span>
          </div>
        </div>
        {!g.done && <p className="mt-4 text-center text-base text-gold-1/80">{L('N’importe quel skin peut tomber. Chaque erreur affine l’image.', 'Any skin can come up. Every miss refines the picture.')}</p>}
      </div>
    </>
  );

  return <GuessScaffold meta={meta} g={g} board={board} skin={skin.num} shareExtra={g.won && wrong === 0 ? L('à 48 px 👾', 'at 48 px 👾') : undefined} />;
}
