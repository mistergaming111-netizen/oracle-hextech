import { unlock } from './achievements';
import { todayKey, yesterdayKey } from './random';

export type ModeKey = 'classic' | 'quote' | 'splash' | 'ability' | 'emoji' | 'lore' | 'rush';

export interface ModeStats {
  played: number;
  wins: number;
  streak: number;
  maxStreak: number;
  lastDailyWin: string | null;
  /** répartition du nombre d'essais (1..6, 7 = 7+) */
  distribution: number[];
  best: number;
}

export interface GlobalStats {
  score: number;
  modes: Record<ModeKey, ModeStats>;
}

const KEY = 'hx:stats:v1';
export const MODE_KEYS: ModeKey[] = ['classic', 'quote', 'splash', 'ability', 'emoji', 'lore', 'rush'];
const MODES = MODE_KEYS;

function emptyMode(): ModeStats {
  return { played: 0, wins: 0, streak: 0, maxStreak: 0, lastDailyWin: null, distribution: [0, 0, 0, 0, 0, 0, 0], best: 0 };
}

const listeners = new Set<() => void>();

export function loadStats(): GlobalStats {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GlobalStats>;
      const modes = {} as Record<ModeKey, ModeStats>;
      MODES.forEach((m) => (modes[m] = { ...emptyMode(), ...(parsed.modes?.[m] ?? {}) }));
      return { score: parsed.score ?? 0, modes };
    }
  } catch {
    /* ignore */
  }
  const modes = {} as Record<ModeKey, ModeStats>;
  MODES.forEach((m) => (modes[m] = emptyMode()));
  return { score: 0, modes };
}

function save(s: GlobalStats) {
  localStorage.setItem(KEY, JSON.stringify(s));
  listeners.forEach((l) => l());
}

export function onStatsChange(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export interface ResultInput {
  mode: ModeKey;
  won: boolean;
  daily: boolean;
  attempts?: number;
  points: number;
  /** pour les modes à score (lore, rush) */
  value?: number;
  championId?: string;
  /** drapeaux pour les succès : hardcore, bw, hint, combo4… */
  flags?: string[];
}

export interface HistoryEntry {
  at: string;
  mode: ModeKey;
  won: boolean;
  daily: boolean;
  attempts?: number;
  points: number;
  value?: number;
  championId?: string;
}

const HISTORY_KEY = 'hx:history:v1';

export function loadHistory(): HistoryEntry[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]') as HistoryEntry[];
  } catch {
    return [];
  }
}

/** Points Hextech : un essai unique vaut beaucoup, puis décroît. */
export function pointsForAttempts(attempts: number, base = 120): number {
  return Math.max(20, base - (attempts - 1) * 15);
}

export function recordResult(r: ResultInput) {
  const s = loadStats();
  const m = s.modes[r.mode];
  m.played += 1;
  s.score += Math.max(0, Math.round(r.points));
  if (r.value !== undefined) m.best = Math.max(m.best, r.value);
  if (r.won) {
    m.wins += 1;
    if (r.attempts) m.distribution[Math.min(r.attempts, 7) - 1] += 1;
    if (r.daily) {
      const today = todayKey();
      m.streak = m.lastDailyWin === yesterdayKey() || m.lastDailyWin === today ? m.streak + (m.lastDailyWin === today ? 0 : 1) : 1;
      m.lastDailyWin = today;
    } else {
      m.streak += 1;
    }
    m.maxStreak = Math.max(m.maxStreak, m.streak);
  } else {
    m.streak = 0;
  }
  const entry: HistoryEntry = {
    at: new Date().toISOString(),
    mode: r.mode,
    won: r.won,
    daily: r.daily,
    attempts: r.attempts,
    points: Math.max(0, Math.round(r.points)),
    value: r.value,
    championId: r.championId,
  };
  localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...loadHistory()].slice(0, 60)));
  save(s);
  checkAchievements(r, s);
}

function checkAchievements(r: ResultInput, s: GlobalStats) {
  const flags = new Set(r.flags ?? []);
  const guessModes: ModeKey[] = ['classic', 'quote', 'splash', 'ability', 'emoji'];
  if (r.won) unlock('premiere');
  if (r.won && r.attempts === 1 && guessModes.includes(r.mode)) unlock('one_shot');
  if (r.won && r.mode === 'classic' && (r.attempts ?? 99) <= 3) unlock('classic_3');
  if (r.won && flags.has('hardcore')) unlock('hardcore');
  if (r.won && r.mode === 'splash' && flags.has('bw')) unlock('splash_bw');
  if (r.won && r.mode === 'splash' && r.attempts === 1) unlock('splash_350');
  if (r.won && r.mode === 'quote' && !flags.has('hint') && (r.attempts ?? 99) <= 2) unlock('quote_clean');
  if (r.won && r.mode === 'emoji' && r.attempts === 1) unlock('emoji_1');
  if (r.mode === 'lore' && (r.value ?? 0) >= 8) unlock('lore_8');
  if (r.mode === 'lore' && r.value === 10) unlock('lore_10');
  if (r.mode === 'rush' && flags.has('found10')) unlock('rush_10');
  if (r.mode === 'rush' && flags.has('combo4')) unlock('rush_combo');
  if (r.mode === 'rush' && (r.value ?? 0) >= 3000) unlock('rush_3000');
  const streak = Math.max(...MODES.map((k) => s.modes[k].streak));
  if (streak >= 3) unlock('streak_3');
  if (streak >= 7) unlock('streak_7');
  if (s.score >= 1000) unlock('score_1k');
  if (s.score >= 10000) unlock('score_10k');
  if (MODES.reduce((n, k) => n + s.modes[k].played, 0) >= 50) unlock('played_50');
  window.setTimeout(() => {
    if (MODES.every((k) => isDailyDone(k))) unlock('daily_all');
  }, 300);
}

export function addBonusPoints(points: number) {
  const s = loadStats();
  s.score += Math.round(points);
  save(s);
  if (s.score >= 1000) unlock('score_1k');
  if (s.score >= 10000) unlock('score_10k');
}

export function bestStreak(s: GlobalStats): number {
  return Math.max(...MODES.map((m) => s.modes[m].streak));
}

/* --- Sauvegarde des parties du jour --- */

export function loadDaily<T>(mode: ModeKey): T | null {
  try {
    const raw = localStorage.getItem(`hx:daily:${mode}:${todayKey()}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function saveDaily<T>(mode: ModeKey, state: T) {
  localStorage.setItem(`hx:daily:${mode}:${todayKey()}`, JSON.stringify(state));
  listeners.forEach((l) => l());
}

export function isDailyDone(mode: ModeKey): boolean {
  const d = loadDaily<{ done?: boolean }>(mode);
  return !!d?.done;
}
