import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, ChevronDown, Gem, Menu, Music, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, EXTRA_PAGES, MODES, type Route } from '../data/modes';
import { useMuted } from '../hooks/useMuted';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { L, getLang, locale, setLang } from '../lib/i18n';
import { isMusicOn, musicWanted, onMusicChange, startMusic, stopMusic } from '../lib/music';
import { useProfile } from '../lib/profile';
import { isDailyDone } from '../lib/storage';
import { Avatar } from './Avatar';

interface Props {
  route: Route;
  go: (r: Route) => void;
  onStats: () => void;
  onLogoBurst: () => void;
}

const NAV_PAGES: Route[] = ['codex', 'carte', 'album', 'boutique'];

export function Navbar({ route, go, onStats, onLogoBurst }: Props) {
  const [muted, setMuted] = useMuted();
  const { profile, level, essence } = useProfile();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [music, setMusic] = useState(isMusicOn);
  const logoClicks = useRef<number[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => onMusicChange(setMusic), []);
  // Relance la musique au premier geste si elle était active lors de la dernière visite.
  useEffect(() => {
    if (!musicWanted()) return;
    const start = () => startMusic();
    window.addEventListener('pointerdown', start, { once: true });
    return () => window.removeEventListener('pointerdown', start);
  }, []);
  // Ferme le menu « Jouer » au clic extérieur.
  useEffect(() => {
    if (!menu) return;
    const on = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener('pointerdown', on);
    return () => window.removeEventListener('pointerdown', on);
  }, [menu]);

  const nav = (r: Route) => {
    sfx.click();
    setOpen(false);
    setMenu(false);
    go(r);
  };

  const onLogo = () => {
    const now = Date.now();
    logoClicks.current = [...logoClicks.current.filter((t) => now - t < 2500), now];
    if (logoClicks.current.length >= 7) {
      logoClicks.current = [];
      unlock('egg_logo');
      onLogoBurst();
    }
    nav('home');
  };

  const isMode = MODES.some((m) => m.route === route);
  const pages = EXTRA_PAGES.filter((p) => NAV_PAGES.includes(p.route));

  return (
    <header className="sticky top-0 z-50 border-b border-gold-4/50 bg-void/80 backdrop-blur-xl">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-3 to-transparent opacity-60" />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:px-5">
        <button onClick={onLogo} className="group flex items-center gap-2.5" aria-label={L('Accueil', 'Home')} data-testid="logo">
          <Logo />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-base font-black tracking-[0.18em] text-gold-1 transition group-hover:text-shadow-gold">ORACLE</span>
            <span className="font-display text-[9px] font-bold tracking-[0.42em] text-magic">HEXTECH</span>
          </span>
        </button>

        <nav className="mx-auto hidden items-center lg:flex" aria-label={L('Navigation principale', 'Main navigation')}>
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => {
                sfx.click();
                setMenu((m) => !m);
              }}
              aria-expanded={menu}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${isMode || menu ? 'text-gold-1' : 'text-gold-2/60 hover:text-gold-1'}`}
              data-testid="play-menu-btn"
            >
              {L('Jouer', 'Play')} <ChevronDown className={`h-3.5 w-3.5 transition ${menu ? 'rotate-180 text-magic' : ''}`} />
              {isMode && <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-[13px] h-0.5 bg-gradient-to-r from-gold-4 via-gold-1 to-gold-4" />}
            </button>
            <AnimatePresence>
              {menu && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="hx-panel absolute left-1/2 top-[calc(100%+14px)] z-50 grid w-[760px] -translate-x-1/2 grid-cols-3 gap-5 p-5"
                  data-testid="play-menu"
                >
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">{cat.name}</p>
                      <p className="mb-3 text-[11px] text-gold-2/50">{cat.hint}</p>
                      <div className="space-y-1">
                        {MODES.filter((m) => m.category === cat.id).map((m) => {
                          const Icon = m.icon;
                          const done = m.key ? isDailyDone(m.key) : false;
                          return (
                            <button
                              key={m.route}
                              onClick={() => nav(m.route)}
                              className={`flex w-full items-center gap-2.5 border px-2.5 py-2 text-left transition ${route === m.route ? 'border-magic/60 bg-magic-deep/20' : 'border-transparent hover:border-gold-4/60 hover:bg-void/60'}`}
                            >
                              <Icon className="h-4 w-4 shrink-0 text-magic" />
                              <span className="flex-1 text-xs font-semibold text-gold-1">{m.name}</span>
                              {m.isNew && <span className="border border-magic/50 px-1 text-[9px] font-bold uppercase tracking-wider text-magic">{L('Nouveau', 'New')}</span>}
                              {done && <span className="hx-diamond h-2.5 w-2.5 bg-magic" title={L('Défi du jour terminé', 'Daily challenge done')} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {pages.map((p) => {
            const active = route === p.route;
            const Icon = p.icon;
            return (
              <button
                key={p.route}
                onClick={() => nav(p.route)}
                className={`relative flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${active ? 'text-gold-1' : 'text-gold-2/60 hover:text-gold-1'}`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-magic' : ''}`} />
                {p.name}
                {active && <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-[13px] h-0.5 bg-gradient-to-r from-gold-4 via-gold-1 to-gold-4" />}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 lg:ml-0">
          <button
            onClick={() => nav('profil')}
            className={`group flex items-center gap-2 border bg-void-3/70 py-1 pl-1 pr-2.5 transition ${route === 'profil' ? 'border-magic/70' : 'border-gold-4/60 hover:border-gold-2'}`}
            title={L('Profil', 'Profile')}
            data-testid="nav-profile"
          >
            <Avatar profile={profile} size={28} />
            <span className="hidden flex-col items-start leading-none sm:flex">
              <span className="max-w-[90px] truncate text-[11px] font-bold text-gold-1">{profile.name}</span>
              <span className="font-mono text-[10px] text-magic">{L('Niv.', 'Lv.')} {level.level}</span>
            </span>
            <span className="hidden h-6 w-px bg-gold-4/60 md:block" />
            <span className="hidden items-center gap-1 md:flex" title={L('Essence bleue', 'Blue essence')}>
              <Gem className="h-3.5 w-3.5 text-magic" />
              <span className="font-mono text-xs font-bold text-gold-1" data-testid="nav-score">
                {essence.toLocaleString(locale())}
              </span>
            </span>
          </button>
          <button
            onClick={() => {
              sfx.click();
              onStats();
            }}
            className="border border-gold-4/60 p-2 text-gold-2 transition hover:border-gold-2 hover:text-gold-1"
            aria-label={L('Statistiques', 'Statistics')}
            data-testid="stats-btn"
          >
            <BarChart3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setLang(getLang() === 'fr' ? 'en' : 'fr')}
            className="hidden border border-gold-4/60 px-2 py-1.5 font-mono text-[11px] font-bold text-gold-2 transition hover:border-gold-2 hover:text-gold-1 sm:block"
            aria-label={L('Passer en anglais', 'Switch to French')}
            title={L('English version', 'Version française')}
            data-testid="lang-btn"
          >
            {getLang() === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={() => {
              if (music) stopMusic();
              else {
                startMusic();
                unlock('music');
              }
            }}
            className={`hidden border p-2 transition sm:block ${music ? 'border-gold-2 text-gold-1 shadow-gold' : 'border-gold-4/60 text-gold-2/50 hover:text-gold-1'}`}
            aria-label={music ? L('Arrêter la musique', 'Stop the music') : L("Lancer la musique d'ambiance", 'Play ambient music')}
            aria-pressed={music}
            data-testid="music-btn"
          >
            <Music className={`h-4 w-4 ${music ? 'animate-pulse' : ''}`} />
          </button>
          <button
            onClick={() => {
              setMuted(!muted);
              if (muted) window.setTimeout(() => sfx.click(), 20);
            }}
            className={`hidden border p-2 transition sm:block ${muted ? 'border-gold-4/60 text-gold-2/50' : 'border-magic/60 text-magic shadow-magic'}`}
            aria-label={muted ? L('Activer le son', 'Unmute') : L('Couper le son', 'Mute')}
            aria-pressed={!muted}
            data-testid="mute-btn"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button onClick={() => setOpen((o) => !o)} className="border border-gold-4/60 p-2 text-gold-2 lg:hidden" aria-label="Menu" aria-expanded={open} data-testid="burger">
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
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gold-4/40 bg-void/95 lg:hidden"
          >
            <div className="space-y-4 p-3">
              {CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <p className="mb-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-gold-2/70">{cat.name}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {MODES.filter((m) => m.category === cat.id).map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.route}
                          onClick={() => nav(m.route)}
                          className={`flex items-center gap-2 border px-3 py-2.5 text-left text-xs font-bold uppercase tracking-[0.1em] ${route === m.route ? 'border-magic text-gold-1' : 'border-gold-4/50 text-gold-2'}`}
                        >
                          <Icon className="h-4 w-4 shrink-0 text-magic" /> <span className="truncate">{m.short}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              <div>
                <p className="mb-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-gold-2/70">{L('Explorer', 'Explore')}</p>
                <div className="grid grid-cols-2 gap-2">
                  {EXTRA_PAGES.map((p) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.route}
                        onClick={() => nav(p.route)}
                        className={`flex items-center gap-2 border px-3 py-2.5 text-xs font-bold uppercase tracking-[0.1em] ${route === p.route ? 'border-magic text-gold-1' : 'border-gold-4/50 text-gold-2'}`}
                      >
                        <Icon className="h-4 w-4 text-magic" /> {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-2 sm:hidden">
                <button className="hx-btn-ghost flex-1 justify-center" onClick={() => setLang(getLang() === 'fr' ? 'en' : 'fr')}>
                  {getLang() === 'fr' ? 'English' : 'Français'}
                </button>
                <button
                  className="hx-btn-ghost flex-1 justify-center"
                  onClick={() => {
                    if (music) stopMusic();
                    else {
                      startMusic();
                      unlock('music');
                    }
                  }}
                >
                  <Music className="h-3.5 w-3.5" /> {music ? L('Musique : oui', 'Music: on') : L('Musique : non', 'Music: off')}
                </button>
                <button className="hx-btn-ghost flex-1 justify-center" onClick={() => setMuted(!muted)}>
                  {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />} {L('Sons', 'Sound')}
                </button>
              </div>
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
          <stop offset="0" stopColor="rgb(var(--gold-1))" />
          <stop offset=".5" stopColor="rgb(var(--gold-3))" />
          <stop offset="1" stopColor="rgb(var(--gold-4))" />
        </linearGradient>
        <radialGradient id="logo-m" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="rgb(var(--magic-light))" />
          <stop offset=".6" stopColor="rgb(var(--magic))" />
          <stop offset="1" stopColor="rgb(var(--magic-deep))" />
        </radialGradient>
      </defs>
      <path d="M24 2 43 13v22L24 46 5 35V13z" fill="rgb(var(--void))" stroke="url(#logo-g)" strokeWidth="2" />
      <path d="M24 9 37 16.5v15L24 39 11 31.5v-15z" fill="none" stroke="rgb(var(--gold-4))" />
      <path d="M24 14l8 10-8 10-8-10z" fill="url(#logo-m)" />
      <path d="M24 14v20M16 24h16" stroke="rgb(var(--void))" strokeWidth="1" opacity=".5" />
    </svg>
  );
}
