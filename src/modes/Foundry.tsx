import { AnimatePresence, motion } from 'framer-motion';
import { Check, Gauge, Gem, Gift, Package, Plus, Sparkles, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Avatar } from '../components/Avatar';
import { Corners } from '../components/Deco';
import { VatSvg } from '../components/VatSvg';
import { CHAMPION_BY_ID, CHAMPIONS } from '../data/champions';
import { sfx } from '../lib/audio';
import {
  affinity, boostLeft, buyVat, claimContract, claimPass, contracts, empty, endMission, fill, fmtLeft, gift, GIFTS, mastery, masteryLevel, MAX_VATS, mission, MISSION_HOURS, missionGain, MISSIONS,
  nextStep, oreById, ORES, pass, PASS, PASS_STEP, sendMission, takeGift, tune, useFoundry, vatPrice, vats, type Loot, type Prize,
} from '../lib/foundry';
import { L, locale } from '../lib/i18n';
import { tv } from '../lib/labels';
import { essence, loadProfile } from '../lib/profile';
import { normalize } from '../lib/text';

const num = (n: number) => n.toLocaleString(locale());
const Panel = ({ title, note, children, testid }: { title: string; note?: string; children: React.ReactNode; testid: string }) => (
  <div className="hx-panel relative p-5 sm:p-6" data-testid={testid}>
    <Corners size={18} />
    <h2 className="font-display text-xl font-bold text-gold-1">{title}</h2>
    {note && <p className="mt-1 text-sm text-gold-1/65">{note}</p>}
    {children}
  </div>
);

