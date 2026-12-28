import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { getEpoch } from './epoch';
import { trackGame } from './foundry';
import { trackWeekly } from './weekly';
import { isArchive, playKey, todayKey, yesterdayKey } from './random';

export type ModeKey = 'classic' | 'quote' | 'splash' | 'ability' | 'emoji' | 'silhouette' | 'pixel' | 'item' | 'lore' | 'skin' | 'liar' | 'chrono' | 'rush' | 'grid' | 'runes' | 'recipe' | 'price' | 'odd' | 'memory';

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
export const MODE_KEYS: ModeKey[] = ['classic', 'quote', 'splash', 'ability', 'emoji', 'silhouette', 'pixel', 'item', 'lore', 'skin', 'liar', 'chrono', 'rush', 'grid', 'runes', 'recipe', 'price', 'odd', 'memory'];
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
  /** champions trouvés pendant une Survie */
  foundIds?: string[];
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

export function recordResult(input: ResultInput) {
  // Une partie d'archive compte comme une partie libre : pas d'impact sur les séries quotidiennes.
  const r: ResultInput = isArchive() ? { ...input, daily: false, flags: [...(input.flags ?? []), 'archive'] } : input;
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
  trackGame(r);
  checkAchievements(r, s);
  resultListeners.forEach((l) => l(r));
}

const resultListeners = new Set<(r: ResultInput) => void>();
/** Appelé après chaque partie enregistrée. */
export function onResult(l: (r: ResultInput) => void) {
  resultListeners.add(l);
}

/** Ensemble persistant de valeurs (champions trouvés, jours joués). */
function addToSet(key: string, values: string[]): number {
  let set: Set<string>;
  try {
    set = new Set(JSON.parse(localStorage.getItem(key) ?? '[]') as string[]);
  } catch {
    set = new Set();
  }
  values.forEach((v) => set.add(v));
  localStorage.setItem(key, JSON.stringify([...set]));
  return set.size;
}

function checkAchievements(r: ResultInput, s: GlobalStats) {
  const flags = new Set(r.flags ?? []);
  const found = [...(r.won && r.championId ? [r.championId] : []), ...(r.foundIds ?? [])];
  const champs = addToSet('hx:found:v1', found);
  if (trackWeekly(found)) {
    unlock('weekly_done');
    giveBonusChest();
  }
  if (champs >= 25) unlock('champs_25');
  if (champs >= 100) unlock('champs_100');
  if (r.daily) {
    const days = addToSet('hx:daily-days:v1', [todayKey()]);
    if (days >= 3) unlock('daily_3days');
  }
  if (r.mode === 'grid' && r.value === 9) unlock('grid_9');
  if (r.won && r.mode === 'runes' && (r.attempts ?? 99) <= 3) unlock('runes_3');
  if (r.mode === 'recipe' && flags.has('perfect')) unlock('recipe_all');
  if (r.mode === 'price' && (r.value ?? 0) >= 4) unlock('price_4');
  if (r.mode === 'odd' && flags.has('perfect')) unlock('odd_all');
  if (r.mode === 'memory' && flags.has('sharp')) unlock('memory_sharp');
  if (champs >= 173) unlock('champs_all');
  if (r.won && r.mode === 'classic' && r.attempts === 1) unlock('classic_1');
  if (r.won && r.mode === 'quote' && r.attempts === 1) unlock('quote_1');
  if (r.won && r.mode === 'ability' && (r.attempts ?? 99) <= 2) unlock('ability_1');
  if (r.won && flags.has('hardcore') && (r.attempts ?? 99) <= 3) unlock('hardcore_3');
  if (r.mode === 'rush' && (r.foundIds?.length ?? 0) >= 20) unlock('rush_20');
  if (r.mode === 'rush' && (r.value ?? 0) >= 6000) unlock('rush_6000');
  if (r.won && !r.daily && getEpoch() === 'old') unlock('epoch_old');
  if (flags.has('giveup')) unlock('giveup');
  if (new Date().getHours() < 5) unlock('night_owl');
  if (MODES.every((k) => s.modes[k].wins > 0)) unlock('all_modes');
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
  if (streak >= 15) unlock('streak_15');
  if (s.score >= 1000) unlock('score_1k');
  if (s.score >= 10000) unlock('score_10k');
  if (s.score >= 50000) unlock('score_50k');
  const played = MODES.reduce((n, k) => n + s.modes[k].played, 0);
  if (played >= 50) unlock('played_50');
  if (played >= 200) unlock('played_200');
  window.setTimeout(() => {
    const today = todayKey();
    const doneToday = MODES.filter((k) => isDailyDone(k, today)).length;
    if (doneToday === MODES.length) unlock('daily_all');
    // Coffre bonus pour 5 défis du jour terminés (une fois par jour).
    const flag = `hx:chest:daily5:${today}`;
    if (doneToday >= 5 && !localStorage.getItem(flag)) {
      localStorage.setItem(flag, '1');
      giveBonusChest();
    }
  }, 300);
}

export function addBonusPoints(points: number) {
  const s = loadStats();
  s.score += Math.round(points);
  save(s);
  if (s.score >= 1000) unlock('score_1k');
  if (s.score >= 10000) unlock('score_10k');
  if (s.score >= 50000) unlock('score_50k');
}

export function bestStreak(s: GlobalStats): number {
  return Math.max(...MODES.map((m) => s.modes[m].streak));
}

/* --- Sauvegarde des parties du jour --- */

export function loadDaily<T>(mode: ModeKey, date = playKey()): T | null {
  try {
    const raw = localStorage.getItem(`hx:daily:${mode}:${date}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Change quand les listes de champions, d'objets ou de questions changent : une partie du jour plus ancienne posait une autre énigme. */
const VERSION = 2;
export function loadRun<T>(mode: ModeKey): T | null {
  const s = loadDaily<T & { v?: number }>(mode);
  return s?.v === VERSION ? s : null;
}

export function saveDaily<T>(mode: ModeKey, state: T) {
  localStorage.setItem(`hx:daily:${mode}:${playKey()}`, JSON.stringify({ ...state, v: VERSION }));
  listeners.forEach((l) => l());
}

export function isDailyDone(mode: ModeKey, date = playKey()): boolean {
  const d = loadDaily<{ done?: boolean }>(mode, date);
  return !!d?.done;
}
