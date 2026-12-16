import { L } from '../lib/i18n';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { Search, CornerDownLeft } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CHAMPIONS } from '../data/champions';
import type { Champion } from '../data/types';
import { sfx } from '../lib/audio';
import { normalize } from '../lib/text';
import { ChampionImage } from './ChampionImage';

interface Props {
  onSelect: (c: Champion) => void;
  exclude?: ReadonlySet<string> | readonly string[];
  disabled?: boolean;
  placeholder?: string;
  pool?: Champion[];
  autoFocus?: boolean;
  shake?: number;
}

export function ChampionSearch({ onSelect, exclude, disabled, placeholder = L('Tape le nom d’un champion…', 'Type a champion name…'), pool = CHAMPIONS, autoFocus = true, shake = 0 }: Props) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const controls = useAnimationControls();

  useEffect(() => {
    if (shake) void controls.start({ x: [0, -10, 10, -7, 7, -3, 0], transition: { duration: 0.45 } });
  }, [shake, controls]);

  const excluded = useMemo(() => new Set(exclude ?? []), [exclude]);

  const results = useMemo(() => {
    const n = normalize(q);
    if (!n) return [];
    const avail = pool.filter((c) => !excluded.has(c.id));
    const starts = avail.filter((c) => normalize(c.name).startsWith(n));
    const contains = avail.filter((c) => !starts.includes(c) && normalize(c.name).includes(n));
    return [...starts, ...contains].slice(0, 8);
  }, [q, pool, excluded]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    if (autoFocus && !disabled) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus, disabled]);

  const choose = (c: Champion) => {
    onSelect(c);
    setQ('');
    setOpen(false);
    inputRef.current?.focus({ preventScroll: true });
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
      sfx.hover();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
      sfx.hover();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  useEffect(() => {
    const el = listRef.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  return (
    <motion.div animate={controls} className="relative z-30 w-full">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-3" />
        <input
          ref={inputRef}
          value={q}
          disabled={disabled}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          onKeyDown={onKey}
          placeholder={disabled ? L('Partie terminée', 'Game over') : placeholder}
          className="hx-input hx-clip pl-12 pr-12"
          autoComplete="off"
          spellCheck={false}
          aria-label={L('Rechercher un champion', 'Search a champion')}
          aria-autocomplete="list"
          aria-expanded={open && results.length > 0}
          role="combobox"
          data-testid="champion-search"
        />
        <CornerDownLeft className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-4" />
      </div>
      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            ref={listRef}
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="hx-panel no-scrollbar absolute left-0 right-0 top-full mt-2 max-h-80 overflow-y-auto"
          >
            {results.map((c, i) => (
              <li key={c.id} role="option" aria-selected={i === active}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-3 border-b border-gold-4/20 px-3 py-2 text-left transition ${
                    i === active ? 'bg-gradient-to-r from-magic-deep/50 to-transparent' : 'hover:bg-void-teal/40'
                  }`}
                >
                  <ChampionImage id={c.id} alt={c.name} className={`h-10 w-10 shrink-0 border ${i === active ? 'border-magic' : 'border-gold-4'}`} />
                  <span className="flex flex-col">
                    <span className="font-semibold text-gold-1">{c.name}</span>
                    <span className="text-xs text-gold-2/60">{c.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
