import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import { CHAMPION_BY_ID, CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { dailyRng, shuffle } from '../lib/random';

interface State {
  matched: string[];
  misses: number;
  done: boolean;
}

/** Associer chaque portrait à l'icône de l'ultime du même champion. */
export function MemoryMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('memory', { matched: [], misses: 0, done: false });
  const [big, setBig] = useState(false);
  const pairs = !daily && big ? 10 : 6;
  const cards = useMemo(() => {
    const rng = daily ? dailyRng('memory') : Math.random;
    return shuffle(shuffle(CHAMPIONS, rng).slice(0, pairs).flatMap((c) => [{ id: c.id, ult: false }, { id: c.id, ult: true }]), rng);
  }, [daily, run, pairs]);
  const [up, setUp] = useState<number[]>([]);
  const timer = useRef<number>();
  const points = Math.round(Math.max(25, (pairs === 10 ? 210 : 125) - s.misses * 7) * (daily ? 1.5 : 1));

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    window.clearTimeout(timer.current);
    setUp([]);
  }, [run]);
  useEffect(() => {
    if (s.done) finish({ won: true, points, value: Math.max(0, 40 - s.misses), flags: s.misses <= pairs / 2 ? ['sharp'] : [] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.done]);

  const flip = (i: number) => {
    if (up.includes(i) || up.length === 2 || s.matched.includes(cards[i].id)) return;
    sfx.flip();
    const now = [...up, i];
    setUp(now);
    if (now.length < 2) return;
    const ok = cards[now[0]].id === cards[now[1]].id;
    timer.current = window.setTimeout(() => {
      setUp([]);
      if (ok) sfx.correct();
      setS((x) => (ok ? { ...x, matched: [...x.matched, cards[i].id], done: x.matched.length + 1 === pairs } : { ...x, misses: x.misses + 1 }));
    }, ok ? 500 : 1100);
  };

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <div className="mb-5 flex flex-wrap items-center justify-center gap-4 text-sm text-gold-1">
        {!daily && [6, 10].map((n) => (
          <button key={n} className={`border px-4 py-2 font-bold ${pairs === n ? 'border-magic bg-magic/15' : 'border-gold-4/50 text-gold-2 hover:border-gold-2'}`} aria-pressed={pairs === n} onClick={() => pairs !== n && (setBig(n === 10), next())}>{L(`${n} paires`, `${n} pairs`)}</button>
        ))}
        <span data-testid="memory-misses">{L('Erreurs', 'Misses')} <strong className="font-mono text-lg text-magic">{s.misses}</strong></span>
      </div>
      <div className={`mx-auto grid gap-2 sm:gap-3 ${pairs === 10 ? 'max-w-3xl grid-cols-4 sm:grid-cols-5' : 'max-w-2xl grid-cols-3 sm:grid-cols-4'}`} data-testid="memory-board">
        {cards.map((c, i) => {
          const ok = s.matched.includes(c.id);
          const open = ok || up.includes(i);
          const champ = CHAMPION_BY_ID[c.id];
          return (
            <button key={`${run}-${i}`} onClick={() => flip(i)} className="perspective aspect-square" aria-label={open ? (c.ult && !ok ? champ.abilities.R.name : champ.name) : L(`Carte ${i + 1}`, `Card ${i + 1}`)} data-testid="memory-card" data-pair={open ? c.id : undefined}>
              <motion.span className="relative block h-full w-full" style={{ transformStyle: 'preserve-3d' }} animate={{ rotateY: open ? 180 : 0 }} transition={{ duration: 0.35 }}>
                <span className="absolute inset-0 flex items-center justify-center border-2 border-gold-4 bg-void-3 hover:border-gold-2" style={{ backfaceVisibility: 'hidden' }}>
                  <span className="hx-diamond h-1/2 w-1/2 bg-gradient-to-b from-gold-2 to-gold-4 p-[3px]"><span className="hx-diamond block h-full w-full bg-void-teal" /></span>
                </span>
                <span className={`absolute inset-0 overflow-hidden border-2 bg-void ${ok ? 'border-ok' : 'border-magic'}`} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  {/* Le contenu n'existe dans la page qu'une fois la carte retournée. */}
                  {open && (c.ult ? <img src={champ.abilities.R.icon} alt="" className="h-full w-full object-cover" draggable={false} /> : <ChampionImage id={c.id} eager className="h-full w-full" />)}
                  {open && (!c.ult || ok) && <span className="absolute inset-x-0 bottom-0 truncate bg-void/80 px-1 py-0.5 text-center text-xs font-bold text-gold-1">{champ.name}</span>}
                </span>
              </motion.span>
            </button>
          );
        })}
      </div>
      {s.done && <ResultCard meta={meta} daily={daily} won title={s.misses ? L(`${pairs} paires, ${s.misses} erreurs`, `${pairs} pairs, ${s.misses} misses`) : L('Sans une erreur', 'Not a single miss')} points={points} onNext={next} lines={['🟩'.repeat(pairs) + '🟥'.repeat(Math.min(14, s.misses))]} />}
    </ModeShell>
  );
}
