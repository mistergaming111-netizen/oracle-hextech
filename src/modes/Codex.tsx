import { tv } from '../lib/labels';
import { L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpenText, Calendar, Droplet, Search, Shield, Swords, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Corners, Ornament } from '../components/Deco';
import { Modal } from '../components/Modal';
import { CHAMPIONS } from '../data/champions';
import { ABILITY_LABELS, ALL_POSITIONS, ALL_REGIONS, type AbilityKey, type Champion, type Position, type Region } from '../data/types';
import { trackCodexView } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { normalize } from '../lib/text';

const KEYS: AbilityKey[] = ['P', 'Q', 'W', 'E', 'R'];

export function Codex() {
  const [q, setQ] = useState('');
  const [region, setRegion] = useState<Region | null>(null);
  const [role, setRole] = useState<Position | null>(null);
  const [sel, setSel] = useState<Champion | null>(null);
  // Garde la dernière fiche affichée pendant l'animation de fermeture.
  const [shown, setShown] = useState<Champion | null>(null);

  const regions = useMemo(() => ALL_REGIONS.filter((r) => CHAMPIONS.some((c) => c.regions.includes(r))), []);
  const list = useMemo(
    () =>
      CHAMPIONS.filter(
        (c) =>
          (!region || c.regions.includes(region)) &&
          (!role || c.positions.includes(role)) &&
          (!q || normalize(c.name).includes(normalize(q)) || normalize(c.title).includes(normalize(q))),
      ).sort((a, b) => a.name.localeCompare(b.name)),
    [q, region, role],
  );

  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-24 pt-10">
      <header className="text-center">
        <BookOpenText className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">Codex</h1>
        <p className="mt-2 text-sm text-gold-1/70">{L(`Les archives Hextech de ${CHAMPIONS.length} champions de Runeterra`, `The Hextech archives of ${CHAMPIONS.length} Runeterra champions`)}</p>
        <Ornament className="my-6" />
      </header>

      <div className="hx-panel z-20 mx-auto max-w-5xl space-y-3 p-4 lg:sticky lg:top-[72px]">
        <div className="relative flex items-center gap-3">
          <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-3" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={L('Rechercher un champion ou un titre…', 'Search a champion or a title…')} className="hx-input !py-2.5 pl-10" />
          </div>
          <span className="shrink-0 font-mono text-xs text-gold-2/60" data-testid="codex-count">{list.length} {L('résultat', 'result')}{list.length > 1 ? 's' : ''}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={!region} onClick={() => setRegion(null)}>{L('Toutes régions', 'All regions')}</Chip>
          {regions.map((r) => (
            <Chip key={r} active={region === r} onClick={() => setRegion(region === r ? null : r)}>
              {tv(r)}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={!role} onClick={() => setRole(null)} magic>{L('Tous rôles', 'All roles')}</Chip>
          {ALL_POSITIONS.map((p) => (
            <Chip key={p} active={role === p} onClick={() => setRole(role === p ? null : p)} magic>
              {p}
            </Chip>
          ))}
        </div>
      </div>

      <motion.div layout className="mx-auto mt-8 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6" data-testid="codex-grid">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.button
              layout
              key={c.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => {
                sfx.click();
                setSel(c);
                setShown(c);
                trackCodexView(c.id);
              }}
              className="group relative flex flex-col overflow-hidden border border-gold-4/60 bg-void-3 text-left transition-[border-color,box-shadow] duration-300 hover:border-gold-2 hover:shadow-gold"
            >
              <div className="relative aspect-[308/460] w-full overflow-hidden">
                <ChampionImage
                  id={c.id}
                  alt={c.name}
                  variant="loading"
                  className="absolute inset-0"
                  imgClassName="object-cover object-[50%_18%] transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(var(--void)/.9),inset_0_-60px_50px_-20px_rgb(var(--void)/.95)]" />
                <span className="absolute left-2 top-2 border border-gold-4/70 bg-void/80 px-1.5 py-0.5 font-mono text-[12px] text-gold-2">{c.releaseYear}</span>
                <div className="absolute right-2 top-2 flex flex-col gap-1">
                  {c.positions.slice(0, 2).map((p) => (
                    <span key={p} className="border border-magic/40 bg-void/80 px-1.5 py-0.5 text-center text-[11px] font-bold uppercase tracking-wider text-magic">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative border-t border-gold-3/60 bg-gradient-to-b from-void-3 to-void px-2 py-2.5 text-center">
                <span className="absolute -top-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-gold-3 bg-void" />
                <p className="truncate font-display text-sm font-bold uppercase tracking-[0.06em] text-gold-1">{c.name}</p>
                <p className="truncate text-[12px] italic text-gold-2/70">{c.title}</p>
                <p className="mt-1 truncate text-[12px] uppercase tracking-wider text-gold-4">{c.regions.map(tv).join(' · ')}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-10 text-center text-gold-2/60">{L('Aucun champion ne correspond à ces filtres.', 'No champion matches these filters.')}</p>}

      <Modal open={!!sel} onClose={() => setSel(null)} wide>
        {shown && <ChampionSheet key={shown.id} c={shown} />}
      </Modal>
    </section>
  );
}

function Chip({ active, onClick, children, magic }: { active: boolean; onClick: () => void; children: React.ReactNode; magic?: boolean }) {
  return (
    <button
      onClick={() => {
        sfx.click();
        onClick();
      }}
      className={`shrink-0 border px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] transition ${
        active ? (magic ? 'border-magic bg-magic/20 text-gold-1' : 'border-gold-2 bg-gold-3/20 text-gold-1') : 'border-gold-4/50 text-gold-2/70 hover:border-gold-3 hover:text-gold-1'
      }`}
    >
      {children}
    </button>
  );
}

export function ChampionSheet({ c }: { c: Champion }) {
  const attrs = [
    { icon: Users, label: L('Genre', 'Gender'), value: tv(c.gender) },
    { icon: Swords, label: L('Postes', 'Positions'), value: c.positions.join(', ') },
    { icon: Shield, label: L('Espèce', 'Species'), value: c.species.map(tv).join(', ') },
    { icon: Droplet, label: L('Ressource', 'Resource'), value: tv(c.resource) },
    { icon: Swords, label: L('Portée', 'Range'), value: tv(c.rangeType) },
    { icon: Calendar, label: L('Sortie', 'Release'), value: String(c.releaseYear), mono: true },
  ];
  return (
    <div data-testid="champion-sheet">
      <div className="relative h-64 sm:h-80">
        <ChampionImage id={c.id} alt={c.name} variant="splash" eager className="absolute inset-0" imgClassName="object-[50%_20%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-void-3 via-void-3/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {c.regions.map((r) => (
              <span key={r} className="hx-chip">{tv(r)}</span>
            ))}
          </div>
          <h2 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{c.name}</h2>
          <p className="text-base italic text-gold-1/80">{c.title}</p>
        </div>
      </div>
      <div className="relative space-y-6 p-6">
        <Corners />
        {c.quote !== '...' && <blockquote className="border-l-2 border-gold-3 pl-4 font-display text-lg italic text-gold-1">« {c.quote} »</blockquote>}
        <p className="text-sm leading-relaxed text-gold-1/80">{c.loreSnippet}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gold-2/70">
          <span className="text-2xl tracking-widest">{c.emojis.join(' ')}</span>
          <span className="hx-chip">{c.skins.length} skins</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {attrs.map((a) => (
            <div key={a.label} className="border border-gold-4/50 bg-void/50 p-3">
              <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-gold-3">
                <a.icon className="h-3 w-3 text-magic" /> {a.label}
              </p>
              <p className={`mt-1 text-sm font-semibold ${'mono' in a ? 'font-mono' : ''}`}>{a.value}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="hx-title mb-3 text-sm font-bold">{L('Compétences', 'Abilities')}</h3>
          <div className="space-y-2">
            {KEYS.map((k) => (
              <div key={k} className="flex gap-3 border border-gold-4/40 bg-void/40 p-3">
                <span className="relative h-11 w-11 shrink-0 border border-gold-3 bg-void">
                  <img src={c.abilities[k].icon} alt="" loading="lazy" className="h-full w-full object-cover" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />
                  <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center border border-gold-3 bg-void font-display text-[12px] font-black text-magic">{k}</span>
                </span>
                <div>
                  <p className="text-sm font-bold text-gold-1">
                    {c.abilities[k].name} <span className="ml-1 font-mono text-[12px] font-normal text-gold-2/60">{ABILITY_LABELS[k]}</span>
                  </p>
                  <p className="text-xs leading-relaxed text-gold-1/70">{c.abilities[k].description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
