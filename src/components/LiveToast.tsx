import { AnimatePresence, motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHAMPION_BY_ID } from '../data/champions';
import { L } from '../lib/i18n';
import { onAftermath, type Aftermath } from '../lib/live';
import { PLACEMENTS, rankOf, TIERS } from '../lib/ranked';
import { Emblem } from './Emblem';

/** Bilan discret après chaque partie : points de ligue, série de victoires, carte gagnée. */
export function LiveToast() {
  const [a, setA] = useState<Aftermath | null>(null);
  useEffect(() => { let t = 0; const off = onAftermath((x) => { setA(x); window.clearTimeout(t); t = window.setTimeout(() => setA(null), 6000); }); return () => (off(), window.clearTimeout(t)); }, []);
  // Dès que le joueur reprend la main ailleurs, la bulle s'efface : elle ne doit jamais cacher une réponse.
  useEffect(() => {
    if (!a) return;
    const off = (e: PointerEvent) => { if (!(e.target as Element).closest?.('[data-testid=live-toast]')) setA(null); };
    const t = window.setTimeout(() => window.addEventListener('pointerdown', off), 300);
    return () => (window.clearTimeout(t), window.removeEventListener('pointerdown', off));
  }, [a]);
  if (!a) return <AnimatePresence />;
  const { lp } = a;
  const r = rankOf(lp.after);
  const head = lp.placing ? (lp.placing === PLACEMENTS ? L(`Tu commences en ${r.name}`, `You start in ${r.name}`) : L(`Placement ${lp.placing} sur ${PLACEMENTS}`, `Placement ${lp.placing} of ${PLACEMENTS}`)) : lp.promo === 'start' ? L(`Match pour passer ${TIERS[r.tier + 1].name}`, `Promotion to ${TIERS[r.tier + 1].name}`) : lp.promo === 'won' ? L(`Te voilà ${TIERS[r.tier].name}`, `Welcome to ${TIERS[r.tier].name}`) : lp.promo === 'lost' ? L('Promotion manquée, tu y étais presque', 'Promotion missed, so close') : lp.promo === 'go' ? (a.won ? L('Une victoire de plus et c’est bon', 'One more win and it’s yours') : L('Match décisif à suivre', 'Deciding game next')) : `${lp.d >= 0 ? '+' : ''}${lp.d} ${L('points', 'points')}, ${r.name}`;
  return (
    <AnimatePresence>
      <motion.div key="t" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="fixed bottom-4 left-4 z-[90] w-[min(340px,calc(100vw-32px))]" aria-live="polite" data-testid="live-toast">
        <button onClick={() => setA(null)} className={`hx-panel flex w-full items-center gap-3 !bg-void-3 p-3 text-left ${lp.up ? '!border-magic shadow-magic' : ''}`}>
          <Emblem tier={r.tier} className="h-14 w-16 shrink-0" />
          <span className="min-w-0"><b className="block text-base leading-tight text-gold-1">{head}</b>{a.combo > 1 && <span className="mt-1 flex items-center gap-1 text-sm text-[#ffb27a]"><Flame className="h-4 w-4 fill-[#ff8a3d]" />{L(`${a.combo} victoires d’affilée, +${a.bonus} essence`, `${a.combo} wins in a row, +${a.bonus} essence`)}</span>}{a.card && <span className="mt-1 block truncate text-sm text-gold-2">{L('Carte gagnée :', 'Card earned:')} {CHAMPION_BY_ID[a.card]?.name}</span>}</span>
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
