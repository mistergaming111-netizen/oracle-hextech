import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import type { Champion } from '../data/types';
import { sfx } from '../lib/audio';
import { hashString, mulberry32, pick, playKey, yesterdayKey } from '../lib/random';
import { loadDaily, pointsForAttempts, recordResult, saveDaily, type ModeKey } from '../lib/storage';
import { unseen } from '../lib/variants';
import { usePool } from './useEpoch';

export interface GuessState {
  seed: number;
  guesses: string[];
  won: boolean;
  gaveUp: boolean;
  extra: Record<string, string>;
}

function freshState(seed: number): GuessState {
  return { seed, guesses: [], won: false, gaveUp: false, extra: {} };
}

function dailySeed(mode: ModeKey) {
  return hashString(`hextech-${mode}-${playKey()}`);
}

/**
 * Logique commune aux modes « devine le champion » (Classique, Citation, Splash, Compétence, Émoji).
 * La graine détermine la cible et les variations (zone de zoom, skin, touche…) : en Mode Jour elle
 * est dérivée de la date, donc identique pour tous les joueurs. En Mode Infini, le pool suit le filtre d'époque.
 */
export function useGuessGame(mode: ModeKey, filter?: (c: Champion) => boolean) {
  const [daily, setDailyState] = useState(true);
  const basePool = usePool(daily);
  const pool = useMemo(() => {
    if (!filter) return basePool;
    const f = basePool.filter(filter);
    return f.length ? f : basePool;
  }, [basePool, filter]);
  /** Défi du jour enregistré, sauf s'il date d'une liste de champions plus courte : sa réponse ne serait plus la bonne. */
  const today = useCallback((): GuessState => {
    const s = loadDaily<GuessState>(mode);
    const all = filter ? CHAMPIONS.filter(filter) : CHAMPIONS;
    return s && s.seed === dailySeed(mode) && (!s.won || pick(all.length ? all : CHAMPIONS, mulberry32(s.seed)).id === s.guesses[0]) ? s : freshState(dailySeed(mode));
  }, [mode, filter]);
  const [state, setState] = useState<GuessState>(today);
  const infiniteRef = useRef<GuessState | null>(null);

  const rngFactory = useCallback(() => {
    const rng = mulberry32(state.seed);
    pick(pool, rng); // consomme le tirage de la cible
    return rng;
  }, [state.seed, pool]);

  const target = useMemo(() => pick(pool, mulberry32(state.seed)), [state.seed, pool]);
  const yesterday = useMemo(() => pick(CHAMPIONS, mulberry32(hashString(`hextech-${mode}-${yesterdayKey()}`))), [mode]);
  const guesses = useMemo(() => state.guesses.map((id) => CHAMPION_BY_ID[id]).filter(Boolean), [state.guesses]);
  const done = state.won || state.gaveUp;

  useEffect(() => {
    if (daily) saveDaily(mode, { ...state, done });
    else infiniteRef.current = state;
  }, [state, daily, mode, done]);

  const newInfinite = useCallback((): GuessState => {
    // On choisit d'abord un champion pas vu récemment, puis une graine qui mène à lui.
    const goal = unseen(mode, pool, (c) => c.id).id;
    let seed = 0;
    do seed = Math.floor(Math.random() * 2 ** 31); while (pick(pool, mulberry32(seed)).id !== goal);
    return freshState(seed);
  }, [mode, pool]);

  // Changement de filtre d'époque en Mode Infini : nouvelle partie dans le nouveau pool.
  const poolRef = useRef(pool);
  useEffect(() => {
    if (poolRef.current !== pool && !daily) setState(newInfinite());
    poolRef.current = pool;
  }, [pool, daily, newInfinite]);

  const setDaily = useCallback(
    (d: boolean) => {
      if (d === daily) return;
      sfx.click();
      setDailyState(d);
      if (d) setState(today());
      else setState(infiniteRef.current && !(infiniteRef.current.won || infiniteRef.current.gaveUp) ? infiniteRef.current : newInfinite());
    },
    [daily, today, newInfinite],
  );

  const guess = useCallback(
    (c: Champion, flags: string[] = [], multiplier = 1): boolean => {
      if (done || state.guesses.includes(c.id)) return false;
      const correct = c.id === target.id;
      const next: GuessState = { ...state, guesses: [c.id, ...state.guesses], won: correct };
      setState(next);
      if (correct) {
        recordResult({
          mode,
          won: true,
          daily,
          attempts: next.guesses.length,
          points: pointsForAttempts(next.guesses.length) * (daily ? 1.5 : 1) * multiplier,
          championId: target.id,
          flags,
        });
      }
      return correct;
    },
    [done, state, target, mode, daily],
  );

  const giveUp = useCallback(() => {
    if (done) return;
    sfx.defeat();
    setState((s) => ({ ...s, gaveUp: true }));
    recordResult({ mode, won: false, daily, points: 0, attempts: state.guesses.length, championId: target.id, flags: ['giveup'] });
  }, [done, mode, daily, state.guesses.length, target.id]);

  const next = useCallback(() => {
    sfx.click();
    if (!done && !daily && state.guesses.length > 0) recordResult({ mode, won: false, daily: false, points: 0, championId: target.id });
    setState(newInfinite());
  }, [done, daily, state.guesses.length, mode, newInfinite, target.id]);

  const setExtra = useCallback((k: string, v: string) => setState((s) => ({ ...s, extra: { ...s.extra, [k]: v } })), []);

  return {
    daily,
    setDaily,
    target,
    yesterday,
    pool,
    guesses,
    won: state.won,
    gaveUp: state.gaveUp,
    done,
    guess,
    giveUp,
    next,
    rngFactory,
    extra: state.extra,
    setExtra,
    seed: state.seed,
  };
}

export type GuessGame = ReturnType<typeof useGuessGame>;
