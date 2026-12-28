import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { splashUrl } from '../data/champions';
import { L } from '../lib/i18n';
import { mulberry32, shuffle } from '../lib/random';
import type { Variant } from '../lib/variants';
import { ChampionImage } from './ChampionImage';
import { HexFallback } from './HexFallback';

export type SplashKind = 'zoom' | 'puzzle' | 'torch' | 'shards' | 'rings' | 'blinds' | 'negative' | 'twins';
export const SPLASH_KINDS: Variant<SplashKind>[] = [
  { key: 'zoom', name: 'Zoom', hint: L('Un détail agrandi, qui recule à chaque erreur.', 'A close-up that pulls back with every miss.') },
  { key: 'puzzle', name: L('Tuiles mélangées', 'Shuffled tiles'), hint: L('Des tuiles retrouvent leur place à chaque erreur.', 'More tiles slide home with every miss.') },
  { key: 'torch', name: L('Lampe torche', 'Torch'), hint: L('Promène la lumière sur l’image. Elle grandit à chaque erreur.', 'Move the light over the picture. It grows with every miss.') },
  { key: 'shards', name: L('Éclats de verre', 'Glass shards'), hint: L('Quelques morceaux seulement. D’autres arrivent à chaque erreur.', 'Only a few pieces. More arrive with every miss.') },
  { key: 'rings', name: L('Tourbillon', 'Whirlpool'), hint: L('Les anneaux tournent et se remettent droits peu à peu.', 'The rings turn back into place little by little.') },
  { key: 'blinds', name: L('Persiennes', 'Blinds'), hint: L('L’image derrière des lames, qui s’ouvrent à chaque erreur.', 'The picture behind slats that open with every miss.') },
  { key: 'negative', name: L('Négatif', 'Negative'), hint: L('Les couleurs sont inversées, et le cadrage est serré.', 'Inverted colours and a tight frame.') },
  { key: 'twins', name: L('Deux skins', 'Two skins'), hint: L('Deux détails, deux tenues, un seul champion.', 'Two details, two outfits, one champion.') },
];

const ZOOM: Partial<Record<SplashKind, number[]>> = { zoom: [3.5, 2.6, 1.9, 1.4, 1], negative: [2.4, 1.9, 1.5, 1.2, 1], twins: [3.4, 2.6, 2, 1.5, 1.1] };
export const STEPS = 5;
const EASE = 'duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]';
const W = 1215;
const H = 717;

interface Props { id: string; skin: number; twin: number; kind: SplashKind; seed: number; step: number; done: boolean; bw: boolean }

/** L'illustration cachée d'une façon ou d'une autre : `step` va de 0 (départ) à 4 (dernier palier), `done` montre tout. */
export function SplashLab({ id, skin, twin, kind, seed, step, done, bw }: Props) {
  const at = done ? STEPS - 1 : Math.min(step, STEPS - 1);
  const grey = bw && !done ? 'grayscale-full' : '';
  const o = useMemo(() => { const r = mulberry32(seed ^ 0x5bd1); return [0, 1].map(() => `${18 + r() * 64}% ${12 + r() * 50}%`); }, [seed]);
  if (kind === 'puzzle') return <Puzzle src={splashUrl(id, skin)} seed={seed} at={at} done={done} grey={grey} />;
  if (kind === 'torch') return <Torch id={id} skin={skin} at={at} done={done} grey={grey} />;
  if (kind === 'shards' || kind === 'rings') return <Cuts src={splashUrl(id, skin)} kind={kind} seed={seed} at={at} done={done} grey={grey} />;
  if (kind === 'blinds') {
    const open = done ? 100 : [13, 22, 35, 52, 72][at];
    const m = `repeating-linear-gradient(100deg, #000 0 ${(open * 0.052).toFixed(3)}%, transparent ${(open * 0.052).toFixed(3)}% 5.2%)`;
    return <ChampionImage id={id} variant="splash" skin={skin} eager className="absolute inset-0" imgClassName={grey} imgStyle={open < 100 ? { maskImage: m, WebkitMaskImage: m } : undefined} />;
  }
  const zoom = done ? 1 : ZOOM[kind]?.[at] ?? 1;
  const view = (n: number, i: number) => (
    <ChampionImage key={`${id}-${n}-${i}`} id={id} skin={n} variant="splash" eager className="absolute inset-0" imgClassName={`!transition-[transform,filter] ${EASE} ${grey}`}
      imgStyle={{ transform: `scale(${zoom})`, transformOrigin: o[i], ...(kind === 'negative' && !done ? { filter: `invert(1)${bw ? ' grayscale(1)' : ''}` } : {}) }} />
  );
  if (kind !== 'twins' || done || twin === skin) return view(skin, 0);
  return <div className="absolute inset-0 grid grid-cols-2 gap-1 bg-gold-3">{[skin, twin].map((n, i) => <div key={n} className="relative overflow-hidden bg-void">{view(n, i)}</div>)}</div>;
}

