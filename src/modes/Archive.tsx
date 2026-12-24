import { motion } from 'framer-motion';
import { CalendarDays, Check } from 'lucide-react';
import { Ornament } from '../components/Deco';
import { DAILY_MODES } from '../data/modes';
import { sfx } from '../lib/audio';
import { getLang, L } from '../lib/i18n';
import { archiveDays } from '../lib/random';
import { isDailyDone } from '../lib/storage';

function dayLabel(key: string) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(getLang() === 'en' ? 'en-US' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function Archive() {
  const days = archiveDays(30);
  const total = days.length * DAILY_MODES.length;
  const done = days.reduce((n, d) => n + DAILY_MODES.filter((m) => isDailyDone(m.key, d)).length, 0);

  return (
    <section className="relative mx-auto max-w-5xl px-4 pb-24 pt-10">
      <header className="text-center">
        <CalendarDays className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">{L('Archives', 'Archives')}</h1>
        <p className="mt-2 text-sm text-gold-1/70">{L('Rejoue les défis du jour des 30 derniers jours. Les points comptent, pas les séries.', 'Replay the daily challenges of the last 30 days. Points count, streaks don’t.')}</p>
        <p className="mt-3 font-mono text-xs text-gold-2">
          <span className="text-magic">{done}</span>/{total} {L('défis terminés', 'challenges done')}
        </p>
        <Ornament className="my-6" />
      </header>
      <div className="space-y-2" data-testid="archive-list">
        {days.map((d, i) => {
          const doneCount = DAILY_MODES.filter((m) => isDailyDone(m.key, d)).length;
          return (
            <motion.div key={d} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: Math.min(i, 12) * 0.03 }} className="hx-panel flex flex-col gap-3 p-3 sm:flex-row sm:items-center" data-testid="archive-day">
              <div className="sm:w-48">
                <p className="font-display text-sm font-bold capitalize tracking-[0.08em] text-gold-1">{dayLabel(d)}</p>
                <p className="font-mono text-[12px] text-gold-2/60">
                  {doneCount}/{DAILY_MODES.length} {doneCount === DAILY_MODES.length && <Check className="ml-1 inline h-3 w-3 text-ok" />}
                </p>
              </div>
              <div className="flex flex-1 flex-wrap gap-1.5">
                {DAILY_MODES.map((m) => {
                  const ok = isDailyDone(m.key, d);
                  const Icon = m.icon;
                  return (
                    <a
                      key={m.key}
                      href={`#/${m.route}?d=${d}`}
                      onClick={() => sfx.click()}
                      title={`${m.name}${ok ? ` · ${L('terminé', 'done')}` : ''}`}
                      className={`flex h-9 w-9 items-center justify-center border transition ${ok ? 'border-ok/70 bg-ok/15 text-ok' : 'border-gold-4/50 text-gold-2 hover:border-magic hover:bg-magic/10 hover:text-magic'}`}
                      data-testid="archive-cell"
                    >
                      {ok ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
