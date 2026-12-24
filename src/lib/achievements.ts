import { getLang, L } from './i18n';
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  /** succès secret : caché tant qu'il n'est pas débloqué */
  secret?: boolean;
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
  { id: 'daily_all', name: 'Rituel quotidien', description: 'Terminer tous les défis du jour.', icon: '📅' },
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
  { id: 'all_modes', name: 'Polyvalent', description: 'Gagner au moins une fois dans chaque mode quotidien.', icon: '🎯' },
  { id: 'daily_3days', name: 'Assidu', description: 'Terminer un défi du jour 3 jours différents.', icon: '🗓️' },
  { id: 'champs_25', name: 'Collectionneur', description: 'Trouver 25 champions différents.', icon: '🃏' },
  { id: 'champs_100', name: 'Maître du roster', description: 'Trouver 100 champions différents.', icon: '🎴' },
  { id: 'codex_50', name: 'Encyclopédiste', description: 'Consulter 50 fiches du Codex.', icon: '📖' },
  { id: 'codex_all', name: 'Omniscient', description: 'Consulter les fiches de tous les champions.', icon: '🧿' },
  { id: 'epoch_old', name: 'Archéologue', description: 'Gagner en Infini avec le filtre « Anciens ».', icon: '🦴' },
  { id: 'night_owl', name: 'Oiseau de nuit', description: 'Terminer une partie entre minuit et 5 h.', icon: '🦉' },
  { id: 'weekly_done', name: 'Champion de la semaine', description: 'Terminer un défi de la semaine.', icon: '🏅' },
  { id: 'chest_first', name: 'Première fortune', description: 'Ouvrir un coffre Hextech.', icon: '🧰' },
  { id: 'shop_first', name: 'Client fidèle', description: 'Acheter un objet dans la boutique.', icon: '🛍️' },
  { id: 'theme', name: 'Décorateur', description: 'Changer le thème visuel du site.', icon: '🎨' },
  { id: 'duel_play', name: 'Rivalité amicale', description: 'Terminer un Duel canapé.', icon: '🤝' },
  { id: 'friend_challenge', name: 'Maître du piège', description: 'Créer un défi entre amis.', icon: '🪤' },
  { id: 'tutorial', name: 'Apprenti invocateur', description: 'Terminer le tutoriel.', icon: '🎓' },
  { id: 'egg_konami', name: 'Code ancestral', description: 'Taper un code légendaire au clavier.', icon: '🕹️', secret: true },
  { id: 'egg_poro', name: 'Ami des poros', description: 'Appeler un poro.', icon: '🐾', secret: true },
  { id: 'egg_logo', name: 'Surcharge hextech', description: 'Cliquer 7 fois sur le logo.', icon: '💠', secret: true },
  { id: 'grid_9', name: 'Neuf sur neuf', description: 'Remplir toute la Grille.', icon: '🔲' },
  { id: 'runes_3', name: 'Maître des runes', description: 'Déchiffrer un nom en 3 lignes ou moins.', icon: '🔠' },
  { id: 'recipe_all', name: 'Artisan de légende', description: 'Réussir les 5 recettes d’une partie.', icon: '⚒️' },
  { id: 'price_4', name: 'Œil de marchand', description: 'Tomber juste sur 4 prix d’une partie.', icon: '🪙' },
  { id: 'odd_all', name: 'Détective', description: 'Trouver les 5 intrus d’une partie.', icon: '🕵️' },
  { id: 'memory_sharp', name: 'Mémoire d’éléphant', description: 'Finir Mémoire avec deux fois moins d’erreurs que de paires.', icon: '🐘' },
  { id: 'smite_5', name: 'Main sûre', description: 'Voler 5 monstres d’affilée au Châtiment.', icon: '⚡' },
  { id: 'smite_12', name: 'Cauchemar des junglers', description: 'Voler 12 monstres d’affilée au Châtiment.', icon: '🐲' },
  { id: 'cs_40', name: 'Bon farmeur', description: 'Achever 40 sbires en une partie.', icon: '🌾' },
  { id: 'cs_70', name: 'Phase de lane parfaite', description: 'Achever 70 sbires en une partie.', icon: '🚜' },
  { id: 'forge_first', name: 'Première fournée', description: 'Récolter un cristal à la Fonderie.', icon: '🔥' },
  { id: 'forge_50', name: 'Maître fondeur', description: 'Récolter 50 cristaux.', icon: '🏭' },
  { id: 'mission_first', name: 'Retour de mission', description: 'Terminer une mission.', icon: '🧭' },
  { id: 'contracts_all', name: 'Contrat rempli', description: 'Terminer les 3 contrats du jour.', icon: '🖋️' },
  { id: 'gift_7', name: 'Habitué', description: 'Ouvrir 7 cadeaux du jour.', icon: '🎁' },
  { id: 'pass_full', name: 'Bout du passe', description: 'Atteindre le dernier palier du passe du mois.', icon: '🎫' },
  { id: 'mastery_5', name: 'Champion fétiche', description: 'Atteindre la maîtrise 5 avec un champion.', icon: '💠' },
  { id: 'mastery_7', name: 'Une seule tête', description: 'Atteindre la maîtrise 7 avec un champion.', icon: '🔱' },
  { id: 'champs_all', name: 'Roster complet', description: 'Trouver tous les champions.', icon: '🌌' },
  { id: 'shop_10', name: 'Garde-robe', description: 'Posséder 10 cosmétiques.', icon: '👘' },
  { id: 'mixer', name: 'Ingénieur du son', description: 'Régler un volume.', icon: '🎚️' },
  { id: 'backup', name: 'Copie de sûreté', description: 'Enregistrer une sauvegarde.', icon: '💾' },
  { id: 'giveup', name: 'Repli stratégique', description: 'Abandonner une partie. Ça arrive aux meilleurs.', icon: '🚩' },
  { id: 'land_1', name: L('Première terre libre', 'First free land'), description: L('Libérer une région de Runeterra.', 'Free a region of Runeterra.'), icon: '🚩' },
  { id: 'land_6', name: L('Cartographe armé', 'Armed cartographer'), description: L('Libérer 6 régions.', 'Free 6 regions.'), icon: '🗺️' },
  { id: 'land_all', name: L('Runeterra unie', 'Runeterra united'), description: L('Libérer les 13 régions.', 'Free all 13 regions.'), icon: '🌍' },
  { id: 'rank_gold', name: L('Fini le bois', 'Out of the woods'), description: L('Atteindre l’Or en ligue.', 'Reach Gold in the league.'), icon: '🥇' },
  { id: 'rank_diamond', name: L('Taille parfaite', 'Perfect cut'), description: L('Atteindre le Diamant en ligue.', 'Reach Diamond in the league.'), icon: '💠' },
  { id: 'rank_top', name: L('Tout en haut', 'Top of the ladder'), description: L('Atteindre Challenger en ligue.', 'Reach Challenger in the league.'), icon: '👑' },
  { id: 'card_30', name: L('Classeur entamé', 'Binder started'), description: L('Posséder 30 cartes différentes.', 'Own 30 different cards.'), icon: '🃏' },
  { id: 'card_100', name: L('Collection sérieuse', 'Serious collection'), description: L('Posséder 100 cartes différentes.', 'Own 100 different cards.'), icon: '🗃️' },
  { id: 'card_all', name: L('Sans un trou', 'No gaps'), description: L('Posséder toutes les cartes.', 'Own every card.'), icon: '📚' },
  { id: 'card_merge', name: L('Deux font mieux', 'Better together'), description: L('Fusionner une carte.', 'Merge a card.'), icon: '⭐' },
  { id: 'card_5', name: L('Cinq étoiles', 'Five stars'), description: L('Porter une carte à 5 étoiles.', 'Bring a card to 5 stars.'), icon: '🌟' },
  { id: 'arena_5', name: L('Équipe soudée', 'Tight-knit team'), description: L('Battre le 5e adversaire de l’arène.', 'Beat the 5th arena opponent.'), icon: '⚔️' },
  { id: 'arena_20', name: L('Vestiaire redouté', 'Feared line-up'), description: L('Battre le 20e adversaire de l’arène.', 'Beat the 20th arena opponent.'), icon: '🏟️' },
  { id: 'ghost_1', name: L('Dans le rétroviseur', 'In the mirror'), description: L('Battre ton fantôme.', 'Beat your ghost.'), icon: '👻' },
  { id: 'wheel_jackpot', name: L('La bonne case', 'The right slice'), description: L('Tomber sur le gros lot de la roue.', 'Hit the wheel jackpot.'), icon: '🎡' },
  { id: 'combo_5', name: L('Cinq d’affilée', 'Five in a row'), description: L('Gagner 5 parties de suite, tous modes confondus.', 'Win 5 games in a row across all modes.'), icon: '🔥' },
  { id: 'combo_10', name: L('Personne ne m’arrête', 'Nobody stops me'), description: L('Gagner 10 parties de suite, tous modes confondus.', 'Win 10 games in a row across all modes.'), icon: '🌋' },
  { id: 'flame_7', name: L('Une semaine allumée', 'A week alight'), description: L('Jouer 7 jours de suite.', 'Play 7 days in a row.'), icon: '🕯️' },
  { id: 'flame_30', name: L('Feu éternel', 'Eternal fire'), description: L('Jouer 30 jours de suite.', 'Play 30 days in a row.'), icon: '🏮' },
  { id: 'season_full', name: L('Esprit de saison', 'Season spirit'), description: L('Obtenir tous les cadeaux d’un événement.', 'Claim every gift of an event.'), icon: '🎁' },
];