/** Charge l'image une fois et signale l'échec : sans elle, les découpes resteraient vides. */
function useLoaded(src: string) {
  const [s, setS] = useState<'wait' | 'ok' | 'ko'>('wait');
  useEffect(() => {
    setS('wait');
    const i = new Image();
    let live = true;
    i.onload = () => live && setS('ok');
    i.onerror = () => live && setS('ko');
    i.src = src;
    return () => { live = false; };
  }, [src]);
  return s;
}

const COLS = 6;
const ROWS = 4;
function Puzzle({ src, seed, at, done, grey }: { src: string; seed: number; at: number; done: boolean; grey: string }) {
  const state = useLoaded(src);
  // Ordre dans lequel les tuiles rentrent, puis place occupée par chaque tuile encore égarée.
  const places = useMemo(() => {
    const order = shuffle(Array.from({ length: COLS * ROWS }, (_, i) => i), mulberry32(seed ^ 0x77a1));
    const home = done ? order.length : Math.round(order.length * [0, 0.21, 0.42, 0.63, 0.84][at]);
    const lost = order.slice(home);
    const out = order.map((_, i) => i);
    lost.forEach((t, i) => { out[t] = lost[(i + 1) % lost.length]; });
    return out;
  }, [seed, at, done]);
  if (state === 'ko') return <HexFallback />;
  if (state === 'wait') return <div className="hx-shimmer absolute inset-0" />;
  return (
    <div className={`absolute inset-0 ${grey}`}>
      {places.map((p, i) => (
        <span key={i} className={`absolute transition-[left,top] ${EASE} ${done ? '' : 'border border-void/80'}`} data-home={p === i}
          style={{ width: `${100 / COLS + 0.05}%`, height: `${100 / ROWS + 0.05}%`, left: `${((p % COLS) * 100) / COLS}%`, top: `${(Math.floor(p / COLS) * 100) / ROWS}%`, backgroundImage: `url(${src})`, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: `${((i % COLS) * 100) / (COLS - 1)}% ${(Math.floor(i / COLS) * 100) / (ROWS - 1)}%` }} />
      ))}
    </div>
  );
}

function Torch({ id, skin, at, done, grey }: { id: string; skin: number; at: number; done: boolean; grey: string }) {
  const box = useRef<HTMLDivElement>(null);
  const hand = useRef(false);
  const r = [9, 12, 16, 22, 30][at];
  // Tant que le joueur ne la prend pas, la lampe se promène seule.
  useEffect(() => {
    hand.current = false;
    if (done) return;
    let f = 0;
    const go = (t: number) => {
      if (!hand.current) {
        box.current?.style.setProperty('--x', `${50 + 34 * Math.sin(t / 2300)}%`);
        box.current?.style.setProperty('--y', `${45 + 28 * Math.sin(t / 1700 + 1)}%`);
      }
      f = requestAnimationFrame(go);
    };
    f = requestAnimationFrame(go);
    return () => cancelAnimationFrame(f);
  }, [done, id, skin]);
  const move = (e: React.PointerEvent) => {
    const b = box.current!.getBoundingClientRect();
    hand.current = true;
    box.current!.style.setProperty('--x', `${((e.clientX - b.left) / b.width) * 100}%`);
    box.current!.style.setProperty('--y', `${((e.clientY - b.top) / b.height) * 100}%`);
  };
  // Vieux navigateurs sans « cqw » : un rayon approché vaut mieux qu'une image entièrement visible.
  const unit = typeof CSS !== 'undefined' && CSS.supports?.('width', '1cqw') ? `${r}cqw` : `${Math.round(r * 0.8)}vmin`;
  const m = `radial-gradient(circle ${unit} at var(--x, 50%) var(--y, 45%), #000 72%, transparent 100%)`;
  return (
    <div ref={box} className={`absolute inset-0 bg-void ${done ? '' : 'cursor-none'}`} style={{ containerType: 'inline-size', touchAction: done ? undefined : 'pan-y' }} onPointerMove={done ? undefined : move} onPointerDown={done ? undefined : move} data-testid="torch">
      <div className="absolute inset-0" style={done ? undefined : { maskImage: m, WebkitMaskImage: m }}><ChampionImage id={id} skin={skin} variant="splash" eager className="absolute inset-0" imgClassName={grey} /></div>
    </div>
  );
}

