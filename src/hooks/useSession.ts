import { useEffect, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import { loadDaily, recordResult, saveDaily, type ModeKey, type ResultInput } from '../lib/storage';

/** Partie d'un mode : défi du jour sauvegardé, ou parties libres enchaînées. */
export function useSession<T extends { done: boolean }>(mode: ModeKey, fresh: T) {
  const [daily, setDailyRaw] = useState(true);
  const [run, setRun] = useState(0);
  const [saved] = useState(() => loadDaily<T>(mode));
  const [s, setS] = useState<T>(saved ?? fresh);
  const recorded = useRef(!!saved?.done);

  useEffect(() => {
    if (daily) saveDaily(mode, s);
  }, [daily, mode, s]);

  const setDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    const old = d ? loadDaily<T>(mode) : null;
    recorded.current = !!old?.done;
    setDailyRaw(d);
    setS(old ?? fresh);
    setRun((r) => r + 1);
  };
  /** Rejouer : bascule en Infini depuis le défi du jour, sinon relance une partie. */
  const next = () => {
    if (daily) return setDaily(false);
    sfx.click();
    recorded.current = false;
    setS(fresh);
    setRun((r) => r + 1);
  };
  /** Enregistre le résultat une seule fois. */
  const finish = (r: Omit<ResultInput, 'mode' | 'daily'>) => {
    if (recorded.current) return;
    recorded.current = true;
    recordResult({ ...r, mode, daily });
    if (r.won) sfx.victory();
    else sfx.defeat();
  };
  return { daily, setDaily, run, s, setS, next, finish };
}
