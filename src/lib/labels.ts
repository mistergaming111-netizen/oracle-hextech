import { getLang } from './i18n';

/** Traduction anglaise des valeurs de données (genre, espèce, région, ressource…), stockées en français. */
const EN: Record<string, string> = {
  // genre
  Homme: 'Male', Femme: 'Female', Autre: 'Other',
  // espèces
  Darkin: 'Darkin', Vastaya: 'Vastaya', Humain: 'Human', Minotaure: 'Minotaur', Yordle: 'Yordle', 'Mort-vivant': 'Undead',
  Esprit: 'Spirit', 'Mage-né': 'Magically altered', Céleste: 'Celestial', Ascendant: 'Ascended', Néant: 'Void-being', Golem: 'Golem',
  Chimère: 'Chimera', Cyborg: 'Cyborg', Aspect: 'Aspect', Démon: 'Demon', Inconnu: 'Unknown', Yéti: 'Yeti', 'Demi-dieu': 'Demigod',
  Dragon: 'Dragon', Brackern: 'Brackern', Troll: 'Troll', 'Chat magique': 'Magical cat',
  // régions
  'Le Néant': 'The Void', 'Îles Obscures': 'Shadow Isles', Bandle: 'Bandle City',
  // ressources
  'Sans mana': 'Manaless', Santé: 'Health', Mana: 'Mana', Énergie: 'Energy', 'Puits de sang': 'Blood Well', Fureur: 'Fury', Rage: 'Rage',
  Courage: 'Courage', Bouclier: 'Shield', Férocité: 'Ferocity', Vapeur: 'Heat', Agressivité: 'Grit', 'Afflux sanguin': 'Bloodthirst', Impulsion: 'Flow',
  // portée
  Mêlée: 'Melee', Distance: 'Ranged',
  // thèmes du quiz Lore
  Histoire: 'History', Rivalités: 'Rivalries', Factions: 'Factions', Événements: 'Events', Régions: 'Regions',
};

/** Valeur de donnée affichée dans la langue courante. */
export function tv(value: string): string {
  return getLang() === 'en' ? (EN[value] ?? value) : value;
}

/** Liste de valeurs traduites et jointes. */
export function tvList(values: string[], sep = ', '): string {
  return values.map(tv).join(sep);
}
