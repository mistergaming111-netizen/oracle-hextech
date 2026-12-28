import { AnimatePresence, motion } from 'framer-motion';
import { Flag, Heart, Lock, Shield, Swords, Users } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Corners, Ornament } from '../components/Deco';
import { Modal } from '../components/Modal';
import { QuickCard } from '../components/QuickCard';
import { RuneMap, type LandState } from '../components/RuneMap';
import { CHAMPION_BY_ID, CHAMPIONS } from '../data/champions';
import { REGION_BLURB } from '../data/regions';
import type { Champion, Region } from '../data/types';
import { sfx } from '../lib/audio';
import { ALL_LANDS, freed, isFree, lands, liberate, LORD, near, passStage, people, reachable, STAGES, stepOf, type Land } from '../lib/conquest';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { formatDateFr } from '../lib/random';
import { freshQuick } from '../lib/quick';
import { useStore } from '../lib/store';
import { ChampionSheet } from './Codex';

export function MapPage() {
  useStore();
  const [tab, setTab] = useState<'war' | 'atlas'>('war');
  const [sel, setSel] = useState<Region | null>(() => ALL_LANDS.find((r) => reachable(r) && stepOf(r) > 0) ?? null);
  const [siege, setSiege] = useState<Land | null>(null);
  const [sheet, setSheet] = useState<Champion | null>(null);
  const [shown, setShown] = useState<Champion | null>(null);
  const n = freed();
  const state = (r: Land): LandState => (tab === 'atlas' ? 'open' : isFree(r) ? 'free' : reachable(r) ? 'gate' : 'fog');
  const choose = (r: Region) => (sfx.click(), setSel(r));
  const champs = sel ? CHAMPIONS.filter((c) => c.regions.includes(sel)) : [];
  const land = sel && sel !== 'Runeterra' ? sel : null;
  const hidden = tab === 'war' && land && !isFree(land) && !reachable(land);

  return (
    <section className="relative mx-auto max-w-[1400px] px-4 pb-24 pt-10">
      <header className="text-center">
        <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{L('Carte de Runeterra', 'Map of Runeterra')}</h1>
        <p className="mt-3 text-base text-gold-1/80">{tab === 'atlas' ? L('Choisis une région pour lire son histoire et voir ses champions.', 'Pick a region to read its story and see its champions.') : n === 0 ? L('Choisis la région où tout commence, puis libère ses voisines.', 'Choose the region where it all begins, then free its neighbours.') : n === ALL_LANDS.length ? L('Les 13 régions sont libres. Runeterra te doit une fière chandelle.', 'All 13 regions are free. Runeterra owes you one.') : L(`${n} ${n > 1 ? 'régions libres' : 'région libre'} sur 13. Les contours en pointillés t’attendent.`, `${n} of 13 regions free. Dashed outlines are waiting for you.`)}</p>
        <div className="mx-auto mt-5 inline-flex border border-gold-4" role="tablist">
          {([['war', L('Conquête', 'Conquest')], ['atlas', 'Atlas']] as const).map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => (sfx.click(), setTab(k))} className={`px-6 py-2.5 text-base font-bold ${tab === k ? 'bg-gold-3 text-void' : 'text-gold-2 hover:text-gold-1'}`} data-testid={`map-tab-${k}`}>{t}</button>)}
        </div>
        <Ornament className="my-5" />
      </header>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.75fr_1fr]">
        <div>
          <div className="relative shadow-gold" data-testid="map"><RuneMap sel={land} onPick={choose} state={state} /></div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            {tab === 'war' ? <Legend /> : <span />}
            <button onClick={() => choose('Runeterra')} className={`hx-btn-ghost ${sel === 'Runeterra' ? '!border-magic !text-gold-1' : ''}`}>{L('Champions sans région', 'Champions with no region')}</button>
          </div>
        </div>
        <div className="hx-panel relative overflow-hidden p-5" data-testid="map-panel">
          <Corners size={18} />
          {!sel && <Intro n={n} />}
          {sel && hidden && <div className="py-8 text-center"><Lock className="mx-auto h-10 w-10 text-gold-3" /><h2 className="hx-title mt-3 text-2xl font-black">{tv(sel)}</h2><p className="mt-3 text-base text-gold-1/80">{L('La brume bloque le passage. Libère d’abord une région voisine :', 'Mist blocks the way. Free a neighbouring region first:')}</p><p className="mt-2 text-base font-semibold text-gold-1">{near(land).map(tv).join(', ')}</p></div>}
          {sel && !hidden && (
            <div key={sel}>
              {champs[0] && <div className="absolute inset-x-0 top-0 h-44 opacity-50"><ChampionImage id={land ? LORD[land].id : champs[0].id} variant="splash" className="h-full w-full" /><div className="absolute inset-0 bg-gradient-to-b from-transparent to-void-3" /></div>}
              <div className="relative pt-24">
                <h2 className="hx-title hx-gold-text text-3xl font-black">{tv(sel)}</h2>
                <p className="mt-2 text-base text-gold-1/85">{REGION_BLURB[sel]}.</p>
                {land && tab === 'war' && <Front r={land} onSiege={() => (sfx.forge(), setSiege(land))} />}
                <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-gold-2"><Users className="h-4 w-4 text-magic" /> {champs.length} champions</p>
                <div className="mt-3 grid max-h-[300px] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-5">
                  {champs.map((c) => (
                    <button key={c.id} onClick={() => (sfx.click(), setSheet(c), setShown(c))} className="group text-center" title={c.name}>
                      <ChampionImage id={c.id} alt={c.name} className="aspect-square w-full border border-gold-4 transition group-hover:border-magic" />
                      <span className="mt-1 block truncate text-xs font-semibold text-gold-2 group-hover:text-gold-1">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Modal open={!!sheet} onClose={() => setSheet(null)} wide>{shown && <ChampionSheet key={shown.id} c={shown} />}</Modal>
      <Modal open={!!siege} onClose={() => setSiege(null)} title={siege ? tv(siege) : ''} wide>{siege && <Siege r={siege} onClose={() => setSiege(null)} />}</Modal>
    </section>
  );
}
function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gold-1/80">
      {[['border border-[#7ff0c0] bg-[#7d9a2c]', L('Libre', 'Free')], ['border-2 border-dashed border-[#ffe9b0] bg-[#3d5a4a]', L('À portée', 'Within reach')], ['border border-[#8fa3b8] bg-[#66788a]', L('Dans la brume', 'In the mist')]].map(([c, t]) => <li key={t} className="flex items-center gap-2"><span className={`h-4 w-4 ${c}`} />{t}</li>)}
    </ul>
  );
}
function Intro({ n }: { n: number }) {
  return (
    <div className="py-4">
      <h2 className="hx-title text-2xl font-black">{n ? L('Où frapper ?', 'Where next?') : L('Le premier drapeau', 'The first banner')}</h2>
      <ol className="mt-4 space-y-3 text-base text-gold-1/85">
        <li>{L('Touche une région entourée de pointillés.', 'Tap a region with a dashed outline.')}</li>
        <li>{L('Passe trois épreuves sur ses champions, puis affronte son gardien.', 'Pass three trials about its champions, then face its guardian.')}</li>
        <li>{L('Une région libre ouvre ses voisines et donne un bonus permanent.', 'A freed region opens its neighbours and grants a permanent bonus.')}</li>
      </ol>
    </div>
  );
}
/** État du front : épreuves passées, gardien et bonus à gagner. */
function Front({ r, onSiege }: { r: Land; onSiege: () => void }) {
  const at = stepOf(r);
  const free = isFree(r);
  const lord = CHAMPION_BY_ID[LORD[r].id];
  return (
    <div className="mt-4 border border-gold-4 bg-void/60 p-4">
      {free ? <p className="flex items-center gap-2 text-base font-semibold text-[#6ee7a8]"><Flag className="h-5 w-5" /> {L('Libre depuis le', 'Free since')} {formatDateFr(lands().won[r]!)}</p> : (
        <ol className="flex items-center" aria-label={L('Avancée', 'Progress')}>
          {Array.from({ length: STAGES }, (_, i) => <li key={i} className="flex flex-1 items-center"><span className={`hx-diamond flex h-9 w-9 shrink-0 items-center justify-center font-mono text-sm font-bold ${i < at ? 'bg-magic text-void' : i === at ? 'bg-gold-2 text-void' : 'bg-gold-5 text-gold-2'}`}>{i + 1}</span><span className={`h-0.5 flex-1 ${i < at ? 'bg-magic' : 'bg-gold-5'}`} /></li>)}
          <li><span className={`block border-2 ${at >= STAGES ? 'border-[#ff6a5a] shadow-[0_0_18px_#ff6a5a88]' : 'border-gold-4 opacity-60'}`}><ChampionImage id={lord.id} alt={lord.name} className="h-12 w-12" /></span></li>
        </ol>
      )}
      <p className="mt-3 text-sm text-gold-1/85"><b className="text-gold-2">{free ? L('Bonus actif :', 'Active bonus:') : L('Bonus à gagner :', 'Bonus to win:')}</b> {LORD[r].gift}</p>
      {!free && <button className={`hx-btn mt-4 w-full ${at >= STAGES ? '!border-[#ff6a5a]' : 'hx-btn-magic'}`} onClick={onSiege} data-testid="siege">{at >= STAGES ? <><Swords className="h-4 w-4" /> {L(`Affronter ${lord.name}`, `Face ${lord.name}`)}</> : <><Shield className="h-4 w-4" /> {L(`Épreuve ${at + 1}`, `Trial ${at + 1}`)}</>}</button>}
    </div>
  );
}
const NEED = 3;
const ASKED = 4;
const FOE = 7;
/** Épreuve : 3 bonnes réponses sur 4. Gardien : sept coups à porter avant de perdre trois cœurs. */
function Siege({ r, onClose }: { r: Land; onClose: () => void }) {
  // Figé à l'ouverture : la progression avance pendant que l'écran de fin est affiché.
  const [startStep] = useState(() => stepOf(r));
  const boss = startStep >= STAGES;
  const lord = CHAMPION_BY_ID[LORD[r].id];
  const [score, setScore] = useState({ ok: 0, ko: 0 });
  const [end, setEnd] = useState<'won' | 'lost' | null>(null);
  const [run, setRun] = useState(0);
  const pool = useMemo(() => people(r), [r]);
  const n = score.ok + score.ko;
  const seen = useRef<string[]>([]);
  const q = useMemo(() => freshQuick(pool, seen.current), [pool, n, run]);
  const answer = (ok: boolean) => {
    const s = { ok: score.ok + Number(ok), ko: score.ko + Number(!ok) };
    setScore(s);
    if (boss ? s.ok >= FOE : s.ok >= NEED) {
      if (boss) liberate(r); else passStage(r);
      sfx.victory();
      setEnd('won');
    } else if (boss ? s.ko >= 3 : s.ko > ASKED - NEED) (sfx.defeat(), setEnd('lost'));
    else if (boss && ok) sfx.smite();
  };
  if (end)
    return (
      <div className="relative overflow-hidden p-8 text-center" data-testid="siege-end" data-won={end === 'won'}>
        {boss && end === 'won' && <ChampionImage id={lord.id} variant="splash" className="absolute inset-0 opacity-25" />}
        <div className="relative">
          <h3 className="hx-title hx-gold-text text-3xl font-black">{end === 'won' ? (boss ? L(`${tv(r)} est libre`, `${tv(r)} is free`) : L('Épreuve réussie', 'Trial passed')) : L('Repoussé', 'Driven back')}</h3>
          <p className="mx-auto mt-3 max-w-md text-base text-gold-1/85">{end === 'won' ? (boss ? `${LORD[r].gift} ${L('Tu gagnes aussi 250 essence et un coffre.', 'You also earn 250 essence and a chest.')}` : startStep + 1 >= STAGES ? L(`${lord.name} t’attend de pied ferme. +30 essence.`, `${lord.name} is waiting for you. +30 essence.`) : L('Le front avance. +30 essence.', 'The front moves forward. +30 essence.')) : boss ? L(`Il lui restait ${FOE - score.ok} ${FOE - score.ok > 1 ? 'coups' : 'coup'} à encaisser. Retente ta chance.`, `${FOE - score.ok} more ${FOE - score.ok > 1 ? 'hits' : 'hit'} would have done it. Try again.`) : L('Il fallait 3 bonnes réponses sur 4. Rien n’est perdu, recommence.', 'You needed 3 right answers out of 4. Nothing is lost, try again.')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {end === 'lost' && <button className="hx-btn hx-btn-magic" onClick={() => (setScore({ ok: 0, ko: 0 }), setEnd(null), setRun(run + 1))} data-testid="siege-again">{L('Recommencer', 'Try again')}</button>}
            <button className="hx-btn" onClick={onClose} data-testid="siege-close">{L('Voir la carte', 'See the map')}</button>
          </div>
        </div>
      </div>
    );
  return (
    <div className="p-5 sm:p-6">
      {boss ? (
        <div className="relative mb-5 h-36 overflow-hidden border border-[#ff6a5a]/70">
          <ChampionImage id={lord.id} variant="splash" eager className="h-full w-full" imgClassName="object-[50%_22%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
          <div className="absolute inset-x-4 bottom-3"><div className="flex items-end justify-between"><b className="font-display text-xl text-gold-1">{lord.name}</b><span className="flex gap-1">{[0, 1, 2].map((i) => <Heart key={i} className={`h-6 w-6 ${i < 3 - score.ko ? 'fill-[#ff5a5a] text-[#ff5a5a]' : 'text-gold-4'}`} />)}</span></div><div className="mt-2 h-3 border border-gold-4 bg-void"><motion.div className="h-full bg-gradient-to-r from-[#ff3d3d] to-[#ff9d5a]" initial={false} animate={{ width: `${((FOE - score.ok) / FOE) * 100}%` }} /></div></div>
        </div>
      ) : (
        <div className="mb-4 flex items-center justify-between"><p className="font-display text-lg font-bold text-gold-2">{L(`Épreuve ${startStep + 1} sur ${STAGES}`, `Trial ${startStep + 1} of ${STAGES}`)}</p><p className="font-mono text-base text-gold-1">{score.ok}/{NEED}</p></div>
      )}
      <AnimatePresence mode="wait"><motion.div key={`${run}-${n}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}><QuickCard q={q} onDone={answer} /></motion.div></AnimatePresence>
    </div>
  );
}
