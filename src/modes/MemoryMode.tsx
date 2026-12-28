import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import { VariantBar } from '../components/VariantBar';
import { CHAMPION_BY_ID, CHAMPIONS } from '../data/champions';
import type { Champion } from '../data/types';
import type { ModeMeta } from '../data/modes';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { soloSkins } from '../lib/solo';
import { tileUrl } from '../lib/gammes';
import { L } from '../lib/i18n';
import { dailyRng, pick, shuffle } from '../lib/random';
import { chosen, dailyVariant, type Variant } from '../lib/variants';

interface State {
  matched: string[];
  misses: number;
  done: boolean;
}

/** Skins à montrer face au portrait : jamais une affiche de groupe, et l'apparence classique seulement faute de mieux. */
const fancy = (c: Champion) => { const l = soloSkins(c).filter((s) => s.num > 0); return l.length ? l : c.skins; };
type Kind = 'ultime' | 'skin' | 'passif' | 'titre';
const KINDS: Variant<Kind>[] = [
  { key: 'ultime', name: L('Ultimes', 'Ultimates'), hint: L('Chaque portrait va avec l’icône de son ultime.', 'Each portrait goes with the icon of their ultimate.') },
  { key: 'skin', name: 'Skins', hint: L('Chaque portrait va avec un de ses skins.', 'Each portrait goes with one of their skins.') },
  { key: 'passif', name: L('Passifs', 'Passives'), hint: L('Chaque portrait va avec l’icône de son passif.', 'Each portrait goes with the icon of their passive.') },
  { key: 'titre', name: L('Titres', 'Titles'), hint: L('Chaque portrait va avec son titre.', 'Each portrait goes with their title.') },
];

/** Associer chaque portrait à une carte du même champion : ultime, skin, passif ou titre. */
export function MemoryMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('memory', { matched: [], misses: 0, done: false });
  const [big, setBig] = useState(false);
  const pairs = !daily && big ? 10 : 6;
  const wish = chosen('memory');
  // `run` change à chaque nouvelle partie : la surprise est tirée à ce moment-là.
  const kind = useMemo<Kind>(() => (daily ? dailyVariant('memory', KINDS) : (KINDS.find((k) => k.key === wish) ?? pick(KINDS)).key), [daily, run, wish]);
  const cards = useMemo(() => {
    const rng = daily ? dailyRng('memory') : Math.random;
    return shuffle(shuffle(CHAMPIONS, rng).slice(0, pairs).flatMap((c) => [{ id: c.id, ult: false, skin: 0 }, { id: c.id, ult: true, skin: pick(fancy(c), rng).num }]), rng);
  }, [daily, run, pairs, kind]);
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
      <VariantBar mode="memory" list={KINDS} daily={daily} now={kind} onChange={next} />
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
            <button key={`${run}-${i}`} onClick={() => flip(i)} className="perspective aspect-square" aria-label={open ? (c.ult && !ok ? { ultime: champ.abilities.R.name, passif: champ.abilities.P.name, titre: champ.title, skin: L('Un skin', 'A skin') }[kind] : champ.name) : L(`Carte ${i + 1}`, `Card ${i + 1}`)} data-testid="memory-card" data-pair={open ? c.id : undefined}>
              <motion.span className="relative block h-full w-full" style={{ transformStyle: 'preserve-3d' }} animate={{ rotateY: open ? 180 : 0 }} transition={{ duration: 0.35 }}>
                <span className="absolute inset-0 flex items-center justify-center border-2 border-gold-4 bg-void-3 hover:border-gold-2" style={{ backfaceVisibility: 'hidden' }}>
                  <span className="hx-diamond h-1/2 w-1/2 bg-gradient-to-b from-gold-2 to-gold-4 p-[3px]"><span className="hx-diamond block h-full w-full bg-void-teal" /></span>
                </span>
                <span className={`absolute inset-0 overflow-hidden border-2 bg-void ${ok ? 'border-ok' : 'border-magic'}`} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  {/* Le contenu n'existe dans la page qu'une fois la carte retournée. */}
                  {open && (c.ult && kind === 'titre' ? <span className="flex h-full w-full items-center justify-center p-1.5 text-center font-display text-sm font-bold leading-tight text-gold-1 sm:text-base">{champ.title}</span> : c.ult ? <img src={kind === 'skin' ? tileUrl(c.id, c.skin) : champ.abilities[kind === 'passif' ? 'P' : 'R'].icon} alt="" className="h-full w-full object-cover" draggable={false} /> : <ChampionImage id={c.id} eager className="h-full w-full" />)}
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
