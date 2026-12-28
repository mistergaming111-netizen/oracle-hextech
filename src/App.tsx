import { AnimatePresence, motion } from 'framer-motion';
import { Suspense, useEffect, useState } from 'react';
import { AchievementToast } from './components/AchievementToast';
import { CursorTrail } from './components/CursorTrail';
import { GeoBackdrop } from './components/Deco';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EasterEggs, HextechBurst } from './components/EasterEggs';
import { Navbar } from './components/Navbar';
import { Particles } from './components/Particles';
import { StatsModal } from './components/StatsModal';
import { SeasonDecor } from './components/Extras';
import { LiveToast } from './components/LiveToast';
import { Tutorial } from './components/Tutorial';
import { EXTRA_PAGES, modeByRoute } from './data/modes';
import { useRoute, type RouteState } from './hooks/useRoute';
import { L } from './lib/i18n';
import { portalUrl } from './lib/portal';
import { setPlayDate } from './lib/random';
import { useTheme } from './lib/theme';
import { Home } from './modes/Home';
import { page } from './lib/page';

const AbilityMode = page(() => import('./modes/AbilityMode'), 'AbilityMode');
const Album = page(() => import('./modes/Album'), 'Album');
const ArenaPage = page(() => import('./modes/ArenaPage'), 'ArenaPage');
const CardsPage = page(() => import('./modes/CardsPage'), 'CardsPage');
const GhostPage = page(() => import('./modes/GhostPage'), 'GhostPage');
const LeaguePage = page(() => import('./modes/LeaguePage'), 'LeaguePage');
const Archive = page(() => import('./modes/Archive'), 'Archive');
const ChronoMode = page(() => import('./modes/ChronoMode'), 'ChronoMode');
const ClassicMode = page(() => import('./modes/ClassicMode'), 'ClassicMode');
const Codex = page(() => import('./modes/Codex'), 'Codex');
const Foundry = page(() => import('./modes/Foundry'), 'Foundry');
const GridMode = page(() => import('./modes/GridMode'), 'GridMode');
const MemoryMode = page(() => import('./modes/MemoryMode'), 'MemoryMode');
const MinionMode = page(() => import('./modes/MinionMode'), 'MinionMode');
const OddMode = page(() => import('./modes/OddMode'), 'OddMode');
const PriceMode = page(() => import('./modes/PriceMode'), 'PriceMode');
const RecipeMode = page(() => import('./modes/RecipeMode'), 'RecipeMode');
const RunesMode = page(() => import('./modes/RunesMode'), 'RunesMode');
const SmiteMode = page(() => import('./modes/SmiteMode'), 'SmiteMode');
const DuelMode = page(() => import('./modes/DuelMode'), 'DuelMode');
const EmojiMode = page(() => import('./modes/EmojiMode'), 'EmojiMode');
const FriendChallenge = page(() => import('./modes/FriendChallenge'), 'FriendChallenge');
const ItemMode = page(() => import('./modes/ItemMode'), 'ItemMode');
const LiarMode = page(() => import('./modes/LiarMode'), 'LiarMode');
const LoreMode = page(() => import('./modes/LoreMode'), 'LoreMode');
const MapPage = page(() => import('./modes/MapPage'), 'MapPage');
const PixelMode = page(() => import('./modes/PixelMode'), 'PixelMode');
const ProfilePage = page(() => import('./modes/ProfilePage'), 'ProfilePage');
const QuoteMode = page(() => import('./modes/QuoteMode'), 'QuoteMode');
const RushMode = page(() => import('./modes/RushMode'), 'RushMode');
const Shop = page(() => import('./modes/Shop'), 'Shop');
const SilhouetteMode = page(() => import('./modes/SilhouetteMode'), 'SilhouetteMode');
const SkinMode = page(() => import('./modes/SkinMode'), 'SkinMode');
const SplashMode = page(() => import('./modes/SplashMode'), 'SplashMode');

function Page({ rs, go, onTutorial }: { rs: RouteState; go: (r: RouteState['route'], extra?: string) => void; onTutorial: () => void }) {
  const meta = modeByRoute(rs.route);
  // Archives : la date rejouée est fixée avant le rendu du mode.
  setPlayDate(meta?.key ? rs.query.get('d') : null, meta?.key ? rs.route : null);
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
    case 'grille':
      return <GridMode meta={meta!} />;
    case 'runes':
      return <RunesMode meta={meta!} />;
    case 'recette':
      return <RecipeMode meta={meta!} />;
    case 'prix':
      return <PriceMode meta={meta!} />;
    case 'intrus':
      return <OddMode meta={meta!} />;
    case 'memoire':
      return <MemoryMode meta={meta!} />;
    case 'chatiment':
      return <SmiteMode meta={meta!} />;
    case 'sbires':
      return <MinionMode meta={meta!} />;
    case 'arene':
      return <ArenaPage meta={meta!} go={go} />;
    case 'course':
      return <GhostPage meta={meta!} />;
    case 'ligue':
      return <LeaguePage go={go} />;
    case 'cartes':
      return <CardsPage go={go} />;
    case 'fonderie':
      return <Foundry />;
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
      return <MapPage />;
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
  const name = modeByRoute(rs.route)?.name ?? EXTRA_PAGES.find((p) => p.route === rs.route)?.name;
  useEffect(() => void (document.title = `${name ? `${name}, ` : ''}${L('Oracle Hextech', 'Hextech Oracle')}`), [name]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <GeoBackdrop />
      <Particles key={theme} />
      <SeasonDecor />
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
              <Suspense fallback={<div className="min-h-[80vh]" />}>
                <Page rs={rs} go={go} onTutorial={() => setTutorial(true)} />
              </Suspense>
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="relative z-10 border-t border-gold-4/30 py-8 text-center text-xs text-gold-2/50">
        <p className="font-display tracking-[0.3em] text-gold-3/70">ORACLE HEXTECH ✦ {L('ARCHIVES DE RUNETERRA', 'ARCHIVES OF RUNETERRA')}</p>
        <p className="mt-3"><a href={portalUrl()} className="text-sm font-semibold text-gold-2 underline underline-offset-4 hover:text-gold-1">{L('Voir les autres jeux de La Borne', 'See the other games on La Borne')}</a></p>
        <p className="mt-3 px-4">
          {L(
            'Projet fan non officiel, non affilié à Riot Games. League of Legends et ses illustrations sont la propriété de Riot Games, Inc.',
            'Unofficial fan project, not affiliated with Riot Games. League of Legends and its artwork are the property of Riot Games, Inc.',
          )}
        </p>
      </footer>
      <StatsModal open={stats} onClose={() => setStats(false)} />
      <Tutorial open={tutorial} onClose={() => setTutorial(false)} />
      <AchievementToast />
      <LiveToast />
      <CursorTrail />
      <EasterEggs />
      <HextechBurst trigger={burst} />
    </div>
  );
}
