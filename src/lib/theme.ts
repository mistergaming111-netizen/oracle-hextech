import { useEffect, useState } from 'react';

export type ThemeId = 'hextech' | 'chemtech' | 'ombre' | 'etoiles' | 'noxus' | 'freljord' | 'shurima' | 'ionia' | 'bilgewater' | 'neant';

type Palette = Record<string, string>;

const BASE: Palette = {
  void: '1 10 19', 'void-2': '9 20 40', 'void-3': '10 20 40', 'void-teal': '10 50 60',
  'gold-1': '240 230 210', 'gold-2': '200 170 110', 'gold-3': '200 155 60', 'gold-4': '120 90 40', 'gold-5': '70 55 20',
  magic: '10 200 185', 'magic-2': '3 151 171', 'magic-deep': '0 90 130', 'magic-light': '166 255 246',
};

export const THEMES: { id: ThemeId; name: [string, string]; desc: [string, string]; price: number; palette: Palette }[] = [
  { id: 'hextech', name: ['Hextech', 'Hextech'], desc: ['Or de Piltover et cyan arcanique.', 'Piltover gold and arcane cyan.'], price: 0, palette: BASE },
  {
    id: 'chemtech', name: ['Chemtech', 'Chemtech'], desc: ['Vert toxique des bas-fonds de Zaun.', 'Toxic green from the depths of Zaun.'], price: 1500,
    palette: { void: '4 12 8', 'void-2': '10 24 16', 'void-3': '12 26 18', 'void-teal': '22 52 30', 'gold-1': '232 244 205', 'gold-2': '178 206 96', 'gold-3': '150 200 40', 'gold-4': '82 112 22', 'gold-5': '40 56 12', magic: '206 92 255', 'magic-2': '156 64 210', 'magic-deep': '86 24 128', 'magic-light': '236 196 255' },
  },
  {
    id: 'ombre', name: ['Îles Obscures', 'Shadow Isles'], desc: ['La Brume Noire et ses lueurs spectrales.', 'The Black Mist and its ghostly glow.'], price: 2500,
    palette: { void: '2 10 10', 'void-2': '6 22 22', 'void-3': '8 24 24', 'void-teal': '12 52 46', 'gold-1': '216 246 236', 'gold-2': '132 204 182', 'gold-3': '82 184 152', 'gold-4': '40 102 86', 'gold-5': '20 50 42', magic: '120 255 204', 'magic-2': '60 200 160', 'magic-deep': '10 90 80', 'magic-light': '200 255 236' },
  },
  {
    id: 'etoiles', name: ['Gardiennes des étoiles', 'Star Guardians'], desc: ['Rose stellaire et éclats dorés.', 'Starlit pink and golden sparks.'], price: 4000,
    palette: { void: '14 6 28', 'void-2': '26 14 52', 'void-3': '28 14 54', 'void-teal': '52 20 72', 'gold-1': '255 232 246', 'gold-2': '246 164 212', 'gold-3': '240 112 182', 'gold-4': '140 52 112', 'gold-5': '70 26 56', magic: '255 214 92', 'magic-2': '230 180 60', 'magic-deep': '122 72 164', 'magic-light': '255 240 190' },
  },
  {
    id: 'noxus', name: ['Noxus', 'Noxus'], desc: ['Acier sombre et rouge impérial.', 'Dark steel and imperial red.'], price: 6000,
    palette: { void: '10 6 6', 'void-2': '24 12 12', 'void-3': '26 12 12', 'void-teal': '56 18 18', 'gold-1': '242 226 222', 'gold-2': '206 150 140', 'gold-3': '210 70 60', 'gold-4': '120 36 32', 'gold-5': '60 18 16', magic: '255 120 80', 'magic-2': '220 80 50', 'magic-deep': '120 30 20', 'magic-light': '255 200 170' },
  },
  {
    id: 'freljord', name: ['Freljord', 'Freljord'], desc: ['Acier bleui et neige au clair de lune.', 'Blued steel and moonlit snow.'], price: 1800,
    palette: { void: '6 14 26', 'void-2': '14 28 48', 'void-3': '16 32 54', 'void-teal': '28 62 94', 'gold-1': '234 246 255', 'gold-2': '170 204 230', 'gold-3': '130 178 214', 'gold-4': '66 104 140', 'gold-5': '32 54 78', magic: '120 214 255', 'magic-2': '70 170 226', 'magic-deep': '24 82 140', 'magic-light': '214 244 255' },
  },
  {
    id: 'shurima', name: ['Shurima', 'Shurima'], desc: ['Sable chaud, or massif et turquoise.', 'Warm sand, solid gold and turquoise.'], price: 3000,
    palette: { void: '26 16 6', 'void-2': '46 30 12', 'void-3': '50 33 14', 'void-teal': '84 56 22', 'gold-1': '255 244 214', 'gold-2': '240 206 124', 'gold-3': '240 180 46', 'gold-4': '156 104 24', 'gold-5': '84 54 14', magic: '64 224 208', 'magic-2': '34 170 160', 'magic-deep': '18 92 96', 'magic-light': '196 255 246' },
  },
  {
    id: 'ionia', name: ['Ionia', 'Ionia'], desc: ['Bois de prunier, jade et fleurs.', 'Plum wood, jade and blossom.'], price: 3500,
    palette: { void: '20 10 22', 'void-2': '38 20 42', 'void-3': '42 23 46', 'void-teal': '74 38 74', 'gold-1': '255 238 240', 'gold-2': '236 178 190', 'gold-3': '226 134 156', 'gold-4': '132 66 92', 'gold-5': '68 32 50', magic: '142 232 176', 'magic-2': '92 190 134', 'magic-deep': '40 102 84', 'magic-light': '216 255 228' },
  },
  {
    id: 'bilgewater', name: ['Bilgewater', 'Bilgewater'], desc: ['Mer d’encre, cuivre et lanternes.', 'Inky sea, copper and lanterns.'], price: 4500,
    palette: { void: '4 14 20', 'void-2': '10 28 38', 'void-3': '12 32 42', 'void-teal': '20 62 74', 'gold-1': '252 232 210', 'gold-2': '224 158 112', 'gold-3': '216 122 66', 'gold-4': '126 66 34', 'gold-5': '64 34 20', magic: '255 206 92', 'magic-2': '224 162 48', 'magic-deep': '36 100 112', 'magic-light': '255 238 186' },
  },
  {
    id: 'neant', name: ['Le Néant', 'The Void'], desc: ['Violet abyssal et lueurs carnivores.', 'Abyssal violet and hungry lights.'], price: 8000,
    palette: { void: '8 2 18', 'void-2': '22 8 44', 'void-3': '25 10 48', 'void-teal': '52 18 92', 'gold-1': '240 228 255', 'gold-2': '190 156 240', 'gold-3': '158 108 236', 'gold-4': '84 50 146', 'gold-5': '44 24 82', magic: '255 92 178', 'magic-2': '208 52 140', 'magic-deep': '96 22 116', 'magic-light': '255 206 234' },
  },
];

const KEY = 'hx:theme';
const listeners = new Set<(t: ThemeId) => void>();

export function getTheme(): ThemeId {
  const t = localStorage.getItem(KEY) as ThemeId | null;
  return THEMES.some((x) => x.id === t) ? (t as ThemeId) : 'hextech';
}

export function applyTheme(id: ThemeId = getTheme()) {
  const theme = THEMES.find((t) => t.id === id) ?? THEMES[0];
  const root = document.documentElement;
  Object.entries(theme.palette).forEach(([k, v]) => root.style.setProperty(`--${k}`, v));
  root.dataset.theme = id;
}

export function setTheme(id: ThemeId) {
  localStorage.setItem(KEY, id);
  applyTheme(id);
  listeners.forEach((l) => l(id));
}

export function useTheme(): ThemeId {
  const [t, setT] = useState(getTheme);
  useEffect(() => {
    listeners.add(setT);
    return () => {
      listeners.delete(setT);
    };
  }, []);
  return t;
}

/** Couleur CSS résolue d'une variable de thème (pour les canvas). */
export function cssColor(name: string, alpha = 1): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim() || BASE[name];
  return `rgba(${v.split(/\s+/).join(',')},${alpha})`;
}
