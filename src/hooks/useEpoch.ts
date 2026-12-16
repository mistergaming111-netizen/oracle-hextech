import { useEffect, useMemo, useState } from 'react';
import { CHAMPIONS } from '../data/champions';
import { filterByEpoch, getEpoch, onEpochChange, setEpoch, type Epoch } from '../lib/epoch';

export function useEpoch(): [Epoch, (e: Epoch) => void] {
  const [e, setE] = useState<Epoch>(getEpoch);
  useEffect(() => onEpochChange(setE), []);
  return [e, setEpoch];
}

/** Pool de champions : complet en Mode Jour, filtré par époque en Mode Infini. */
export function usePool(daily: boolean) {
  const [epoch] = useEpoch();
  return useMemo(() => (daily ? CHAMPIONS : filterByEpoch(CHAMPIONS, epoch)), [daily, epoch]);
}
