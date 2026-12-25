import { useEffect, useRef } from 'react';
import mapArt from '../assets/runeterra.webp';
import mistArt from '../assets/brume.webp';
import { CHAMPIONS } from '../data/champions';
import DATA from '../data/runeterra.json';
import type { Region } from '../data/types';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';

export type Land = Exclude<Region, 'Runeterra'>;
/** ouverte : consultable ; prise : libérée ; porte : à conquérir maintenant ; brume : encore cachée */
export type LandState = 'open' | 'free' | 'gate' | 'fog';
const ZONES = DATA.zones as Record<Land, string>;
export const LANDS = Object.keys(ZONES) as Land[];
const COUNT = Object.fromEntries(LANDS.map((r) => [r, CHAMPIONS.filter((c) => c.regions.includes(r)).length])) as Record<Land, number>;
const W = 1000;
const H = 664;
const INK = '#041220';

/** Médaillon de chaque région : position, côté du nom et emblème dessiné dans un carré de 24. */
const SEAL: Record<Land, { x: number; y: number; side?: 'right'; art: string }> = {
  Freljord: { x: 285, y: 76, art: 'M0-11 2-6 1.500 12 0 15-1.500 12-2-6zM-3-8-10-11-8-6-11-5-7-2-9 0-4 1-5 8-3 5zM3-8 10-11 8-6 11-5 7-2 9 0 4 1 5 8 3 5z' },
  Demacia: { x: 246, y: 204, art: 'M0-13 2-8V5L0 13-2 5V-8zM-4-7-5 4-3 9-7 6-8-3zM4-7 5 4 3 9 7 6 8-3zM-9-1-9 5-6 10-11 6-11 1zM9-1 9 5 6 10 11 6 11 1z' },
  Noxus: { x: 452, y: 150, art: 'M0-7 2-3 1.500 12 0 14-1.500 12-2-3zM-3 1-7-4-6-11-12-5-12 2-7 8-8 3-4 5zM3 1 7-4 6-11 12-5 12 2 7 8 8 3 4 5z' },
  Piltover: { x: 572, y: 278, side: 'right', art: 'M-1.500-10h3v18h-3zM-6-6h3V8h-3zM3-6h3V8H3zM0-14 2-11.500 0-9-2-11.500zM-8-5a10 10 0 0 0 3 15h10a10 10 0 0 0 3-15l2-2a13 13 0 0 1-4 20H-6a13 13 0 0 1-4-20z' },
  Zaun: { x: 572, y: 325, side: 'right', art: 'M0-3 3 1 2 6 0 13-2 6-3 1zM-4 1-8-2-7-8-11-3-10 3-5 8-6 3zM4 1 8-2 7-8 11-3 10 3 5 8 6 3zM-2-5-5-11-1-9 0-6 1-9 5-11 2-5 0-4z' },
  Targon: { x: 366, y: 452, art: 'M0-3 3 5 2 13H-2L-3 5zM-11 3A11 11 0 0 1 8-8L13-9 9-4A8 8 0 0 0-7 3L-5 6-9 7zM0-8 1.500-6 0-4-1.500-6z' },
  Shurima: { x: 563, y: 412, art: 'M0-12a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM-13-5-5-3-3 0H3L5-3 13-5 9 1 3 3H-3L-9 1zM-1.500 4h3L1 13-1 13z' },
  Ixtal: { x: 654, y: 399, art: 'M0-14 2-11 0-8-2-11zM-1-7h2L2 0 11 4 4 7 0 14-4 7-11 4-2 0zM0 3-2 6 0 9 2 6z' },
  'Le Néant': { x: 628, y: 506, side: 'right', art: 'M-12 1Q0-10 12 1 0 11-12 1zM0-4.500a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM0-3 1.800 .5 0 4-1.800 .5zM-7-6-9-12-4-8zM7-6 9-12 4-8zM0-8-1.500-13 1.500-13zM-6 7-7 12-3 9zM6 7 7 12 3 9z' },
  Ionia: { x: 768, y: 124, art: 'M9-9A12 12 0 1 0 11 6 9 9 0 1 1 4-8Q7-9 9-9zM2-5a6 6 0 1 0 5 8A4 4 0 1 1 2-2Q4-2 5-3 4-5 2-5z' },
  Bilgewater: { x: 800, y: 334, art: 'M2-14 4-11 3-8Q9-5 6 0 3 3-1 4-4 6-1 8l4-1Q4 11 0 13-8 11-6 5-4 1 1-1 4-3 0-5-6-6-3-11L-6-13-1-13zM-8-6-5-3-9-1zM8 3 6 7 10 8z' },
  'Îles Obscures': { x: 835, y: 457, art: 'M0-14Q2-8 7-4 11 2 6 8L4 5Q7 1 4-2 2-4 0-8-2-4-4-2-7 1-4 5L-6 8Q-11 2-7-4-2-8 0-14zM0 0Q3 3 0 8-3 3 0 0zM-4 9Q0 12 4 9L0 14z' },
  Bandle: { x: 236, y: 388, art: 'M-10 11V0A10 10 0 0 1 10 0V11H7V0A7 7 0 0 0-7 0V11zM0-6 1.500-1.500 6 0 1.500 1.500 0 6-1.500 1.500-6 0-1.500-1.500zM-4 11Q0 6 4 11z' },
};