function Vats() {
  const g = vats();
  const cash = essence();
  const [sel, setSel] = useState<number | null>(null);
  const [pop, setPop] = useState<{ i: number; n: number; key: number } | null>(null);
  const tap = (i: number) => {
    const p = g.vats[i];
    if (!p) {
      sfx.click();
      return setSel(sel === i ? null : i);
    }
    if (p.ready <= Date.now()) {
      setPop({ i, n: empty(i), key: Date.now() });
      sfx.collect();
    } else if (!p.tuned) {
      tune(i);
      sfx.vent();
    }
  };
  return (
    <Panel testid="vats" title={L('Cuves à cristaux', 'Crystal vats')} note={L('Charge une cuve, règle la pression une fois pour gagner du temps, puis reviens récolter. Les cristaux poussent même quand le site est fermé.', 'Load a vat, tune the pressure once to save time, then come back to collect. Crystals grow even when the site is closed.')}>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {g.vats.map((p, i) => {
          const ripe = !!p && p.ready <= Date.now();
          return (
            <button key={i} onClick={() => tap(i)} className={`relative flex flex-col items-center border-2 p-3 text-center transition ${sel === i ? 'border-magic bg-magic/10' : ripe ? 'border-gold-2 bg-gold-3/15 hover:bg-gold-3/25' : 'border-gold-4/40 bg-void/50 hover:border-gold-3'}`} data-testid="vat" data-state={!p ? 'empty' : ripe ? 'ripe' : 'growing'}>
              <VatSvg vat={p} className="h-32 w-full" />
              <strong className="mt-2 text-sm text-gold-1">{p ? oreById(p.ore).name : L('Cuve vide', 'Empty vat')}</strong>
              <span className="mt-0.5 flex items-center gap-1 font-mono text-xs text-gold-2">
                {!p ? L('Charger', 'Load') : ripe ? L('Récolter', 'Collect') : <>{!p.tuned && <Gauge className="h-3.5 w-3.5 text-magic" />} {fmtLeft(p.ready - Date.now())}</>}
              </span>
              <AnimatePresence>
                {pop?.i === i && <motion.span key={pop.key} initial={{ y: 0, opacity: 1 }} animate={{ y: -60, opacity: 0 }} transition={{ duration: 1.3 }} className="pointer-events-none absolute top-1/3 font-display text-2xl font-black text-magic">+{pop.n}</motion.span>}
              </AnimatePresence>
            </button>
          );
        })}
        {g.vats.length < MAX_VATS && (
          <button className="flex min-h-[190px] flex-col items-center justify-center gap-2 border-2 border-dashed border-gold-4/50 p-3 text-gold-2 transition hover:border-gold-2 disabled:opacity-50" disabled={cash < vatPrice()} onClick={() => buyVat() && sfx.forge()} data-testid="vat-buy">
            <Plus className="h-7 w-7" />
            <span className="text-sm font-bold">{L('Nouvelle cuve', 'New vat')}</span>
            <span className="flex items-center gap-1 font-mono text-sm"><Gem className="h-3.5 w-3.5 text-magic" /> {num(vatPrice())}</span>
          </button>
        )}
      </div>
      {sel !== null && !g.vats[sel] && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5">
          {ORES.map((o) => {
            const n = g.bag[o.id] ?? 0;
            return (
              <button
                key={o.id}
                disabled={!n && cash < o.price}
                onClick={() => {
                  if (!fill(sel, o.id)) return;
                  sfx.forge();
                  const free = g.vats.findIndex((p, k) => !p && k !== sel);
                  setSel(free >= 0 ? free : null);
                }}
                className="flex items-center gap-3 border border-gold-4/50 bg-void/60 p-3 text-left transition hover:border-gold-2 disabled:opacity-45 sm:flex-col sm:text-center"
                data-testid={`ore-${o.id}`}
              >
                <span className="hx-diamond h-9 w-9 shrink-0" style={{ background: `linear-gradient(160deg, #fff, ${o.color} 35%, ${o.dark})` }} />
                <span className="flex-1">
                  <strong className="block text-sm leading-tight text-gold-1">{o.name}</strong>
                  <span className="block text-xs text-gold-2/80">{fmtLeft(o.minutes * 60_000).replace(/( h| min) 00$/, '$1')}, {L('rapporte', 'gives')} {o.gives}</span>
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-gold-1">{n ? L(`${n} en stock`, `${n} in stock`) : <><Gem className="h-3 w-3 text-magic" /> {o.price}</>}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </Panel>
  );
}

function Contracts() {
  return (
    <Panel testid="contracts" title={L('Contrats du jour', 'Daily contracts')} note={L('Les trois ensemble offrent un coffre. De nouveaux arrivent chaque matin.', 'All three together earn a chest. New ones arrive every morning.')}>
      <ul className="mt-2 divide-y divide-gold-4/30">
        {contracts().map((q, i) => {
          const full = q.done >= q.goal;
          return (
            <li key={q.id} className="flex items-center gap-4 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gold-1">{q.text}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1.5 flex-1 bg-void"><span className="block h-full bg-gradient-to-r from-gold-3 to-magic" style={{ width: `${(q.done / q.goal) * 100}%` }} /></span>
                  <span className="font-mono text-xs text-gold-2">{q.done}/{q.goal}</span>
                </div>
              </div>
              {q.claimed ? (
                <Check className="mx-5 h-5 w-5 text-magic" aria-label={L('Encaissé', 'Claimed')} />
              ) : (
                <button className={`hx-btn !px-4 !py-2 disabled:opacity-45 ${full ? 'hx-btn-magic' : ''}`} disabled={!full} onClick={() => claimContract(i) && sfx.collect()} data-testid="contract-claim"><Gem className="h-3.5 w-3.5" /> {q.reward}</button>
              )}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function DailyGift() {
  const g = gift();
  return (
    <Panel testid="gift" title={L('Cadeau du jour', 'Daily gift')} note={g.ready ? L('Un par jour de visite. Sauter un jour ne fait rien perdre.', 'One per day you visit. Missing a day loses nothing.') : L('Reviens demain pour le suivant.', 'Come back tomorrow for the next one.')}>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {GIFTS.map((r, i) => {
          const taken = g.ready ? i < g.next : i < (g.next || 7);
          const now = g.ready && i === g.next;
          const Icon = taken ? Check : now ? Gift : r.kind === 'essence' ? Gem : r.kind === 'ore' ? Sparkles : Package;
          return (
            <button key={i} disabled={!now} onClick={() => takeGift() && sfx.collect()} className={`flex flex-col items-center gap-2 border px-1 py-3 text-center text-xs font-bold ${now ? 'border-magic bg-magic/20 text-gold-1 shadow-magic hover:bg-magic/30' : taken ? 'border-gold-4/30 text-gold-2/50' : 'border-gold-4/50 text-gold-2'}`} data-testid={now ? 'gift-open' : undefined}>
              <Icon className={`h-6 w-6 ${taken ? 'text-magic/60' : 'text-magic'}`} />
              <span className="leading-tight">{r.label}</span>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

const prizeText = (p: Prize) => (p.kind === 'essence' ? num(p.n) : p.kind === 'ore' ? `${p.n} × ${oreById(p.id).name}` : p.kind === 'chest' ? L('Coffre', 'Chest') : p.kind === 'boost' ? L('Surcharge 12 h', '12 h overcharge') : L('Bordure Contremaître', 'Foreman border'));

function Pass() {
  const p = pass();
  const end = new Date();
  const days = new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate() - end.getDate() + 1;
  const claimable = p.tier > p.taken;
  return (
    <Panel testid="pass" title={L('Passe du mois', 'Monthly pass')} note={L(`Gratuit. Chaque point gagné en jouant fait avancer le passe, un palier tous les ${PASS_STEP} points. Il repart à zéro dans ${days} jour${days > 1 ? 's' : ''}.`, `Free. Every point you earn moves the pass forward, one tier per ${PASS_STEP} points. It resets in ${days} day${days > 1 ? 's' : ''}.`)}>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <span className="font-mono text-sm text-gold-1">{L('Palier', 'Tier')} <strong className="text-2xl text-magic">{p.tier}</strong>/{PASS.length}</span>
        <span className="h-2 min-w-32 flex-1 bg-void"><span className="block h-full bg-gradient-to-r from-gold-3 to-magic" style={{ width: `${p.tier >= PASS.length ? 100 : ((p.points % PASS_STEP) / PASS_STEP) * 100}%` }} /></span>
        <button className={`hx-btn !py-2.5 disabled:opacity-45 ${claimable ? 'hx-btn-magic' : ''}`} disabled={!claimable} onClick={() => claimPass() && sfx.collect()} data-testid="pass-claim">{claimable ? L(`Encaisser (${p.tier - p.taken})`, `Claim (${p.tier - p.taken})`) : L('Rien à encaisser', 'Nothing to claim')}</button>
      </div>
      <ol className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {PASS.map((r, i) => {
          const got = i < p.taken;
          const open = i < p.tier;
          return (
            <li key={i} className={`flex w-[88px] shrink-0 flex-col items-center gap-2 border p-2.5 text-center ${got ? 'border-gold-4/30 opacity-60' : open ? 'border-magic bg-magic/15' : 'border-gold-4/50 bg-void/50'}`}>
              <span className="font-mono text-xs text-gold-2">{i + 1}</span>
              <span className="flex h-9 items-center">
                {got ? <Check className="h-6 w-6 text-magic" /> : r.kind === 'essence' ? <Gem className="h-6 w-6 text-magic" /> : r.kind === 'ore' ? <span className="hx-diamond h-8 w-8" style={{ background: `linear-gradient(160deg, #fff, ${oreById(r.id).color} 35%, ${oreById(r.id).dark})` }} /> : r.kind === 'chest' ? <Package className="h-6 w-6 text-gold-2" /> : r.kind === 'boost' ? <Zap className="h-6 w-6 text-gold-2" /> : <Avatar profile={{ ...loadProfile(), border: 'border:season' }} size={34} />}
              </span>
              <span className="text-[12px] font-semibold leading-tight text-gold-1">{prizeText(r)}</span>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}

function Missions({ found }: { found: Set<string> }) {
  const now = mission();
  const [id, setId] = useState(MISSIONS[0].id);
  const [hours, setHours] = useState(1);
  const [team, setTeam] = useState<string[]>([]);
  const [q, setQ] = useState('');
  const [loot, setLoot] = useState<Loot | null>(null);
  const list = useMemo(() => CHAMPIONS.filter((c) => found.has(c.id) && (!q || normalize(c.name).includes(normalize(q)))).sort((a, b) => affinity(b.id, id) - affinity(a.id, id)).slice(0, 60), [found, id, q]);
  const left = now ? now.back - Date.now() : 0;
  return (
    <Panel testid="missions" title={L('Missions', 'Missions')} note={now ? undefined : L('Jusqu’à trois champions trouvés. La bonne région et le bon poste augmentent la prime.', 'Up to three champions you have found. The right region and position raise the bounty.')}>
      {now ? (
        <div className="mt-4 text-center">
          <p className="font-display font-bold text-gold-1">{MISSIONS.find((m) => m.id === now.id)!.name}</p>
          <div className="my-4 flex justify-center gap-3">{now.team.map((c) => <ChampionImage key={c} id={c} alt={CHAMPION_BY_ID[c]?.name} className={`h-20 w-20 border-2 border-gold-3 ${left > 0 ? 'opacity-60' : ''}`} />)}</div>
          {left > 0 ? (
            <p className="text-gold-1/80">{L('De retour dans', 'Back in')} <strong className="font-mono text-magic">{fmtLeft(left)}</strong></p>
          ) : (
            <button className="hx-btn hx-btn-magic" onClick={() => (setLoot(endMission()), sfx.collect(), setTeam([]))} data-testid="mission-end">{L('Encaisser la prime', 'Collect the bounty')}</button>
          )}
        </div>
      ) : found.size === 0 ? (
        <p className="mt-3 border border-gold-4/40 bg-void/50 p-4 text-sm text-gold-1/75">{L('Trouve d’abord un champion dans un mode de jeu : tu pourras ensuite l’envoyer en mission.', 'Find a champion in a game mode first, then you can send them on a mission.')}</p>
      ) : (
        <>
          {loot && <p className="mt-3 border border-magic bg-magic/15 px-4 py-2.5 text-sm font-bold text-gold-1" data-testid="mission-loot">{L('Prime :', 'Bounty:')} {[L(`${loot.essence} essence`, `${loot.essence} essence`), loot.ore?.name, loot.chest && L('un coffre', 'a chest')].filter(Boolean).join(', ')}</p>}
          <div className="mt-4 grid gap-1.5">
            {MISSIONS.map((m) => (
              <button key={m.id} aria-pressed={id === m.id} onClick={() => (sfx.click(), setId(m.id))} className={`flex flex-wrap items-center justify-between gap-x-3 border px-3 py-2 text-left text-sm transition ${id === m.id ? 'border-magic bg-magic/10 text-gold-1' : 'border-gold-4/40 text-gold-2 hover:border-gold-2'}`}>
                <strong>{m.name}</strong><span className="text-xs text-gold-2/80">{tv(m.region)}, {m.role}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-1.5">
            {MISSION_HOURS.map((h) => <button key={h} aria-pressed={hours === h} onClick={() => (sfx.click(), setHours(h))} className={`flex-1 border py-2 font-mono font-bold ${hours === h ? 'border-magic bg-magic/15 text-gold-1' : 'border-gold-4/40 text-gold-2 hover:border-gold-2'}`}>{h} h</button>)}
          </div>
          <input className="hx-input mb-2 mt-3 !py-2.5 text-sm" value={q} onChange={(e) => setQ(e.target.value)} placeholder={L('Chercher un champion trouvé', 'Search the champions you’ve found')} aria-label={L('Chercher un champion trouvé', 'Search the champions you’ve found')} />
          <div className="grid max-h-52 grid-cols-6 gap-1.5 overflow-y-auto p-0.5 sm:grid-cols-8">
            {list.map((c) => {
              const on = team.includes(c.id);
              const a = affinity(c.id, id);
              return (
                <button key={c.id} title={c.name} aria-pressed={on} onClick={() => (sfx.flip(), setTeam(on ? team.filter((x) => x !== c.id) : [...team, c.id].slice(-3)))} className={`relative aspect-square border-2 ${on ? 'border-magic shadow-magic' : 'border-gold-4/40 hover:border-gold-2'}`} data-testid="mission-pick">
                  <ChampionImage id={c.id} alt={c.name} className="h-full w-full" />
                  {a > 0 && <span className="absolute bottom-0 right-0 bg-void/85 px-1 font-mono text-[12px] font-bold text-magic">+{a * 15}%</span>}
                </button>
              );
            })}
          </div>
          <button className="hx-btn hx-btn-magic mt-4 w-full justify-center disabled:opacity-45" disabled={!team.length} onClick={() => (sfx.vent(), setLoot(null), sendMission(id, team, hours))} data-testid="mission-go">
            {team.length ? <>{L('Partir pour', 'Set off for')} <Gem className="h-4 w-4" /> {num(missionGain(team, id, hours))}</> : L('Choisis au moins un champion', 'Pick at least one champion')}
          </button>
        </>
      )}
    </Panel>
  );
}

function Mastery() {
  const list = Object.entries(mastery()).filter(([id]) => CHAMPION_BY_ID[id]).sort((a, b) => b[1] - a[1]).slice(0, 12);
  return (
    <Panel testid="mastery" title={L('Maîtrise', 'Mastery')} note={L('Trouver plusieurs fois le même champion augmente sa maîtrise, jusqu’à 7. Chaque niveau paie une prime.', 'Finding the same champion again raises its mastery, up to 7. Every level pays a bounty.')}>
      {list.length === 0 ? (
        <p className="mt-3 border border-gold-4/40 bg-void/50 p-4 text-sm text-gold-1/75">{L('Trouve un champion pour ouvrir sa maîtrise.', 'Find a champion to open its mastery.')}</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {list.map(([id, n]) => (
            <li key={id} className="flex items-center gap-2.5 border border-gold-4/40 bg-void/50 p-2">
              <ChampionImage id={id} alt="" className="h-11 w-11 shrink-0" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-gold-1">{CHAMPION_BY_ID[id].name}</span>
                <span className="block text-xs text-gold-2">{L('Niveau', 'Level')} <strong className="font-mono text-magic">{masteryLevel(n)}</strong>{nextStep(n) && <span className="font-mono text-gold-2/60"> {n}/{nextStep(n)}</span>}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

/** La Fonderie rassemble tout ce qui rapporte de l'essence entre deux parties. */
export function Foundry() {
  useFoundry(true);
  const found = useMemo(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('hx:found:v1') ?? '[]') as string[]);
    } catch {
      return new Set<string>();
    }
  }, []);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{L('Fonderie', 'Foundry')}</h1>
          <p className="mt-2 text-gold-1/70">{L('Tout ce qui rapporte de l’essence entre deux parties.', 'Everything that earns essence between games.')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {boostLeft() > 0 && <span className="flex items-center gap-2 border border-gold-2 bg-gold-3/15 px-4 py-3 text-sm text-gold-1"><Zap className="h-4 w-4 text-gold-2" /> {L('Surcharge', 'Overcharge')} <span className="font-mono">{fmtLeft(boostLeft())}</span></span>}
          <span className="flex items-center gap-2 border border-magic/50 bg-magic-deep/20 px-5 py-3 font-mono text-xl font-bold text-gold-1" data-testid="foundry-essence"><Gem className="h-5 w-5 text-magic" /> {num(essence())}</span>
        </div>
      </header>
      <div className="space-y-5">
        <Vats />
        <Pass />
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          <div className="space-y-5">
            <DailyGift />
            <Contracts />
            <Mastery />
          </div>
          <Missions found={found} />
        </div>
      </div>
    </section>
  );
}
