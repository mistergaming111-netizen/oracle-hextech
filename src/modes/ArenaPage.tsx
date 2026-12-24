import { motion } from 'framer-motion';
import { FastForward, Megaphone, Star, Swords, Wand2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Confetti } from '../components/Confetti';
import { Modal } from '../components/Modal';
import { CHAMPION_BY_ID } from '../data/champions';
import type { ModeMeta, Route } from '../data/modes';
import type { Position } from '../data/types';
import { sfx } from '../lib/audio';
import { autoTeam, balanced, bonds, cheer, powerOf, prize, rival, rivalPower, roleOf, setTeam, stage, starOf, start, step, team, teamPower, winStage, type Battle, type Fighter, type Fx } from '../lib/arena';
import { cards, rarityOf } from '../lib/cards';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { useStore } from '../lib/store';

const JOB: Record<Position, string> = {
  Top: L('Encaisse et se protège d’un bouclier', 'Soaks damage and raises a shield'), Jungle: L('Bondit sur l’ennemi le plus faible', 'Leaps on the weakest foe'), Mid: L('Frappe toute l’équipe adverse', 'Hits the whole enemy team'),
  ADC: L('Tire vite, avec des coups critiques', 'Shoots fast, with critical hits'), Support: L('Soigne toute l’équipe', 'Heals the whole team'),
};
const RIM = ['#7d96ad', '#a86bff', '#ffcf4d'];
function Bust({ id, star, size = 'h-20 w-20' }: { id: string; star: number; size?: string }) {
  return <span className={`relative block ${size}`}><span className="hx-hex block h-full w-full p-[3px]" style={{ background: RIM[rarityOf(id)] }}><ChampionImage id={id} eager className="hx-hex h-full w-full" /></span><span className="absolute inset-x-0 -bottom-1 flex justify-center">{Array.from({ length: star }, (_, i) => <Star key={i} className="h-3.5 w-3.5 fill-[#ffd75e] text-[#5b3c00]" />)}</span></span>;
}
export function ArenaPage({ meta, go }: { meta: ModeMeta; go: (r: Route) => void }) {
  useStore();
  const n = stage();
  const foe = rival(n);
  const mine = team();
  const [pick, setPick] = useState(false);
  // Numéro du combat figé au lancement : l'étage avance dès la victoire, pendant que l'écran de fin est affiché.
  const [fight, setFight] = useState<{ k: number; n: number } | null>(null);
  const own = Object.keys(cards()).sort((a, b) => powerOf(b) - powerOf(a));
  const links = bonds(mine);
  const p = prize(n);
  const power = teamPower(mine);
  const theirs = rivalPower(foe);
  const toggle = (id: string) => { sfx.click(); if (mine.includes(id)) setTeam(mine.filter((x) => x !== id)); else if (mine.length < 5) setTeam([...mine, id]); };
  if (fight) return <Fight key={fight.k} ids={mine} n={fight.n} onExit={() => setFight(null)} />;
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-10">
      <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{meta.name}</h1>
      <p className="mt-2 max-w-2xl text-base text-gold-1/80">{meta.description}</p>
      <div className="mt-7 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hx-panel p-5">
          <div className="flex items-baseline justify-between"><h2 className="font-display text-2xl font-bold text-gold-1">{L('Ton équipe', 'Your team')}</h2><span className="font-mono text-xl font-bold text-magic" data-testid="my-power">{power}</span></div>
          <div className="mt-4 grid grid-cols-5 items-start gap-2">{Array.from({ length: 5 }, (_, i) => { const id = mine[i]; return <button key={i} onClick={() => (sfx.click(), setPick(true))} className="text-center" data-testid="slot">{id ? <><Bust id={id} star={starOf(id)} size="mx-auto aspect-square w-full max-w-[84px]" /><b className="mt-2 block truncate text-sm text-gold-1">{CHAMPION_BY_ID[id].name}</b><span className="text-xs text-gold-2">{tv(roleOf(id))}</span></> : <span className="hx-hex mx-auto flex aspect-square w-full max-w-[84px] items-center justify-center bg-gold-5 text-3xl text-gold-2">+</span>}</button>; })}</div>
          <ul className="mt-4 min-h-[56px] space-y-1 text-base text-gold-1/85">{links.map((b) => <li key={b.region}><b className="text-gold-2">{tv(b.region)} ×{b.n}</b> {L(`+${(b.n - 1) * 7} % pour ces champions`, `+${(b.n - 1) * 7}% for these champions`)}</li>)}{balanced(mine) && <li><b className="text-gold-2">{L('Les cinq postes', 'All five roles')}</b> {L('+8 % pour tous', '+8% for everyone')}</li>}{!links.length && !balanced(mine) && <li className="text-gold-1/65">{L('Réunis une région ou les cinq postes pour gagner des bonus.', 'Match a region or fill all five roles for bonuses.')}</li>}</ul>
          <div className="mt-3 flex flex-wrap gap-2"><button className="hx-btn-ghost !text-sm" onClick={() => (sfx.click(), setPick(true))} data-testid="edit-team">{L('Changer l’équipe', 'Change team')}</button><button className="hx-btn-ghost !text-sm" disabled={!own.length} onClick={() => (sfx.collect(), setTeam(autoTeam()))} data-testid="auto-team"><Wand2 className="h-4 w-4" /> {L('Meilleure équipe', 'Best team')}</button></div>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <p className="font-display text-xl font-bold text-gold-2">{foe.boss ? L('Combat de seigneur', 'Lord battle') : L('Combat', 'Battle')} {n}</p>
          <Swords className="h-14 w-14 text-gold-3" />
          <button className="hx-btn hx-btn-magic !px-8 !py-4 !text-base" disabled={!mine.length} onClick={() => (sfx.smite(), setFight({ k: Date.now(), n }))} data-testid="fight">{L('Combattre', 'Fight')}</button>
          <p className="max-w-[210px] text-base text-gold-1/85">{L('À gagner :', 'To win:')} {p.essence} {L('essence', 'essence')}{p.pack && L(', un paquet', ', a pack')}{p.chest && L(', un coffre', ', a chest')}</p>
        </div>
        <div className={`hx-panel p-5 ${foe.boss ? '!border-[#ff6a5a]' : ''}`}>
          <div className="flex items-baseline justify-between"><h2 className="font-display text-2xl font-bold text-gold-1">{foe.boss ? CHAMPION_BY_ID[foe.ids[0]].name : L('En face', 'Opponents')}</h2><span className={`font-mono text-xl font-bold ${theirs > power ? 'text-[#ff8a7a]' : 'text-gold-2'}`}>{theirs}</span></div>
          <div className="mt-4 grid grid-cols-5 gap-2">{foe.ids.map((id) => <div key={id} className="text-center"><Bust id={id} star={foe.stars} size="mx-auto aspect-square w-full max-w-[84px]" /><b className="mt-2 block truncate text-sm text-gold-1">{CHAMPION_BY_ID[id].name}</b><span className="text-xs text-gold-2">{tv(roleOf(id))}</span></div>)}</div>
          <p className="mt-4 text-base text-gold-1/80">{!mine.length ? L('Il te faut au moins une carte pour entrer.', 'You need at least one card to enter.') : theirs > power * 1.15 ? L('Ils sont plus forts. Fusionne des cartes ou change de région.', 'They are stronger. Merge cards or switch regions.') : theirs > power * 0.9 ? L('Le combat s’annonce serré.', 'This one will be close.') : L('Tu pars favori.', 'You are the favourite.')}</p>
        </div>
      </div>
      <h2 className="mt-10 font-display text-xl font-bold text-gold-1">{L('Ce que fait chaque poste', 'What each role does')}</h2>
      <dl className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-base sm:grid-cols-2 lg:grid-cols-3">{(Object.keys(JOB) as Position[]).map((r) => <div key={r}><dt className="inline font-bold text-gold-2">{tv(r)} : </dt><dd className="inline text-gold-1/85">{JOB[r]}</dd></div>)}</dl>
      <Modal open={pick} onClose={() => setPick(false)} title={`${L('Ton équipe', 'Your team')} ${mine.length}/5`} wide>
        <div className="p-5">
          {!own.length && <div className="py-6 text-center"><p className="text-base text-gold-1/85">{L('Tu n’as pas encore de carte. Ton premier paquet est offert.', 'You have no cards yet. Your first pack is free.')}</p><button className="hx-btn hx-btn-magic mt-4" onClick={() => go('cartes')}>{L('Ouvrir un paquet', 'Open a pack')}</button></div>}
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">{own.map((id) => { const i = mine.includes(id); return <button key={id} aria-pressed={i} onClick={() => toggle(id)} disabled={!i && mine.length >= 5} className={`relative border p-2 text-center disabled:opacity-40 ${i ? 'border-magic bg-magic-deep/30' : 'border-gold-5 hover:border-gold-3'}`} data-testid="bench"><Bust id={id} star={starOf(id)} size="mx-auto aspect-square w-full" /><b className="mt-2 block truncate text-sm text-gold-1">{CHAMPION_BY_ID[id].name}</b><span className="block text-xs text-gold-2">{tv(roleOf(id))}</span>{i && <X className="absolute right-1 top-1 h-4 w-4 text-gold-1" />}</button>; })}</div>
        </div>
      </Modal>
    </section>
  );
}

