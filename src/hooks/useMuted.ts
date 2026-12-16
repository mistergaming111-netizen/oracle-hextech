import { useEffect, useState } from 'react';
import { isMuted, onMuteChange, setMuted } from '../lib/audio';

export function useMuted(): [boolean, (m: boolean) => void] {
  const [m, setM] = useState(isMuted);
  useEffect(() => onMuteChange(setM), []);
  return [m, setMuted];
}
