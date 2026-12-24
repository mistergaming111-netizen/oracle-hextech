import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, BookOpenText, Check, ChevronRight, GraduationCap, Shuffle, Sparkles } from 'lucide-react';
import { useMemo, type MouseEvent } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChestOpener } from '../components/ChestOpener';
import { Corners, Ornament } from '../components/Deco';
import { Extras } from '../components/Extras';
import { FoundryBand } from '../components/FoundryBand';
import { WeeklyCard } from '../components/WeeklyCard';
import { CHAMPIONS } from '../data/champions';
import { CATEGORIES, DAILY_MODES, EXTRA_PAGES, MODES, type ModeMeta, type Route } from '../data/modes';
import { REGION_BLURB } from '../data/regions';
import { ALL_REGIONS } from '../data/types';
import { useCountdown } from '../hooks/useCountdown';
import { useStats } from '../hooks/useStats';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { dailyRng, pick, shuffle } from '../lib/random';
import { isDailyDone } from '../lib/storage';

export function Home({ go, onTutorial }: { go: (r: Route) => void; onTutorial: () => void }) {
  const stats = useStats();
  const countdown = useCountdown();
  const orbit = useMemo(() => shuffle(CHAMPIONS, dailyRng('home')).slice(0, 8), []);
  const doneCount = DAILY_MODES.filter((m) => isDailyDone(m.key)).length;
  void stats.score; // re-rendu quand les défis du jour évoluent

  const nav = (r: Route) => {
    sfx.click();
    go(r);
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="text-center lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 border border-magic/40 bg-magic-deep/20 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-magic sm:text-[12px] sm:tracking-[0.25em]">
            <Sparkles className="h-3.5 w-3.5" /> {L('Archives Hextech', 'Hextech Archives')} · {CHAMPIONS.length} champions · {MODES.length} {L('modes', 'modes')}
          </p>
          <h1 className="font-display font-black uppercase leading-[0.9] tracking-[0.06em]">
            <span className="hx-gold-text block text-6xl text-shadow-gold sm:text-8xl">Oracle</span>
            <span className="mt-2 block text-2xl tracking-[0.42em] text-magic text-shadow-magic sm:text-3xl">Hextech</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-gold-1/75 lg:mx-0 sm:text-lg">
            {L(
              `${MODES.length} épreuves pour prouver que tu connais chaque recoin de Runeterra : attributs, répliques, splash arts, silhouettes, runes, recettes, grille à remplir, réflexes de jungler et duels entre amis.`,
              `${MODES.length} trials to prove you know every corner of Runeterra: attributes, quotes, splash arts, silhouettes, runes, recipes, a grid to fill, jungler reflexes and duels with friends.`,
            )}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button className="hx-btn hx-btn-magic !px-8 !py-4" onClick={() => nav('classique')} data-testid="cta-daily">
              {L('Relever le défi du jour', 'Take the daily challenge')} <ArrowRight className="h-4 w-4" />
            </button>
            <button className="hx-btn !px-8 !py-4" onClick={() => nav('codex')}>
              <BookOpenText className="h-4 w-4" /> {L('Explorer le Codex', 'Explore the Codex')}
            </button>
            <button className="hx-btn-ghost !py-3" onClick={onTutorial} data-testid="tutorial-btn">
              <GraduationCap className="h-4 w-4" /> {L('Tutoriel', 'Tutorial')}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <div className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start" aria-label={`${doneCount}/${DAILY_MODES.length}`}>
              {DAILY_MODES.map((m) => (
                <span key={m.key} className={`hx-diamond h-3.5 w-3.5 ${isDailyDone(m.key) ? 'bg-magic shadow-magic' : 'bg-gold-4/40'}`} title={m.name} />
              ))}
              <span className="ml-2 font-mono text-xs text-gold-2">{doneCount}/{DAILY_MODES.length} {L('défis du jour', 'daily challenges')}</span>
            </div>
            <span className="font-mono text-xs text-gold-2/60">
              {L('renouvellement', 'reset in')} <span className="text-magic">{countdown}</span>
            </span>
          </div>
        </motion.div>

        <HexOrbit champions={orbit.map((c) => c.id)} />
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-4"><Extras go={go} /></section>

      {/* FONDERIE, SEMAINE ET COFFRE */}
      <section className="relative mx-auto grid grid-cols-1 max-w-7xl gap-4 px-4 pb-14 md:grid-cols-[1.6fr_1fr]">
        <div className="md:col-span-2"><FoundryBand go={go} /></div>
        <button className="text-left" onClick={() => nav('profil')}>
          <WeeklyCard />
        </button>
        <ChestOpener compact />
      </section>

      <Favourites go={nav} />

      {/* MODES */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20" aria-labelledby="modes-title">
        <div className="mb-10 text-center">
          <h2 id="modes-title" className="hx-title text-2xl font-bold sm:text-3xl">{L('Choisis ton épreuve', 'Choose your trial')}</h2>
          <Ornament className="mt-4" />
        </div>
        {CATEGORIES.map((cat) => {
          const list = MODES.filter((m) => m.category === cat.id);
          return (
            <div key={cat.id} className="mb-12" data-testid={`home-cat-${cat.id}`}>
              <div className="mb-5 flex items-end gap-4">
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.18em] text-gold-1">{cat.name}</h3>
                <span className="pb-0.5 text-xs text-gold-2/60">{cat.hint}</span>
                <span className="mb-2 h-px flex-1 bg-gradient-to-r from-gold-4/70 to-transparent" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((m, i) => (
                  <ModeCard key={m.route} meta={m} index={i} done={m.key ? isDailyDone(m.key) : false} onClick={() => nav(m.route)} />
                ))}
              </div>
            </div>
          );
        })}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRA_PAGES.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.button
                key={p.route}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => nav(p.route)}
                className="hx-panel group relative flex items-center gap-4 overflow-hidden p-4 text-left transition hover:border-gold-2"
                data-testid={`home-page-${p.route}`}
              >
                <Corners size={14} />
                <span className="hx-diamond relative flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4">
                  <span className="hx-diamond flex h-10 w-10 items-center justify-center bg-void">
                    <Icon className="h-5 w-5 text-magic" />
                  </span>
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.14em] text-gold-1">{p.name}</h3>
                  <p className="text-xs text-gold-1/60">{p.description}</p>
                </div>
                <ChevronRight className="ml-auto h-5 w-5 shrink-0 text-gold-3 transition group-hover:translate-x-1 group-hover:text-magic" />
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* UNIVERS */}
      <section className="relative border-y border-gold-4/40 bg-void/50 py-20" aria-labelledby="world-title">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-magic">{L('Aperçu de l’univers', 'A glimpse of the world')}</p>
            <h2 id="world-title" className="hx-title mt-2 text-2xl font-bold sm:text-3xl">{L('Les terres de Runeterra', 'The lands of Runeterra')}</h2>
            <Ornament className="mt-4" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_REGIONS.map((r, i) => {
              const champs = CHAMPIONS.filter((c) => c.regions.includes(r));
              if (!champs.length) return null;
              return (
                <motion.button
                  key={r}
                  onClick={() => nav('carte')}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: (i % 4) * 0.06 }}
                  className="group relative overflow-hidden border border-gold-4/50 bg-void-3/70 p-4 text-left transition hover:border-gold-3"
                >
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-30">
                    <ChampionImage id={champs[0].id} alt="" variant="splash" className="h-full w-full" />
                  </div>
                  <div className="relative">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-base font-bold uppercase tracking-[0.14em] text-gold-1">{tv(r)}</h3>
                      <span className="font-mono text-xs text-magic">{champs.length}</span>
                    </div>
                    <p className="mt-1 text-xs text-gold-1/60">{REGION_BLURB[r]}</p>
                    <div className="mt-3 flex -space-x-2">
                      {champs.slice(0, 6).map((c) => (
                        <ChampionImage key={c.id} id={c.id} alt={c.name} className="h-8 w-8 rounded-full border-2 border-void-3 ring-1 ring-gold-4" />
                      ))}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

/** Les jeux les plus joués, à portée de main. */
function Favourites({ go }: { go: (r: Route) => void }) {
  const { modes } = useStats();
  const n = (m: ModeMeta) => (m.key ? modes[m.key].played : 0);
  const list = MODES.filter(n).sort((a, b) => n(b) - n(a)).slice(0, 4);
  if (list.length < 2) return null;
  const todo = DAILY_MODES.filter((m) => !isDailyDone(m.key));
  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-14" data-testid="favs">
      <h2 className="mb-4 font-display text-xl font-bold text-gold-1">{L('Tes favoris', 'Your favourites')}</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {list.map((m) => (
          <button key={m.route} onClick={() => go(m.route)} className="hx-panel group relative flex items-center gap-3 overflow-hidden p-3 text-left transition hover:border-gold-2">
            <ChampionImage id={FACE[m.route] ?? 'Ryze'} className="h-12 w-12 shrink-0 border border-gold-3" />
            <span className="min-w-0"><b className="block font-display text-base leading-tight text-gold-1">{m.name}</b><span className="text-sm text-gold-1/70">{m.key && !isDailyDone(m.key) ? L('Défi à faire', 'Challenge ready') : L(`${n(m)} ${n(m) > 1 ? 'parties' : 'partie'}`, `${n(m)} ${n(m) > 1 ? 'games' : 'game'}`)}</span></span>
          </button>
        ))}
        <button onClick={() => go(pick(todo.length ? todo : MODES).route)} className="hx-panel col-span-2 flex items-center justify-center gap-3 p-3 text-base font-bold text-magic transition hover:border-gold-2 lg:col-span-1" data-testid="random">
          <Shuffle className="h-5 w-5" /> {L('Au hasard', 'Surprise me')}
        </button>
      </div>
    </section>
  );
}

