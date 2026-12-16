import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { GeoBackdrop } from './components/Deco';
import { Navbar } from './components/Navbar';
import { Particles } from './components/Particles';
import { AchievementToast } from './components/AchievementToast';
import { StatsModal } from './components/StatsModal';
import { modeByRoute, type Route } from './data/modes';
import { useRoute } from './hooks/useRoute';
import { AbilityMode } from './modes/AbilityMode';
import { ClassicMode } from './modes/ClassicMode';
import { Codex } from './modes/Codex';
import { EmojiMode } from './modes/EmojiMode';
import { Home } from './modes/Home';
import { LoreMode } from './modes/LoreMode';
import { QuoteMode } from './modes/QuoteMode';
import { RushMode } from './modes/RushMode';
import { SplashMode } from './modes/SplashMode';

function Page({ route, go }: { route: Route; go: (r: Route) => void }) {
  const meta = modeByRoute(route);
  switch (route) {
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
    case 'lore':
      return <LoreMode meta={meta!} />;
    case 'survie':
      return <RushMode meta={meta!} />;
    case 'codex':
      return <Codex />;
    default:
      return <Home go={go} />;
  }
}

export default function App() {
  const [route, go] = useRoute();
  const [stats, setStats] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <GeoBackdrop />
      <Particles />
      <Navbar route={route} go={go} onStats={() => setStats(true)} />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Page route={route} go={go} />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="relative z-10 border-t border-gold-4/30 py-8 text-center text-xs text-gold-2/50">
        <p className="font-display tracking-[0.3em] text-gold-3/70">ORACLE HEXTECH ✦ ARCHIVES DE RUNETERRA</p>
        <p className="mt-2 px-4">
          Projet fan non officiel, non affilié à Riot Games. League of Legends et ses illustrations sont la propriété de Riot Games, Inc.
        </p>
      </footer>
      <StatsModal open={stats} onClose={() => setStats(false)} />
      <AchievementToast />
    </div>
  );
}