function Cuts({ src, kind, seed, at, done, grey }: { src: string; kind: 'shards' | 'rings'; seed: number; at: number; done: boolean; grey: string }) {
  const state = useLoaded(src);
  const uid = `cut${useId().replace(/:/g, '')}`;
  const shards = useMemo(() => {
    if (kind !== 'shards') return [];
    const rng = mulberry32(seed ^ 0x3c6e);
    const nx = 9;
    const ny = 6;
    const pt = Array.from({ length: (nx + 1) * (ny + 1) }, (_, i) => {
      const x = i % (nx + 1);
      const y = Math.floor(i / (nx + 1));
      const j = (n: number, max: number, size: number) => (n === 0 || n === max ? 0 : (rng() - 0.5) * 0.75 * size);
      return [(x * W) / nx + j(x, nx, W / nx), (y * H) / ny + j(y, ny, H / ny)].map(Math.round).join(',');
    });
    const out: string[] = [];
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const a = y * (nx + 1) + x;
      const [p, q, r, s] = [pt[a], pt[a + 1], pt[a + nx + 2], pt[a + nx + 1]];
      out.push(...(rng() < 0.5 ? [`${p} ${q} ${r}`, `${p} ${r} ${s}`] : [`${p} ${q} ${s}`, `${q} ${r} ${s}`]));
    }
    return shuffle(out, rng);
  }, [kind, seed]);
  const rings = useMemo(() => { const rng = mulberry32(seed ^ 0x9e37); return Array.from({ length: 7 }, (_, i) => ({ r: ((i + 1) * H) / 14, turn: (70 + rng() * 110) * (rng() < 0.5 ? -1 : 1) })); }, [seed]);
  if (state === 'ko') return <HexFallback />;
  if (state === 'wait') return <div className="hx-shimmer absolute inset-0" />;
  if (kind === 'shards') {
    const n = done ? shards.length : Math.round(shards.length * [0.1, 0.2, 0.33, 0.5, 0.7][at]);
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className={`absolute inset-0 h-full w-full ${grey}`} aria-hidden data-testid="shards" data-n={n}>
        <defs><clipPath id={uid}>{shards.slice(0, n).map((p) => <polygon key={p} points={p} />)}</clipPath></defs>
        <image href={src} width={W} height={H} clipPath={done ? undefined : `url(#${uid})`} />
        {!done && shards.slice(0, n).map((p) => <polygon key={p} points={p} fill="none" stroke="rgb(var(--gold-3))" strokeWidth="1.500" opacity=".55" />)}
      </svg>
    );
  }
  const k = done ? 0 : [1, 0.62, 0.36, 0.17, 0.06][at];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`absolute inset-0 h-full w-full ${grey}`} aria-hidden data-testid="rings">
      <defs>{rings.map((g, i) => <clipPath key={i} id={`${uid}-${i}`}><circle cx={W / 2} cy={H / 2} r={g.r} /></clipPath>)}</defs>
      <image href={src} width={W} height={H} style={{ opacity: done ? 1 : 0.1, transition: 'opacity 1s' }} />
      {[...rings.keys()].reverse().map((i) => (
        <g key={i} style={{ transform: `rotate(${rings[i].turn * k}deg)`, transformOrigin: `${W / 2}px ${H / 2}px`, transition: 'transform 1.1s cubic-bezier(.22,1,.36,1)' }}>
          <image href={src} width={W} height={H} clipPath={`url(#${uid}-${i})`} />
          {!done && <circle cx={W / 2} cy={H / 2} r={rings[i].r} fill="none" stroke="#04101e" strokeWidth="2" opacity=".7" />}
        </g>
      ))}
    </svg>
  );
}