/** Carte de Runeterra : relief peint, brume sur les régions fermées, médaillons à toucher. */
export function RuneMap({ sel, onPick, state = () => 'open' }: { sel?: Land | null; onPick: (r: Land) => void; state?: (r: Land) => LandState }) {
  // Sur téléphone la carte déborde : on la centre sur la région choisie, sinon sur le continent.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const b = box.current;
    if (b && b.scrollWidth > b.clientWidth) b.scrollTo({ left: ((sel ? SEAL[sel].x : 470) / W) * b.scrollWidth - b.clientWidth / 2, behavior: sel ? 'smooth' : 'auto' });
  }, [sel]);
  return (
    <div ref={box} className="overflow-x-auto overscroll-x-contain border-2 border-gold-3/80 bg-[#04263a]">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full min-w-[720px] select-none" role="group" aria-label={L('Carte de Runeterra', 'Map of Runeterra')} data-testid="rune-map">
        <defs>
          <pattern id="rm-mist" width={W} height={H} patternUnits="userSpaceOnUse"><image href={mistArt} width={W} height={H} /></pattern>
          <linearGradient id="rm-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e2a8" /><stop offset=".55" stopColor="#cfa253" /><stop offset="1" stopColor="#8d6526" /></linearGradient>
          <radialGradient id="rm-seal" cx="50%" cy="38%" r="70%"><stop offset="0" stopColor="#12305a" /><stop offset="1" stopColor="#050f26" /></radialGradient>
        </defs>
        <image href={mapArt} width={W} height={H} preserveAspectRatio="none" />
        {LANDS.map((r) => {
          const s = state(r);
          return (
            <g key={r} onClick={() => onPick(r)} className="rm-land cursor-pointer" data-state={s}>
              <path d={ZONES[r]} className="rm-veil" fill="#0a2236" opacity={s === 'gate' ? 0.34 : 0} />
              <path d={ZONES[r]} className="rm-veil" fill="url(#rm-mist)" stroke="url(#rm-mist)" strokeWidth="5" strokeLinejoin="round" opacity={s === 'fog' ? 0.92 : 0} />
              <path d={ZONES[r]} fill="none" stroke="#ffe9b0" strokeWidth="2.200" strokeLinejoin="round" className={`rm-edge ${sel === r ? 'rm-on' : s === 'gate' ? 'rm-gate' : ''}`} />
            </g>
          );
        })}
        {LANDS.map((r) => {
          const s = state(r);
          const { x, y, side, art } = SEAL[r];
          const name = tv(r).toUpperCase();
          const half = name.length * 4.6 + 6;
          return (
            <g key={r} transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={tv(r)} aria-pressed={sel === r} onClick={() => onPick(r)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(r))} className="rm-seal cursor-pointer outline-none" data-testid="map-region" data-id={r} data-state={s}>
              <circle r="29" fill="transparent" />
              <circle r="24.500" className={`rm-ring ${sel === r ? 'rm-on' : ''}`} fill="none" stroke="#5ff0e4" strokeWidth="2.500" />
              <g opacity={s === 'fog' ? 0.62 : 1}>
                <circle r="20.500" fill="url(#rm-seal)" stroke={INK} strokeWidth="2" />
                <circle r="19.500" fill="none" stroke={s === 'free' ? '#7ff0c0' : '#8fa3b8'} strokeOpacity={s === 'free' ? 0.95 : 0.6} strokeWidth="1.300" />
                <path d={art} fill={s === 'fog' ? '#93a5b8' : 'url(#rm-gold)'} fillRule="evenodd" transform="translate(0 -.4)" />
              </g>
              <g transform={side ? `translate(${half + 26} -1)` : 'translate(0 38)'} textAnchor="middle" pointerEvents="none" className="font-display" stroke={INK} strokeOpacity=".72" strokeWidth="3.500" strokeLinejoin="round" paintOrder="stroke">
                <text fontSize="15.500" fontWeight="700" letterSpacing=".6" fill={s === 'fog' ? '#c3d0dc' : '#fdf8ea'}>{name}</text>
                <path d={`M${-half} 7H-6L0 10 6 7H${half}`} fill="none" stroke="#d6b35f" strokeOpacity="1" strokeWidth="1.500" />
                <text y="24" fontSize="13" fontWeight="600" strokeWidth="3" fill={s === 'fog' ? '#aebdca' : '#f3ead0'}>{COUNT[r]}</text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
