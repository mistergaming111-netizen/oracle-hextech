import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, BookOpenText, Check, ChevronRight, Sparkles } from 'lucide-react';
import { useMemo, type MouseEvent } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Corners, Ornament } from '../components/Deco';
import { CHAMPIONS } from '../data/champions';
import { CODEX_META, MODES, type ModeMeta, type Route } from '../data/modes';
import { ALL_REGIONS } from '../data/types';
import { useCountdown } from '../hooks/useCountdown';
import { useStats } from '../hooks/useStats';
import { sfx } from '../lib/audio';
import { dailyRng, shuffle } from '../lib/random';
import { isDailyDone } from '../lib/storage';

const REGION_BLURB: Record<string, string> = {
  Demacia: 'Royaume de pétricite qui proscrit la magie',
  Noxus: 'Empire expansionniste où seule la force compte',
  Ionia: 'Première Terre, imprégnée de magie spirituelle',
  Piltover: 'Cité du Progrès, berceau de l\'hextech',
  Zaun: 'Ville basse aux brumes chimiques',
  Freljord: 'Toundra glacée aux tribus rivales',
  Shurima: 'Empire des sables revenu à la vie',
  Targon: 'Montagne sacrée des êtres célestes',
  Bilgewater: 'Port pirate sans foi ni loi',
  'Îles Obscures': 'Archipel maudit par la Brume Noire',
  Bandle: 'Terre féerique des Yordles',
  Ixtal: 'Jungle secrète des maîtres élémentaires',
  'Le Néant': 'Abîme affamé qui dévore toute réalité',
  Runeterra: 'Entités qui transcendent les frontières',
};

