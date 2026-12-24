import { useEffect, useRef, useState } from 'react';
import { Corners } from '../components/Deco';
import { GuessScaffold } from '../components/GuessScaffold';
import { HexFallback } from '../components/HexFallback';
import { loadingUrl } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { useGuessGame } from '../hooks/useGuessGame';
import { L } from '../lib/i18n';

/** Taille des pixels (en px source) à chaque palier. */
const PIXEL_STEPS = [48, 32, 20, 12, 6, 1];

function PixelCanvas({ src, block }: { src: string; block: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImg(null);
    setFailed(false);
    const i = new Image();
    i.onload = () => setImg(i);
    i.onerror = () => setFailed(true);
    i.src = src;
  }, [src]);

  useEffect(() => {
    const c = ref.current;
    if (!c || !img) return;
    const W = 308;
    const H = 560;
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    // Réduction puis agrandissement sans lissage : l'effet pixel. Le canvas n'est jamais relu, donc pas besoin de CORS.
    const w = Math.max(1, Math.round(W / block));
    const h = Math.max(1, Math.round(H / block));
    const tmp = document.createElement('canvas');
    tmp.width = w;
    tmp.height = h;
    const t = tmp.getContext('2d');
    if (!t) return;
    t.imageSmoothingEnabled = block <= 1;
    t.drawImage(img, 0, 0, w, h);
    ctx.imageSmoothingEnabled = block <= 1;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(tmp, 0, 0, W, H);
  }, [img, block]);

  if (failed) return <HexFallback />;
  return (
    <>
      {!img && <div className="hx-shimmer absolute inset-0" />}
      <canvas ref={ref} className="absolute inset-0 h-full w-full [image-rendering:pixelated]" aria-label={L('Portrait pixelisé', 'Pixelated portrait')} role="img" />
    </>
  );
}

export function PixelMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('pixel');
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const step = g.done ? PIXEL_STEPS.length - 1 : Math.min(wrong, PIXEL_STEPS.length - 1);

  const board = (
    <div className="mx-auto max-w-sm">
      <div className="hx-panel relative p-2 sm:p-3">
        <Corners size={22} />
        <div className="relative aspect-[308/560] overflow-hidden bg-void" data-testid="pixel-frame">
          <PixelCanvas src={loadingUrl(g.target.id)} block={PIXEL_STEPS[step]} />
        </div>
        <div className="mt-3 flex items-center justify-between px-1 font-mono text-[12px] text-gold-2/70">
          <span>
            {L('Pixels', 'Pixels')} : <span className="text-magic">{PIXEL_STEPS[step] > 1 ? `${PIXEL_STEPS[step]} px` : L('net', 'sharp')}</span>
          </span>
          <span>
            {step + 1}/{PIXEL_STEPS.length}
          </span>
        </div>
      </div>
      {!g.done && <p className="mt-4 text-center text-xs text-gold-2/60">{L('Chaque erreur affine les pixels.', 'Every miss refines the pixels.')}</p>}
    </div>
  );

  return <GuessScaffold meta={meta} g={g} board={board} shareExtra={g.won && wrong === 0 ? L('à 48 px 👾', 'at 48 px 👾') : undefined} />;
}
