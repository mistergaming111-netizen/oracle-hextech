import { L } from '../lib/i18n';
import type { Region } from './types';

export const REGION_BLURB: Record<Region, string> = {
  Demacia: L('Royaume de pétricite qui proscrit la magie', 'A petricite kingdom that outlaws magic'),
  Noxus: L('Empire expansionniste où seule la force compte', 'An expansionist empire where only strength matters'),
  Ionia: L('Première Terre, imprégnée de magie spirituelle', 'The First Lands, steeped in spirit magic'),
  Piltover: L("Cité du Progrès, berceau de l'hextech", 'City of Progress, cradle of hextech'),
  Zaun: L('Ville basse aux brumes chimiques', 'An undercity of chemical fumes'),
  Freljord: L('Toundra glacée aux tribus rivales', 'A frozen tundra of rival tribes'),
  Shurima: L('Empire des sables revenu à la vie', 'An empire of sand brought back to life'),
  Targon: L('Montagne sacrée des êtres célestes', 'The sacred mountain of celestial beings'),
  Bilgewater: L('Port pirate sans foi ni loi', 'A lawless pirate port'),
  'Îles Obscures': L('Archipel maudit par la Brume Noire', 'An archipelago cursed by the Black Mist'),
  Bandle: L('Terre féerique des Yordles', 'The fae homeland of the yordles'),
  Ixtal: L('Jungle secrète des maîtres élémentaires', 'A secret jungle of elemental masters'),
  'Le Néant': L('Abîme affamé qui dévore toute réalité', 'A hungry abyss that devours reality'),
  Runeterra: L('Entités qui transcendent les frontières', 'Beings who transcend borders'),
};
