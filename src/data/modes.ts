import {
  ArrowDownUp, BookOpenText, Brain, CalendarDays, Crosshair, Ghost, Grid3x3, Image as ImageIcon, LayoutGrid, Link2, Map as MapIcon,
  Palette, Quote, ShoppingBag, Smile, Sparkles, Store, Swords, Timer, UserCircle, VenetianMask, type LucideIcon,
} from 'lucide-react';
import { L } from '../lib/i18n';
import type { ModeKey } from '../lib/storage';

export type Route =
  | 'home' | 'classique' | 'citation' | 'splash' | 'competence' | 'emoji' | 'lore' | 'survie'
  | 'silhouette' | 'pixel' | 'skin' | 'chrono' | 'mensonge' | 'objets' | 'duel' | 'defi'
  | 'codex' | 'profil' | 'album' | 'archive' | 'boutique' | 'carte';

export type ModeCategory = 'guess' | 'quiz' | 'arcade';

export interface ModeMeta {
  /** clé de statistiques ; absente pour les modes sans Mode Jour (Duel, Défi entre amis) */
  key: ModeKey | null;
  route: Route;
  name: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  numeral: string;
  category: ModeCategory;
  rules: string[];
  isNew?: boolean;
}

export const MODES: ModeMeta[] = [
  {
    key: 'classic', route: 'classique', numeral: 'I', category: 'guess', icon: Crosshair,
    name: L('Classique', 'Classic'), short: L('Classique', 'Classic'),
    tagline: L('Déduis le champion par ses attributs', 'Deduce the champion from its attributes'),
    description: L('Genre, postes, espèce, ressource, portée, régions, année : chaque essai révèle des indices colorés.', 'Gender, positions, species, resource, range, regions, year: every guess reveals colour-coded clues.'),
    rules: [
      L('Propose un champion : sa ligne se révèle tuile par tuile.', 'Guess a champion: its row flips tile by tile.'),
      L('🟩 vert = attribut identique · 🟧 orange = au moins un élément en commun · 🟥 rouge = aucun point commun.', '🟩 green = same attribute · 🟧 orange = at least one shared element · 🟥 red = nothing in common.'),
      L("Pour l'année, la flèche indique si le champion mystère est plus récent ⬆️ ou plus ancien ⬇️.", 'For the year, the arrow tells you whether the mystery champion is newer ⬆️ or older ⬇️.'),
      L("L'indice « Titre » se débloque après 4 essais, l'« Extrait de lore » après 7.", 'The “Title” clue unlocks after 4 guesses, the “Lore excerpt” after 7.'),
    ],
  },
  {
    key: 'quote', route: 'citation', numeral: 'II', category: 'guess', icon: Quote,
    name: L('Citation', 'Quote'), short: L('Citation', 'Quote'),
    tagline: L('Reconnais une réplique culte', 'Recognise an iconic line'),
    description: L('Une phrase gravée sur un parchemin Hextech. À qui appartient cette voix ?', 'A line engraved on a Hextech scroll. Whose voice is it?'),
    rules: [
      L('Lis la réplique gravée sur le parchemin et trouve le champion qui la prononce.', 'Read the line on the scroll and find the champion who says it.'),
      L('Après 3 échecs, tu peux révéler UN indice : sa région ou son rôle.', 'After 3 misses you can reveal ONE clue: their region or their role.'),
      L("Moins tu fais d'essais, plus tu gagnes de points Hextech.", 'The fewer guesses you need, the more Hextech points you earn.'),
    ],
  },
  {
    key: 'splash', route: 'splash', numeral: 'III', category: 'guess', icon: ImageIcon,
    name: 'Splash Art', short: 'Splash',
    tagline: L("Identifie un fragment d'illustration", 'Identify a fragment of artwork'),
    description: L("Zoom à 350 % sur un splash art. Chaque erreur dévoile un peu plus l'image.", 'A 350% zoom on a splash art. Every miss reveals more of the picture.'),
    rules: [
      L("L'illustration démarre zoomée à 350 % sur une zone aléatoire, avec un skin au hasard.", 'The artwork starts zoomed to 350% on a random spot, with a random skin.'),
      L('Chaque erreur dézoome : 350 → 260 → 190 → 140 → 100 %.', 'Every miss zooms out: 350 → 260 → 190 → 140 → 100%.'),
      L('Le bouton Noir & Blanc corse le défi : ta grille de partage le signale.', 'The Black & White toggle makes it harder, and your share grid shows it.'),
    ],
  },
  {
    key: 'ability', route: 'competence', numeral: 'IV', category: 'guess', icon: Sparkles,
    name: L('Compétence', 'Ability'), short: L('Sort', 'Ability'),
    tagline: L('Retrouve le lanceur du sort', 'Find who casts this spell'),
    description: L('Une description de compétence au nom scellé. Bonus : devine la touche.', 'An ability description with a sealed name. Bonus: guess the key.'),
    rules: [
      L("Lis la description d'une compétence dont le nom est scellé ; son icône floutée se précise à chaque erreur.", 'Read the description of a sealed ability; its blurred icon sharpens with every miss.'),
      L('Trouve le champion qui la possède.', 'Find the champion who owns it.'),
      L('Bonus : devine ensuite la touche (Passif, Q, W, E, R) pour des points supplémentaires.', 'Bonus: then guess the key (Passive, Q, W, E, R) for extra points.'),
    ],
  },
  {
    key: 'emoji', route: 'emoji', numeral: 'V', category: 'guess', icon: Smile,
    name: L('Émoji', 'Emoji'), short: L('Émoji', 'Emoji'),
    tagline: L('Décrypte le champion en émojis', 'Decode the champion in emojis'),
    description: L('Cinq émojis, révélés un à un. Sauras-tu lire entre les pictogrammes ?', 'Five emojis, revealed one by one. Can you read between the pictograms?'),
    rules: [
      L('Le champion mystère est décrit par 5 émojis, du plus vague au plus évident.', 'The mystery champion is described by 5 emojis, from vaguest to most obvious.'),
      L('Au départ, un seul émoji est visible : chaque erreur en révèle un de plus.', 'Only one emoji is visible at first: every miss reveals another.'),
      L('Trouve-le avec un seul émoji pour décrocher le succès « Hiéroglyphes ».', 'Find it with a single emoji to earn the “Hieroglyphs” achievement.'),
    ],
  },
  {
    key: 'silhouette', route: 'silhouette', numeral: 'VI', category: 'guess', icon: Ghost, isNew: true,
    name: 'Silhouette', short: 'Silhouette',
    tagline: L("Reconnais le champion dans l'ombre", 'Recognise the champion in the shadows'),
    description: L("Le champion n'est qu'une ombre noire. Chaque erreur ramène un peu de lumière.", 'The champion is nothing but a black shadow. Every miss brings back some light.'),
    rules: [
      L("L'illustration du champion est plongée dans l'ombre : seule sa silhouette se devine.", "The champion's artwork is plunged into darkness: only the silhouette shows."),
      L('Chaque erreur éclaire un peu plus le portrait, jusqu’aux couleurs complètes.', 'Every miss lights the portrait a little more, up to full colour.'),
      L('Trouve-le dans le noir complet pour un maximum de points.', 'Find it in total darkness for maximum points.'),
    ],
  },
  {
    key: 'pixel', route: 'pixel', numeral: 'VII', category: 'guess', icon: Grid3x3, isNew: true,
    name: 'Pixel', short: 'Pixel',
    tagline: L('Devine sous les gros pixels', 'Guess beneath the big pixels'),
    description: L("Un portrait réduit à quelques blocs de couleur, qui s'affine à chaque essai raté.", 'A portrait reduced to a few colour blocks, refined with every miss.'),
    rules: [
      L("Le portrait du champion est pixelisé à l'extrême.", "The champion's portrait is extremely pixelated."),
      L('Chaque erreur divise la taille des pixels : 48 → 32 → 20 → 12 → 6 → net.', 'Every miss shrinks the pixels: 48 → 32 → 20 → 12 → 6 → sharp.'),
      L('Astuce : plisse les yeux ou recule de ton écran !', 'Tip: squint or lean back from your screen!'),
    ],
  },
  {
    key: 'item', route: 'objets', numeral: 'VIII', category: 'guess', icon: ShoppingBag, isNew: true,
    name: L('Objets', 'Items'), short: L('Objets', 'Items'),
    tagline: L('Reconnais un objet de la boutique', 'Recognise a shop item'),
    description: L("Statistiques, prix et icône floutée : retrouve l'objet de la Faille.", 'Stats, price and a blurred icon: find the Rift item.'),
    rules: [
      L("Tu vois le prix et les statistiques d'un objet de la Faille de l'invocateur.", "You see the price and stats of a Summoner's Rift item."),
      L("Son icône est floutée et se précise à chaque erreur ; l'effet unique se dévoile après 3 essais.", 'Its icon is blurred and sharpens with every miss; the unique effect unlocks after 3 guesses.'),
      L("Tape le nom de l'objet : la recherche ignore les accents.", 'Type the item name: the search ignores accents.'),
    ],
  },
  {
    key: 'lore', route: 'lore', numeral: 'IX', category: 'quiz', icon: Brain,
    name: L('Lore & Régions', 'Lore & Regions'), short: 'Lore',
    tagline: L('Prouve ta maîtrise de Runeterra', 'Prove your mastery of Runeterra'),
    description: L("10 questions sur l'histoire, les rivalités et les factions, avec ou sans chrono.", '10 questions on history, rivalries and factions, timed or relaxed.'),
    rules: [
      L('10 questions tirées des archives : histoire, rivalités, factions, événements.', '10 questions from the archives: history, rivalries, factions, events.'),
      L('Chrono : 20 s par question, la vitesse rapporte des points bonus. Détente : sans limite de temps.', 'Timed: 20 s per question, speed earns bonus points. Relaxed: no time limit.'),
      L("Une explication détaillée suit chaque réponse : c'est le moment d'apprendre le lore !", 'A detailed explanation follows each answer: time to learn the lore!'),
    ],
  },
  {
    key: 'skin', route: 'skin', numeral: 'X', category: 'quiz', icon: Palette, isNew: true,
    name: 'Skin', short: 'Skin',
    tagline: L('Retrouve le nom exact du skin', 'Find the exact skin name'),
    description: L('Un splash de skin, quatre noms possibles. Cinq manches pour prouver ton œil.', 'One skin splash, four possible names. Five rounds to prove your eye.'),
    rules: [
      L("Un splash art de skin s'affiche : choisis son nom exact parmi 4 propositions.", 'A skin splash art appears: pick its exact name out of 4 options.'),
      L('Attention aux pièges : plusieurs propositions peuvent appartenir au même champion.', 'Watch out: several options can belong to the same champion.'),
      L('5 manches, la rapidité rapporte des points bonus.', '5 rounds, speed earns bonus points.'),
    ],
  },
  {
    key: 'liar', route: 'mensonge', numeral: 'XI', category: 'quiz', icon: VenetianMask, isNew: true,
    name: L('Qui ment ?', 'Spot the Lie'), short: L('Mensonge', 'Lie'),
    tagline: L('Démasque la fausse affirmation', 'Unmask the false statement'),
    description: L('Trois affirmations sur un champion, une seule est fausse. À toi de la débusquer.', 'Three statements about a champion, only one is false. Find it.'),
    rules: [
      L('Un champion, trois affirmations : deux sont vraies, une est fausse.', 'One champion, three statements: two are true, one is false.'),
      L('Clique sur celle qui ment. La vérité est révélée après chaque réponse.', 'Click the lie. The truth is revealed after each answer.'),
      L('5 manches par partie.', '5 rounds per game.'),
    ],
  },
  {
    key: 'chrono', route: 'chrono', numeral: 'XII', category: 'quiz', icon: ArrowDownUp, isNew: true,
    name: L('Chrono-tri', 'Timeline'), short: L('Chrono', 'Timeline'),
    tagline: L('Remets les champions dans l’ordre de sortie', 'Put the champions in release order'),
    description: L('Cinq champions à classer du plus ancien au plus récent, par glisser-déposer.', 'Five champions to sort from oldest to newest, by drag and drop.'),
    rules: [
      L('Fais glisser les 5 champions pour les classer du plus ancien (en haut) au plus récent (en bas).', 'Drag the 5 champions to sort them from oldest (top) to newest (bottom).'),
      L('Tu as 3 tentatives : après chacune, les champions bien placés deviennent verts.', 'You get 3 attempts: after each one, correctly placed champions turn green.'),
      L('Les années de sortie sont révélées à la fin.', 'Release years are revealed at the end.'),
    ],
  },
  {
    key: 'rush', route: 'survie', numeral: 'XIII', category: 'arcade', icon: Timer,
    name: L('Survie', 'Survival'), short: L('Survie', 'Survival'),
    tagline: L('60 secondes, enchaîne les champions', '60 seconds, chain the champions'),
    description: L('Indices flash : titre, région, rôle. +4 s par bonne réponse et combo croissant.', 'Flash clues: title, region, role. +4 s per correct answer and a growing combo.'),
    rules: [
      L("Tu as 60 secondes. Des indices flash s'affichent : titre, région et rôle.", 'You have 60 seconds. Flash clues appear: title, region and role.'),
      L('Chaque bonne réponse ajoute +4 s et fait grimper le combo (×1,5 toutes les 3 réponses, jusqu’à ×4).', 'Each correct answer adds +4 s and raises the combo (×1.5 every 3 answers, up to ×4).'),
      L('Une erreur brise le combo ; passer coûte 3 s. En Mode Jour, une seule tentative.', 'A miss breaks the combo; skipping costs 3 s. In Daily mode you get a single attempt.'),
    ],
  },
  {
    key: null, route: 'duel', numeral: 'XIV', category: 'arcade', icon: Swords, isNew: true,
    name: L('Duel canapé', 'Couch Duel'), short: 'Duel',
    tagline: L('Deux joueurs, un écran, un vainqueur', 'Two players, one screen, one winner'),
    description: L('Chacun son tour sur le même écran : le premier à trouver le champion marque le point.', 'Take turns on the same screen: the first to find the champion scores.'),
    rules: [
      L('Entrez vos pseudos : les joueurs jouent chacun leur tour sur le même appareil.', 'Enter your names: players take turns on the same device.'),
      L("Chaque manche propose un type d'indice au hasard. Une erreur passe la main et dévoile un indice de plus.", 'Each round uses a random clue type. A miss passes the turn and reveals one more clue.'),
      L('Le premier à 5 points remporte le duel.', 'First to 5 points wins the duel.'),
    ],
  },
  {
    key: null, route: 'defi', numeral: 'XV', category: 'arcade', icon: Link2, isNew: true,
    name: L('Défi entre amis', 'Friend Challenge'), short: L('Défi', 'Challenge'),
    tagline: L('Piège tes potes avec un lien secret', 'Trap your friends with a secret link'),
    description: L('Choisis un champion, envoie le lien : ton ami doit le deviner au Classique.', 'Pick a champion, send the link: your friend must guess it in Classic.'),
    rules: [
      L('Choisis le champion mystère et ajoute un petit message si tu veux.', 'Choose the mystery champion and add a short message if you like.'),
      L('Le site génère un lien secret : le nom du champion n’y apparaît pas en clair.', 'The site generates a secret link: the champion name is not visible in it.'),
      L('Ton ami joue au Classique contre ton champion, puis te renvoie son score.', 'Your friend plays Classic against your champion, then sends back their score.'),
    ],
  },
];

