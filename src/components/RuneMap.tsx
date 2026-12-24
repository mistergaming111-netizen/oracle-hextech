import type { ReactNode } from 'react';
import DATA from '../data/runeterra.json';
import type { Region } from '../data/types';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';

export type Land = Exclude<Region, 'Runeterra'>;
/** ouverte : consultable ; prise : libérée ; porte : à conquérir maintenant ; brume : encore cachée */
export type LandState = 'open' | 'free' | 'gate' | 'fog';
const ZONES = DATA.zones as Record<Land, string>;
export const LANDS = Object.keys(ZONES) as Land[];

type Glyph = 'peak' | 'snow' | 'oak' | 'fort' | 'spike' | 'keep' | 'tower' | 'pipe' | 'dune' | 'disc' | 'palm' | 'temple' | 'bloom' | 'gate' | 'hut' | 'boat' | 'ghost' | 'cap' | 'rift' | 'summit';
interface Look { tint: string; edge: string; label: [number, number, number]; marks: [Glyph, number, number, number?][] }
/** Teinte, étiquette (x, y, corps) et reliefs dessinés à la main de chaque région. */
export const LOOK: Record<Land, Look> = {
  Freljord: { tint: '#7da0bd', edge: '#d9efff', label: [345, 128, 21], marks: [['snow', 165, 105, 1.2], ['snow', 215, 92, 0.9], ['snow', 262, 76, 1.2], ['snow', 432, 82, 1.1], ['snow', 480, 104, 1.4], ['snow', 536, 124, 1], ['snow', 372, 76, 0.8], ['hut', 300, 160], ['snow', 180, 152, 0.8], ['snow', 414, 146, 0.8]] },
  Demacia: { tint: '#a9a27d', edge: '#fff3c9', label: [218, 262, 19], marks: [['fort', 214, 226, 1.3], ['oak', 152, 218], ['oak', 166, 230, 0.8], ['oak', 268, 208], ['oak', 254, 222, 0.8], ['oak', 180, 304], ['oak', 280, 300], ['oak', 296, 312, 0.8], ['oak', 232, 318, 0.9], ['peak', 146, 278, 0.8]] },
  Noxus: { tint: '#8c4b48', edge: '#ffb0a0', label: [490, 250, 23], marks: [['keep', 486, 214, 1.4], ['spike', 390, 206], ['spike', 412, 222, 1.2], ['spike', 594, 196, 1.2], ['spike', 616, 216], ['spike', 380, 312, 1.1], ['spike', 420, 326, 0.8], ['spike', 580, 288, 1], ['spike', 560, 170, 0.9], ['spike', 454, 290, 0.8]] },
  Piltover: { tint: '#d0a958', edge: '#fff0b8', label: [612, 356, 13], marks: [['tower', 524, 356, 1.1]] },
  Zaun: { tint: '#6f9a46', edge: '#d6ff9a', label: [606, 396, 13], marks: [['pipe', 526, 404, 1]] },
  Targon: { tint: '#74689e', edge: '#dcd0ff', label: [300, 532, 18], marks: [['summit', 306, 484, 1.7], ['peak', 262, 490, 1.1], ['peak', 346, 500, 1], ['peak', 280, 566, 0.9], ['peak', 322, 578, 0.8], ['peak', 272, 452, 0.8]] },
  Shurima: { tint: '#cfa459', edge: '#ffe7ad', label: [494, 520, 23], marks: [['disc', 492, 476, 1.5], ['dune', 400, 470, 1.2], ['dune', 424, 548, 1.1], ['dune', 566, 470, 1], ['dune', 582, 548, 1.2], ['dune', 470, 574, 1.2], ['dune', 540, 584, 0.9], ['palm', 592, 508, 0.9], ['dune', 392, 584, 0.9], ['palm', 432, 500, 0.8]] },
  Ixtal: { tint: '#3f8e5c', edge: '#b4ffc8', label: [668, 482, 16], marks: [['temple', 672, 452, 1], ['palm', 630, 446, 1.1], ['palm', 704, 474, 1.1], ['palm', 640, 498, 0.9], ['palm', 716, 498, 0.8], ['palm', 614, 440, 0.8]] },
  'Le Néant': { tint: '#6b3695', edge: '#ff8ff0', label: [662, 566, 13], marks: [['rift', 676, 540, 1.1], ['rift', 636, 584, 0.7]] },
  Ionia: { tint: '#b36d8f', edge: '#ffd3ea', label: [828, 212, 19], marks: [['gate', 826, 176, 1.2], ['bloom', 798, 128, 1.1], ['bloom', 844, 114], ['bloom', 860, 156, 0.9], ['bloom', 800, 256, 1], ['bloom', 858, 252, 1.1], ['bloom', 912, 114, 0.8], ['bloom', 934, 302, 0.7], ['bloom', 780, 172, 0.8]] },
  Bilgewater: { tint: '#5c7f80', edge: '#ffd6a6', label: [826, 456, 14], marks: [['hut', 812, 398, 1.1], ['hut', 832, 404, 0.8], ['hut', 868, 426, 0.8], ['boat', 742, 404, 1.2], ['boat', 908, 392, 0.9]] },
  'Îles Obscures': { tint: '#37736a', edge: '#96ffe0', label: [900, 540, 14], marks: [['ghost', 900, 506, 1.2], ['ghost', 848, 548, 0.7], ['ghost', 930, 520, 0.7]] },
  Bandle: { tint: '#8c70c8', edge: '#ffe3a8', label: [92, 462, 13], marks: [['cap', 84, 432, 1.2], ['cap', 108, 438, 0.8], ['cap', 146, 478, 0.6]] },
};

