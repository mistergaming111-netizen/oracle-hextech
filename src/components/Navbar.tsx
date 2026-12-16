import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, Flame, Gem, Menu, Music, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CODEX_META, MODES, type Route } from '../data/modes';
import { useMuted } from '../hooks/useMuted';
import { useStats } from '../hooks/useStats';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { isMusicOn, musicWanted, onMusicChange, startMusic, stopMusic } from '../lib/music';
import { bestStreak } from '../lib/storage';

interface Props {
  route: Route;
  go: (r: Route) => void;
  onStats: () => void;
}

export function Navbar({ route, go, onStats }: Props) {
  const [muted, setMuted] = useMuted();
  const stats = useStats();
  const [open, setOpen] = useState(false);
  const [music, setMusic] = useState(isMusicOn);
  useEffect(() => onMusicChange(setMusic), []);
  // Relance la musique au premier geste si elle était active lors de la dernière visite.
  useEffect(() => {
    if (!musicWanted()) return;
    const go = () => startMusic();
    window.addEventListener('pointerdown', go, { once: true });
    return () => window.removeEventListener('pointerdown', go);
  }, []);
  const links = [...MODES.map((m) => ({ route: m.route, label: m.short, icon: m.icon })), { route: CODEX_META.route, label: 'Codex', icon: CODEX_META.icon }];

  const nav = (r: Route) => {
    sfx.click();
    setOpen(false);
    go(r);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold-4/50 bg-void/80 backdrop-blur-xl">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-3 to-transparent opacity-60" />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:px-5">
        <button onClick={() => nav('home')} className="group flex items-center gap-2.5" aria-label="Accueil">
          <Logo />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-base font-black tracking-[0.18em] text-gold-1 transition group-hover:text-shadow-gold">ORACLE</span>
            <span className="font-display text-[9px] font-bold tracking-[0.42em] text-magic">HEXTECH</span>
          </span>
        </button>

        <nav className="mx-auto hidden items-center xl:flex" aria-label="Modes de jeu">
          {links.map((l) => {
            const active = route === l.route;
            const Icon = l.icon;
            return (
              <button
                key={l.route}
                onClick={() => nav(l.route)}
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                  active ? 'text-gold-1' : 'text-gold-2/60 hover:text-gold-1'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-magic' : ''}`} />
                {l.label}
                {active && <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-[13px] h-0.5 bg-gradient-to-r from-gold-4 via-gold-1 to-gold-4" />}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 xl:ml-0">
          <div className="flex items-center gap-2 border border-gold-4/60 bg-void-3/70 px-2.5 py-1.5" title="Score Hextech">
            <Gem className="h-3.5 w-3.5 text-magic" />
            <span className="font-mono text-xs font-bold text-gold-1" data-testid="nav-score">
              {stats.score.toLocaleString('fr-FR')}
            </span>
            <span className="h-3 w-px bg-gold-4/60" />
            <Flame className="h-3.5 w-3.5 text-mid" />
            <span className="font-mono text-xs font-bold text-gold-1">{bestStreak(stats)}</span>
          </div>
          <button
            onClick={() => {
              sfx.click();
              onStats();
            }}
            className="border border-gold-4/60 p-2 text-gold-2 transition hover:border-gold-2 hover:text-gold-1"
            aria-label="Statistiques"
          >
            <BarChart3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              if (music) stopMusic();
              else {
                startMusic();
                unlock('music');
              }
            }}
            className={`border p-2 transition ${music ? 'border-gold-2 text-gold-1 shadow-gold' : 'border-gold-4/60 text-gold-2/50 hover:text-gold-1'}`}
            aria-label={music ? 'Arrêter la musique' : "Lancer la musique d'ambiance"}
            aria-pressed={music}
            title="Musique d'ambiance"
            data-testid="music-btn"
          >
            <Music className={`h-4 w-4 ${music ? 'animate-pulse' : ''}`} />
          </button>
          <button
            onClick={() => {
              setMuted(!muted);
              if (muted) window.setTimeout(() => sfx.click(), 20);
            }}
            className={`border p-2 transition ${muted ? 'border-gold-4/60 text-gold-2/50' : 'border-magic/60 text-magic shadow-magic'}`}
            aria-label={muted ? 'Activer le son' : 'Couper le son'}
            aria-pressed={!muted}
            data-testid="mute-btn"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button onClick={() => setOpen((o) => !o)} className="border border-gold-4/60 p-2 text-gold-2 xl:hidden" aria-label="Menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gold-4/40 bg-void/95 xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-3">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <button
                    key={l.route}
                    onClick={() => nav(l.route)}
                    className={`flex items-center gap-2 border px-3 py-3 text-xs font-bold uppercase tracking-[0.14em] ${
                      route === l.route ? 'border-magic text-gold-1' : 'border-gold-4/50 text-gold-2'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-magic" /> {l.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden className="shrink-0">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0e6d2" />
          <stop offset=".5" stopColor="#c89b3c" />
          <stop offset="1" stopColor="#785a28" />
        </linearGradient>
        <radialGradient id="logo-m" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#a6fff6" />
          <stop offset=".6" stopColor="#0ac8b9" />
          <stop offset="1" stopColor="#005a82" />
        </radialGradient>
      </defs>
      <path d="M24 2 43 13v22L24 46 5 35V13z" fill="#010a13" stroke="url(#logo-g)" strokeWidth="2" />
      <path d="M24 9 37 16.5v15L24 39 11 31.5v-15z" fill="none" stroke="#785a28" />
      <path d="M24 14l8 10-8 10-8-10z" fill="url(#logo-m)" />
      <path d="M24 14v20M16 24h16" stroke="#010a13" strokeWidth="1" opacity=".5" />
    </svg>
  );
}
