import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, Coins, Flag, Lock, Search, Share2, Trophy, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Confetti } from '../components/Confetti';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { DDRAGON_VERSION } from '../data/champions';
import { ITEMS, type Item } from '../data/items';
import type { ModeMeta } from '../data/modes';
import { sfx } from '../lib/audio';
import { getLang, L, locale } from '../lib/i18n';
import { formatDateFr, hashString, mulberry32, pick, playKey } from '../lib/random';
import { copyText } from '../lib/share';
import { loadRun, pointsForAttempts, recordResult, saveDaily } from '../lib/storage';
import { normalize } from '../lib/text';
import { Suite } from '../components/Suite';

const BLUR = [14, 9, 5, 2, 0];
const FINISHED = ITEMS.filter((i) => i.tier === 3);
const BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
const lang = () => getLang();
const itemName = (i: Item) => i.name[lang()];
const iconUrl = (id: string) => `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VERSION}/img/item/${id}.png`;

interface State {
  seed: number;
  guesses: string[];
  won: boolean;
  gaveUp: boolean;
}

const dailySeed = () => hashString(`hextech-item-${playKey()}`);
/** Partie du jour enregistrée, si elle porte bien sur l'objet d'aujourd'hui. */
const todayRun = () => { const s = loadRun<State>('item'); return s?.seed === dailySeed() ? s : fresh(dailySeed()); };
const fresh = (seed: number): State => ({ seed, guesses: [], won: false, gaveUp: false });

