import { motion } from 'framer-motion';
import { ChevronRight, Hammer } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import type { Item } from '../data/items';
import type { ModeMeta } from '../data/modes';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { ITEM_BY_ID, itemName, itemStats, itemUrl, PARTS, RECIPES } from '../lib/items';
import { dailyRng, shuffle } from '../lib/random';

const ROUNDS = 5;
interface Round {
  item: Item;
  /** huit composants affichés, doublons compris */
  bench: string[];
}
function build(rng: () => number): Round[] {
  const finished = RECIPES.filter((i) => i.tier === 3);
  return shuffle(finished, rng).slice(0, ROUNDS).map((item) => {
    const need = item.from;
    const names = new Set(need.map((f) => itemName(ITEM_BY_ID[f])));
    // Leurres de prix voisin, pour que l'étal reste crédible.
    const avg = need.reduce((n, f) => n + ITEM_BY_ID[f].gold, 0) / need.length;
    const decoys = shuffle(PARTS.filter((p) => !names.has(itemName(p)) && p.id !== item.id).sort((a, b) => Math.abs(a.gold - avg) - Math.abs(b.gold - avg)).slice(0, 26), rng);
    return { item, bench: shuffle([...need, ...decoys.slice(0, 8 - need.length).map((d) => d.id)], rng) };
  });
}

interface State {
  /** 2 = juste, 1 = presque, 0 = raté */
  marks: number[];
  done: boolean;
}

export function RecipeMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('recipe', { marks: [], done: false });
  const rounds = useMemo(() => build(daily ? dailyRng('recipe') : Math.random), [daily, run]);
  const [picked, setPicked] = useState<number[]>([]);
  const [shown, setShown] = useState<number | null>(null);
  const r = rounds[Math.min(s.marks.length, ROUNDS - 1)];
  const need = r.item.from.length;
  const exact = s.marks.filter((m) => m === 2).length;
  const points = Math.round(s.marks.reduce((n, m) => n + m * 18, 0) * (daily ? 1.5 : 1));

  useEffect(() => {
    if (s.done) finish({ won: exact >= 3, points, value: exact, flags: exact === ROUNDS ? ['perfect'] : [] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.done]);
  useEffect(() => {
    setPicked([]);
    setShown(null);
  }, [run]);

  const toggle = (i: number) => {
    if (shown !== null) return;
    sfx.flip();
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].slice(-need)));
  };
  const strike = () => {
    const rest = [...r.item.from];
    for (const i of picked) {
      const k = rest.indexOf(r.bench[i]);
      if (k >= 0) rest.splice(k, 1);
    }
    const mark = rest.length === 0 ? 2 : rest.length === 1 ? 1 : 0;
    sfx.forge();
    window.setTimeout(() => (mark === 2 ? sfx.correct() : mark === 0 ? sfx.wrong() : sfx.tile('partial')), 260);
    setShown(mark);
  };
  const go = () => {
    sfx.click();
    const marks = [...s.marks, shown!];
    setS({ marks, done: marks.length >= ROUNDS });
    setPicked([]);
    setShown(null);
  };

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      {!s.done && (
        <motion.div key={`${run}-${s.marks.length}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="hx-panel relative mx-auto max-w-2xl p-5 sm:p-8" data-testid="recipe-round">
          <Corners size={20} />
          <p className="text-center font-mono text-xs text-gold-2/70">{s.marks.length + 1}/{ROUNDS}</p>
          <div className="mt-3 flex flex-col items-center text-center">
            <span className="border-2 border-gold-3 bg-void p-1 shadow-gold"><img src={itemUrl(r.item.id)} alt="" className="h-20 w-20" draggable={false} /></span>
            <p className="hx-gold-text mt-3 font-display text-2xl font-black sm:text-3xl">{itemName(r.item)}</p>
            <p className="mt-1 text-sm text-gold-1/70">{itemStats(r.item).slice(0, 4).join(', ')}</p>
            <p className="mt-3 text-gold-1">{L(`Choisis ${need} composants`, `Pick ${need} components`)} <span className="font-mono text-magic">{picked.length}/{need}</span></p>
          </div>
          <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
            {r.bench.map((id, i) => {
              const on = picked.includes(i);
              const good = r.item.from.includes(id);
              const state = shown === null ? (on ? 'border-magic bg-magic/15 shadow-magic' : 'border-gold-4/50 bg-void/60 hover:border-gold-2') : good ? 'border-ok bg-ok/20' : on ? 'border-ko bg-ko/20' : 'border-gold-4/30 opacity-50';
              return (
                <button key={i} onClick={() => toggle(i)} aria-pressed={on} className={`flex flex-col items-center gap-1.5 border-2 p-2 text-center transition ${state}`} data-testid="recipe-part" data-good={shown !== null ? good : undefined}>
                  <img src={itemUrl(id)} alt="" className="h-11 w-11 sm:h-14 sm:w-14" draggable={false} />
                  <span className="text-[11px] leading-tight text-gold-1 sm:text-xs">{itemName(ITEM_BY_ID[id])}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex min-h-12 items-center justify-center gap-4">
            {shown === null ? (
              <button className="hx-btn hx-btn-magic disabled:opacity-40" disabled={picked.length !== need} onClick={strike} data-testid="recipe-strike"><Hammer className="h-4 w-4" /> {L('Forger', 'Forge')}</button>
            ) : (
              <>
                <span className="font-display font-bold text-gold-1">{[L('Raté', 'Missed'), L('Presque', 'Almost'), L('Recette exacte', 'Exact recipe')][shown]}</span>
                <button className="hx-btn hx-btn-magic" onClick={go} data-testid="recipe-next">{s.marks.length + 1 < ROUNDS ? L('Objet suivant', 'Next item') : L('Voir le résultat', 'See results')} <ChevronRight className="h-4 w-4" /></button>
              </>
            )}
          </div>
        </motion.div>
      )}
      {s.done && <ResultCard meta={meta} daily={daily} won={exact >= 3} title={L(`${exact} recettes sur ${ROUNDS}`, `${exact} recipes out of ${ROUNDS}`)} points={points} onNext={next} lines={[s.marks.map((m) => ['🟥', '🟧', '🟩'][m]).join('')]} />}
    </ModeShell>
  );
}
