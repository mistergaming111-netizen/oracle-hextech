import { motion } from 'framer-motion';
import { Flag, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import { CHAMPION_BY_ID, CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { ALL_POSITIONS, ALL_REGIONS, type Champion } from '../data/types';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { dailyRng, shuffle } from '../lib/random';

interface Crit {
  /** deux critères de même famille ne se croisent jamais */
  family: string;
  label: string;
  ok: (c: Champion) => boolean;
}
const CRITS: Crit[] = [
  ...ALL_REGIONS.filter((r) => r !== 'Runeterra').map((r) => ({ family: 'region', label: tv(r), ok: (c: Champion) => c.regions.includes(r) })),
  ...ALL_POSITIONS.map((p) => ({ family: 'role', label: p, ok: (c: Champion) => c.positions.includes(p) })),
  ...['Yordle', 'Vastaya', 'Mort-vivant', 'Céleste', 'Néant'].map((s) => ({ family: 'species', label: tv(s), ok: (c: Champion) => c.species.includes(s) })),
  { family: 'gender', label: L('Femme', 'Woman'), ok: (c) => c.gender === 'Femme' },
  { family: 'gender', label: L('Homme', 'Man'), ok: (c) => c.gender === 'Homme' },
  { family: 'range', label: L('Mêlée', 'Melee'), ok: (c) => c.rangeType === 'Mêlée' },
  { family: 'range', label: L('À distance', 'Ranged'), ok: (c) => c.rangeType === 'Distance' },
  { family: 'mana', label: L('Sans mana', 'No mana'), ok: (c) => c.resource !== 'Mana' },
  { family: 'era', label: L('Sorti avant 2011', 'Before 2011'), ok: (c) => c.releaseYear < 2011 },
  { family: 'era', label: L('Sorti après 2017', 'After 2017'), ok: (c) => c.releaseYear > 2017 },
  { family: 'name', label: L('Nom de 4 lettres ou moins', 'Name of 4 letters or fewer'), ok: (c) => c.name.replace(/[^\p{L}]/gu, '').length <= 4 },
  { family: 'initial', label: L('Commence par K', 'Starts with K'), ok: (c) => c.name[0] === 'K' },
  { family: 'initial', label: L('Commence par S', 'Starts with S'), ok: (c) => c.name[0] === 'S' },
];
const TRIES = 12;
const MINOR = ['gender', 'range', 'mana', 'era', 'name', 'initial'];

const solutions = (a: Crit, b: Crit) => CHAMPIONS.filter((c) => a.ok(c) && b.ok(c));
function build(rng: () => number): { rows: Crit[]; cols: Crit[] } {
  let best: { rows: Crit[]; cols: Crit[] } | null = null;
  for (let i = 0; i < 4000; i++) {
    const six = shuffle(CRITS, rng).slice(0, 6);
    const rows = six.slice(0, 3);
    const cols = six.slice(3);
    // Au moins deux régions ou postes, un seul critère par famille secondaire, aucun croisement dans une même famille.
    const count = (f: string) => six.filter((c) => c.family === f).length;
    if (count('region') < 1 || count('region') + count('role') < 3 || MINOR.some((f) => count(f) > 1) || rows.some((r) => cols.some((c) => c.family === r.family))) continue;
    if (rows.every((r) => cols.every((c) => solutions(r, c).length >= 3))) {
      best = { rows, cols };
      break;
    }
  }
  return best ?? { rows: CRITS.filter((c) => c.family === 'role').slice(0, 3), cols: [CRITS[0], CRITS[1], CRITS[2]] };
}

interface State {
  cells: (string | null)[];
  misses: number;
  done: boolean;
}

export function GridMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('grid', { cells: Array(9).fill(null), misses: 0, done: false });
  const { rows, cols } = useMemo(() => build(daily ? dailyRng('grid') : Math.random), [daily, run]);
  const [sel, setSel] = useState<number | null>(null);
  const [shake, setShake] = useState(0);
  const filled = s.cells.filter(Boolean).length;
  const left = TRIES - filled - s.misses;
  const pay = (i: number) => (solutions(rows[Math.floor(i / 3)], cols[i % 3]).length <= 5 ? 30 : 18);
  const points = Math.round((s.cells.reduce((n, c, i) => n + (c ? pay(i) : 0), 0) + (filled === 9 ? 60 : 0)) * (daily ? 1.5 : 1));

  useEffect(() => {
    if (s.done) finish({ won: filled >= 6, points, value: filled, foundIds: s.cells.filter((c): c is string => !!c) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.done]);
  useEffect(() => setSel(null), [run]);

  const guess = (c: Champion) => {
    if (sel === null) return;
    if (rows[Math.floor(sel / 3)].ok(c) && cols[sel % 3].ok(c)) {
      sfx.correct();
      const cells = s.cells.map((x, i) => (i === sel ? c.id : x));
      setS({ ...s, cells, done: cells.every(Boolean) || left - 1 <= 0 });
      const free = cells.findIndex((x) => !x);
      setSel(free < 0 ? null : free);
    } else {
      sfx.wrong();
      setShake((n) => n + 1);
      setS({ ...s, misses: s.misses + 1, done: left - 1 <= 0 });
    }
  };
  const head = 'flex items-center justify-center border border-gold-4/50 bg-void-3/80 p-1.5 text-center font-display text-[11px] font-bold leading-tight text-gold-1 sm:p-2 sm:text-sm';

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <div className="mx-auto max-w-2xl">
        <div className="mb-3 flex items-center justify-between font-mono text-sm text-gold-2/80">
          <span data-testid="grid-filled">{filled}/9</span>
          <span>{s.done ? L('Terminé', 'Finished') : L(`${left} propositions restantes`, `${left} guesses left`)}</span>
        </div>
        <div className="grid grid-cols-[0.8fr_1fr_1fr_1fr] gap-1.5 sm:gap-2" data-testid="grid-board">
          <span />
          {cols.map((c) => <div key={c.label} className={`${head} min-h-[56px]`}>{c.label}</div>)}
          {rows.map((r, y) => [
            <div key={r.label} className={head}>{r.label}</div>,
            ...cols.map((_, x) => {
              const i = y * 3 + x;
              const id = s.cells[i];
              const champ = id ? CHAMPION_BY_ID[id] : null;
              return (
                <button
                  key={i}
                  onClick={() => !id && !s.done && (sfx.click(), setSel(i))}
                  className={`relative aspect-square overflow-hidden border-2 transition ${champ ? 'border-ok' : sel === i && !s.done ? 'border-magic bg-magic/15 shadow-magic' : 'border-gold-4/50 bg-void/60 hover:border-gold-2'}`}
                  data-testid="grid-cell"
                  aria-label={champ?.name ?? `${r.label} × ${cols[x].label}`}
                >
                  {champ ? (
                    <motion.span initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0">
                      <ChampionImage id={champ.id} alt="" className="h-full w-full" />
                      <span className="absolute inset-x-0 bottom-0 truncate bg-void/80 px-1 py-0.5 text-center text-[11px] font-bold text-gold-1 sm:text-xs">{champ.name}</span>
                    </motion.span>
                  ) : s.done ? (
                    <span className="flex h-full flex-col items-center justify-center gap-0.5 p-1 text-center text-[10px] leading-tight text-gold-2/80 sm:text-xs">{solutions(r, cols[x]).slice(0, 3).map((c) => <span key={c.id}>{c.name}</span>)}</span>
                  ) : (
                    <Plus className="mx-auto h-6 w-6 text-gold-4" />
                  )}
                </button>
              );
            }),
          ])}
        </div>
        {!s.done && (
          <div className="mt-6">
            <p className="mb-2 text-center text-sm text-gold-1/75">
              {sel === null ? L('Touche une case pour commencer.', 'Tap a cell to start.') : <><strong className="text-magic">{rows[Math.floor(sel / 3)].label}</strong> + <strong className="text-magic">{cols[sel % 3].label}</strong></>}
            </p>
            {sel !== null && <ChampionSearch key={sel} onSelect={guess} exclude={s.cells.filter((c): c is string => !!c)} shake={shake} />}
            {filled + s.misses > 0 && (
              <div className="mt-4 flex justify-center">
                <button className="hx-btn-ghost" onClick={() => setS({ ...s, done: true })} data-testid="grid-stop"><Flag className="h-3.5 w-3.5" /> {L('Arrêter là', 'Stop here')}</button>
              </div>
            )}
          </div>
        )}
      </div>
      {s.done && (
        <ResultCard meta={meta} daily={daily} won={filled >= 6} title={filled === 9 ? L('Grille complète', 'Full grid') : L(`${filled} cases sur 9`, `${filled} cells out of 9`)} points={points} onNext={next}
          lines={[`${filled}/9`, ...[0, 3, 6].map((o) => s.cells.slice(o, o + 3).map((c) => (c ? '🟩' : '⬛')).join(''))]} />
      )}
    </ModeShell>
  );
}
