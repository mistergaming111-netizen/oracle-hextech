import { AnimatePresence, motion } from 'framer-motion';
import { Ghost, Zap } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Confetti } from '../components/Confetti';
import { QuickCard } from '../components/QuickCard';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { sfx } from '../lib/audio';
import { finish, ghost, LAPS, PENALTY, posAt } from '../lib/ghost';
import { L, locale } from '../lib/i18n';
import { quick } from '../lib/quick';
import { formatDateFr } from '../lib/random';
import { useProfile } from '../lib/profile';
import { Avatar } from '../components/Avatar';

const secs = (ms: number) => (ms / 1000).toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export function GhostPage({ meta }: { meta: ModeMeta }) {
  const { profile } = useProfile();
  const [g, setG] = useState(ghost);
  const [phase, setPhase] = useState<'idle' | 'ready' | 'run' | 'end'>('idle');
  const [count, setCount] = useState(3);
  const [asked, setAsked] = useState(0);
  const [end, setEnd] = useState<ReturnType<typeof finish> | null>(null);
  const [now, setNow] = useState(0);
  const t0 = useRef(0);
  const extra = useRef(0);
  const marks = useRef<number[]>([]);
  const last = useRef('');
  const q = useMemo(() => { const x = quick(CHAMPIONS, Math.random, last.current); last.current = x.id; return x; }, [asked]);
  useEffect(() => {
    if (phase !== 'ready') return;
    sfx.tick();
    const t = window.setTimeout(() => (count > 1 ? setCount(count - 1) : ((t0.current = performance.now()), setPhase('run'), sfx.vent())), 700);
    return () => window.clearTimeout(t);
  }, [phase, count]);
  useEffect(() => {
    if (phase !== 'run') return;
    const t = window.setInterval(() => setNow(performance.now() - t0.current + extra.current), 60);
    return () => window.clearInterval(t);
  }, [phase]);
  const go = () => (sfx.click(), (marks.current = []), (extra.current = 0), setNow(0), setEnd(null), setG(ghost()), setAsked(asked + 1), setCount(3), setPhase('ready'));
  const answer = (ok: boolean) => {
    const t = performance.now() - t0.current + extra.current;
    if (ok) marks.current = [...marks.current, t];
    else extra.current += PENALTY;
    if (marks.current.length >= LAPS) {
      const r = finish(marks.current);
      setNow(t);
      setEnd(r);
      setPhase('end');
      (r.won ? sfx.victory : sfx.defeat)();
    } else setAsked(asked + 1);
  };
  const mine = marks.current.length;
  const theirs = phase === 'idle' ? 0 : posAt(g.marks, now);
  const total = g.marks[g.marks.length - 1];
  return (
    <section className="mx-auto max-w-4xl px-4 pb-24 pt-10">
      {end?.won && <Confetti fire />}
      <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{meta.name}</h1>
      <p className="mt-2 max-w-2xl text-base text-gold-1/80">{meta.description}</p>
      <div className="hx-panel mt-6 p-5" aria-label={L('Piste', 'Track')}>
        <div className="mb-4 flex justify-between text-base text-gold-1"><span>{phase === 'idle' || phase === 'ready' ? (g.at ? L(`Ton fantôme : ${secs(total)} s, le ${formatDateFr(g.at)}`, `Your ghost: ${secs(total)} s, on ${formatDateFr(g.at)}`) : L(`Fantôme de l’Oracle : ${secs(total)} s`, `The Oracle’s ghost: ${secs(total)} s`)) : phase === 'end' ? (end?.won ? L('Tu arrives en premier', 'You finish first') : L('Il arrive en premier', 'It finishes first')) : mine >= theirs ? L('Tu es devant', 'You are ahead') : L('Il est devant', 'It is ahead')}</span><span className="font-mono text-xl font-bold text-magic" data-testid="clock">{secs(now)} s</span></div>
        {[{ k: 'me', at: mine, el: <Avatar profile={profile} size={40} /> }, { k: 'ghost', at: theirs, el: <span className="flex h-10 w-10 items-center justify-center border-2 border-[#8effdc] bg-[#12443c]"><Ghost className="h-6 w-6 text-[#8effdc]" /></span> }].map(({ k, at, el }) => (
          <div key={k} className="relative mb-2 h-12"><div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 border border-gold-4 bg-void"><div className={`h-full ${k === 'me' ? 'bg-magic' : 'bg-[#8effdc]/35'}`} style={{ width: `${(at / LAPS) * 100}%`, transition: k === 'me' ? 'width .25s' : undefined }} /></div>{Array.from({ length: LAPS - 1 }, (_, i) => <span key={i} className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-gold-4" style={{ left: `${((i + 1) / LAPS) * 100}%` }} />)}<div className="absolute top-1/2 -translate-y-1/2" style={{ left: `calc((100% - 40px) * ${at / LAPS})`, transition: k === 'me' ? 'left .25s' : undefined }}>{el}</div></div>
        ))}
      </div>
      <div className="hx-panel mt-5 min-h-[340px] p-5 sm:p-6">
        {phase === 'idle' && <div className="py-10 text-center"><Zap className="mx-auto h-12 w-12 text-magic" /><p className="mx-auto mt-4 max-w-md text-base text-gold-1/85">{L(`${LAPS} bonnes réponses pour finir. Une erreur coûte deux secondes.`, `${LAPS} right answers to finish. A mistake costs two seconds.`)}</p><button className="hx-btn hx-btn-magic mt-6 !px-8 !py-4" onClick={go} data-testid="race">{L('Prendre le départ', 'Start the race')}</button></div>}
        {phase === 'ready' && <motion.p key={count} initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-20 text-center font-display text-8xl font-black text-gold-1">{count}</motion.p>}
        {phase === 'run' && <AnimatePresence mode="wait"><motion.div key={asked} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.12 }}><QuickCard q={q} onDone={answer} fast /></motion.div></AnimatePresence>}
        {phase === 'end' && end && <div className="py-8 text-center" data-testid="race-end" data-won={end.won}><h2 className="hx-title hx-gold-text text-3xl font-black">{end.won ? L('Nouveau record', 'New record') : L('Le fantôme gagne', 'The ghost wins')}</h2><p className="mt-3 text-lg text-gold-1">{secs(marks.current[LAPS - 1])} s, {end.won ? L(`soit ${secs(end.gap)} s de mieux.`, `${secs(end.gap)} s faster.`) : end.gap < 3000 ? L(`à seulement ${secs(end.gap)} s de lui !`, `only ${secs(end.gap)} s behind!`) : L(`${secs(end.gap)} s derrière lui.`, `${secs(end.gap)} s behind.`)}</p><p className="mt-1 text-base text-gold-2">+{end.essence} {L('essence', 'essence')}</p><button className="hx-btn hx-btn-magic mt-6" onClick={go} data-testid="race">{end.won ? L('Courir contre ce nouveau fantôme', 'Race this new ghost') : L('Revanche', 'Rematch')}</button></div>}
      </div>
    </section>
  );
}
