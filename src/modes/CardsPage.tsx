import { AnimatePresence, motion } from 'framer-motion';
import { Gem, Layers2, Star } from 'lucide-react';
import { useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { Modal } from '../components/Modal';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import type { Route } from '../data/modes';
import { sfx } from '../lib/audio';
import { bonds, powerOf, roleOf } from '../lib/arena';
import { canMerge, cards, costFor, freePack, legendRate, merge, mergeAll, mergePlan, merges, needFor, openPack, packPrice, packsReady, pityLeft, RARITY, rarityOf, spare, type Pull } from '../lib/cards';
import { L, locale } from '../lib/i18n';
import { tv } from '../lib/labels';
import { useProfile } from '../lib/profile';
import { useStore } from '../lib/store';

const FRAME = ['hx-card-0', 'hx-card-1', 'hx-card-2'];
export function CardFace({ id, star, small, dim }: { id: string; star: number; small?: boolean; dim?: boolean }) {
  const r = rarityOf(id);
  const c = CHAMPION_BY_ID[id];
  return (
    <span className={`relative block aspect-[5/8] w-full p-[3px] ${FRAME[r]} ${dim ? 'opacity-40 grayscale' : ''}`}>
      <span className="relative block h-full w-full overflow-hidden bg-void">
        <ChampionImage id={id} variant="loading" className="h-full w-full" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent px-1.5 pb-1.5 pt-10 text-center">
          <span className="flex justify-center gap-px" aria-label={L(`${star} ${star > 1 ? 'étoiles' : 'étoile'}`, `${star} star${star > 1 ? 's' : ''}`)}>{Array.from({ length: star }, (_, i) => <Star key={i} className={`${small ? 'h-3 w-3' : 'h-4 w-4'} fill-[#ffd75e] text-[#ffd75e]`} />)}</span>
          <b className={`block font-display leading-tight text-gold-1 ${small ? 'text-[11px]' : 'text-base'}`}>{c?.name}</b>
        </span>
      </span>
    </span>
  );
}
type Filter = 'all' | 'mine' | 'merge' | 0 | 1 | 2;
export function CardsPage({ go }: { go: (r: Route) => void }) {
  useStore();
  const { essence } = useProfile();
  const own = cards();
  const n = Object.keys(own).length;
  const [f, setF] = useState<Filter>('all');
  const [open, setOpen] = useState<string | null>(null);
  const [pulls, setPulls] = useState<Pull[] | null>(null);
  const [fused, setFused] = useState<string[] | null>(null);
  const plan = mergePlan(essence);
  const fuse = () => { const ids = mergeAll(essence); if (ids.length) (sfx.victory(), setFused(ids)); };
  const ready = packsReady();
  const list = CHAMPIONS.filter((c) => (f === 'all' ? true : f === 'mine' ? own[c.id] : f === 'merge' ? canMerge(c.id) : rarityOf(c.id) === f)).sort((a, b) => Number(!!own[b.id]) - Number(!!own[a.id]) || rarityOf(b.id) - rarityOf(a.id) || a.name.localeCompare(b.name));
  const buy = () => { const p = openPack(); if (p) (sfx.vent(), setPulls(p)); };
  const filters: [Filter, string][] = [['all', L('Toutes', 'All')], ['mine', L('Les miennes', 'Mine')], ['merge', `${L('À fusionner', 'To merge')} (${merges()})`], [2, L('Légendaires', 'Legendary')], [1, L('Épiques', 'Epic')], [0, L('Communes', 'Common')]];
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-10">
      <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{L('Cartes', 'Cards')}</h1>
      <p className="mt-2 max-w-2xl text-base text-gold-1/80">{L('Trouver un champion en jouant donne sa carte. Les doubles se fusionnent pour gagner des étoiles, et les étoiles gagnent des combats.', 'Finding a champion in a game gives you their card. Duplicates merge into stars, and stars win fights.')}</p>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[1.5fr_1fr]">
        <div className="hx-panel flex flex-wrap items-center gap-6 p-5" data-testid="pack">
          <PackArt className="h-40 w-28 shrink-0" />
          <div className="min-w-[220px] flex-1">
            <h2 className="font-display text-2xl font-bold text-gold-1">{L('Paquet de cinq cartes', 'Pack of five cards')}</h2>
            <p className="mt-1 text-base text-gold-1/80">{L('Au moins une épique. Chance de légendaire par carte :', 'At least one epic. Legendary chance per card:')} {(legendRate() * 100).toLocaleString(locale())} %.</p>
            <p className="mt-1 text-base text-gold-2">{L(`Légendaire garantie dans ${pityLeft()} ${pityLeft() > 1 ? 'paquets' : 'paquet'} au plus tard.`, `Legendary guaranteed within ${pityLeft()} pack${pityLeft() > 1 ? 's' : ''}.`)}</p>
            <button className={`hx-btn mt-4 ${ready ? 'hx-btn-magic' : ''}`} disabled={!ready && essence < packPrice()} onClick={buy} data-testid="open-pack">{freePack() ? L('Ouvrir le paquet du jour', 'Open today’s pack') : spare() ? L(`Ouvrir, ${spare()} en réserve`, `Open, ${spare()} in stock`) : <>{L('Ouvrir', 'Open')} <Gem className="h-4 w-4 text-magic" /> {packPrice()}</>}</button>
          </div>
        </div>
        <button className="hx-panel p-5 text-left transition hover:border-gold-2" onClick={() => (sfx.click(), go('arene'))}><h2 className="font-display text-2xl font-bold text-gold-1">{L('Vers l’arène', 'To the arena')}</h2><p className="mt-2 text-base text-gold-1/80">{L('Aligne cinq cartes et regarde-les se battre.', 'Line up five cards and watch them fight.')}</p><div className="mt-4 h-3 border border-gold-4 bg-void"><div className="h-full bg-gradient-to-r from-gold-3 to-magic" style={{ width: `${(n / CHAMPIONS.length) * 100}%` }} /></div><p className="mt-2 text-base text-gold-2">{L(`${n} ${n > 1 ? 'cartes' : 'carte'} sur ${CHAMPIONS.length}`, `${n} of ${CHAMPIONS.length} cards`)}</p></button>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">{filters.map(([k, t]) => <button key={String(k)} aria-pressed={f === k} onClick={() => (sfx.click(), setF(k))} className={`border px-4 py-2 text-base font-semibold ${f === k ? 'border-magic bg-magic-deep/30 text-gold-1' : 'border-gold-4 text-gold-2 hover:text-gold-1'}`}>{t}</button>)}</div>
      {plan.possible > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button className="hx-btn hx-btn-magic" disabled={!plan.steps} onClick={fuse} data-testid="merge-all"><Layers2 className="h-4 w-4" /> {plan.steps && plan.steps < plan.possible ? L(`Fusionner ${plan.steps} sur ${plan.possible}`, `Merge ${plan.steps} of ${plan.possible}`) : L('Tout fusionner', 'Merge all')} {plan.steps > 0 && <><Gem className="h-4 w-4" /> {plan.cost.toLocaleString(locale())}</>}</button>
          <p className="text-base text-gold-1/80">{!plan.steps ? L('Il te manque de l’essence pour la moins chère.', 'You need more essence for the cheapest one.') : plan.steps < plan.possible ? L('Ton essence ne suffit pas pour tout : les moins chères passent d’abord.', 'Not enough essence for all of them: the cheapest go first.') : L(`${plan.steps} ${plan.steps > 1 ? 'fusions' : 'fusion'} en un clic.`, `${plan.steps} ${plan.steps > 1 ? 'merges' : 'merge'} in one click.`)}</p>
        </div>
      )}
      {list.length ? <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8" data-testid="card-grid">
        {list.map((c) => { const k = own[c.id]; return <button key={c.id} disabled={!k} onClick={() => (sfx.flip(), setOpen(c.id))} className="relative text-left transition enabled:hover:-translate-y-1" data-testid="card" data-id={c.id}><CardFace id={c.id} star={k?.s ?? 1} small dim={!k} />{k && k.n > 1 && <span className={`absolute -right-1 -top-1 px-1.5 py-0.5 text-sm font-bold ${canMerge(c.id) ? 'bg-magic text-void' : 'bg-gold-4 text-gold-1'}`}>×{k.n}</span>}</button>; })}
      </div> : <p className="mt-8 text-center text-base text-gold-1/75">{f === 'merge' ? L('Rien à fusionner pour l’instant. Il te faut des doubles.', 'Nothing to merge yet. You need duplicates.') : L('Ouvre ton premier paquet pour commencer.', 'Open your first pack to begin.')}</p>}
      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? CHAMPION_BY_ID[open].name : ''}>{open && own[open] && <Detail id={open} />}</Modal>
      <Modal open={!!fused} onClose={() => setFused(null)} title={L('Cartes fusionnées', 'Merged cards')} wide>{fused && <div className="p-5" data-testid="fused"><div className="flex flex-wrap justify-center gap-3">{fused.map((id, i) => <motion.span key={id} className="block w-28 sm:w-32" initial={{ opacity: 0, scale: 1.25 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i, 12) * 0.07 }}><CardFace id={id} star={own[id]?.s ?? 1} small /></motion.span>)}</div><div className="mt-6 flex justify-center"><button className="hx-btn" onClick={() => setFused(null)}>{L('Ranger', 'Put away')}</button></div></div>}</Modal>
      <Modal open={!!pulls} onClose={() => setPulls(null)} title={L('Paquet de cartes', 'Card pack')} wide>{pulls && <Reveal key={pulls.map((p) => p.id).join()} pulls={pulls} onClose={() => setPulls(null)} again={packsReady() > 0 || essence >= packPrice() ? buy : undefined} />}</Modal>
    </section>
  );
}
function Detail({ id }: { id: string }) {
  useStore();
  const { essence } = useProfile();
  const c = CHAMPION_BY_ID[id];
  const k = cards()[id];
  const price = costFor(k.s);
  const spareCopies = k.n - 1;
  const mates = CHAMPIONS.filter((x) => cards()[x.id] && x.id !== id && bonds([id, x.id]).length).length;
  return (
    <div className="grid grid-cols-[150px_1fr] gap-5 p-5">
      <motion.div key={k.s} initial={{ scale: 1.12 }} animate={{ scale: 1 }}><CardFace id={id} star={k.s} /></motion.div>
      <div className="text-base text-gold-1/85">
        <p><b className="text-gold-2">{RARITY[rarityOf(id)]}</b>, {tv(roleOf(id))}</p>
        <p className="mt-2">{L('Force', 'Strength')} <b className="font-mono text-gold-1" data-testid="card-power">{Math.round(powerOf(id) * 100)}</b></p>
        <p className="mt-2">{c.regions.map(tv).join(', ')}. {L(`${mates} ${mates > 1 ? 'de tes cartes partagent' : 'de tes cartes partage'} sa région.`, `${mates} of your cards share its region.`)}</p>
        {k.s < 5 ? <><div className="mt-4 h-3 border border-gold-4 bg-void"><div className="h-full bg-magic" style={{ width: `${Math.min(100, (spareCopies / needFor(k.s)) * 100)}%` }} /></div><p className="mt-1">{L(`${Math.min(spareCopies, needFor(k.s))} ${spareCopies > 1 ? 'doubles' : 'double'} sur ${needFor(k.s)}`, `${Math.min(spareCopies, needFor(k.s))} of ${needFor(k.s)} duplicates`)}</p><button className="hx-btn hx-btn-magic mt-4 w-full" disabled={!canMerge(id) || essence < price} onClick={() => merge(id) && sfx.victory()} data-testid="merge"><Layers2 className="h-4 w-4" /> {L('Fusionner', 'Merge')} <Gem className="h-4 w-4" /> {price}</button></> : <p className="mt-4 font-semibold text-[#ffd75e]">{L('Cinq étoiles : cette carte est au maximum.', 'Five stars: this card is maxed out.')}</p>}
      </div>
    </div>
  );
}
function Reveal({ pulls, onClose, again }: { pulls: Pull[]; onClose: () => void; again?: () => void }) {
  const [up, setUp] = useState<boolean[]>(() => pulls.map(() => false));
  const flip = (i: number) => { if (up[i]) return; (pulls[i].r === 2 ? sfx.victory : pulls[i].r ? sfx.correct : sfx.flip)(); setUp((u) => u.map((x, k) => x || k === i)); };
  const done = up.every(Boolean);
  return (
    <div className="p-5 sm:p-7" data-testid="reveal">
      <div className="grid grid-cols-3 justify-center gap-3 sm:grid-cols-5">
        {pulls.map((p, i) => (
          <button key={i} onClick={() => flip(i)} className="relative" aria-label={up[i] ? CHAMPION_BY_ID[p.id].name : L('Retourner la carte', 'Flip the card')} data-testid="pull">
            <AnimatePresence mode="wait" initial={false}>
              {up[i] ? (
                <motion.span key="f" className="block" initial={{ rotateY: 90, scale: 1.08 }} animate={{ rotateY: 0, scale: 1 }} transition={{ duration: 0.28 }}>
                  {p.r === 2 && <span className="hx-rays absolute -inset-6" aria-hidden />}
                  <CardFace id={p.id} star={cards()[p.id]?.s ?? 1} />
                  <span className={`mt-2 block text-base font-bold ${['text-gold-2', 'text-[#c9a2ff]', 'text-[#ffd75e]'][p.r]}`}>{p.fresh ? L('Nouvelle', 'New') : RARITY[p.r]}</span>
                </motion.span>
              ) : (
                <motion.span key="b" className="block" exit={{ rotateY: -90 }} transition={{ duration: 0.16 }} whileHover={{ y: -6 }}><PackArt back className={`w-full ${p.r === 2 ? 'hx-hot' : ''}`} /><span className="mt-2 block text-base text-gold-2/70">{L('Retourner', 'Flip')}</span></motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
      <div className="mt-6 flex min-h-[48px] flex-wrap justify-center gap-3">
        {!done ? <button className="hx-btn" onClick={() => pulls.forEach((_, i) => window.setTimeout(() => flip(i), i * 170))} data-testid="flip-all">{L('Tout retourner', 'Flip all')}</button> : <>{again && <button className="hx-btn hx-btn-magic" onClick={again} data-testid="again">{L('Encore un', 'Another one')}</button>}<button className="hx-btn" onClick={onClose} data-testid="reveal-close">{L('Ranger', 'Put away')}</button></>}
      </div>
    </div>
  );
}
function PackArt({ className = '', back }: { className?: string; back?: boolean }) {
  return (
    <svg viewBox="0 0 100 160" className={className} aria-hidden>
      <rect x="2" y="2" width="96" height="156" fill="#0b1d33" stroke="rgb(var(--gold-3))" strokeWidth="3" /><rect x="8" y="8" width="84" height="144" fill="none" stroke="rgb(var(--gold-4))" />
      {!back && <><path d="M2 26h96" stroke="rgb(var(--gold-3))" strokeWidth="2" /><path d="M8 14l5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6" fill="none" stroke="rgb(var(--gold-2))" /></>}
      <path d="M50 42 80 62v40L50 122 20 102V62z" fill="#0f3a4c" stroke="rgb(var(--gold-2))" strokeWidth="2" /><path d="M50 54 66 82 50 110 34 82z" fill="rgb(var(--magic))" stroke="rgb(var(--gold-1))" /><path d="M50 54 66 82H50z" fill="#fff" opacity=".45" /><path d="M20 62 50 82 80 62M50 82v40" stroke="rgb(var(--gold-3))" fill="none" opacity=".5" /><path d="M50 130l5 6-5 6-5-6zM36 136h6M58 136h6" stroke="rgb(var(--gold-2))" fill="rgb(var(--gold-2))" />
    </svg>
  );
}
