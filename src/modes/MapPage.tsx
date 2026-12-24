import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Map as MapIcon, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Corners, Ornament } from '../components/Deco';
import { Modal } from '../components/Modal';
import { CHAMPIONS } from '../data/champions';
import type { Route } from '../data/modes';
import { REGION_BLURB } from '../data/regions';
import type { Champion, Region } from '../data/types';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { mulberry32 } from '../lib/random';
import { ChampionSheet } from './Codex';

/** Contour organique et déterministe autour d'un centre (îles stylisées, dessin original). */
function blob(cx: number, cy: number, rx: number, ry: number, seed: number, n = 11): string {
  const rng = mulberry32(seed);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.78 + rng() * 0.36;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${mid(pts[n - 1], pts[0]).join(',')}`;
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % n]);
    d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`;
  });
  return `${d} Z`;
}

interface Zone {
  region: Region;
  shapes: [number, number, number, number, number][];
  label: [number, number];
}

const ZONES: Zone[] = [
  { region: 'Freljord', shapes: [[300, 95, 230, 70, 11], [130, 120, 70, 45, 12]], label: [300, 100] },
  { region: 'Le Néant', shapes: [[640, 60, 70, 30, 21], [560, 575, 55, 22, 22]], label: [640, 64] },
  { region: 'Demacia', shapes: [[200, 255, 110, 70, 31]], label: [200, 258] },
  { region: 'Noxus', shapes: [[445, 245, 120, 75, 41]], label: [445, 248] },
  { region: 'Piltover', shapes: [[505, 355, 42, 22, 51]], label: [505, 358] },
  { region: 'Zaun', shapes: [[505, 400, 40, 20, 61]], label: [505, 404] },
  { region: 'Targon', shapes: [[215, 450, 70, 75, 71]], label: [215, 455] },
  { region: 'Shurima', shapes: [[460, 495, 165, 70, 81]], label: [455, 500] },
  { region: 'Ixtal', shapes: [[700, 470, 65, 55, 91]], label: [700, 474] },
  { region: 'Ionia', shapes: [[845, 220, 85, 100, 101], [930, 330, 30, 26, 102]], label: [845, 224] },
  { region: 'Bilgewater', shapes: [[840, 420, 42, 28, 111], [895, 445, 18, 14, 112]], label: [845, 424] },
  { region: 'Îles Obscures', shapes: [[925, 530, 50, 34, 121], [870, 565, 20, 14, 122]], label: [920, 534] },
  { region: 'Bandle', shapes: [[650, 265, 34, 34, 131]], label: [650, 269] },
];

