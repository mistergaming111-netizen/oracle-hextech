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
  { id: 'quote_clean', name: 'Oreille absolue', description: 'Trouver une citation en 2 essais max sans indice.', icon: '🎶' },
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
  { id: 'classic_1', name: 'Prophète', description: 'Réussir le Classique du premier coup.', icon: '🌟' },
  { id: 'quote_1', name: 'Écho du passé', description: 'Trouver une citation du premier coup.', icon: '🗣️' },
  { id: 'ability_1', name: 'Lecteur de runes', description: 'Trouver une compétence avec l\'icône encore floue.', icon: '🔍' },
  { id: 'hardcore_3', name: 'Exécuteur', description: 'Gagner en Hardcore en 3 essais ou moins.', icon: '🗡️' },
  { id: 'streak_15', name: 'Légende vivante', description: 'Atteindre une série de 15 victoires.', icon: '👑' },
  { id: 'played_200', name: 'Gardien des Archives', description: 'Jouer 200 parties.', icon: '🗝️' },
  { id: 'score_50k', name: 'Trésor de Shurima', description: 'Cumuler 50 000 points Hextech.', icon: '🏆' },
  { id: 'rush_20', name: 'Ruée de Noxus', description: 'Trouver 20 champions en une Survie.', icon: '🐺' },
  { id: 'rush_6000', name: 'Ouragan', description: 'Marquer 6 000 points en une Survie.', icon: '🌀' },
  { id: 'all_modes', name: 'Polyvalent', description: 'Gagner au moins une fois dans chacun des 7 modes.', icon: '🎯' },
  { id: 'daily_3days', name: 'Assidu', description: 'Terminer un défi du jour 3 jours différents.', icon: '🗓️' },
  { id: 'champs_25', name: 'Collectionneur', description: 'Trouver 25 champions différents.', icon: '🃏' },
  { id: 'champs_100', name: 'Maître du roster', description: 'Trouver 100 champions différents.', icon: '🎴' },
  { id: 'codex_50', name: 'Encyclopédiste', description: 'Consulter 50 fiches du Codex.', icon: '📖' },
  { id: 'codex_all', name: 'Omniscient', description: 'Consulter les fiches de tous les champions.', icon: '🧿' },
  { id: 'epoch_old', name: 'Archéologue', description: 'Gagner en Infini avec le filtre « Anciens ».', icon: '🦴' },
  { id: 'night_owl', name: 'Oiseau de nuit', description: 'Terminer une partie entre minuit et 5 h.', icon: '🦉' },
  { id: 'giveup', name: 'Repli stratégique', description: 'Abandonner une partie. Ça arrive aux meilleurs.', icon: '🚩' },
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

const TOTAL_CHAMPIONS = 169;

/* Compteur de fiches consultées dans le Codex */
export function trackCodexView(id: string) {
  const k = 'hx:codex-seen';
  const seen = new Set<string>(JSON.parse(localStorage.getItem(k) ?? '[]') as string[]);
  seen.add(id);
  localStorage.setItem(k, JSON.stringify([...seen]));
  if (seen.size >= 10) unlock('codex_10');
  if (seen.size >= 50) unlock('codex_50');
  if (seen.size >= TOTAL_CHAMPIONS) unlock('codex_all');
}
