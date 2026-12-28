import {
  ArrowDownUp, BadgeCent, BookOpenText, Brain, Ghost as GhostIcon, Trophy, WalletCards, Shield, CalendarDays, Crosshair, Factory, Ghost, Grid2x2Check, Grid3x3, Hammer, Layers2, Image as ImageIcon, LayoutGrid, Link2, Map as MapIcon,
  Palette, Quote, ShoppingBag, Smile, Sparkles, Store, Swords, Target, Timer, Type, UserCircle, UserX, VenetianMask, Zap, type LucideIcon,
} from 'lucide-react';
import { L } from '../lib/i18n';
import type { ModeKey } from '../lib/storage';

export type Route =
  | 'home' | 'classique' | 'citation' | 'splash' | 'competence' | 'emoji' | 'lore' | 'survie'
  | 'silhouette' | 'pixel' | 'skin' | 'chrono' | 'mensonge' | 'objets' | 'duel' | 'defi'
  | 'grille' | 'runes' | 'recette' | 'prix' | 'intrus' | 'memoire' | 'chatiment' | 'sbires' | 'fonderie'
  | 'codex' | 'profil' | 'album' | 'archive' | 'boutique' | 'carte' | 'ligue' | 'cartes' | 'arene' | 'course';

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
    description: L('Une réplique, un passage de son histoire ou un conseil de jeu. De qui s’agit-il ?', 'A line, a passage of their story or a gameplay tip. Who is it?'),
    rules: [
      L('Le parchemin change chaque jour : une réplique, un extrait d’histoire ou un conseil de jeu. En Infini, tu choisis.', 'The scroll changes every day: a line, a story excerpt or a gameplay tip. In Endless you choose.'),
      L('Après 3 échecs, tu peux révéler UN indice : sa région ou son rôle.', 'After 3 misses you can reveal ONE clue: their region or their role.'),
      L("Moins tu fais d'essais, plus tu gagnes de points Hextech.", 'The fewer guesses you need, the more Hextech points you earn.'),
    ],
  },
  {
    key: 'splash', route: 'splash', numeral: 'III', category: 'guess', icon: ImageIcon,
    name: 'Splash Art', short: 'Splash',
    tagline: L("Identifie un fragment d'illustration", 'Identify a fragment of artwork'),
    description: L('Huit façons de cacher une illustration : zoom, tuiles, lampe torche, éclats, tourbillon… Chaque erreur en dévoile plus.', 'Eight ways to hide an artwork: zoom, tiles, torch, shards, whirlpool… Every miss reveals more.'),
    rules: [
      L('Un skin au hasard, caché d’une façon différente chaque jour. En Infini, tu choisis le type de défi.', 'A random skin, hidden a different way every day. In Endless you choose the challenge type.'),
      L('Chaque erreur dévoile un peu plus l’image, en cinq paliers.', 'Every miss reveals a little more of the picture, in five steps.'),
      L('Le bouton Noir & Blanc corse le défi : ta grille de partage le signale.', 'The Black & White toggle makes it harder, and your share grid shows it.'),
    ],
  },
  {
    key: 'ability', route: 'competence', numeral: 'IV', category: 'guess', icon: Sparkles,
    name: L('Compétence', 'Ability'), short: L('Sort', 'Ability'),
    tagline: L('Retrouve le lanceur du sort', 'Find who casts this spell'),
    description: L('Une description, un nom ou une simple icône. Bonus : devine la touche.', 'A description, a name or just an icon. Bonus: guess the key.'),
    rules: [
      L('Selon le jour, tu pars de l’effet du sort, de son nom ou de son icône. Le reste se dévoile à chaque erreur.', 'Depending on the day you start from the spell’s effect, its name or its icon. The rest shows with every miss.'),
      L('Trouve le champion qui lance ce sort.', 'Find the champion who owns it.'),
      L('Bonus : devine ensuite la touche (Passif, Q, W, E, R) pour des points supplémentaires.', 'Bonus: then guess the key (Passive, Q, W, E, R) for extra points.'),
    ],
  },
  {
    key: 'emoji', route: 'emoji', numeral: 'V', category: 'guess', icon: Smile,
    name: L('Émoji', 'Emoji'), short: L('Émoji', 'Emoji'),
    tagline: L('Décrypte le champion en émojis', 'Decode the champion in emojis'),
    description: L('Cinq émojis, révélés un à un. Portrait, pouvoirs, histoire ou style : le thème change.', 'Five emojis, revealed one by one. Portrait, powers, story or style: the theme changes.'),
    rules: [
      L('Cinq émojis, du plus vague au plus évident, sur un thème : portrait, pouvoirs, histoire, style ou mélange.', 'Five emojis, from vaguest to most obvious, on one theme: portrait, powers, story, style or mixed.'),
      L('Au départ, un seul émoji est visible : chaque erreur en révèle un de plus.', 'Only one emoji is visible at first: every miss reveals another.'),
      L('Trouve-le avec un seul émoji pour décrocher le succès « Hiéroglyphes ».', 'Find it with a single emoji to earn the “Hieroglyphs” achievement.'),
    ],
  },
  {
    key: 'silhouette', route: 'silhouette', numeral: 'VI', category: 'guess', icon: Ghost,
    name: 'Silhouette', short: 'Silhouette',
    tagline: L("Reconnais le champion dans l'ombre", 'Recognise the champion in the shadows'),
    description: L("Le champion n'est qu'une ombre noire. Chaque erreur ramène un peu de lumière.", 'The champion is nothing but a black shadow. Every miss brings back some light.'),
    rules: [
      L('Le champion est découpé de son décor, en ombre chinoise. C’est son apparence classique ou l’un de ses skins.', 'The champion is cut out of the scenery as a shadow. It is their base look or one of their skins.'),
      L('Chaque erreur éclaire un peu plus le portrait, jusqu’aux couleurs complètes.', 'Every miss lights the portrait a little more, up to full colour.'),
      L('Trouve-le dans le noir complet pour un maximum de points.', 'Find it in total darkness for maximum points.'),
    ],
  },
  {
    key: 'pixel', route: 'pixel', numeral: 'VII', category: 'guess', icon: Grid3x3,
    name: 'Pixel', short: 'Pixel',
    tagline: L('Devine sous les gros pixels', 'Guess beneath the big pixels'),
    description: L("Un portrait réduit à quelques blocs de couleur, qui s'affine à chaque essai raté.", 'A portrait reduced to a few colour blocks, refined with every miss.'),
    rules: [
      L('Un skin au hasard, réduit à quelques blocs : pixels, pointillés, ruche ou vitrail.', 'A random skin reduced to a few blocks: pixels, dots, honeycomb or stained glass.'),
      L('Chaque erreur divise la taille des pixels : 48 → 32 → 20 → 12 → 6 → net.', 'Every miss shrinks the pixels: 48 → 32 → 20 → 12 → 6 → sharp.'),
      L('Astuce : plisse les yeux ou recule de ton écran !', 'Tip: squint or lean back from your screen!'),
    ],
  },
  {
    key: 'item', route: 'objets', numeral: 'VIII', category: 'guess', icon: ShoppingBag,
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
    key: 'grid', route: 'grille', numeral: 'IX', category: 'guess', icon: Grid2x2Check, isNew: true,
    name: L('La Grille', 'The Grid'), short: L('Grille', 'Grid'),
    tagline: L('Neuf cases, neuf champions différents', 'Nine cells, nine different champions'),
    description: L('Chaque case croise deux critères. Trouve un champion qui remplit les deux.', 'Every cell crosses two criteria. Find a champion that meets both.'),
    rules: [
      L('Chaque case réunit le critère de sa ligne et celui de sa colonne.', 'Each cell combines the criterion of its row and of its column.'),
      L('Touche une case, puis propose un champion qui remplit les deux. Un champion ne sert qu’une fois.', 'Tap a cell, then name a champion that meets both. A champion can only be used once.'),
      L('Tu as 12 propositions pour 9 cases. Plus la case a peu de solutions, plus elle rapporte.', 'You get 12 guesses for 9 cells. The fewer solutions a cell has, the more it pays.'),
    ],
  },
  {
    key: 'runes', route: 'runes', numeral: 'X', category: 'guess', icon: Type, isNew: true,
    name: 'Runes', short: 'Runes',
    tagline: L('Déchiffre le mot, lettre par lettre', 'Decipher the word, letter by letter'),
    description: L('Un nom de champion ou un mot du jeu, en six lignes. Chaque lettre s’allume si elle est juste.', 'A champion name or a game word, in six rows. Every letter lights up if it is right.'),
    rules: [
      L('Tape un mot de la bonne longueur, puis valide. Il n’a pas besoin d’exister.', 'Type a word of the right length, then submit. It does not have to exist.'),
      L('Vert : lettre bien placée. Orange : lettre présente ailleurs. Sombre : lettre absente.', 'Green: right letter, right place. Orange: letter found elsewhere. Dark: letter absent.'),
      L('Après 3 lignes, tu peux révéler un indice : la région du champion, ou une phrase sur le mot.', 'After 3 rows you can reveal a clue: the champion’s region, or a line about the word.'),
    ],
  },
  {
    key: 'recipe', route: 'recette', numeral: 'XI', category: 'guess', icon: Hammer, isNew: true,
    name: L('Recette', 'Recipe'), short: L('Recette', 'Recipe'),
    tagline: L('Quels composants pour forger cet objet ?', 'Which components build this item?'),
    description: L('Un objet terminé, huit composants sur l’établi. Retrouve les bons, sans en oublier.', 'A finished item, eight components on the bench. Pick the right ones, all of them.'),
    rules: [
      L('L’objet à forger est au centre, avec le nombre de composants demandés.', 'The item to forge sits in the middle, with the number of components needed.'),
      L('Choisis les bons composants parmi les huit, puis frappe l’enclume.', 'Pick the right components among the eight, then strike the anvil.'),
      L('5 objets par partie. Une recette presque juste rapporte la moitié.', '5 items per game. An almost-right recipe pays half.'),
    ],
  },
  {
    key: 'lore', route: 'lore', numeral: 'XII', category: 'quiz', icon: Brain,
    name: L('Lore & Régions', 'Lore & Regions'), short: 'Lore',
    tagline: L('Prouve ta maîtrise de Runeterra', 'Prove your mastery of Runeterra'),
    description: L("10 questions sur l'histoire, les rivalités et les factions, avec ou sans chrono.", '10 questions on history, rivalries and factions, timed or relaxed.'),
    rules: [
      L('10 questions : sept écrites à la main, trois tirées des fiches officielles et différentes à chaque partie.', '10 questions: seven written by hand, three drawn from the official files and different every game.'),
      L('Chrono : 20 s par question, la vitesse rapporte des points bonus. Détente : sans limite de temps.', 'Timed: 20 s per question, speed earns bonus points. Relaxed: no time limit.'),
      L("Une explication détaillée suit chaque réponse : c'est le moment d'apprendre le lore !", 'A detailed explanation follows each answer: time to learn the lore!'),
    ],
  },
  {
    key: 'skin', route: 'skin', numeral: 'XIII', category: 'quiz', icon: Palette,
    name: 'Skin', short: 'Skin',
    tagline: L('Noms, images et gammes de skins', 'Skin names, pictures and lines'),
    description: L('Un nom à trouver, une image à reconnaître, une gamme à deviner. Cinq manches pour prouver ton œil.', 'A name to find, a picture to spot, a skin line to guess. Five rounds to prove your eye.'),
    rules: [
      L('Quatre types de manches : nommer un skin, retrouver son image, dire qui a un skin d’une gamme, ou de quelle gamme il vient.', 'Four kinds of rounds: name a skin, find its picture, tell who has a skin in a line, or which line it is from.'),
      L('Attention aux pièges : plusieurs propositions peuvent appartenir au même champion.', 'Watch out: several options can belong to the same champion.'),
      L('5 manches, la rapidité rapporte des points bonus.', '5 rounds, speed earns bonus points.'),
    ],
  },
  {
    key: 'liar', route: 'mensonge', numeral: 'XIV', category: 'quiz', icon: VenetianMask,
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
    key: 'chrono', route: 'chrono', numeral: 'XV', category: 'quiz', icon: ArrowDownUp,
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
    key: 'odd', route: 'intrus', numeral: 'XVI', category: 'quiz', icon: UserX, isNew: true,
    name: L('L’intrus', 'Odd One Out'), short: L('Intrus', 'Odd one'),
    tagline: L('Trois se ressemblent, le quatrième non', 'Three are alike, the fourth is not'),
    description: L('Trois champions, ou trois skins, partagent un point commun. Trouve celui qui n’a rien à faire là.', 'Three champions, or three skins, have something in common. Find the one who does not belong.'),
    rules: [
      L('Trois partagent une région, un poste, une espèce, une ressource, une année ou une gamme de skins.', 'Three share a region, a position, a species, a resource, a year or a skin line.'),
      L('Clique sur le quatrième. Le point commun s’affiche après ta réponse.', 'Click the fourth. The shared trait shows after your answer.'),
      L('5 manches, la rapidité rapporte des points bonus.', '5 rounds, speed earns bonus points.'),
    ],
  },
  {
    key: 'price', route: 'prix', numeral: 'XVII', category: 'quiz', icon: BadgeCent, isNew: true,
    name: L('Juste prix', 'Price Check'), short: L('Prix', 'Price'),
    tagline: L('Combien coûte cet objet ?', 'How much is this item?'),
    description: L('Un objet de la boutique, un curseur, et ta mémoire de la Faille.', 'A shop item, a slider, and your memory of the Rift.'),
    rules: [
      L('Un objet s’affiche avec ses statistiques. Fais glisser le curseur jusqu’à son prix total.', 'An item shows with its stats. Drag the slider to its total price.'),
      L('Moins de 100 PO d’écart : dans le mille. Jusqu’à 600 PO, tu marques encore des points.', 'Within 100 gold: spot on. Up to 600 gold off, you still score.'),
      L('5 objets par partie.', '5 items per game.'),
    ],
  },
  {
    key: 'memory', route: 'memoire', numeral: 'XVIII', category: 'quiz', icon: Layers2, isNew: true,
    name: L('Mémoire', 'Memory'), short: L('Mémoire', 'Memory'),
    tagline: L('Reforme les paires de champions', 'Match the champion pairs'),
    description: L('Des cartes retournées : un portrait va avec son ultime, son passif, son titre ou l’un de ses skins.', 'Face-down cards: a portrait goes with its ultimate, passive, title or one of its skins.'),
    rules: [
      L('Retourne deux cartes : un portrait et l’autre carte du même champion forment une paire. Le type de carte change chaque jour.', 'Flip two cards: a portrait and the other card of the same champion make a pair. The card type changes every day.'),
      L('Moins tu fais d’erreurs, plus tu gagnes.', 'The fewer misses, the bigger the reward.'),
      L('En Infini, tu peux jouer avec 10 paires.', 'In Endless you can play with 10 pairs.'),
    ],
  },
  {
    key: 'rush', route: 'survie', numeral: 'XIX', category: 'arcade', icon: Timer,
    name: L('Survie', 'Survival'), short: L('Survie', 'Survival'),
    tagline: L('60 secondes, enchaîne les champions', '60 seconds, chain the champions'),
    description: L('Un indice flash différent à chaque champion. +4 s par bonne réponse et combo croissant.', 'A different flash clue for every champion. +4 s per correct answer and a growing combo.'),
    rules: [
      L('Tu as 60 secondes. L’indice change à chaque champion : fiche, émojis, ombre, sorts, skin ou réplique.', 'You have 60 seconds. The clue changes with every champion: profile, emojis, shadow, spells, skin or quote.'),
      L('Chaque bonne réponse ajoute +4 s et fait grimper le combo (×1,5 toutes les 3 réponses, jusqu’à ×4).', 'Each correct answer adds +4 s and raises the combo (×1.5 every 3 answers, up to ×4).'),
      L('Une erreur brise le combo ; passer coûte 3 s. En Mode Jour, une seule tentative.', 'A miss breaks the combo; skipping costs 3 s. In Daily mode you get a single attempt.'),
    ],
  },
  {
    key: null, route: 'chatiment', numeral: 'XX', category: 'arcade', icon: Zap, isNew: true,
    name: L('Châtiment', 'Smite'), short: L('Châtiment', 'Smite'),
    tagline: L('Frappe avant le jungler d’en face', 'Strike before the enemy jungler'),
    description: L('Le monstre fond, l’ennemi attend. Appuie dès que ses PV passent sous 900.', 'The monster melts, the enemy waits. Press as soon as it drops below 900 HP.'),
    rules: [
      L('Ton Châtiment inflige 900 dégâts. Appuie, clique ou tape Espace quand le monstre a 900 PV ou moins.', 'Your Smite deals 900 damage. Tap, click or hit Space when the monster has 900 HP or less.'),
      L('Trop tôt, tu le gaspilles. Trop tard, l’ennemi le vole. Trois erreurs et la partie s’arrête.', 'Too early wastes it. Too late and the enemy steals it. Three misses end the run.'),
      L('L’ennemi réagit de plus en plus vite. L’essence gagnée se dépense à la boutique.', 'The enemy reacts faster and faster. The essence you earn is spent in the shop.'),
    ],
  },
  {
    key: null, route: 'sbires', numeral: 'XXI', category: 'arcade', icon: Target, isNew: true,
    name: L('Dernier coup', 'Last Hit'), short: L('Sbires', 'Last hit'),
    tagline: L('45 secondes pour farmer la vague', '45 seconds to farm the wave'),
    description: L('Achève les automates au bon moment. Chaque pièce ramassée devient de l’essence.', 'Finish the automatons at the right moment. Every coin turns into essence.'),
    rules: [
      L('Les automates perdent leurs PV tout seuls. Clique quand la barre devient dorée pour encaisser.', 'Automatons lose health on their own. Click when the bar turns gold to cash in.'),
      L('Trop tôt, ton arme se recharge et tu perds du temps. Le gros canon vaut 5 pièces.', 'Too early and your weapon has to reload. The big cannon is worth 5 coins.'),
      L('Trois parties par jour paient plein tarif, les suivantes un quart.', 'Three runs a day pay full rate, the next ones a quarter.'),
    ],
  },
  {
    key: null, route: 'duel', numeral: 'XXII', category: 'arcade', icon: Swords,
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
    key: null, route: 'defi', numeral: 'XXIII', category: 'arcade', icon: Link2,
    name: L('Défi entre amis', 'Friend Challenge'), short: L('Défi', 'Challenge'),
    tagline: L('Piège tes potes avec un lien secret', 'Trap your friends with a secret link'),
    description: L('Choisis un champion, envoie le lien : ton ami doit le deviner au Classique.', 'Pick a champion, send the link: your friend must guess it in Classic.'),
    rules: [
      L('Choisis le champion mystère et ajoute un petit message si tu veux.', 'Choose the mystery champion and add a short message if you like.'),
      L('Le site génère un lien secret : le nom du champion n’y apparaît pas en clair.', 'The site generates a secret link: the champion name is not visible in it.'),
      L('Ton ami joue au Classique contre ton champion, puis te renvoie son score.', 'Your friend plays Classic against your champion, then sends back their score.'),
    ],
  },
  {
    key: null, route: 'arene', numeral: 'XXIV', category: 'arcade', icon: Shield, isNew: true,
    name: L('Arène', 'Arena'), short: L('Arène', 'Arena'), tagline: L('Cinq cartes contre cinq', 'Five cards against five'),
    description: L('Compose une équipe de cinq cartes. Le combat se déroule tout seul, contre des adversaires de plus en plus forts.', 'Build a team of five cards. The battle plays out by itself, against tougher and tougher opponents.'),
    rules: [],
  },
  {
    key: null, route: 'course', numeral: 'XXV', category: 'arcade', icon: GhostIcon, isNew: true,
    name: L('Course au fantôme', 'Ghost Race'), short: L('Course', 'Race'), tagline: L('Bats ta meilleure course', 'Beat your best run'),
    description: L('Douze questions éclair contre ton propre record, qui court à côté de toi.', 'Twelve quick questions against your own record, running right beside you.'),
    rules: [],
  },
];

