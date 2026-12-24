import { useMemo, useState } from 'react';
import { DAILY_MODES } from '../data/modes';
import type { GlobalStats, HistoryEntry } from '../lib/storage';
import { L, locale } from '../lib/i18n';
import { todayKey } from '../lib/random';

const DAYS = 14;

/** Points gagnés par jour sur 14 jours : barres fines ancrées à la ligne de base, survol = info-bulle. */
export function ActivityChart({ history }: { history: HistoryEntry[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const days = useMemo(() => {
    const out: { key: string; label: string; points: number; games: number; wins: number }[] = [];
    for (let i = DAYS - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({ key: todayKey(d), label: d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' }), points: 0, games: 0, wins: 0 });
    }
    const idx = new Map(out.map((d, i) => [d.key, i]));
    for (const h of history) {
      const i = idx.get(todayKey(new Date(h.at)));
      if (i === undefined) continue;
      out[i].games++;
      if (h.won) {
        out[i].wins++;
        out[i].points += h.points;
      }
    }
    return out;
  }, [history]);

  const max = Math.max(...days.map((d) => d.points));
  const W = 560;
  const H = 150;
  const pad = { l: 34, r: 6, t: 10, b: 22 };
  const top = max > 0 ? Math.ceil(max / 100) * 100 : 100;
  const step = (W - pad.l - pad.r) / DAYS;
  const bw = Math.min(22, step * 0.55);
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / top);
  const total = days.reduce((n, d) => n + d.points, 0);
  const h = hover !== null ? days[hover] : null;

  return (
    <div data-testid="chart-activity">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="hx-title text-xs font-bold">{L('Activité · 14 derniers jours', 'Activity · last 14 days')}</h3>
        <span className="font-mono text-xs text-gold-2/70">
          {total.toLocaleString(locale())} pts
        </span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={L('Points gagnés par jour', 'Points earned per day')} onMouseLeave={() => setHover(null)}>
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(top * t)} y2={y(top * t)} stroke="rgb(var(--gold-4) / .25)" strokeWidth={1} />
              <text x={pad.l - 6} y={y(top * t) + 3} textAnchor="end" fontSize={9} fill="rgb(var(--gold-2) / .6)" className="font-mono">
                {Math.round(top * t)}
              </text>
            </g>
          ))}
          {days.map((d, i) => {
            const cx = pad.l + step * i + step / 2;
            const bh = H - pad.b - y(d.points);
            const r = Math.min(4, bh / 2);
            const x0 = cx - bw / 2;
            const yb = H - pad.b;
            const path = bh > 0 ? `M${x0},${yb} V${yb - bh + r} Q${x0},${yb - bh} ${x0 + r},${yb - bh} H${x0 + bw - r} Q${x0 + bw},${yb - bh} ${x0 + bw},${yb - bh + r} V${yb} Z` : '';
            const active = hover === i;
            return (
              <g key={d.key}>
                {path && <path d={path} fill={active ? 'rgb(var(--magic-light))' : 'rgb(var(--magic))'} opacity={hover === null || active ? 1 : 0.55} />}
                {(i % 2 === 1 || i === DAYS - 1) && (
                  <text x={cx} y={H - 6} textAnchor="middle" fontSize={9} fill="rgb(var(--gold-2) / .6)" className="font-mono">
                    {d.label}
                  </text>
                )}
                <rect x={pad.l + step * i} y={pad.t} width={step} height={H - pad.t - pad.b} fill="transparent" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={0} aria-label={`${d.label} : ${d.points} pts`} />
              </g>
            );
          })}
          <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="rgb(var(--gold-3) / .6)" strokeWidth={1} />
        </svg>
        {h && hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap border border-gold-3/70 bg-void-3/95 px-2.5 py-1.5 text-[12px] shadow-lg"
            style={{ left: `${((pad.l + step * hover + step / 2) / W) * 100}%` }}
            data-testid="chart-tooltip"
          >
            <p className="font-semibold text-gold-1">{h.label}</p>
            <p className="font-mono text-gold-2">
              {h.points} pts · {h.wins}/{h.games} {L('victoires', 'wins')}
            </p>
          </div>
        )}
      </div>
      <table className="sr-only">
        <tbody>
          {days.map((d) => (
            <tr key={d.key}>
              <td>{d.label}</td>
              <td>{d.points}</td>
              <td>{d.games}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Taux de victoire par mode (barres horizontales, une seule teinte). */
export function WinRateChart({ stats }: { stats: GlobalStats }) {
  const rows = DAILY_MODES.map((m) => ({ m, st: stats.modes[m.key] }))
    .filter((r) => r.st.played > 0)
    .map((r) => ({ ...r, rate: r.st.wins / r.st.played }))
    .sort((a, b) => b.rate - a.rate);
  if (!rows.length) return null;
  return (
    <div data-testid="chart-winrate">
      <h3 className="hx-title mb-3 text-xs font-bold">{L('Taux de victoire par mode', 'Win rate by mode')}</h3>
      <div className="space-y-1.5">
        {rows.map(({ m, st, rate }) => {
          const Icon = m.icon;
          return (
            <div key={m.key} className="group flex items-center gap-2" title={`${m.name} : ${st.wins}/${st.played}`}>
              <Icon className="h-3.5 w-3.5 shrink-0 text-gold-2/70" />
              <span className="w-24 truncate text-xs text-gold-1/80">{m.name}</span>
              <div className="relative h-3 flex-1 bg-void/60">
                <div className="h-full rounded-r bg-magic transition-all group-hover:bg-[rgb(var(--magic-light))]" style={{ width: `${Math.max(2, rate * 100)}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-[12px] text-gold-1">{Math.round(rate * 100)}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
