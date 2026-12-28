import { useEffect, useMemo, useState } from 'react';
import { splashUrl } from '../data/champions';
import { HexFallback } from './HexFallback';
import { shapesOf, shapeUrl, type Shape } from '../lib/silhouettes';

export const SHADOW_STEPS = 6;
/** Lumière posée sur le champion à chaque palier : l'ombre pure, puis ses volumes, puis ses couleurs. Un contraste réduit éclaircit les noirs : même une illustration sombre change à chaque erreur. */
const LIGHT = ['', 'grayscale(1) contrast(.6) brightness(.55)', 'grayscale(1) contrast(.8) brightness(.95)', 'grayscale(.7) contrast(.9) brightness(1.15)', 'grayscale(.2) brightness(1.1)', 'none'];
const SKIES = [['#1f7f8c', '#0b2f46'], ['#a8742a', '#3a1f16'], ['#6a4fb0', '#1c1440'], ['#b0465c', '#331226'], ['#3f8f5a', '#0f2e2a'], ['#4676c4', '#101f45']];

export const pickShape = (id: string, r: number): Shape | null => { const l = shapesOf(id); return l.length ? l[Math.floor(r * l.length)] : null; };

/** Le champion découpé de son décor, en ombre chinoise. `done` rend l'illustration entière. */
export function ShadowArt({ id, shape, step, done, seed }: { id: string; shape: Shape | null; step: number; done: boolean; seed: number }) {
  const [num, x, y, zoom] = shape ?? [0, 50, 50, 1];
  const art = splashUrl(id, num);
  const mask = shape ? shapeUrl(id, num) : '';
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    let live = true;
    setReady(false);
    setLost(false);
    setBroken(!mask);
    const load = (src: string) => new Promise<boolean>((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; });
    Promise.all([mask ? load(mask) : false, load(art)]).then(([m, a]) => { if (!live) return; setBroken(!m); setLost(!a); setReady(true); });
    return () => { live = false; };
  }, [art, mask]);
  const [a, b] = useMemo(() => SKIES[seed % SKIES.length], [seed]);
  const at = done ? SHADOW_STEPS - 1 : Math.min(step, SHADOW_STEPS - 1);
  const cut = { maskImage: `url(${mask})`, WebkitMaskImage: `url(${mask})`, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' } as const;
  const layer = 'absolute inset-0 h-full w-full select-none object-cover';
  if (lost) return <HexFallback />;
  if (!ready) return <div className="hx-shimmer absolute inset-0" />;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `radial-gradient(circle at 50% 42%, ${a}, ${b} 78%)` }} data-testid="shadow" data-step={at} data-skin={num} data-ok={!broken}>
      <div className="absolute inset-0 transition-transform duration-1000" style={{ transform: done ? 'none' : `scale(${zoom}) translate(${50 - x}%, ${50 - y}%)` }}>
        <img src={art} alt="" draggable={false} className={`${layer} transition-opacity duration-1000`} style={{ opacity: done ? 1 : 0 }} />
        {broken ? (
          // Sans découpe, on garde un jeu possible : l'illustration très floue, qui se précise.
          !done && <img src={art} alt="" draggable={false} className={layer} style={{ filter: `blur(${[26, 18, 12, 7, 3, 0][at]}px) grayscale(${at < 3 ? 1 : 0})` }} />
        ) : (
          !done && <>
            <div className={layer} style={{ filter: 'drop-shadow(0 0 10px rgba(255,240,200,.55))' }}><div className={`${layer} bg-[#03070f]`} style={cut} /></div>
            <img src={art} alt="" draggable={false} className={`${layer} transition-[filter,opacity] duration-1000`} style={{ ...cut, filter: LIGHT[Math.max(1, at)], opacity: at ? 1 : 0 }} />
          </>
        )}
      </div>
    </div>
  );
}
