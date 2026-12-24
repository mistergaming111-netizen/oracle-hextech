import { motion } from 'framer-motion';
import { ChevronRight, Coins } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import { ITEMS } from '../data/items';
import type { ModeMeta } from '../data/modes';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { L, locale } from '../lib/i18n';
import { itemName, itemStats, itemUrl } from '../lib/items';
import { dailyRng, shuffle } from '../lib/random';

const ROUNDS = 5;
const MAX = 3800;
const POOL = ITEMS.filter((i) => i.gold >= 250 && i.gold <= 3700 && i.stats.fr.length);
/** Note d'une estimation : 3 dans le mille, 2 proche, 1 correct, 0 loin. */
const rate = (gap: number) => (gap <= 100 ? 3 : gap <= 300 ? 2 : gap <= 600 ? 1 : 0);
const num = (n: number) => n.toLocaleString(locale());

interface State {
  gaps: number[];
  done: boolean;
}

export function PriceMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('price', { gaps: [], done: false });
  const items = useMemo(() => {
    const rng = daily ? dailyRng('price') : Math.random;
    // Un objet cher sur deux, pour balayer tout le curseur.
    const high = shuffle(POOL.filter((i) => i.tier === 3), rng).slice(0, 3);
    const low = shuffle(POOL.filter((i) => i.tier < 3), rng).slice(0, 2);
    return shuffle([...high, ...low], rng);
  }, [daily, run]);
  const [value, setValue] = useState(1500);
  const [shown, setShown] = useState(false);
  const item = items[Math.min(s.gaps.length, ROUNDS - 1)];
  const gap = Math.abs(value - item.gold);
  const spot = s.gaps.filter((g) => rate(g) === 3).length;
  const total = s.gaps.reduce((n, g) => n + rate(g), 0);
  const points = Math.round(total * 11 * (daily ? 1.5 : 1));
  const NOTE = [L('Loin du compte', 'Way off'), L('Pas mal', 'Not bad'), L('Tout près', 'So close'), L('Dans le mille', 'Spot on')];

  useEffect(() => {
    if (s.done) finish({ won: total >= 7, points, value: spot });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.done]);
  useEffect(() => {
    setShown(false);
    setValue(1500);
  }, [run]);

  const check = () => {
    setShown(true);
    sfx.coin();
    window.setTimeout(() => [sfx.wrong, () => sfx.tile('partial'), () => sfx.tile('exact'), sfx.correct][rate(gap)](), 380);
  };
  const go = () => {
    sfx.click();
    const gaps = [...s.gaps, gap];
    setS({ gaps, done: gaps.length >= ROUNDS });
    setShown(false);
    setValue(1500);
  };

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      {!s.done && (
        <motion.div key={`${run}-${s.gaps.length}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="hx-panel relative mx-auto max-w-2xl p-5 text-center sm:p-8" data-testid="price-round">
          <Corners size={20} />
          <p className="font-mono text-xs text-gold-2/70">{s.gaps.length + 1}/{ROUNDS}</p>
          <span className="mt-3 inline-block border-2 border-gold-3 bg-void p-1 shadow-gold"><img src={itemUrl(item.id)} alt="" className="h-24 w-24" draggable={false} /></span>
          <p className="hx-gold-text mt-3 font-display text-2xl font-black sm:text-3xl">{itemName(item)}</p>
          <p className="mx-auto mt-1 min-h-10 max-w-md text-sm text-gold-1/70">{itemStats(item).join(', ')}</p>
          <p className="mt-4 flex items-center justify-center gap-2 font-mono text-4xl font-bold text-gold-1" data-testid="price-value"><Coins className="h-7 w-7 text-gold-3" /> {num(value)}</p>
          <div className="relative mt-4">
            <input type="range" min={200} max={MAX} step={50} value={value} disabled={shown} onChange={(e) => (setValue(Number(e.target.value)), sfx.hover())} className="hx-range w-full" style={{ '--v': `${((value - 200) / (MAX - 200)) * 100}%` } as React.CSSProperties} aria-label={L('Prix en pièces d’or', 'Price in gold')} data-testid="price-slider" />
            {shown && (
              <motion.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-7 -ml-10 w-20 border border-ok bg-ok/25 py-0.5 font-mono text-sm font-bold text-white" style={{ left: `${Math.min(92, Math.max(8, ((item.gold - 200) / (MAX - 200)) * 100))}%` }}>{num(item.gold)}</motion.span>
            )}
          </div>
          <div className="mt-12 flex min-h-12 flex-wrap items-center justify-center gap-4">
            {!shown ? (
              <button className="hx-btn hx-btn-magic" onClick={check} data-testid="price-check">{L('Valider ce prix', 'Lock in this price')}</button>
            ) : (
              <>
                <span className="font-display font-bold text-gold-1">{NOTE[rate(gap)]}{gap > 0 && <span className="ml-2 font-mono text-sm font-normal text-gold-2">{L(`${num(gap)} PO d’écart`, `${num(gap)} gold off`)}</span>}</span>
                <button className="hx-btn hx-btn-magic" onClick={go} data-testid="price-next">{s.gaps.length + 1 < ROUNDS ? L('Objet suivant', 'Next item') : L('Voir le résultat', 'See results')} <ChevronRight className="h-4 w-4" /></button>
              </>
            )}
          </div>
        </motion.div>
      )}
      {s.done && <ResultCard meta={meta} daily={daily} won={total >= 7} title={L(`${num(s.gaps.reduce((a, b) => a + b, 0))} PO d’écart en tout`, `${num(s.gaps.reduce((a, b) => a + b, 0))} gold off in total`)} points={points} onNext={next} lines={[s.gaps.map((g) => ['🟥', '🟧', '🟨', '🟩'][rate(g)]).join('')]} />}
    </ModeShell>
  );
}
