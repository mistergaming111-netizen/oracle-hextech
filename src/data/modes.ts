import { BookOpenText, Brain, Crosshair, Image as ImageIcon, Quote, Smile, Sparkles, Timer, type LucideIcon } from 'lucide-react';
import type { ModeKey } from '../lib/storage';

export type Route = 'home' | 'classique' | 'citation' | 'splash' | 'competence' | 'emoji' | 'lore' | 'survie' | 'codex';

export interface ModeMeta {
  key: ModeKey;
  route: Route;
  name: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  numeral: string;
  rules: string[];
}

export const MODES: ModeMeta[] = [
  {
    key: 'classic', rules: ["Propose un champion : sa ligne se révèle tuile par tuile.", "🟩 vert = attribut identique · 🟧 orange = au moins un élément en commun · 🟥 rouge = aucun point commun.", "Pour l'année, la flèche indique si le champion mystère est plus récent ⬆️ ou plus ancien ⬇️.", "L'indice « Titre » se débloque après 4 essais, l'« Extrait de lore » après 7."], route: 'classique', name: 'Classique', short: 'Classique', numeral: 'I',
    tagline: 'Déduis le champion par ses attributs',
    description: 'Genre, postes, espèce, ressource, portée, régions, année : chaque essai révèle des indices colorés.',
    icon: Crosshair,
  },
  {
    key: 'quote', rules: ["Lis la réplique gravée sur le parchemin et trouve le champion qui la prononce.", "Après 3 échecs, tu peux révéler UN indice : sa région ou son rôle.", "Moins tu fais d'essais, plus tu gagnes de points Hextech."], route: 'citation', name: 'Citation', short: 'Citation', numeral: 'II',
    tagline: 'Reconnais une réplique culte',
    description: 'Une phrase gravée sur un parchemin Hextech. À qui appartient cette voix ?',
    icon: Quote,
  },
  {
    key: 'splash', rules: ["L'illustration démarre zoomée à 350 % sur une zone aléatoire.", "Chaque erreur dézoome : 350 → 260 → 190 → 140 → 100 %.", "Le bouton Noir & Blanc corse le défi : ta grille de partage le signale."], route: 'splash', name: 'Splash Art', short: 'Splash', numeral: 'III',
    tagline: 'Identifie un fragment d\'illustration',
    description: 'Zoom à 350 % sur un splash art. Chaque erreur dévoile un peu plus l\'image.',
    icon: ImageIcon,
  },
  {
    key: 'ability', rules: ["Lis la description d'une compétence dont le nom est scellé.", "Trouve le champion qui la possède.", "Bonus : devine ensuite la touche (Passif, A/Q, Z/W, E, R) pour des points supplémentaires."], route: 'competence', name: 'Compétence', short: 'Sort', numeral: 'IV',
    tagline: 'Retrouve le lanceur du sort',
    description: 'Une description de compétence au nom scellé. Bonus : devine la touche.',
    icon: Sparkles,
  },
  {
    key: 'emoji', rules: ["Le champion mystère est décrit par 5 émojis, du plus vague au plus évident.", "Au départ, un seul émoji est visible : chaque erreur en révèle un de plus.", "Trouve-le avec un seul émoji pour décrocher le succès « Hiéroglyphes »."], route: 'emoji', name: 'Émoji', short: 'Émoji', numeral: 'V',
    tagline: 'Décrypte le champion en émojis',
    description: 'Cinq émojis, révélés un à un. Sauras-tu lire entre les pictogrammes ?',
    icon: Smile,
  },
  {
    key: 'lore', rules: ["10 questions tirées des archives : histoire, rivalités, factions, événements.", "Chrono : 20 s par question, la vitesse rapporte des points bonus. Détente : sans limite de temps.", "Une explication détaillée suit chaque réponse : c'est le moment d'apprendre le lore !"], route: 'lore', name: 'Lore & Régions', short: 'Lore', numeral: 'VI',
    tagline: 'Prouve ta maîtrise de Runeterra',
    description: '10 questions sur l\'histoire, les rivalités et les factions, avec ou sans chrono.',
    icon: Brain,
  },
  {
    key: 'rush', rules: ["Tu as 60 secondes. Des indices flash s'affichent : titre, région et rôle.", "Chaque bonne réponse ajoute +4 s et fait grimper le combo (×1,5 toutes les 3 réponses, jusqu'à ×4).", "Une erreur brise le combo ; passer coûte 3 s. En Mode Jour, une seule tentative."], route: 'survie', name: 'Survie', short: 'Survie', numeral: 'VII',
    tagline: '60 secondes, enchaîne les champions',
    description: 'Indices flash : titre, région, rôle. +4 s par bonne réponse et combo croissant.',
    icon: Timer,
  },
];

export const CODEX_META = {
  route: 'codex' as Route,
  name: 'Codex',
  description: 'Parcours les archives de tous les champions, filtre par région et rôle.',
  icon: BookOpenText,
};

export function modeByRoute(r: Route): ModeMeta | undefined {
  return MODES.find((m) => m.route === r);
}