/** Positions à l'écran, en pourcentage : la ligne avant au centre, les tireurs derrière. */
const SPOT = [[37, 30], [37, 68], [22, 49], [11, 24], [11, 74]];
const place = (f: Fighter) => { const [x, y] = SPOT[f.slot] ?? [30, 50]; return { x: f.side ? 100 - x : x, y }; };
interface Pop extends Fx { k: number }
function Fight({ ids, n, onExit }: { ids: string[]; n: number; onExit: () => void }) {
  const foe = useRef(rival(n));
  const b = useRef<Battle>(start(ids, foe.current));
  const [, draw] = useState(0);
  const [fx, setFx] = useState<Pop[]>([]);
  const [fast, setFast] = useState(false);
  const [won, setWon] = useState<ReturnType<typeof winStage> | null>(null);
  const serial = useRef(0);
  const speed = useRef(1);
  speed.current = fast ? 2.4 : 1;
  const push = (list: Fx[]) => {
    if (!list.length) return;
    const now = performance.now();
    const pops = list.map((x) => ({ ...x, k: ++serial.current, t: now }));
    setFx((old) => [...old.filter((x) => now - x.t < 850), ...pops].slice(-28));
    if (list.some((x) => x.kind === 'skill')) sfx.smite();
    else if (list.some((x) => x.kind === 'crit')) sfx.tile('exact');
    else if (list.some((x) => x.kind === 'hit')) sfx.tick();
  };
  useEffect(() => {
    // setInterval plutôt que l'image suivante : le combat continue si l'onglet passe en arrière-plan.
    const t = window.setInterval(() => {
      push(step(b.current, 0.05 * speed.current));
      draw((x) => x + 1);
      if (b.current.over === null) return;
      window.clearInterval(t);
      if (b.current.over === 0) (setWon(winStage(n)), sfx.victory());
      else sfx.defeat();
    }, 50);
    return () => window.clearInterval(t);
  }, [n]);
  const over = b.current.over;
  const hit = new Set(fx.filter((x) => performance.now() - x.t < 160 && x.kind !== 'heal').map((x) => x.to));
  const act = new Set(fx.filter((x) => performance.now() - x.t < 160).map((x) => x.from));
  const at = (k: number) => place(b.current.team.find((f) => f.key === k)!);
  return (
    <section className="mx-auto max-w-6xl px-3 pb-16 pt-6">
      {won && <Confetti fire />}
      <div className="hx-panel relative overflow-hidden" data-testid="battle" data-over={over ?? ''}>
        <div className="relative h-[62vh] min-h-[440px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><defs><radialGradient id="ar-f" cx="50%" cy="60%" r="70%"><stop offset="0" stopColor="#1d5a68" /><stop offset="1" stopColor="#061220" /></radialGradient></defs><rect width="100" height="100" fill="url(#ar-f)" /><path d="M0 100 34 0h32l34 100z" fill="#0c2c3c" opacity=".7" /><path d="M50 0v100" stroke="rgb(var(--gold-3))" strokeWidth=".25" strokeDasharray="1.500 1.500" />{[14, 24, 34].map((r) => <ellipse key={r} cx="50" cy="50" rx={r} ry={r * 1.25} fill="none" stroke="rgb(var(--gold-3))" strokeWidth=".18" opacity=".45" />)}</svg>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>{fx.filter((x) => performance.now() - x.t < 190 && x.from !== x.to).map((x) => { const p = at(x.from), q = at(x.to); return <line key={x.k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={x.kind === 'heal' ? '#6ee7a8' : x.kind === 'skill' ? '#ffd75e' : '#8ff5ff'} strokeWidth={x.kind === 'skill' ? 5 : 2.4} vectorEffect="non-scaling-stroke" strokeLinecap="round" opacity=".85" />; })}</svg>
          {b.current.team.map((f) => {
            const { x, y } = place(f);
            const dead = f.hp <= 0;
            const push2 = act.has(f.key) && !dead ? (f.side ? -10 : 10) : 0;
            return (
              <div key={f.key} className="absolute w-[17%] max-w-[104px]" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
                <div style={{ transform: `translateX(${push2}px)`, transition: 'transform .12s, opacity .4s, filter .4s', opacity: dead ? 0.25 : 1, filter: dead ? 'grayscale(1)' : hit.has(f.key) ? 'brightness(1.7)' : undefined }}>
                  <div className="mb-1 h-2.5 border border-void bg-[#2a0d12]"><div className="relative h-full" style={{ width: `${(f.hp / f.max) * 100}%`, background: f.side ? '#ff5a5a' : '#3ddc84', transition: 'width .15s' }} />{f.shield > 0 && <div className="-mt-1 h-1 bg-white" style={{ width: `${Math.min(100, (f.shield / f.max) * 100)}%` }} />}</div>
                  <div className="mb-1 h-1.5 bg-void"><div className="h-full bg-[#5aa9ff]" style={{ width: `${f.energy}%` }} /></div>
                  <Bust id={f.id} star={f.star} size="aspect-square w-full" />
                </div>
              </div>
            );
          })}
          {fx.map((x) => { const { x: px, y } = at(x.to); return <motion.span key={x.k} initial={{ opacity: 1, y: 0, scale: x.kind === 'crit' || x.kind === 'skill' ? 1.35 : 1 }} animate={{ opacity: 0, y: -46 }} transition={{ duration: 0.8 }} className={`pointer-events-none absolute z-10 font-mono text-lg font-bold ${x.kind === 'heal' ? 'text-[#7dffb4]' : x.kind === 'shield' ? 'text-white' : x.kind === 'hit' ? 'text-[#ffe3df]' : 'text-[#ffd75e]'}`} style={{ left: `calc(${px}% + ${((x.k * 17) % 40) - 20}px)`, top: `calc(${y}% - 50px)`, textShadow: '0 2px 0 #000, 0 0 6px #000' }}>{x.kind === 'heal' ? '+' : ''}{x.n}</motion.span>; })}
          {over !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="absolute inset-0 z-20 flex items-center justify-center bg-void/75 p-4">
              <div className="hx-panel max-w-md p-7 text-center" data-testid="battle-end">
                <h2 className="hx-title hx-gold-text text-4xl font-black">{won ? L('Victoire', 'Victory') : L('Défaite', 'Defeat')}</h2>
                <p className="mt-3 text-base text-gold-1/90">{won ? `+${won.essence} ${L('essence', 'essence')}${won.pack ? L(', un paquet de cartes', ', a card pack') : ''}${won.chest ? L(', un coffre', ', a chest') : ''}.` : (() => { const left = b.current.team.filter((f) => f.side === 1 && f.hp > 0); const pct = Math.round((left.reduce((s, f) => s + f.hp, 0) / b.current.team.filter((f) => f.side === 1).reduce((s, f) => s + f.max, 0)) * 100); return pct < 20 ? L(`Il ne leur restait que ${pct} % de vie. C’était à rien !`, `They had only ${pct}% health left. So close!`) : L(`Il leur restait ${pct} % de vie. Gagne des étoiles en fusionnant tes cartes.`, `They had ${pct}% health left. Earn stars by merging cards.`); })()}</p>
                <button className="hx-btn hx-btn-magic mt-6" onClick={onExit} data-testid="battle-exit">{won ? L('Adversaire suivant', 'Next opponent') : L('Retour au vestiaire', 'Back to the locker room')}</button>
              </div>
            </motion.div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-4 p-3">
          <button className="hx-btn !py-2.5" disabled={!b.current.cheer || over !== null} onClick={() => (push(cheer(b.current)), sfx.collect())} data-testid="cheer"><Megaphone className="h-4 w-4 text-magic" /> {b.current.cheer ? L('Encourager : +15 % de vie', 'Cheer: +15% health') : L('Encouragement utilisé', 'Cheer used')}</button>
          <button className={`hx-btn-ghost !text-sm ${fast ? '!border-magic !text-gold-1' : ''}`} aria-pressed={fast} onClick={() => setFast(!fast)} data-testid="fast"><FastForward className="h-4 w-4" /> {L('Accélérer', 'Speed up')}</button>
        </div>
      </div>
    </section>
  );
}