/** Textes anglais des succès. */
const EN: Record<string, [string, string]> = {
  premiere: ['First Blood', 'Win your first game.'],
  one_shot: ['Clairvoyance', 'Find a champion on the first try.'],
  classic_3: ['Deductive Mind', 'Beat Classic in 3 guesses or fewer.'],
  streak_3: ['On a Roll', 'Reach a 3-win streak.'],
  streak_7: ['Unstoppable', 'Reach a 7-win streak.'],
  hardcore: ['No Safety Net', 'Win a Classic game in Hardcore.'],
  splash_bw: ['Night Vision', 'Find a splash art in Black & White.'],
  splash_350: ['Eagle Eye', 'Find a splash art zoomed at 350%.'],
  ability_key: ['Nimble Fingers', 'Find the right key of an ability.'],
  quote_clean: ['Perfect Pitch', 'Find a quote in 2 guesses max without a hint.'],
  emoji_1: ['Hieroglyphs', 'Solve Emoji mode with a single emoji.'],
  lore_8: ['Scholar', 'Score at least 8/10 in the Lore quiz.'],
  lore_10: ['Supreme Archivist', 'Score a perfect 10/10 in the Lore quiz.'],
  rush_10: ['Sprinter', 'Find 10 champions in one Survival.'],
  rush_combo: ['Overload', 'Reach the ×4 multiplier in Survival.'],
  rush_3000: ['Hextech Storm', 'Score 3,000 points in one Survival.'],
  daily_all: ['Daily Ritual', 'Finish every daily challenge.'],
  score_1k: ['Hextech Rich', 'Earn 1,000 Hextech points.'],
  score_10k: ['Piltover Tycoon', 'Earn 10,000 Hextech points.'],
  played_50: ['Rift Veteran', 'Play 50 games.'],
  codex_10: ['Librarian', 'View 10 Codex entries.'],
  music: ['Music Lover', 'Turn on the ambient music.'],
  classic_1: ['Prophet', 'Beat Classic on the first try.'],
  quote_1: ['Echo of the Past', 'Find a quote on the first try.'],
  ability_1: ['Rune Reader', 'Find an ability while its icon is still blurred.'],
  hardcore_3: ['Executioner', 'Win in Hardcore in 3 guesses or fewer.'],
  streak_15: ['Living Legend', 'Reach a 15-win streak.'],
  played_200: ['Keeper of the Archives', 'Play 200 games.'],
  score_50k: ['Treasure of Shurima', 'Earn 50,000 Hextech points.'],
  rush_20: ['Noxian Rush', 'Find 20 champions in one Survival.'],
  rush_6000: ['Hurricane', 'Score 6,000 points in one Survival.'],
  all_modes: ['Versatile', 'Win at least once in every daily mode.'],
  daily_3days: ['Dedicated', 'Finish a daily challenge on 3 different days.'],
  champs_25: ['Collector', 'Find 25 different champions.'],
  champs_100: ['Roster Master', 'Find 100 different champions.'],
  codex_50: ['Encyclopedist', 'View 50 Codex entries.'],
  codex_all: ['Omniscient', 'View every champion’s entry.'],
  epoch_old: ['Archaeologist', 'Win in Endless with the “Old” filter.'],
  night_owl: ['Night Owl', 'Finish a game between midnight and 5 a.m.'],
  weekly_done: ['Champion of the Week', 'Finish a weekly challenge.'],
  chest_first: ['First Fortune', 'Open a Hextech chest.'],
  shop_first: ['Loyal Customer', 'Buy an item in the shop.'],
  theme: ['Decorator', 'Change the site’s visual theme.'],
  duel_play: ['Friendly Rivalry', 'Finish a Couch Duel.'],
  friend_challenge: ['Trap Master', 'Create a friend challenge.'],
  tutorial: ['Apprentice Summoner', 'Finish the tutorial.'],
  egg_konami: ['Ancestral Code', 'Type a legendary code on the keyboard.'],
  egg_poro: ['Poro Pal', 'Summon a poro.'],
  egg_logo: ['Hextech Overload', 'Click the logo 7 times.'],
  grid_9: ['Nine Out of Nine', 'Fill the whole Grid.'],
  runes_3: ['Runemaster', 'Decipher a name in 3 rows or fewer.'],
  recipe_all: ['Legendary Artisan', 'Get all 5 recipes right in one game.'],
  price_4: ['Merchant’s Eye', 'Nail 4 prices in one game.'],
  odd_all: ['Detective', 'Find all 5 odd ones out in one game.'],
  memory_sharp: ['Elephant Memory', 'Finish Memory with half as many misses as pairs.'],
  smite_5: ['Steady Hand', 'Steal 5 monsters in a row in Smite.'],
  smite_12: ['Jungler’s Nightmare', 'Steal 12 monsters in a row in Smite.'],
  cs_40: ['Good Farmer', 'Last-hit 40 minions in one game.'],
  cs_70: ['Perfect Laning', 'Last-hit 70 minions in one game.'],
  forge_first: ['First Batch', 'Collect a crystal at the Foundry.'],
  forge_50: ['Master Smelter', 'Collect 50 crystals.'],
  mission_first: ['Mission Complete', 'Finish a mission.'],
  contracts_all: ['Signed and Sealed', 'Finish all 3 daily contracts.'],
  gift_7: ['Regular', 'Open 7 daily gifts.'],
  pass_full: ['End of the Pass', 'Reach the last tier of the monthly pass.'],
  mastery_5: ['Favourite', 'Reach mastery 5 with a champion.'],
  mastery_7: ['One-Trick', 'Reach mastery 7 with a champion.'],
  champs_all: ['Full Roster', 'Find every champion.'],
  shop_10: ['Wardrobe', 'Own 10 cosmetics.'],
  mixer: ['Sound Engineer', 'Adjust a volume.'],
  backup: ['Safety Copy', 'Save a backup.'],
  giveup: ['Strategic Retreat', 'Give up a game. It happens to the best.'],
};
if (getLang() === 'en') for (const a of ACHIEVEMENTS) if (EN[a.id]) [a.name, a.description] = EN[a.id];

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