export function MapPage({ go }: { go: (r: Route) => void }) {
  const [sel, setSel] = useState<Region>('Noxus');
  const [hover, setHover] = useState<Region | null>(null);
  const [sheet, setSheet] = useState<Champion | null>(null);
  const [shown, setShown] = useState<Champion | null>(null);
  const paths = useMemo(() => ZONES.map((z) => ({ ...z, d: z.shapes.map((s) => blob(...s)) })), []);
  const champs = CHAMPIONS.filter((c) => c.regions.includes(sel));
  void go;

  const choose = (r: Region) => {
    sfx.click();
    setSel(r);
  };

  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-24 pt-10">
      <header className="text-center">
        <MapIcon className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">{L('Carte de Runeterra', 'Map of Runeterra')}</h1>
        <p className="mt-2 text-sm text-gold-1/70">{L('Clique sur une région pour découvrir son histoire et ses champions.', 'Click a region to discover its story and champions.')}</p>
        <Ornament className="my-6" />
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="hx-panel relative overflow-hidden p-2" data-testid="map">
          <Corners size={22} />
          <svg viewBox="0 0 1000 620" className="h-auto w-full" role="img" aria-label={L('Carte stylisée de Runeterra', 'Stylised map of Runeterra')}>
            <defs>
              <radialGradient id="sea" cx="50%" cy="45%" r="70%">
                <stop offset="0" stopColor="rgb(var(--void-teal))" />
                <stop offset="1" stopColor="rgb(var(--void))" />
              </radialGradient>
              <pattern id="waves" width="40" height="20" patternUnits="userSpaceOnUse">
                <path d="M0 10 Q10 4 20 10 T40 10" fill="none" stroke="rgb(var(--magic) / .08)" />
              </pattern>
              <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="rgb(var(--gold-4) / .55)" />
                <stop offset="1" stopColor="rgb(var(--gold-5) / .7)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="1000" height="620" fill="url(#sea)" />
            <rect width="1000" height="620" fill="url(#waves)" />
            {/* rose des vents */}
            <g transform="translate(80 540)" opacity=".5" stroke="rgb(var(--gold-3))" fill="none">
              <circle r="34" />
              <circle r="24" strokeDasharray="2 4" />
              <path d="M0 -44 L6 0 L0 44 L-6 0 Z M-44 0 L0 6 L44 0 L0 -6 Z" fill="rgb(var(--gold-4) / .6)" />
            </g>
            {paths.map((z) => {
              const active = sel === z.region;
              const hot = hover === z.region;
              return (
                <g
                  key={z.region}
                  onClick={() => choose(z.region)}
                  onMouseEnter={() => setHover(z.region)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={tv(z.region)}
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && choose(z.region)}
                  data-testid="map-region"
                >
                  {z.d.map((d, i) => (
                    <path
                      key={i}
                      d={d}
                      fill={active ? 'rgb(var(--magic) / .35)' : hot ? 'rgb(var(--gold-3) / .45)' : 'url(#land)'}
                      stroke={active ? 'rgb(var(--magic))' : 'rgb(var(--gold-3) / .8)'}
                      strokeWidth={active ? 2.5 : 1.2}
                      filter={active || hot ? 'url(#glow)' : undefined}
                      style={{ transition: 'fill .25s, stroke .25s' }}
                    />
                  ))}
                  <text
                    x={z.label[0]}
                    y={z.label[1]}
                    textAnchor="middle"
                    className="pointer-events-none select-none font-display"
                    fontSize={z.region === 'Piltover' || z.region === 'Zaun' || z.region === 'Bandle' ? 11 : 15}
                    fontWeight={700}
                    letterSpacing="2"
                    fill={active ? 'rgb(var(--gold-1))' : 'rgb(var(--gold-1) / .8)'}
                    style={{ textTransform: 'uppercase' }}
                  >
                    {tv(z.region)}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2">
            <span className="flex items-center gap-1.5 text-[11px] text-gold-2/60">
              <Compass className="h-3.5 w-3.5" /> {L('Carte stylisée, échelle non contractuelle', 'Stylised map, not to scale')}
            </span>
            <button onClick={() => choose('Runeterra')} className={`hx-btn-ghost ${sel === 'Runeterra' ? '!border-magic !text-gold-1' : ''}`}>
              ✦ {L('Entités sans frontières', 'Borderless beings')}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }} className="hx-panel relative overflow-hidden p-5" data-testid="map-panel">
            <Corners size={18} />
            {champs[0] && (
              <div className="absolute inset-x-0 top-0 h-40 opacity-40">
                <ChampionImage id={champs[0].id} variant="splash" className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-void-3" />
              </div>
            )}
            <div className="relative pt-16">
              <h2 className="hx-title hx-gold-text text-3xl font-black">{tv(sel)}</h2>
              <p className="mt-2 text-sm italic text-gold-1/75">{REGION_BLURB[sel]}</p>
              <p className="mt-4 flex items-center gap-1.5 font-mono text-xs text-gold-2">
                <Users className="h-3.5 w-3.5 text-magic" /> {champs.length} {L('champions', 'champions')}
              </p>
              <div className="mt-3 grid max-h-[360px] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5 lg:grid-cols-4">
                {champs.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      sfx.click();
                      setSheet(c);
                      setShown(c);
                    }}
                    className="group text-center"
                    title={c.name}
                  >
                    <ChampionImage id={c.id} alt={c.name} className="aspect-square w-full border border-gold-4 transition group-hover:border-magic" />
                    <span className="mt-1 block truncate text-[10px] font-semibold text-gold-2 group-hover:text-gold-1">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <Modal open={!!sheet} onClose={() => setSheet(null)} wide>
        {shown && <ChampionSheet key={shown.id} c={shown} />}
      </Modal>
    </section>
  );
}