/** Le champion qui garde chaque épreuve. */
const FACE: Record<string, string> = {
  classique: 'Ryze', citation: 'Jhin', splash: 'Ahri', competence: 'Lux', emoji: 'Teemo', silhouette: 'Nocturne', pixel: 'Blitzcrank', objets: 'Ornn', grille: 'Azir',
  runes: 'Zilean', recette: 'Heimerdinger', lore: 'Nasus', skin: 'MissFortune', mensonge: 'Shaco', chrono: 'Ekko', intrus: 'Neeko', prix: 'Gangplank', memoire: 'Yuumi',
  survie: 'Tryndamere', chatiment: 'LeeSin', sbires: 'Caitlyn', duel: 'Yasuo', defi: 'Xayah', arene: 'Jax', course: 'Hecarim',
};

function ModeCard({ meta, index, done, onClick }: { meta: ModeMeta; index: number; done: boolean; onClick: () => void }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const bg = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgb(var(--magic)/.16), transparent 45%)`);
  const Icon = meta.icon;

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      onMouseEnter={() => sfx.hover()}
      onClick={onClick}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="hx-panel group relative flex min-h-[176px] flex-col overflow-hidden p-5 sm:min-h-[220px] sm:p-6 text-left transition-colors hover:border-gold-2"
      data-testid={`mode-card-${meta.route}`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-60 transition duration-500 [-webkit-mask-image:linear-gradient(90deg,transparent,#000_75%)] [mask-image:linear-gradient(90deg,transparent,#000_75%)] group-hover:opacity-100" aria-hidden>
        <ChampionImage id={FACE[meta.route] ?? 'Ryze'} variant="loading" className="h-full w-full !bg-transparent" imgClassName="object-[50%_18%] transition-transform duration-700 group-hover:scale-105" />
      </span>
      <Corners />
      <div className="relative flex items-center justify-between">
        <span className="hx-diamond flex h-12 w-12 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4 transition group-hover:from-[rgb(var(--magic-light))] group-hover:to-magic-deep">
          <span className="hx-diamond flex h-[44px] w-[44px] items-center justify-center bg-void">
            <Icon className="h-5 w-5 text-magic" />
          </span>
        </span>
        {done ? (
          <span className="flex items-center gap-1 border border-ok/60 bg-void/90 px-2 py-1 text-[12px] font-bold text-[#4ade80]">
            <Check className="h-3 w-3" /> {L('Jour réussi', 'Done today')}
          </span>
        ) : (
          <span className="border border-gold-4 bg-void/90 px-2 py-1 text-[12px] font-bold text-gold-1">{meta.key ? L('À jouer', 'To play') : L('Libre', 'Free play')}</span>
        )}
      </div>
      <h3 className="relative mt-5 font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold-1">{meta.name}</h3>
      <p className="relative mt-2 max-w-[72%] text-[15px] leading-relaxed text-gold-1/85 text-shadow-ink">{meta.description}</p>
      <span className="relative mt-auto flex items-center gap-1 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-3 transition group-hover:text-magic">
        {L('Jouer', 'Play')} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </motion.button>
  );
}

function HexOrbit({ champions }: { champions: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[460px]"
      aria-hidden
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(var(--magic-light))" stopOpacity=".9" />
            <stop offset="35%" stopColor="rgb(var(--magic))" stopOpacity=".5" />
            <stop offset="100%" stopColor="rgb(var(--magic-deep))" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgb(var(--gold-1))" />
            <stop offset=".5" stopColor="rgb(var(--gold-3))" />
            <stop offset="1" stopColor="rgb(var(--gold-5))" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="120" fill="url(#core)" />
        <g className="hx-spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring)" strokeWidth="1" />
          <circle cx="200" cy="200" r="178" fill="none" stroke="rgb(var(--gold-4))" strokeWidth=".6" strokeDasharray="2 6" />
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={200 + 184 * Math.cos(a)} y1={200 + 184 * Math.sin(a)} x2={200 + 196 * Math.cos(a)} y2={200 + 196 * Math.sin(a)} stroke="rgb(var(--gold-3))" strokeWidth={i % 6 === 0 ? 2 : 0.6} />;
          })}
        </g>
        <g className="hx-spin-rev" style={{ transformOrigin: '200px 200px' }}>
          <path d="M200 60 321 130v140L200 340 79 270V130z" fill="none" stroke="rgb(var(--gold-3))" strokeWidth="1" opacity=".6" />
          <path d="M200 90 295 145v110L200 310 105 255V145z" fill="none" stroke="rgb(var(--magic))" strokeWidth=".8" opacity=".5" />
        </g>
        <path d="M200 130l52 70-52 70-52-70z" fill="rgb(var(--void))" stroke="url(#ring)" strokeWidth="2" />
        <path d="M200 150l37 50-37 50-37-50z" fill="rgb(var(--magic))" opacity=".85" />
        <path d="M200 150v100M163 200h74" stroke="rgb(var(--magic-light))" strokeWidth=".8" opacity=".7" />
      </svg>
      <div className="absolute inset-0 hx-spin-slow">
        {champions.map((id, i) => {
          const a = (i / champions.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + 41 * Math.cos(a);
          const y = 50 + 41 * Math.sin(a);
          return (
            <div key={id} className="absolute h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <div className="hx-spin-slow-rev h-full w-full">
                <div className="hx-hex h-full w-full bg-gradient-to-b from-gold-2 to-gold-4 p-[2px]">
                  <ChampionImage id={id} alt="" eager className="hx-hex h-full w-full" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