const INK = '#08131f';
function Mark({ g, x, y, k = 1, c }: { g: Glyph; x: number; y: number; k?: number; c: string }) {
  const S = { stroke: INK, strokeWidth: 1.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const art: Record<Glyph, ReactNode> = {
    peak: <><path d="M-15 8 0-15 15 8z" fill={c} {...S} /><path d="M0-15 15 8H3L-2-3z" fill="#000" opacity=".35" /></>,
    snow: <><path d="M-16 8 0-17 16 8z" fill="#5c7f9e" {...S} /><path d="M-6-7.500 0-17l7 10-4 3-3-3-3 4z" fill="#f2fbff" /><path d="M0-17 16 8H4L-1-4z" fill="#000" opacity=".22" /></>,
    summit: <><path d="M-22 14 -8-14-3-9 2-30 9-8 13-12 24 14z" fill="#8f84c0" {...S} /><path d="M2-30 9-8 6-5 1-14-2-9z" fill="#fff" /><path d="M2-30 24 14H9L4-4z" fill="#000" opacity=".28" /><circle cy="-39" cx="2" r="3" fill="#ffe9a6" /><path d="M2-47v5M2-36v4M-6-39h4M6-39h4" stroke="#ffe9a6" strokeWidth="1.200" /></>,
    oak: <><path d="M0 0v7" {...S} /><circle cy="-5" r="7.500" fill="#5f7f4e" {...S} /><path d="M-4-7a5 5 0 0 1 4-3" stroke="#b9d59a" fill="none" strokeWidth="1.400" /></>,
    fort: <><path d="M-18 9V-4h6V-14l5-5 5 5v5h4v-9l5-6 5 6v19h6V9z" fill="#f3ecd2" {...S} /><path d="M-3 9V2q3-4 6 0v7z" fill="#33527c" /><path d="M8-24v-7l7 3-7 3" fill="#4d8fd6" stroke={INK} /></>,
    spike: <><path d="M-12 8-6-10-2 0 4-16 12 8z" fill="#5d2b2e" {...S} /><path d="M4-16 12 8H4z" fill="#000" opacity=".35" /></>,
    keep: <><path d="M-20 10-15-10-9-3-5-24 0-31 5-24 9-3 15-10 20 10z" fill="#3a1d22" {...S} /><path d="M-4 10V1l4-5 4 5v9z" fill="#ff6a4c" /><path d="M-2-15h4M-2-10h4" stroke="#ff9a7c" strokeWidth="1.600" /></>,
    tower: <><path d="M-9 10V-6l4-4V-20l5-9 5 9v10l4 4v16z" fill="#ffe9b0" {...S} /><circle cy="-13" r="3.200" fill="#22cfc0" stroke={INK} /><path d="M-9 2H9M-5-6H5" stroke={INK} /></>,
    pipe: <><path d="M-10 9V-6h6V9M2 9V-12h6V9M-14 9h28" fill="#4c6b2c" {...S} /><path d="M-7-9q-4-5 1-8M5-15q-4-6 2-9" fill="none" stroke="#c8ff7a" strokeWidth="2" opacity=".8" /></>,
    dune: <><path d="M-20 4q10-13 20-4 9-9 20 4" fill="none" stroke="#7b5624" strokeWidth="2" /><path d="M-9 7q7-7 16-1" fill="none" stroke="#7b5624" strokeWidth="1.300" /></>,
    disc: <><path d="M-17 11 -9-2H9l8 13z" fill="#8a6126" {...S} /><path d="M-3-2V-9h6v7" fill="#8a6126" {...S} /><circle cy="-17" r="10" fill="#ffd34f" {...S} /><circle cy="-17" r="5" fill="none" stroke="#a5701a" /></>,
    palm: <><path d="M0 8Q3 0 0-6" fill="none" stroke="#3b2a17" strokeWidth="2.200" /><path d="M0-6q-9-5-11 3 6-3 11-3zM0-6q9-5 11 3-6-3-11-3zM0-6q-6-9 0-10 6 1 0 10z" fill="#2f7d4a" {...S} strokeWidth={1} /></>,
    temple: <><path d="M-15 10v-6h5V-2h5v-6H5v6h5v6h5v6z" fill="#cfa84a" {...S} /><path d="M-3 10V3h6v7z" fill="#123" /><circle cy="-13" r="3" fill="#74ffb4" /></>,
    bloom: <><path d="M0 8Q-3 0 0-5" fill="none" stroke="#4a2a34" strokeWidth="2.200" /><path d="M-10-5q0-8 8-8 4-6 9 0 7 2 3 9-4 5-10 2-9 3-10-3z" fill="#ffb6d8" {...S} strokeWidth={1.2} /></>,
    gate: <><path d="M-11 10V-8M11 10V-8" stroke="#7a2140" strokeWidth="4" /><path d="M-18-10q18 6 36 0l-2-6q-16 5-32 0z" fill="#d8507e" {...S} /><path d="M-12-3h24" stroke="#7a2140" strokeWidth="3" /></>,
    hut: <><path d="M-9 8V-1h18v9z" fill="#a47a48" {...S} /><path d="M-12 0 0-11 12 0z" fill="#5d3f28" {...S} /><path d="M-2 8V3h4v5z" fill="#ffcf6a" /></>,
    boat: <><path d="M-13 3h26l-5 7H-8z" fill="#6d4527" {...S} /><path d="M0 2V-18l12 16z" fill="#f3e7cc" {...S} /><path d="M-2 1V-12l-8 12z" fill="#d8c49a" {...S} /></>,
    ghost: <><path d="M-9 9q-2-20 9-22 11 2 9 22l-4-4-5 4-5-4z" fill="#8effdc" opacity=".85" {...S} /><circle cx="-3" cy="-4" r="1.600" fill={INK} /><circle cx="3.500" cy="-4" r="1.600" fill={INK} /></>,
    cap: <><path d="M-3 9V-1h6V9z" fill="#ffeecb" {...S} /><path d="M-12 0q2-14 12-14T12 0z" fill="#ff8f5e" {...S} /><circle cx="-4" cy="-6" r="2" fill="#fff" /><circle cx="4" cy="-8" r="1.600" fill="#fff" /></>,
    rift: <><path d="M-20 6Q-9-2-4-12 0-2 4-6q4 7 16 10-9 2-14 9-4-6-8-2-6-7-18-5z" fill="#1a0428" stroke="#ff63e4" strokeWidth="1.600" /><circle cy="3" r="3.600" fill="#ff63e4" /><circle cy="3" r="1.300" fill="#fff" /></>,
  };
  return <g transform={`translate(${x} ${y}) scale(${k})`}>{art[g]}</g>;
}

/** Carte de Runeterra : côtes calculées, reliefs et couleurs propres à chaque région. */
export function RuneMap({ sel, onPick, state = () => 'open' }: { sel?: Land | null; onPick: (r: Land) => void; state?: (r: Land) => LandState }) {
  return (
    <svg viewBox="0 0 1000 640" className="block h-auto w-full select-none" role="group" aria-label={L('Carte de Runeterra', 'Map of Runeterra')} data-testid="rune-map">
      <defs>
        <radialGradient id="rm-sea" cx="52%" cy="45%" r="75%"><stop offset="0" stopColor="#12475c" /><stop offset=".6" stopColor="#0a2b40" /><stop offset="1" stopColor="#04101e" /></radialGradient>
        <pattern id="rm-wave" width="54" height="26" patternUnits="userSpaceOnUse"><path d="M4 9q5-5 10 0t10 0M32 21q5-5 10 0t9 0" fill="none" stroke="#6fd0dc" strokeWidth="1" opacity=".18" /></pattern>
        <pattern id="rm-fog" width="150" height="80" patternUnits="userSpaceOnUse"><path d="M-10 26q28-22 52-4t52 0 52 0M-20 62q24-18 50-2t54 0 60 0" fill="none" stroke="#a9c4d8" strokeWidth="9" strokeLinecap="round" opacity=".12" /></pattern>
        <radialGradient id="rm-light" cx="42%" cy="22%" r="80%"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".34" /></radialGradient>
        <filter id="rm-drop" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#000" floodOpacity=".6" /></filter>
      </defs>
      <rect width="1000" height="640" fill="url(#rm-sea)" />
      <rect width="1000" height="640" fill="url(#rm-wave)" />
      <g fill="none" stroke="rgb(var(--gold-3))" strokeWidth=".7" opacity=".28">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M742 330L${742 + Math.cos((i * Math.PI) / 4 + 0.2) * 1100} ${330 + Math.sin((i * Math.PI) / 4 + 0.2) * 1100}`} />)}
        <circle cx="742" cy="330" r="34" /><circle cx="742" cy="330" r="27" strokeDasharray="2 4" />
      </g>
      <path d="M742 298l5 27 27 5-27 5-5 27-5-27-27-5 27-5z" fill="rgb(var(--gold-3))" opacity=".55" />
      {/* Eaux peu profondes le long des côtes */}
      <g fill="none" stroke="#7fe3e6" strokeLinejoin="round">{[34, 22, 11].map((w, i) => <path key={w} d={DATA.coast} strokeWidth={w} opacity={0.05 + i * 0.05} />)}</g>
      <path d={DATA.coast} fill={INK} filter="url(#rm-drop)" />
      {LANDS.map((r) => {
        const s = state(r);
        const k = LOOK[r];
        const on = sel === r;
        const pale = s === 'fog' || s === 'gate';
        return (
          <g key={r} role="button" tabIndex={0} aria-label={tv(r)} aria-pressed={on} onClick={() => onPick(r)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(r))} className="rm-land cursor-pointer outline-none" data-testid="map-region" data-id={r} data-state={s}>
            <path d={ZONES[r]} fill={s === 'fog' ? '#1c2f42' : s === 'gate' ? '#35536b' : k.tint} stroke={INK} strokeWidth="2.200" strokeLinejoin="round" />
            <path d={ZONES[r]} fill="url(#rm-light)" />
            <g opacity={s === 'fog' ? 0 : s === 'gate' ? 0.22 : 1} style={{ transition: 'opacity .8s' }}>{k.marks.map(([g, x, y, z], i) => <Mark key={i} g={g} x={x} y={y} k={z} c={k.tint} />)}</g>
            {pale && <path d={ZONES[r]} fill="url(#rm-fog)" />}
            <path d={ZONES[r]} fill="none" stroke={k.edge} strokeWidth="3" strokeLinejoin="round" className={`rm-edge ${on ? 'rm-on' : s === 'gate' ? 'rm-gate' : ''}`} />
          </g>
        );
      })}
      <path d={DATA.coast} fill="none" stroke="#f3e2b4" strokeWidth="1.300" opacity=".75" pointerEvents="none" />
      <g pointerEvents="none" textAnchor="middle" className="font-display" fontWeight="800">
        {LANDS.map((r) => {
          const [x, y, z] = LOOK[r].label;
          const s = state(r);
          return <text key={r} x={x} y={y} fontSize={z} letterSpacing={z > 15 ? 2.5 : 1} fill={s === 'fog' ? '#8ba3b8' : '#fff8e2'} stroke={INK} strokeWidth="4.500" strokeLinejoin="round" paintOrder="stroke">{tv(r)}</text>;
        })}
      </g>
      <rect x="6" y="6" width="988" height="628" fill="none" stroke="rgb(var(--gold-3))" strokeWidth="2" /><rect x="12" y="12" width="976" height="616" fill="none" stroke="rgb(var(--gold-3))" strokeWidth=".7" opacity=".6" />
    </svg>
  );
}
