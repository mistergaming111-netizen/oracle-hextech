export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'premiere', name: 'Premier sang', description: 'Remporter ta première partie.', icon: '🩸' },
  { id: 'one_shot', name: 'Clairvoyance', description: 'Trouver un champion du premier coup.', icon: '🔮' },
  { id: 'classic_3', name: 'Esprit de déduction', description: 'Réussir le Classique en 3 essais ou moins.', icon: '🧠' },
  { id: 'streak_3', name: 'Sur la lancée', description: 'Atteindre une série de 3 victoires.', icon: '🔥' },
  { id: 'streak_7', name: 'Inarrêtable', description: 'Atteindre une série de 7 victoires.', icon: '☄️' },
  { id: 'hardcore', name: 'Sans filet', description: 'Gagner une partie Classique en Hardcore.', icon: '💀' },
  { id: 'splash_bw', name: 'Vision nocturne', description: 'Trouver un splash art en Noir & Blanc.', icon: '🌑' },
  { id: 'splash_350', name: 'Œil de lynx', description: 'Trouver un splash art zoomé à 350 %.', icon: '👁️' },
  { id: 'ability_key', name: 'Doigts de fée', description: 'Trouver la bonne touche d\'une compétence.', icon: '⌨️' },
  { id: 'quote_clean', name: 'Oreille absolue', description: 'Trouver une citation en 2 essais max sans indice.', icon: '🎧' },
  { id: 'emoji_1', name: 'Hiéroglyphes', description: 'Trouver le mode Émoji avec un seul émoji.', icon: '🏺' },
  { id: 'lore_8', name: 'Érudit', description: 'Obtenir au moins 8/10 au quiz Lore.', icon: '📜' },
  { id: 'lore_10', name: 'Archiviste suprême', description: 'Obtenir un parfait 10/10 au quiz Lore.', icon: '🏛️' },
  { id: 'rush_10', name: 'Sprinter', description: 'Trouver 10 champions en une Survie.', icon: '⚡' },
  { id: 'rush_combo', name: 'Surcharge', description: 'Atteindre le multiplicateur ×4 en Survie.', icon: '✖️' },
  { id: 'rush_3000', name: 'Tempête hextech', description: 'Marquer 3 000 points en une Survie.', icon: '🌩️' },
  { id: 'daily_all', name: 'Rituel quotidien', description: 'Terminer les 7 défis du jour.', icon: '📅' },
  { id: 'score_1k', name: 'Riche en hextech', description: 'Cumuler 1 000 points Hextech.', icon: '💎' },
  { id: 'score_10k', name: 'Magnat de Piltover', description: 'Cumuler 10 000 points Hextech.', icon: '🏦' },
  { id: 'played_50', name: 'Vétéran de la Faille', description: 'Jouer 50 parties.', icon: '🎖️' },
  { id: 'codex_10', name: 'Bibliothécaire', description: 'Consulter 10 fiches du Codex.', icon: '📚' },
  { id: 'music', name: 'Mélomane', description: 'Activer la musique d\'ambiance.', icon: '🎵' },
];

const KEY = 'hx:achievements:v1';
type Listener = (a: Achievement) => void;
const listeners = new Set<Listener>();
const changeListeners = new Set<() => void>();

export function unlockedMap(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, string>;
  } catch {
    return {};
  }
}

export function unlock(id: string) {
  const map = unlockedMap();
  if (map[id]) return;
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a) return;
  map[id] = new Date().toISOString();
  localStorage.setItem(KEY, JSON.stringify(map));
  listeners.forEach((l) => l(a));
  changeListeners.forEach((l) => l());
}

export function onUnlock(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function onAchievementsChange(l: () => void) {
  changeListeners.add(l);
  return () => {
    changeListeners.delete(l);
  };
}

/* Compteur de fiches consultées dans le Codex */
export function trackCodexView(id: string) {
  const k = 'hx:codex-seen';
  const seen = new Set<string>(JSON.parse(localStorage.getItem(k) ?? '[]') as string[]);
  seen.add(id);
  localStorage.setItem(k, JSON.stringify([...seen]));
  if (seen.size >= 10) unlock('codex_10');
}
