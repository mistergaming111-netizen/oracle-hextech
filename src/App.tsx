import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { AchievementToast } from './components/AchievementToast';
import { GeoBackdrop } from './components/Deco';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EasterEggs, HextechBurst } from './components/EasterEggs';
import { Navbar } from './components/Navbar';
import { Particles } from './components/Particles';
import { StatsModal } from './components/StatsModal';
import { Tutorial } from './components/Tutorial';
import { modeByRoute } from './data/modes';
import { useRoute, type RouteState } from './hooks/useRoute';
import { L } from './lib/i18n';
import { setPlayDate } from './lib/random';
import { useTheme } from './lib/theme';
import { AbilityMode } from './modes/AbilityMode';
import { Album } from './modes/Album';
import { Archive } from './modes/Archive';
import { ChronoMode } from './modes/ChronoMode';
import { ClassicMode } from './modes/ClassicMode';
import { Codex } from './modes/Codex';
import { DuelMode } from './modes/DuelMode';
import { EmojiMode } from './modes/EmojiMode';
import { FriendChallenge } from './modes/FriendChallenge';
import { Home } from './modes/Home';
import { ItemMode } from './modes/ItemMode';
import { LiarMode } from './modes/LiarMode';
import { LoreMode } from './modes/LoreMode';
import { MapPage } from './modes/MapPage';
import { PixelMode } from './modes/PixelMode';
import { ProfilePage } from './modes/ProfilePage';
import { QuoteMode } from './modes/QuoteMode';
import { RushMode } from './modes/RushMode';
import { Shop } from './modes/Shop';
import { SilhouetteMode } from './modes/SilhouetteMode';
import { SkinMode } from './modes/SkinMode';
import { SplashMode } from './modes/SplashMode';

function Page({ rs, go, onTutorial }: { rs: RouteState; go: (r: RouteState['route'], extra?: string) => void; onTutorial: () => void }) {
  const meta = modeByRoute(rs.route);
  // Archives : la date rejouée est fixée avant le rendu du mode.
  setPlayDate(meta?.key ? rs.query.get('d') : null);
  switch (rs.route) {
    case 'classique':
      return <ClassicMode meta={meta!} />;
    case 'citation':
      return <QuoteMode meta={meta!} />;
    case 'splash':
      return <SplashMode meta={meta!} />;
    case 'competence':
      return <AbilityMode meta={meta!} />;
    case 'emoji':
      return <EmojiMode meta={meta!} />;
    case 'silhouette':
      return <SilhouetteMode meta={meta!} />;
    case 'pixel':
      return <PixelMode meta={meta!} />;
    case 'objets':
      return <ItemMode meta={meta!} />;
    case 'lore':
      return <LoreMode meta={meta!} />;
    case 'skin':
      return <SkinMode meta={meta!} />;
    case 'mensonge':
      return <LiarMode meta={meta!} />;
    case 'chrono':
      return <ChronoMode meta={meta!} />;
    case 'survie':
      return <RushMode meta={meta!} />;
    case 'duel':
      return <DuelMode meta={meta!} />;
    case 'defi':
      return <FriendChallenge meta={meta!} code={rs.param} />;
    case 'codex':
      return <Codex />;
    case 'profil':
      return <ProfilePage go={go} />;
    case 'album':
      return <Album />;
    case 'archive':
      return <Archive />;
    case 'boutique':
      return <Shop />;
    case 'carte':
      return <MapPage go={go} />;
    default:
      return <Home go={go} onTutorial={onTutorial} />;
  }
}

export default function App() {
  const [rs, go] = useRoute();
  const [stats, setStats] = useState(false);
  const [tutorial, setTutorial] = useState(false);
  const [burst, setBurst] = useState(0);
  const theme = useTheme();
  const pageKey = window.location.hash || '#/';

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <GeoBackdrop />
      <Particles key={theme} />
      <Navbar route={rs.route} go={go} onStats={() => setStats(true)} onLogoBurst={() => setBurst((b) => b + 1)} />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ErrorBoundary>
              <Page rs={rs} go={go} onTutorial={() => setTutorial(true)} />
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="relative z-10 border-t border-gold-4/30 py-8 text-center text-xs text-gold-2/50">
        <p className="font-display tracking-[0.3em] text-gold-3/70">ORACLE HEXTECH ✦ {L('ARCHIVES DE RUNETERRA', 'ARCHIVES OF RUNETERRA')}</p>
        <p className="mt-2 px-4">
          {L(
            'Projet fan non officiel, non affilié à Riot Games. League of Legends et ses illustrations sont la propriété de Riot Games, Inc.',
            'Unofficial fan project, not affiliated with Riot Games. League of Legends and its artwork are the property of Riot Games, Inc.',
          )}
        </p>
      </footer>
      <StatsModal open={stats} onClose={() => setStats(false)} />
      <Tutorial open={tutorial} onClose={() => setTutorial(false)} />
      <AchievementToast />
      <EasterEggs />
      <HextechBurst trigger={burst} />
    </div>
  );
}