export const CATEGORIES: { id: ModeCategory; name: string; hint: string }[] = [
  { id: 'guess', name: L('Devinettes', 'Guessing'), hint: L('Trouve le champion caché', 'Find the hidden champion') },
  { id: 'quiz', name: L('Quiz', 'Quizzes'), hint: L('Teste tes connaissances', 'Test your knowledge') },
  { id: 'arcade', name: 'Arcade', hint: L('Chrono, duels et défis', 'Timers, duels and challenges') },
];

/** Modes avec Mode Jour et statistiques. */
export const DAILY_MODES = MODES.filter((m): m is ModeMeta & { key: ModeKey } => m.key !== null);

export const EXTRA_PAGES: { route: Route; name: string; description: string; icon: LucideIcon }[] = [
  { route: 'codex', name: 'Codex', description: L('Parcours les archives de tous les champions, filtre par région et rôle.', 'Browse every champion, filtered by region and role.'), icon: BookOpenText },
  { route: 'carte', name: L('Carte', 'Map'), description: L('Explore les régions de Runeterra et leurs champions.', 'Explore the regions of Runeterra and their champions.'), icon: MapIcon },
  { route: 'album', name: 'Album', description: L('Ta collection de champions trouvés.', 'Your collection of found champions.'), icon: LayoutGrid },
  { route: 'archive', name: 'Archives', description: L('Rejoue les défis du jour des 30 derniers jours.', 'Replay the daily challenges of the last 30 days.'), icon: CalendarDays },
  { route: 'boutique', name: L('Boutique', 'Shop'), description: L('Dépense ton essence contre des thèmes, bordures et titres.', 'Spend your essence on themes, borders and titles.'), icon: Store },
  { route: 'profil', name: L('Profil', 'Profile'), description: L('Ton invocateur, ton niveau et tes coffres.', 'Your summoner, level and chests.'), icon: UserCircle },
];

export const CODEX_META = { route: 'codex' as Route, name: 'Codex', description: EXTRA_PAGES[0].description, icon: BookOpenText };

export function modeByRoute(r: Route): ModeMeta | undefined {
  return MODES.find((m) => m.route === r);
}

export function modeByKey(k: ModeKey): ModeMeta {
  return MODES.find((m) => m.key === k)!;
}
