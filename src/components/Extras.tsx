import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Flame, Gift } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Route } from '../data/modes';
import { useStats } from '../hooks/useStats';
import { sfx } from '../lib/audio';
import { goals } from '../lib/goals';
import { L } from '../lib/i18n';
import { flame, flameToday } from '../lib/live';
import { decorOn, GIFTS, season, seasonDays, seasonReady, seasonState, takeSeason, type SeasonId } from '../lib/season';
import { set, useStore } from '../lib/store';
import { SLICES, spin, spinsLeft } from '../lib/wheel';
import { Modal } from './Modal';
import { Corners } from './Deco';

/** Accueil : objectifs presque atteints, roue du jour et événement de saison. */
export function Extras({ go }: { go: (r: Route) => void }) {
  useStats();
  useStore();
  const [wheel, setWheel] = useState(false);
  const list = goals().slice(0, 4);
  const spins = spinsLeft();
  const f = flame();
  const s = season();
  return (
    <>
      <div className={`grid grid-cols-1 gap-4 ${s ? 'lg:grid-cols-[1.25fr_1fr_1.25fr]' : 'md:grid-cols-[1.5fr_1fr]'}`}>
        <div className="hx-panel relative p-5" data-testid="goals">
          <Corners size={18} />
          <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-bold text-gold-1">{L('Presque là', 'Almost there')}</h2><span className="flex items-center gap-1.5 text-base text-gold-1" title={flameToday() ? L('Aujourd’hui est compté', 'Today counts') : L('Joue une partie pour la nourrir', 'Play a game to feed it')} data-testid="flame"><Flame className={`h-6 w-6 ${f ? 'fill-[#ff8a3d] text-[#ffb27a]' : 'text-gold-4'} ${f && !flameToday() ? 'animate-pulse' : ''}`} />{L(`${f} ${f > 1 ? 'jours' : 'jour'}`, `${f} ${f === 1 ? 'day' : 'days'}`)}</span></div>
          <ul className="mt-4 space-y-3">{list.map((g) => <li key={g.text}><button onClick={() => (sfx.click(), go(g.to))} className="group flex w-full items-center gap-3 text-left"><span className="flex-1"><span className="block text-base leading-snug text-gold-1 group-hover:text-white">{g.text}</span><span className="mt-1.5 block h-2 bg-gold-5"><motion.span className="block h-full bg-gradient-to-r from-gold-3 to-magic" initial={{ width: 0 }} animate={{ width: `${g.ratio * 100}%` }} transition={{ duration: 0.8 }} /></span></span><ArrowRight className="h-5 w-5 shrink-0 text-gold-3 group-hover:text-magic" /></button></li>)}</ul>
        </div>
        <button className="hx-panel group relative flex flex-col items-center justify-center p-5 text-center transition hover:border-gold-2" onClick={() => (sfx.click(), setWheel(true))} data-testid="wheel-open">
          <Corners size={18} />
          <WheelArt className="h-36 w-36 transition-transform duration-700 group-hover:rotate-45" bare />
          <b className="mt-3 font-display text-xl text-gold-1">{L('Roue du jour', 'Daily wheel')}</b>
          <span className={`mt-1 text-base ${spins ? 'font-bold text-magic' : 'text-gold-1/70'}`}>{spins ? L(spins > 1 ? `${spins} tours gratuits` : 'Un tour gratuit', spins > 1 ? `${spins} free spins` : 'One free spin') : L('Reviens demain', 'Come back tomorrow')}</span>
        </button>
        {s && <SeasonPanel />}
      </div>
      <Modal open={wheel} onClose={() => setWheel(false)} title={L('Roue du jour', 'Daily wheel')}><Wheel /></Modal>
    </>
  );
}
const N = SLICES.length;
const FILL = ['#0f3a4c', '#7a5a1c', '#12283f', '#1d6f6a', '#c9952c', '#12283f', '#7a5a1c', '#0f3a4c'];
function WheelArt({ className = '', bare }: { className?: string; bare?: boolean }) {
  const pt = (a: number, r: number) => `${100 + Math.sin(a) * r} ${100 - Math.cos(a) * r}`;
  const A = (Math.PI * 2) / N;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="98" fill="rgb(var(--gold-4))" /><circle cx="100" cy="100" r="98" fill="none" stroke="rgb(var(--gold-1))" strokeWidth="1.500" />
      {SLICES.map((s, i) => <g key={i}><path d={`M100 100L${pt((i - 0.5) * A, 88)}A88 88 0 0 1 ${pt((i + 0.5) * A, 88)}z`} fill={FILL[i]} stroke="rgb(var(--gold-3))" strokeWidth="1.500" />{!bare && <text transform={`rotate(${(i * 360) / N} 100 100)`} x="100" y="34" textAnchor="middle" fontSize="12.500" fontWeight="800" fill="#fff6dd" className="font-sans">{s.short}</text>}</g>)}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={100 + Math.sin((i * Math.PI) / 8) * 93} cy={100 - Math.cos((i * Math.PI) / 8) * 93} r="2.200" fill="#fff3c4" />)}
      <path d="M100 78 118 100 100 122 82 100z" fill="rgb(var(--magic))" stroke="rgb(var(--gold-1))" strokeWidth="2.500" /><path d="M100 78 118 100H100z" fill="#fff" opacity=".4" />
    </svg>
  );
}
function Wheel() {
  useStore();
  const [turn, setTurn] = useState(0);
  const [won, setWon] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const left = spinsLeft();
  useEffect(() => {
    if (!busy) return;
    let gap = 60;
    let t = 0;
    const click = () => { sfx.tick(); gap *= 1.11; if (gap < 560) t = window.setTimeout(click, gap); };
    click();
    return () => window.clearTimeout(t);
  }, [busy]);
  const go = () => {
    const i = spin();
    if (i === null) return;
    // Le lot est acquis dès le lancer, même si la fenêtre est fermée avant l'arrêt.
    SLICES[i].give();
    setWon(null);
    setBusy(true);
    const stop = -(i * 360) / N + (Math.random() - 0.5) * (300 / N);
    setTurn((x) => Math.floor(x / 360) * 360 + 360 * 6 + stop);
    window.setTimeout(() => (setBusy(false), setWon(i), (SLICES[i].w <= 6 ? sfx.victory : sfx.collect)()), 4300);
  };
  const sum = SLICES.reduce((n, s) => n + s.w, 0);
  return (
    <div className="p-6 text-center">
      <div className="relative mx-auto h-72 w-72">
        <motion.div animate={{ rotate: turn }} transition={{ duration: 4.2, ease: [0.12, 0.72, 0.12, 1] }} className="h-full w-full"><WheelArt className="h-full w-full" /></motion.div>
        <svg viewBox="0 0 40 46" className="absolute -top-3 left-1/2 h-12 w-10 -translate-x-1/2" aria-hidden><path d="M4 4h32L20 42z" fill="#ff5a4a" stroke="#fff3c4" strokeWidth="3" strokeLinejoin="round" /></svg>
      </div>
      <p className="mt-5 min-h-[56px] text-lg text-gold-1" aria-live="polite" data-testid="wheel-won">{won !== null ? <>{L('Tu gagnes :', 'You win:')} <b className="block font-display text-2xl text-magic">{SLICES[won].name}</b></> : busy ? L('Elle tourne…', 'Spinning…') : left ? L('Un tour gratuit chaque jour.', 'One free spin every day.') : L('Plus de tour pour aujourd’hui. Reviens demain.', 'No spins left today. Come back tomorrow.')}</p>
      <button className="hx-btn hx-btn-magic mt-3 !px-10" disabled={!left || busy} onClick={go} data-testid="spin">{L('Lancer la roue', 'Spin the wheel')}</button>
      <details className="mt-5 text-left text-base text-gold-1/80"><summary className="cursor-pointer text-center">{L('Chances de chaque lot', 'Odds of each prize')}</summary><ul className="mx-auto mt-2 max-w-xs">{SLICES.map((s, i) => <li key={i} className="flex justify-between gap-4"><span>{s.name}</span><span className="font-mono">{Math.round((s.w / sum) * 100)} %</span></li>)}</ul></details>
    </div>
  );
}
const HUE: Record<SeasonId, [string, string]> = { winter: ['#123a63', '#e9f6ff'], spring: ['#5b2748', '#ffd7ea'], summer: ['#0d4f63', '#ffe6a3'], fright: ['#3a1d4d', '#ffb45e'] };
/** Jeton de l'événement, dessiné. */
export function Token({ id, className = '' }: { id: SeasonId; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden stroke="#0b1524" strokeWidth="2" strokeLinejoin="round">
      {id === 'winter' && <><path d="M24 5l5 9 10-1-2 10 8 6-9 5-1 10-10-3-8 4-3-10-9-5 6-8-1-10 10 1z" fill="#d38a45" /><path d="M17 20l3 3M28 18l4 2M18 31l5-2M30 29l-1 4" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></>}
      {id === 'spring' && <>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a} 24 24)`} d="M24 23q-9-8-4-16l4 3 4-3q5 8-4 16z" fill="#ff9ccb" />)}<circle cx="24" cy="24" r="4" fill="#ffe27a" /></>}
      {id === 'summer' && <><path d="M24 42 6 22Q8 6 24 6t18 16z" fill="#ffc79a" /><path d="M24 42V7M24 42 14 9M24 42 34 9M24 42 7 18M24 42 41 18" stroke="#b7643c" /></>}
      {id === 'fright' && <><path d="M24 14q-18-6-19 10 1 18 19 18t19-18q-1-16-19-10z" fill="#ff8a2b" /><path d="M24 14q-2-6 4-9" fill="none" stroke="#3b6b2a" strokeWidth="4" /><path d="M13 25l6-5 1 6zM35 25l-6-5-1 6zM13 32q11 8 22 0l-4 5-4-3-3 4-4-4-3 3z" fill="#2a0f00" stroke="none" /></>}
    </svg>
  );
}
function SeasonPanel() {
  const s = season()!;
  const x = seasonState(s);
  const next = GIFTS[x.taken];
  const ready = seasonReady();
  const [bg, fg] = HUE[s.id];
  const [got, setGot] = useState<string | null>(null);
  const on = decorOn();
  return (
    <div className="relative overflow-hidden border-2 p-5" style={{ background: `linear-gradient(160deg, ${bg}, #061220)`, borderColor: fg, color: fg }} data-testid="season">
      <div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-xl font-bold">{s.name}</h2><p className="mt-1 text-base text-white/85">{s.text}</p></div><button className="shrink-0 p-1.5 opacity-80 hover:opacity-100" onClick={() => set('decor', !on)} aria-label={on ? L('Cacher le décor', 'Hide the decorations') : L('Afficher le décor', 'Show the decorations')} title={on ? L('Cacher le décor', 'Hide the decorations') : L('Afficher le décor', 'Show the decorations')} data-testid="decor">{on ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}</button></div>
      <div className="mt-3 flex items-center gap-3"><Token id={s.id} className="h-12 w-12" /><div className="flex-1"><b className="font-mono text-2xl text-white" data-testid="tokens">{x.n}</b> <span className="text-base text-white/85">{x.n > 1 ? s.tokens : s.token}</span><div className="mt-1 h-2.5 bg-black/40"><div className="h-full" style={{ width: `${next ? Math.min(100, (x.n / next.at) * 100) : 100}%`, background: fg }} /></div></div></div>
      <ol className="mt-3 flex justify-between gap-1">{GIFTS.map((g, i) => <li key={g.at} title={g.name} className="flex flex-1 flex-col items-center gap-0.5"><span className="flex h-8 w-8 items-center justify-center border-2" style={{ borderColor: fg, background: i < x.taken ? fg : 'transparent' }}><Gift className="h-4 w-4" style={{ color: i < x.taken ? bg : fg }} /></span><span className="font-mono text-sm">{g.at}</span></li>)}</ol>
      {ready > 0 ? <button className="mt-3 w-full border-2 px-4 py-2.5 text-base font-bold" style={{ background: fg, color: bg, borderColor: fg }} onClick={() => { const g = takeSeason(); if (g) (setGot(g), sfx.collect()); }} data-testid="season-take">{L('Ouvrir le cadeau', 'Open the gift')}</button> : <p className="mt-3 text-base text-white/85">{got ? <b className="text-white">{L('Reçu :', 'Received:')} {got}.</b> : next ? <>{L('Prochain cadeau :', 'Next gift:')} <b className="text-white">{next.name}</b>.</> : L('Tous les cadeaux sont à toi.', 'Every gift is yours.')} {L(`Encore ${seasonDays(s)} ${seasonDays(s) > 1 ? 'jours' : 'jour'}.`, `${seasonDays(s)} ${seasonDays(s) > 1 ? 'days' : 'day'} left.`)}</p>}
    </div>
  );
}
/** Décor de saison qui tombe ou flotte, coupé si les animations sont réduites. */
export function SeasonDecor() {
  useStore();
  const s = season();
  const bits = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ x: (i * 37.7) % 100, d: 9 + ((i * 53) % 90) / 10, w: -((i * 71) % 180) / 10, k: 0.5 + ((i * 29) % 60) / 60 })), []);
  if (!s || !decorOn()) return null;
  return (
    <div className="hx-decor pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden data-testid="season-decor">
      {bits.map((b, i) => <span key={i} className={s.id === 'summer' ? 'hx-rise' : 'hx-fall'} style={{ left: `${b.x}%`, animationDuration: `${b.d}s`, animationDelay: `${b.w}s`, width: 18 * b.k, height: 18 * b.k }}>{s.id === 'winter' ? <svg viewBox="0 0 20 20"><path d="M10 1v18M2.200 5.500l15.600 9M17.800 5.500l-15.600 9M7 3l3 3 3-3M7 17l3-3 3 3" stroke="#dff2ff" strokeWidth="1.600" fill="none" strokeLinecap="round" /></svg> : s.id === 'spring' ? <svg viewBox="0 0 20 20"><path d="M10 19Q-1 9 7 1l3 3 3-3q8 8-3 18z" fill="#ff9ccb" /></svg> : s.id === 'summer' ? <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="#b8f3ff" strokeWidth="1.500" /><path d="M6 8q1-3 4-3" stroke="#fff" fill="none" strokeWidth="1.500" /></svg> : <svg viewBox="0 0 20 20"><path d="M10 7l2-2 1 3q4-3 7-1-3 1-3 5-2-2-4-1-1 2-3 4-2-2-3-4-2-1-4 1Q3 8 0 7q3-2 7 1l1-3z" fill="#b48bff" /></svg>}</span>)}
    </div>
  );
}
