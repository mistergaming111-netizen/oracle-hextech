import { ChevronUp, Flame, Gift } from 'lucide-react';
import { Corners } from '../components/Deco';
import { Emblem } from '../components/Emblem';
import { modeByKey, type Route } from '../data/modes';
import { useStats } from '../hooks/useStats';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { combo, comboRate } from '../lib/live';
import { daysLeft, league, PLACEMENTS, rankOf, REWARD, takeSeasonGift, TIERS } from '../lib/ranked';
import { useStore } from '../lib/store';

export function LeaguePage({ go }: { go: (r: Route) => void }) {
  useStats();
  useStore();
  const l = league();
  const placed = l.placed >= PLACEMENTS;
  const r = rankOf(l.lp);
  const c = combo();
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{L('Ligue', 'League')}</h1><p className="mt-2 max-w-xl text-base text-gold-1/80">{L('Chaque partie compte, du jour ou infinie. Une victoire rapide rapporte plus de points.', 'Every game counts, daily or infinite. Quick wins earn more points.')}</p></div>
        <p className="border border-gold-4 bg-void/60 px-4 py-2 text-base text-gold-1/85">{L(`Fin de saison dans ${daysLeft()} ${daysLeft() > 1 ? 'jours' : 'jour'}`, `Season ends in ${daysLeft()} ${daysLeft() > 1 ? 'days' : 'day'}`)}</p>
      </header>
      {l.gift && <div className="hx-panel mt-6 flex flex-wrap items-center gap-4 border-magic p-4" data-testid="season-gift"><Emblem tier={l.gift.tier} className="h-16 w-20" /><p className="flex-1 text-base text-gold-1">{L(`Saison terminée : ton meilleur rang était ${TIERS[l.gift.tier].name}.`, `Season over: your best rank was ${TIERS[l.gift.tier].name}.`)}</p><button className="hx-btn hx-btn-magic" onClick={() => (takeSeasonGift(), sfx.collect())}><Gift className="h-4 w-4" /> {L('Prendre la récompense', 'Claim reward')}</button></div>}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="hx-panel relative p-6 text-center" data-testid="league-card">
          <Corners />
          {placed ? (
            <>
              <Emblem tier={r.tier} div={r.div} className="mx-auto h-56 w-64" />
              <h2 className="mt-2 font-display text-4xl font-black text-gold-1" data-testid="league-name">{r.name}</h2>
              {l.promo ? (
                <div className="mt-4"><p className="text-base text-gold-1">{L(`Match pour passer ${TIERS[r.tier + 1].name} : deux victoires avant deux défaites.`, `Promotion to ${TIERS[r.tier + 1].name}: two wins before two losses.`)}</p><div className="mt-3 flex justify-center gap-3">{Array.from({ length: 3 }, (_, i) => <span key={i} className={`hx-diamond h-8 w-8 ${i < l.promo!.w ? 'bg-[#22c55e]' : i < l.promo!.w + l.promo!.l ? 'bg-[#dc2626]' : 'bg-gold-5'}`} />)}</div></div>
              ) : (
                <><p className="mt-1 text-xl text-gold-2">{r.pts} {L('points', 'points')}</p>{r.div > 0 && <div className="mx-auto mt-4 h-3 max-w-sm border border-gold-4 bg-void"><div className="h-full" style={{ width: `${r.pts}%`, background: `linear-gradient(90deg, ${TIERS[r.tier].lo}, ${TIERS[r.tier].hi})` }} /></div>}{r.div > 0 && <p className="mt-2 text-sm text-gold-1/70">{r.div > 1 ? L(`${100 - r.pts} points avant la division suivante`, `${100 - r.pts} points to the next division`) : L(`${100 - r.pts} points avant le match de promotion`, `${100 - r.pts} points to the promotion match`)}</p>}</>
              )}
            </>
          ) : (
            <><Emblem tier={0} className="mx-auto h-44 w-52 opacity-40 grayscale" /><h2 className="mt-2 font-display text-3xl font-black text-gold-1">{L('Parties de placement', 'Placement games')}</h2><p className="mt-2 text-base text-gold-1/80">{L(`Joue ${PLACEMENTS} parties pour découvrir ton rang.`, `Play ${PLACEMENTS} games to find out your rank.`)}</p><div className="mt-4 flex justify-center gap-3" data-testid="placements">{Array.from({ length: PLACEMENTS }, (_, i) => { const m = l.log[l.placed - 1 - i]; return <span key={i} className={`hx-diamond h-9 w-9 ${i >= l.placed ? 'bg-gold-5' : m?.won ? 'bg-[#22c55e]' : 'bg-[#dc2626]'}`} />; })}</div></>
          )}
          <button className="hx-btn hx-btn-magic mt-6" onClick={() => (sfx.click(), go('classique'))}>{L('Jouer une partie', 'Play a game')}</button>
        </div>
        <div className="space-y-6">
          <div className="hx-panel p-5"><h2 className="flex items-center gap-2 font-display text-xl font-bold text-gold-1"><Flame className={`h-6 w-6 ${c > 1 ? 'fill-[#ff8a3d] text-[#ff8a3d]' : 'text-gold-4'}`} /> {c > 1 ? L(`${c} victoires d’affilée`, `${c} wins in a row`) : L('Série de victoires', 'Win streak')}</h2><p className="mt-2 text-base text-gold-1/80">{c > 1 ? L(`+${Math.round(comboRate(c) * 100)} % d’essence sur chaque victoire. Une défaite remet tout à zéro.`, `+${Math.round(comboRate(c) * 100)}% essence on every win. One loss resets it.`) : L('Gagne deux parties de suite, dans n’importe quel mode, pour toucher un bonus d’essence.', 'Win two games in a row, in any mode, to earn bonus essence.')}</p><div className="mt-3 flex gap-1.5">{[2, 3, 4, 5, 6].map((k) => <span key={k} className={`h-2.5 flex-1 ${c >= k ? 'bg-[#ff8a3d]' : 'bg-gold-5'}`} />)}</div></div>
          <div className="hx-panel p-5"><h2 className="font-display text-xl font-bold text-gold-1">{L('Dernières parties', 'Latest games')}</h2>{l.log.length ? <ul className="mt-3 divide-y divide-gold-5">{l.log.slice(0, 7).map((m, i) => <li key={i} className="flex items-center gap-3 py-2 text-base"><span className={`h-6 w-1.5 ${m.won ? 'bg-[#22c55e]' : 'bg-[#dc2626]'}`} /><span className="flex-1 text-gold-1">{modeByKey(m.mode).name}</span><span className={`font-mono font-bold ${m.d > 0 ? 'text-[#6ee7a8]' : m.d < 0 ? 'text-[#fca5a5]' : 'text-gold-2'}`}>{m.d > 0 ? `+${m.d}` : m.d || '='}</span></li>)}</ul> : <p className="mt-2 text-base text-gold-1/75">{L('Ta première partie apparaîtra ici.', 'Your first game will show up here.')}</p>}</div>
        </div>
      </div>
      <div className="hx-panel mt-6 p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold text-gold-1">{L('Récompenses de fin de saison', 'End of season rewards')}</h2>
        <p className="mt-1 text-base text-gold-1/75">{L('Seul ton meilleur rang du mois compte.', 'Only your best rank of the month counts.')}</p>
        <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {TIERS.map((t, i) => { const got = placed && rankOf(l.peak).tier >= i; const now = placed && r.tier === i; return <li key={t.name} className={`relative border p-3 text-center ${now ? 'border-magic bg-magic-deep/25' : got ? 'border-gold-3' : 'border-gold-5'}`}>{now && <ChevronUp className="absolute right-1 top-1 h-5 w-5 text-magic" />}<Emblem tier={i} className={`mx-auto h-20 w-24 ${got ? '' : 'opacity-45'}`} /><b className="block text-base text-gold-1">{t.name}</b><span className="block text-sm text-gold-2">{REWARD[i]} {L('essence', 'essence')}{i >= 3 ? L(', coffre', ', chest') : ''}</span></li>; })}
        </ol>
      </div>
    </section>
  );
}