export function Home({ go }: { go: (r: Route) => void }) {
  const stats = useStats();
  const countdown = useCountdown();
  const orbit = useMemo(() => shuffle(CHAMPIONS, dailyRng('home')).slice(0, 8), []);
  const doneCount = MODES.filter((m) => isDailyDone(m.key)).length;
  void stats.score; // re-rendu quand les défis du jour évoluent

  const nav = (r: Route) => {
    sfx.click();
    go(r);
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="text-center lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 border border-magic/40 bg-magic-deep/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.25em] text-magic">
            <Sparkles className="h-3.5 w-3.5" /> Archives Hextech · {CHAMPIONS.length} champions
          </p>
          <h1 className="font-display font-black uppercase leading-[0.9] tracking-[0.06em]">
            <span className="hx-gold-text block text-6xl text-shadow-gold sm:text-8xl">Oracle</span>
            <span className="mt-2 block text-2xl tracking-[0.42em] text-magic text-shadow-magic sm:text-3xl">Hextech</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-gold-1/75 lg:mx-0 sm:text-lg">
            Sept épreuves pour prouver que tu connais chaque recoin de Runeterra : attributs, répliques cultes, splash arts, sorts, émojis, lore et survie contre la montre.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button className="hx-btn hx-btn-magic !px-8 !py-4" onClick={() => nav('classique')} data-testid="cta-daily">
              Relever le défi du jour <ArrowRight className="h-4 w-4" />
            </button>
            <button className="hx-btn !px-8 !py-4" onClick={() => nav('codex')}>
              <BookOpenText className="h-4 w-4" /> Explorer le Codex
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <div className="flex items-center gap-1.5" aria-label={`${doneCount} défis du jour sur {MODES.length}`}>
              {MODES.map((m) => (
                <span key={m.key} className={`hx-diamond h-3.5 w-3.5 ${isDailyDone(m.key) ? 'bg-magic shadow-magic' : 'bg-gold-4/40'}`} title={m.name} />
              ))}
              <span className="ml-2 font-mono text-xs text-gold-2">{doneCount}/{MODES.length} défis du jour</span>
            </div>
            <span className="font-mono text-xs text-gold-2/60">
              renouvellement <span className="text-magic">{countdown}</span>
            </span>
          </div>
        </motion.div>

        <HexOrbit champions={orbit.map((c) => c.id)} />
      </section>

      {/* MODES */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20" aria-labelledby="modes-title">
        <div className="mb-10 text-center">
          <h2 id="modes-title" className="hx-title text-2xl font-bold sm:text-3xl">Choisis ton épreuve</h2>
          <Ornament className="mt-4" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODES.map((m, i) => (
            <ModeCard key={m.key} meta={m} index={i} done={isDailyDone(m.key)} onClick={() => nav(m.route)} />
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onClick={() => nav('codex')}
          className="hx-panel group relative mt-4 flex w-full items-center gap-5 overflow-hidden p-5 text-left transition hover:border-gold-2 sm:p-6"
        >
          <Corners />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 sm:block">
            <div className="hx-marquee flex h-full w-max gap-1 opacity-40 transition group-hover:opacity-70">
              {[...CHAMPIONS.slice(0, 18), ...CHAMPIONS.slice(0, 18)].map((c, i) => (
                <ChampionImage key={c.id + i} id={c.id} alt="" className="h-full w-16" />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-void-3 via-void-3/60 to-transparent" />
          </div>
          <span className="hx-diamond relative flex h-14 w-14 shrink-0 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4">
            <span className="hx-diamond flex h-[52px] w-[52px] items-center justify-center bg-void">
              <BookOpenText className="h-6 w-6 text-magic" />
            </span>
          </span>
          <div className="relative">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-4">Bonus</p>
            <h3 className="font-display text-xl font-bold uppercase tracking-[0.14em] text-gold-1">{CODEX_META.name}</h3>
            <p className="text-sm text-gold-1/65">{CODEX_META.description}</p>
          </div>
          <ChevronRight className="relative ml-auto h-6 w-6 shrink-0 text-gold-3 transition group-hover:translate-x-1 group-hover:text-magic" />
        </motion.button>
      </section>

      {/* UNIVERS */}
      <section className="relative border-y border-gold-4/40 bg-void/50 py-20" aria-labelledby="world-title">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-magic">Aperçu de l'univers</p>
            <h2 id="world-title" className="hx-title mt-2 text-2xl font-bold sm:text-3xl">Les terres de Runeterra</h2>
            <Ornament className="mt-4" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_REGIONS.map((r, i) => {
              const champs = CHAMPIONS.filter((c) => c.regions.includes(r));
              if (!champs.length) return null;
              return (
                <motion.div
                  key={r}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: (i % 4) * 0.06 }}
                  className="group relative overflow-hidden border border-gold-4/50 bg-void-3/70 p-4 transition hover:border-gold-3"
                >
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-30">
                    <ChampionImage id={champs[0].id} alt="" variant="splash" className="h-full w-full" />
                  </div>
                  <div className="relative">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-base font-bold uppercase tracking-[0.14em] text-gold-1">{r}</h3>
                      <span className="font-mono text-xs text-magic">{champs.length}</span>
                    </div>
                    <p className="mt-1 text-xs text-gold-1/60">{REGION_BLURB[r]}</p>
                    <div className="mt-3 flex -space-x-2">
                      {champs.slice(0, 6).map((c) => (
                        <ChampionImage key={c.id} id={c.id} alt={c.name} className="h-8 w-8 rounded-full border-2 border-void-3 ring-1 ring-gold-4" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function ModeCard({ meta, index, done, onClick }: { meta: ModeMeta; index: number; done: boolean; onClick: () => void }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const bg = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgba(10,200,185,.16), transparent 45%)`);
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
      className="hx-panel group relative flex min-h-[220px] flex-col overflow-hidden p-6 text-left transition-colors hover:border-gold-2"
      data-testid={`mode-card-${meta.route}`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <Corners />
      <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[120px] font-black leading-none text-gold-3/[0.07] transition group-hover:text-gold-3/[0.14]">
        {meta.numeral}
      </span>
      <div className="relative flex items-center justify-between">
        <span className="hx-diamond flex h-12 w-12 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4 transition group-hover:from-[#a6fff6] group-hover:to-magic-deep">
          <span className="hx-diamond flex h-[44px] w-[44px] items-center justify-center bg-void">
            <Icon className="h-5 w-5 text-magic" />
          </span>
        </span>
        {done ? (
          <span className="flex items-center gap-1 border border-ok/60 bg-ok/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4ade80]">
            <Check className="h-3 w-3" /> Jour réussi
          </span>
        ) : (
          <span className="border border-gold-4/60 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-2/70">À jouer</span>
        )}
      </div>
      <h3 className="relative mt-5 font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold-1">{meta.name}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-gold-1/65">{meta.description}</p>
      <span className="relative mt-auto flex items-center gap-1 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-3 transition group-hover:text-magic">
        Jouer <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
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
            <stop offset="0%" stopColor="#a6fff6" stopOpacity=".9" />
            <stop offset="35%" stopColor="#0ac8b9" stopOpacity=".5" />
            <stop offset="100%" stopColor="#005a82" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0e6d2" />
            <stop offset=".5" stopColor="#c89b3c" />
            <stop offset="1" stopColor="#463714" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="120" fill="url(#core)" />
        <g className="hx-spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring)" strokeWidth="1" />
          <circle cx="200" cy="200" r="178" fill="none" stroke="#785a28" strokeWidth=".6" strokeDasharray="2 6" />
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={200 + 184 * Math.cos(a)} y1={200 + 184 * Math.sin(a)} x2={200 + 196 * Math.cos(a)} y2={200 + 196 * Math.sin(a)} stroke="#c89b3c" strokeWidth={i % 6 === 0 ? 2 : 0.6} />;
          })}
        </g>
        <g className="hx-spin-rev" style={{ transformOrigin: '200px 200px' }}>
          <path d="M200 60 321 130v140L200 340 79 270V130z" fill="none" stroke="#c89b3c" strokeWidth="1" opacity=".6" />
          <path d="M200 90 295 145v110L200 310 105 255V145z" fill="none" stroke="#0ac8b9" strokeWidth=".8" opacity=".5" />
        </g>
        <path d="M200 130l52 70-52 70-52-70z" fill="#010a13" stroke="url(#ring)" strokeWidth="2" />
        <path d="M200 150l37 50-37 50-37-50z" fill="#0ac8b9" opacity=".85" />
        <path d="M200 150v100M163 200h74" stroke="#a6fff6" strokeWidth=".8" opacity=".7" />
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