export const CATEGORIES: { id: ModeCategory; name: string; hint: string }[] = [
  { id: 'guess', name: L('Devinettes', 'Guessing'), hint: L('Trouve le champion caché', 'Find the hidden champion') },
  { id: 'quiz', name: L('Quiz', 'Quizzes'), hint: L('Teste tes connaissances', 'Test your knowledge') },
  { id: 'arcade', name: 'Arcade', hint: L('Réflexes, duels et défis', 'Reflexes, duels and challenges') },
];

/** Modes avec Mode Jour et statistiques. */
export const DAILY_MODES = MODES.filter((m): m is ModeMeta & { key: ModeKey } => m.key !== null);

export const EXTRA_PAGES: { route: Route; name: string; description: string; icon: LucideIcon }[] = [
  { route: 'ligue', name: L('Ligue', 'League'), description: L('Du Fer à Challenger : ton rang, ta série de victoires et la saison en cours.', 'From Iron to Challenger: your rank, win streak and the current season.'), icon: Trophy },
  { route: 'cartes', name: L('Cartes', 'Cards'), description: L('Collectionne les 173 cartes, fusionne les doubles et prépare ton équipe.', 'Collect all 173 cards, merge duplicates and prepare your team.'), icon: WalletCards },
  { route: 'fonderie', name: L('Fonderie', 'Foundry'), description: L('Cristaux, missions, contrats et passe du mois : tout ce qui rapporte de l’essence.', 'Crystals, missions, contracts and the monthly pass: everything that earns essence.'), icon: Factory },
  { route: 'codex', name: 'Codex', description: L('Parcours les archives de tous les champions, filtre par région et rôle.', 'Browse every champion, filtered by region and role.'), icon: BookOpenText },
  { route: 'carte', name: L('Carte', 'Map'), description: L('Libère Runeterra région par région et découvre ses champions.', 'Free Runeterra region by region and meet its champions.'), icon: MapIcon },
  { route: 'album', name: 'Album', description: L('Ta collection de champions trouvés.', 'Your collection of found champions.'), icon: LayoutGrid },
  { route: 'archive', name: 'Archives', description: L('Rejoue les défis du jour des 30 derniers jours.', 'Replay the daily challenges of the last 30 days.'), icon: CalendarDays },
  { route: 'boutique', name: L('Boutique', 'Shop'), description: L('Dépense ton essence : coffres, thèmes, effets, bordures et titres.', 'Spend your essence: chests, themes, effects, borders and titles.'), icon: Store },
  { route: 'profil', name: L('Profil', 'Profile'), description: L('Ton invocateur, ton niveau et tes coffres.', 'Your summoner, level and chests.'), icon: UserCircle },
];

export const CODEX_META = { route: 'codex' as Route, name: 'Codex', description: EXTRA_PAGES.find((p) => p.route === 'codex')!.description, icon: BookOpenText };

export function modeByRoute(r: Route): ModeMeta | undefined {
  return MODES.find((m) => m.route === r);
}

export function modeByKey(k: ModeKey): ModeMeta {
  return MODES.find((m) => m.key === k)!;
}
