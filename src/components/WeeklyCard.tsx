import { CalendarRange, Check } from 'lucide-react';
import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import { useStats } from '../hooks/useStats';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { daysLeftInWeek, WEEKLY_GOAL, weeklyFound, weeklyRegion } from '../lib/weekly';
import { ChampionImage } from './ChampionImage';
import { Corners } from './Deco';

/** Carte du défi de la semaine : trouver 8 champions de la région mise à l'honneur. */
export function WeeklyCard() {
  useStats(); // re-rendu après chaque partie
  const region = weeklyRegion();
  const found = weeklyFound();
  const champs = CHAMPIONS.filter((c) => c.regions.includes(region));
  const done = found.length >= WEEKLY_GOAL;
  const days = daysLeftInWeek();
  return (
    <div className="hx-panel relative overflow-hidden p-5" data-testid="weekly-card">
      <Corners size={18} />
      <div className="absolute inset-0 opacity-20">
        <ChampionImage id={champs[0]?.id ?? 'Garen'} variant="splash" className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-void-3 via-void-3/80 to-transparent" />
      </div>
      <div className="relative">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-magic">
          <CalendarRange className="h-3.5 w-3.5" /> {L('Défi de la semaine', 'Weekly challenge')} · {days} {L(days > 1 ? 'jours restants' : 'jour restant', days > 1 ? 'days left' : 'day left')}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.14em] text-gold-1">
          {L('Semaine', 'Week of')} {tv(region)}
        </h3>
        <p className="mt-1 text-sm text-gold-1/70">
          {L(`Trouve ${WEEKLY_GOAL} champions de ${tv(region)} dans n’importe quel mode.`, `Find ${WEEKLY_GOAL} champions from ${tv(region)} in any mode.`)} {L('Récompense : un coffre Hextech et un succès.', 'Reward: a Hextech chest and an achievement.')}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden bg-void/80">
            <div className="h-full bg-gradient-to-r from-gold-4 via-gold-2 to-magic transition-all" style={{ width: `${Math.min(100, (found.length / WEEKLY_GOAL) * 100)}%` }} />
          </div>
          <span className="font-mono text-xs text-gold-1">
            {Math.min(found.length, WEEKLY_GOAL)}/{WEEKLY_GOAL} {done && <Check className="ml-1 inline h-3.5 w-3.5 text-ok" />}
          </span>
        </div>
        {found.length > 0 && (
          <div className="mt-3 flex -space-x-2">
            {found.slice(0, 10).map((id) => (
              <ChampionImage key={id} id={id} alt={CHAMPION_BY_ID[id]?.name} className="h-8 w-8 rounded-full border-2 border-void-3 ring-1 ring-magic/60" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
