import { motion } from 'framer-motion';
import { HelpCircle, LayoutGrid } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Ornament } from '../components/Deco';
import { Modal } from '../components/Modal';
import { CHAMPIONS } from '../data/champions';
import { ALL_REGIONS, type Champion, type Region } from '../data/types';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { mastery, masteryLevel } from '../lib/foundry';
import { tv } from '../lib/labels';
import { ChampionSheet } from './Codex';

function foundIds(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem('hx:found:v1') ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

export function Album() {
  const found = useMemo(foundIds, []);
  const skill = useMemo(mastery, []);
  const [region, setRegion] = useState<Region | null>(null);
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [sel, setSel] = useState<Champion | null>(null);
  const [shown, setShown] = useState<Champion | null>(null);
  const list = CHAMPIONS.filter((c) => (!region || c.regions.includes(region)) && (!onlyMissing || !found.has(c.id))).sort((a, b) => a.name.localeCompare(b.name));
  const total = CHAMPIONS.length;
  const pct = Math.round((found.size / total) * 100);
  const regions = ALL_REGIONS.filter((r) => CHAMPIONS.some((c) => c.regions.includes(r)));

  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-24 pt-10">
      <header className="text-center">
        <LayoutGrid className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">Album</h1>
        <p className="mt-2 text-sm text-gold-1/70">{L('Chaque champion trouvé dans un mode rejoint ta collection.', 'Every champion you find in a mode joins your collection.')}</p>
        <div className="mx-auto mt-5 max-w-md">
          <div className="flex items-baseline justify-between font-mono text-xs">
            <span className="text-gold-1">
              <span className="text-2xl font-bold text-magic" data-testid="album-count">{found.size}</span>/{total}
            </span>
            <span className="text-gold-2">{pct}%</span>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden border border-gold-4/50 bg-void">
            <motion.div className="h-full bg-gradient-to-r from-gold-4 via-gold-2 to-magic" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2, ease: 'easeOut' }} />
          </div>
        </div>
        <Ornament className="my-6" />
      </header>

      <div className="mx-auto mb-6 flex max-w-5xl flex-wrap justify-center gap-1.5">
        <button onClick={() => setRegion(null)} className={`border px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] ${!region ? 'border-gold-2 bg-gold-3/20 text-gold-1' : 'border-gold-4/50 text-gold-2/70 hover:text-gold-1'}`}>
          {L('Toutes', 'All')}
        </button>
        {regions.map((r) => {
          const inRegion = CHAMPIONS.filter((c) => c.regions.includes(r));
          const got = inRegion.filter((c) => found.has(c.id)).length;
          return (
            <button key={r} onClick={() => setRegion(region === r ? null : r)} className={`border px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] ${region === r ? 'border-gold-2 bg-gold-3/20 text-gold-1' : 'border-gold-4/50 text-gold-2/70 hover:text-gold-1'}`}>
              {tv(r)} <span className={`ml-1 font-mono ${got === inRegion.length ? 'text-ok' : 'text-magic'}`}>{got}/{inRegion.length}</span>
            </button>
          );
        })}
        <label className="ml-2 flex cursor-pointer items-center gap-2 text-xs text-gold-2">
          <input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} className="accent-[rgb(var(--magic))]" />
          {L('Manquants seulement', 'Missing only')}
        </label>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8" data-testid="album-grid">
        {list.map((c, i) => {
          const has = found.has(c.id);
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 40) * 0.012 }}
              onClick={() => {
                if (!has) return;
                sfx.click();
                setSel(c);
                setShown(c);
              }}
              className={`group relative aspect-[308/460] overflow-hidden border ${has ? 'border-gold-3 hover:border-gold-1' : 'cursor-default border-gold-4/30'}`}
              title={has ? c.name : L('À découvrir', 'Not found yet')}
              data-testid={has ? 'album-card-found' : 'album-card-locked'}
            >
              <ChampionImage
                id={c.id}
                alt={has ? c.name : ''}
                variant="loading"
                className="absolute inset-0"
                imgClassName={has ? 'object-[50%_18%] transition duration-500 group-hover:scale-105' : 'object-[50%_18%]'}
                imgStyle={has ? undefined : { filter: 'grayscale(1) brightness(0.12) contrast(4)' }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/80 to-transparent px-1 pb-1.5 pt-6 text-center">
                <p className={`truncate font-display text-[12px] font-bold uppercase tracking-[0.1em] ${has ? 'text-gold-1' : 'text-gold-4'}`}>{has ? c.name : '???'}</p>
              </div>
              {has && skill[c.id] > 0 && <span className="hx-diamond absolute right-1 top-1 flex h-7 w-7 items-center justify-center bg-gold-2 font-mono text-xs font-bold text-void" title={L('Niveau de maîtrise', 'Mastery level')}>{masteryLevel(skill[c.id])}</span>}
              {!has && <HelpCircle className="absolute left-1/2 top-1/3 h-7 w-7 -translate-x-1/2 text-gold-4/60" />}
            </motion.button>
          );
        })}
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} wide>
        {shown && <ChampionSheet key={shown.id} c={shown} />}
      </Modal>
    </section>
  );
}
