import { DDRAGON_VERSION } from '../data/champions';
import { ITEMS, type Item } from '../data/items';
import { getLang } from './i18n';

const lang = getLang() === 'en' ? 'en' : 'fr';
export const itemUrl = (id: string) => `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VERSION}/img/item/${id}.png`;
export const itemName = (i: Item) => i.name[lang];
export const itemStats = (i: Item) => i.stats[lang];
export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
/** Objets terminés dont tous les composants sont connus. */
export const RECIPES = ITEMS.filter((i) => i.tier >= 2 && i.from.length >= 2 && i.from.every((f) => ITEM_BY_ID[f]));
export const PARTS = ITEMS.filter((i) => i.tier <= 2);
