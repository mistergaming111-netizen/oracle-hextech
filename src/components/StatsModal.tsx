import { Award, Flame, Gem, History, Lock, Trophy, BarChart3 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHAMPION_BY_ID } from '../data/champions';
import { DAILY_MODES as MODES } from '../data/modes';
import { useStats } from '../hooks/useStats';
import { ACHIEVEMENTS, onAchievementsChange, unlockedMap } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { loadHistory, type HistoryEntry } from '../lib/storage';
import { L, locale } from '../lib/i18n';
import { ChampionImage } from './ChampionImage';
import { ActivityChart, WinRateChart } from './StatsCharts';
import { Modal } from './Modal';

type Tab = 'stats' | 'achievements' | 'history';

export function StatsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('stats');
  const tabs: { id: Tab; label: string; icon: typeof Gem }[] = [
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'achievements', label: L('Succès', 'Achievements'), icon: Award },
    { id: 'history', label: L('Historique', 'History'), icon: History },
  ];
  return (
    <Modal open={open} onClose={onClose} title={L('Archives du joueur', 'Player records')}>
      <div className="sticky top-[61px] z-10 flex border-b border-gold-4/40 bg-void-3/95 backdrop-blur" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              sfx.click();
              setTab(t.id);
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-[12px] font-bold uppercase tracking-[0.16em] transition ${
              tab === t.id ? 'border-b-2 border-magic text-gold-1' : 'border-b-2 border-transparent text-gold-2/60 hover:text-gold-1'
            }`}
            data-testid={`stats-tab-${t.id}`}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>
      {tab === 'stats' && <StatsTab />}
      {tab === 'achievements' && <AchievementsTab />}
      {tab === 'history' && <HistoryTab />}
    </Modal>
  );
}

function StatsTab() {
  const s = useStats();
  const totals = MODES.reduce(
    (acc, m) => {
      acc.played += s.modes[m.key].played;
      acc.wins += s.modes[m.key].wins;
      acc.maxStreak = Math.max(acc.maxStreak, s.modes[m.key].maxStreak);
      return acc;
    },
    { played: 0, wins: 0, maxStreak: 0 },
  );
  const [history] = useState<HistoryEntry[]>(loadHistory);
  const dist = s.modes.classic.distribution;
  const maxD = Math.max(1, ...dist);

  return (
    <div className="space-y-6 p-5 sm:p-6">
      <div className="relative overflow-hidden border border-magic/40 bg-gradient-to-br from-magic-deep/40 to-void p-5 text-center">
        <Gem className="mx-auto mb-1 h-6 w-6 text-magic" />
        <div className="font-mono text-4xl font-bold text-magic text-shadow-magic">{s.score.toLocaleString(locale())}</div>
        <div className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-gold-2">{L('Score Hextech', 'Hextech score')}</div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <Big label={L('Parties', 'Games')} value={totals.played} />
        <Big label={L('Victoires', 'Wins')} value={totals.played ? `${Math.round((totals.wins / totals.played) * 100)}%` : '—'} />
        <Big label={L('Série max', 'Best streak')} value={totals.maxStreak} />
      </div>
      <ActivityChart history={history} />
      <WinRateChart stats={s} />
      <div>
        <h3 className="hx-title mb-3 text-xs font-bold">{L('Par mode', 'By mode')}</h3>
        <div className="divide-y divide-gold-4/30 border border-gold-4/40">
          {MODES.map((m) => {
            const st = s.modes[m.key];
            const Icon = m.icon;
            return (
              <div key={m.key} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                <Icon className="h-4 w-4 shrink-0 text-magic" />
                <span className="flex-1 font-semibold">{m.name}</span>
                {m.key === 'lore' || m.key === 'rush' ? (
                  <span className="flex items-center gap-1 font-mono text-xs text-gold-2" title={L('Meilleur score', 'Best score')}>
                    <Trophy className="h-3.5 w-3.5" /> {st.best}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 font-mono text-xs text-gold-2" title={L('Série en cours', 'Current streak')}>
                    <Flame className="h-3.5 w-3.5 text-mid" /> {st.streak}
                  </span>
                )}
                <span className="w-16 text-right font-mono text-xs text-gold-1/60">
                  {st.wins}/{st.played}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="hx-title mb-3 text-xs font-bold">{L('Classique · répartition des essais', 'Classic · guess distribution')}</h3>
        <div className="space-y-1.5">
          {dist.map((n, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-5 font-mono text-xs text-gold-2">{i === 6 ? '7+' : i + 1}</span>
              <div className="h-5 flex-1 bg-void/60">
                <div
                  className="flex h-full items-center justify-end bg-gradient-to-r from-magic-deep to-magic px-1.5 font-mono text-[12px] font-bold text-void transition-all"
                  style={{ width: `${Math.max(6, (n / maxD) * 100)}%` }}
                >
                  {n}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AchievementsTab() {
  const [map, setMap] = useState(unlockedMap);
  useEffect(() => onAchievementsChange(() => setMap(unlockedMap())), []);
  const count = ACHIEVEMENTS.filter((a) => map[a.id]).length;
  return (
    <div className="p-5 sm:p-6" data-testid="achievements-list">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-sm text-gold-2">
          <span className="text-gold-1">{count}</span> / {ACHIEVEMENTS.length} {L('débloqués', 'unlocked')}
        </span>
        <div className="h-1.5 w-40 bg-void">
          <div className="h-full bg-gradient-to-r from-gold-4 via-gold-2 to-magic" style={{ width: `${(count / ACHIEVEMENTS.length) * 100}%` }} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a) => {
          const on = !!map[a.id];
          return (
            <div key={a.id} className={`flex items-center gap-3 border p-3 ${on ? 'border-gold-3 bg-gold-3/10' : 'border-gold-4/30 bg-void/40'}`}>
              <span className={`hx-hex flex h-11 w-12 shrink-0 items-center justify-center text-xl ${on ? 'bg-gradient-to-b from-gold-2 to-gold-4' : 'bg-gold-4/20'}`}>
                <span className={`hx-hex flex h-[38px] w-[42px] items-center justify-center bg-void ${on ? '' : 'grayscale opacity-40'}`}>{on ? a.icon : <Lock className="h-4 w-4 text-gold-4" />}</span>
              </span>
              <span className="min-w-0">
                <span className={`block text-sm font-bold ${on ? 'text-gold-1' : 'text-gold-2/60'}`}>{a.secret && !on ? L('Succès secret', 'Secret achievement') : a.name}</span>
                <span className="block text-[12px] leading-snug text-gold-1/55">{a.secret && !on ? '???' : a.description}</span>
                {on && <span className="font-mono text-[12px] text-magic">{new Date(map[a.id]).toLocaleDateString(locale())}</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HistoryTab() {
  const [list] = useState<HistoryEntry[]>(loadHistory);
  if (!list.length) return <p className="p-8 text-center text-sm text-gold-2/60">{L('Aucune partie pour l’instant. Lance un défi !', 'No games yet. Start a challenge!')}</p>;
  return (
    <ul className="divide-y divide-gold-4/25 p-3 sm:p-4" data-testid="history-list">
      {list.slice(0, 30).map((h, i) => {
        const meta = MODES.find((m) => m.key === h.mode);
        const champ = h.championId ? CHAMPION_BY_ID[h.championId] : undefined;
        const Icon = meta?.icon ?? Trophy;
        const d = new Date(h.at);
        return (
          <li key={i} className="flex items-center gap-3 px-2 py-2.5">
            {champ ? (
              <ChampionImage id={champ.id} alt={champ.name} className={`h-10 w-10 shrink-0 border ${h.won ? 'border-ok' : 'border-ko/70'}`} />
            ) : (
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center border ${h.won ? 'border-ok' : 'border-ko/70'}`}>
                <Icon className="h-4 w-4 text-magic" />
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-gold-1">
                <Icon className="h-3.5 w-3.5 text-magic" /> {meta?.name}
                {champ && <span className="truncate text-gold-2/70">· {champ.name}</span>}
              </span>
              <span className="block font-mono text-[12px] text-gold-2/55">
                {d.toLocaleDateString(locale())} {d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })} · {h.daily ? L('Jour', 'Daily') : L('Infini', 'Endless')}
                {h.attempts ? ` · ${h.attempts} ${L('essai', 'guess')}${h.attempts > 1 ? (L('s', 'es')) : ''}` : ''}
                {h.value !== undefined ? ` · ${h.mode === 'lore' ? `${h.value}/10` : `${h.value} pts`}` : ''}
              </span>
            </span>
            <span className={`font-mono text-xs font-bold ${h.won ? 'text-ok' : 'text-ko'}`}>{h.won ? `+${h.points}` : '✕'}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Big({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="border border-gold-4/40 bg-void/50 py-3">
      <div className="font-mono text-2xl font-bold text-gold-1">{value}</div>
      <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-2/60">{label}</div>
    </div>
  );
}