function ItemSearch({ onSelect, exclude, shake }: { onSelect: (i: Item) => void; exclude: string[]; shake: number }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const n = normalize(q);
    if (!n) return [];
    return ITEMS.filter((i) => !exclude.includes(i.id) && normalize(itemName(i)).includes(n)).slice(0, 8);
  }, [q, exclude]);
  const choose = (i: Item) => {
    onSelect(i);
    setQ('');
    setActive(0);
    inputRef.current?.focus();
  };
  return (
    <div className={`relative ${shake ? 'hx-shake' : ''}`} key={shake}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-3" />
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setActive(0);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') setActive((a) => Math.min(a + 1, results.length - 1));
          if (e.key === 'ArrowUp') setActive((a) => Math.max(a - 1, 0));
          if (e.key === 'Enter' && results[active]) choose(results[active]);
        }}
        placeholder={L("Tape le nom d'un objet…", 'Type an item name…')}
        className="hx-input pl-11"
        aria-label={L('Rechercher un objet', 'Search for an item')}
        data-testid="item-search"
        autoComplete="off"
      />
      {results.length > 0 && (
        <ul className="hx-panel absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-y-auto" role="listbox">
          {results.map((i, k) => (
            <li key={i.id} role="option" aria-selected={k === active}>
              <button
                onMouseEnter={() => setActive(k)}
                onClick={() => choose(i)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm ${k === active ? 'bg-magic-deep/30 text-gold-1' : 'text-gold-1/80'}`}
              >
                <img src={iconUrl(i.id)} alt="" className="h-8 w-8 border border-gold-4" loading="lazy" />
                <span className="flex-1">{itemName(i)}</span>
                <span className="font-mono text-xs text-gold-3">{i.gold}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ItemMode({ meta }: { meta: ModeMeta }) {
  const [daily, setDailyState] = useState(true);
  const [state, setState] = useState<State>(todayRun);
  const [shake, setShake] = useState(0);
  const [copied, setCopied] = useState(false);
  const target = useMemo(() => pick(FINISHED, mulberry32(state.seed)), [state.seed]);
  const done = state.won || state.gaveUp;
  const wrong = state.guesses.filter((id) => id !== target.id).length;
  const blur = done ? 0 : BLUR[Math.min(wrong, BLUR.length - 1)];

  useEffect(() => {
    if (daily) saveDaily('item', { ...state, done });
  }, [state, daily, done]);

  const setDaily = (d: boolean) => {
    if (d === daily) return;
    sfx.click();
    setDailyState(d);
    setState(d ? todayRun() : fresh(Math.floor(Math.random() * 2 ** 31)));
  };

  const guess = (i: Item) => {
    if (done) return;
    const ok = i.id === target.id;
    const next = { ...state, guesses: [i.id, ...state.guesses], won: ok };
    setState(next);
    if (ok) {
      sfx.correct();
      recordResult({ mode: 'item', won: true, daily, attempts: next.guesses.length, points: pointsForAttempts(next.guesses.length) * (daily ? 1.5 : 1) });
    } else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const giveUp = () => {
    if (done) return;
    sfx.defeat();
    setState((s) => ({ ...s, gaveUp: true }));
    recordResult({ mode: 'item', won: false, daily, points: 0, attempts: state.guesses.length, flags: ['giveup'] });
  };

  const next = () => {
    sfx.click();
    if (daily) setDaily(false);
    else setState(fresh(Math.floor(Math.random() * 2 ** 31)));
  };

  const points = state.won ? Math.round(pointsForAttempts(state.guesses.length) * (daily ? 1.5 : 1)) : 0;
  const shareText = [
    `Oracle Hextech ✦ ${meta.name} ${daily ? formatDateFr(playKey()) : '∞'}`,
    state.won ? `${L('Trouvé en', 'Found in')} ${state.guesses.length} ${L('essai(s)', 'guess(es)')}` : L('Objet révélé', 'Item revealed'),
    [...state.guesses].reverse().map((id) => (id === target.id ? '🟩' : '🟥')).join(''),
  ].join('\n');

  const stats = target.stats[lang()];
  const effect = target.effect[lang()];

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <div className="hx-panel relative mx-auto max-w-2xl p-5 sm:p-8" data-testid="item-board">
        <Corners size={22} />
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden border-2 border-gold-3 bg-void shadow-gold">
            <img
              key={target.id}
              src={iconUrl(target.id)}
              alt={done ? itemName(target) : ''}
              className="h-full w-full scale-110 object-cover transition-[filter] duration-700"
              style={{ filter: `blur(${blur}px) saturate(${done ? 1 : 0.7})` }}
              data-testid="item-icon"
            />
          </div>
          <div className="w-full flex-1 space-y-3 text-center sm:text-left">
            <p className="font-mono text-[12px] uppercase tracking-[0.3em] text-gold-3">{done ? itemName(target) : L('Objet scellé', 'Sealed item')}</p>
            <p className="flex items-center justify-center gap-2 font-mono text-2xl font-bold text-gold-1 sm:justify-start">
              <Coins className="h-5 w-5 text-gold-3" /> {target.gold.toLocaleString(locale())}
            </p>
            <ul className="space-y-1">
              {stats.map((s) => (
                <li key={s} className="text-sm text-magic">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border border-gold-4/50 bg-void/50 p-3">
            <p className="mb-1 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-gold-3">
              {wrong >= 3 || done ? <Check className="h-3 w-3 text-magic" /> : <Lock className="h-3 w-3" />} {L('Effet unique', 'Unique effect')}
            </p>
            <p className="text-xs leading-relaxed text-gold-1/75">{wrong >= 3 || done ? effect || '—' : L(`Se dévoile dans ${3 - wrong} essai(s)`, `Unlocks in ${3 - wrong} guess(es)`)}</p>
          </div>
          <div className="border border-gold-4/50 bg-void/50 p-3">
            <p className="mb-1 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-gold-3">
              {wrong >= 5 || done ? <Check className="h-3 w-3 text-magic" /> : <Lock className="h-3 w-3" />} {L('Composants', 'Components')}
            </p>
            {wrong >= 5 || done ? (
              <div className="flex flex-wrap gap-1.5">
                {target.from.length ? target.from.map((id, k) => <img key={id + k} src={iconUrl(id)} alt={BY_ID[id] ? itemName(BY_ID[id]) : ''} title={BY_ID[id] ? itemName(BY_ID[id]) : ''} className="h-8 w-8 border border-gold-4" />) : <span className="text-xs text-gold-1/60">—</span>}
              </div>
            ) : (
              <p className="text-xs text-gold-1/60">{L(`Se dévoilent dans ${5 - wrong} essai(s)`, `Unlock in ${5 - wrong} guess(es)`)}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-xl space-y-4">
        {!done && (
          <>
            <ItemSearch onSelect={guess} exclude={state.guesses} shake={shake} />
            {state.guesses.length > 0 && (
              <div className="flex justify-center">
                <button className="hx-btn-ghost" onClick={giveUp}>
                  <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
                </button>
              </div>
            )}
          </>
        )}
        <div className="flex flex-wrap justify-center gap-2" data-testid="item-trail">
          <AnimatePresence initial={false}>
            {state.guesses.map((id) => {
              const it = BY_ID[id];
              const ok = id === target.id;
              return (
                <motion.span key={id} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className={`flex items-center gap-2 border py-1 pl-1 pr-3 text-xs ${ok ? 'border-ok bg-ok/20 text-white' : 'border-ko/60 bg-ko/10 text-gold-1/80'}`}>
                  <img src={iconUrl(id)} alt="" className="h-6 w-6" />
                  {it ? itemName(it) : id}
                  {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {done && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="hx-panel relative mx-auto mt-10 max-w-2xl overflow-hidden p-6 text-center sm:p-8" data-testid="item-result">
          <Confetti fire={state.won} />
          <Corners size={22} />
          <img src={iconUrl(target.id)} alt="" className="mx-auto h-20 w-20 border-2 border-gold-3 shadow-gold" />
          <p className={`mt-3 flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-[0.3em] ${state.won ? 'text-magic' : 'text-ko'}`}>
            {state.won ? <Trophy className="h-4 w-4" /> : <Flag className="h-4 w-4" />} {state.won ? L('Victoire', 'Victory') : L('Objet révélé', 'Item revealed')}
          </p>
          <h2 className="hx-title hx-gold-text mt-1 text-3xl font-black">{itemName(target)}</h2>
          {state.won && <p className="mt-1 font-mono text-sm text-magic">+{points} pts</p>}
          <pre className="mx-auto mt-4 w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 font-mono text-xs text-gold-1/70">{shareText}</pre>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              className="hx-btn"
              onClick={async () => {
                sfx.click();
                if (await copyText(shareText)) {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1800);
                }
              }}
            >
              {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {copied ? L('Copié !', 'Copied!') : L('Partager', 'Share')}
            </button>
            <button className="hx-btn hx-btn-magic" onClick={next} data-testid="next-btn">
              {daily ? L('Continuer en Infini', 'Continue in Infinite') : L('Objet suivant', 'Next item')} <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <Suite />
        </motion.div>
      )}
    </ModeShell>
  );
}
