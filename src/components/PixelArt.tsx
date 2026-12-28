import { useEffect, useRef, useState } from 'react';
import { L } from '../lib/i18n';
import type { Variant } from '../lib/variants';
import { HexFallback } from './HexFallback';

export type PixelKind = 'carres' | 'points' | 'ruche' | 'losanges';
export const PIXEL_KINDS: Variant<PixelKind>[] = [
  { key: 'carres', name: L('Pixels', 'Pixels'), hint: L('De gros carrés de couleur, de plus en plus fins.', 'Big squares of colour, finer and finer.') },
  { key: 'points', name: L('Pointillés', 'Dots'), hint: L('Le portrait en pastilles rondes, comme une vieille affiche.', 'The portrait in round dots, like an old poster.') },
  { key: 'ruche', name: L('Ruche', 'Honeycomb'), hint: L('Des alvéoles de couleur, à la mode de Piltover.', 'Cells of colour, Piltover style.') },
  { key: 'losanges', name: L('Vitrail', 'Stained glass'), hint: L('Des losanges sertis de noir.', 'Diamonds set in black.') },
];
const W = 308;
const H = 560;

/** Dessine l'image en blocs de `block` pixels. Le canvas n'est jamais relu, donc pas besoin de CORS. */
export function PixelArt({ src, block, kind }: { src: string; block: number; kind: PixelKind }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    setImg(null);
    setFailed(false);
    const i = new Image();
    i.onload = () => live && setImg(i);
    i.onerror = () => live && setFailed(true);
    i.src = src;
    return () => { live = false; };
  }, [src]);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || !img) return;
    const k = 2; // double définition : les ronds et les alvéoles restent nets
    ctx.canvas.width = W * k;
    ctx.canvas.height = H * k;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    if (block <= 1) return void ctx.drawImage(img, 0, 0, W, H);
    // Réduction progressive : chaque bloc prend la vraie moyenne de sa zone, sans scintiller.
    const reduce = (w: number, h: number) => {
      let c: HTMLImageElement | HTMLCanvasElement = img;
      let cw = W;
      let ch = H;
      while (cw / 2 > w && ch / 2 > h) { const t = document.createElement('canvas'); t.width = Math.ceil(cw /= 2); t.height = Math.ceil(ch /= 2); t.getContext('2d')!.drawImage(c, 0, 0, t.width, t.height); c = t; }
      const t = document.createElement('canvas');
      t.width = w; t.height = h;
      t.getContext('2d')!.drawImage(c, 0, 0, w, h);
      return t;
    };
    const nx = Math.max(1, Math.round(W / block));
    const dx = W / nx;
    ctx.fillStyle = '#050b16';
    ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;
    if (kind === 'carres') {
      ctx.drawImage(reduce(nx, Math.max(1, Math.round(H / block))), 0, 0, W, H);
      return;
    }
    // Rangées décalées d'une demi-case : on dessine la couleur sous un pochoir, une parité à la fois.
    const dy = kind === 'ruche' ? dx * 0.866 : kind === 'losanges' ? dx * 0.75 : dx;
    const ny = Math.ceil(H / dy) + 1;
    const small = reduce(nx * 2, ny);
    for (let y = 0; y < ny; y++) {
      const odd = kind !== 'points' && y % 2 === 1;
      for (let x = odd ? -1 : 0; x < nx; x++) {
        const cx = (x + 0.5 + (odd ? 0.5 : 0)) * dx;
        const cy = (y + 0.5) * dy;
        ctx.save();
        ctx.beginPath();
        if (kind === 'points') ctx.arc(cx, cy, dx * 0.47, 0, 7);
        else if (kind === 'ruche') for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + Math.PI / 6; ctx.lineTo(cx + Math.cos(a) * dx * 0.55, cy + Math.sin(a) * dx * 0.55); }
        else { const w = dx * 0.48; const h = dy * 0.94; ctx.moveTo(cx, cy - h); ctx.lineTo(cx + w, cy); ctx.lineTo(cx, cy + h); ctx.lineTo(cx - w, cy); }
        ctx.closePath();
        ctx.clip();
        const sx = Math.min(nx * 2 - 1, Math.max(0, x * 2 + (odd ? 1 : 0)));
        ctx.drawImage(small, sx, Math.min(ny - 1, y), 1, 1, cx - dx, cy - dx, dx * 2, dx * 2);
        ctx.restore();
      }
    }
  }, [img, block, kind]);
  if (failed) return <HexFallback />;
  return (
    <>
      {!img && <div className="hx-shimmer absolute inset-0" />}
      <canvas ref={ref} className={`absolute inset-0 h-full w-full ${kind === 'carres' ? '[image-rendering:pixelated]' : ''}`} aria-label={L('Portrait pixelisé', 'Pixelated portrait')} role="img" data-testid="pixel-canvas" />
    </>
  );
}
