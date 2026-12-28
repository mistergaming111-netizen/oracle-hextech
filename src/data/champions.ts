import { DDRAGON, DD_VERSION } from './ddragon';
import { META } from './meta';
import type { AbilityKey, Champion, Gender, Position, Region } from './types';

const GENDER: Record<string, Gender> = { H: 'Homme', F: 'Femme', A: 'Autre' };
const RESOURCE_FIX: Record<string, string> = { '': 'Sans mana', Aucune: 'Sans mana' };
const HEALTH_USERS = new Set(['DrMundo', 'Zac']);

/** Garde les premières phrases complètes d'un texte, dans une limite de caractères. */
function sentences(text: string, max: number): string {
  const clean = text.replace(/\.\.\.$|…$/, '').trim();
  const parts = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  let out = '';
  for (const p of parts) {
    if (out && (out + p).length > max) break;
    out += p;
  }
  return (out || clean.slice(0, max)).trim();
}

const spellIcon = (f: string) => `https://ddragon.leagueoflegends.com/cdn/${DD_VERSION}/img/spell/${f}`;
const passiveIcon = (f: string) => `https://ddragon.leagueoflegends.com/cdn/${DD_VERSION}/img/passive/${f}`;

const KEYS: AbilityKey[] = ['Q', 'W', 'E', 'R'];

export const CHAMPIONS: Champion[] = DDRAGON.filter((d) => META[d.id])
  .map((d) => {
    const [g, pos, species, regions, year, quote, emojis] = META[d.id];
    const abilities = {
      P: { name: d.passive.name, description: sentences(d.passive.description, 260), icon: passiveIcon(d.passive.image) },
    } as Champion['abilities'];
    d.spells.forEach((s, i) => {
      abilities[KEYS[i]] = { name: s.name, description: sentences(s.description, 260), icon: spellIcon(s.image) };
    });
    return {
      id: d.id,
      name: d.name,
      title: d.title,
      gender: GENDER[g],
      positions: pos.split('/') as Position[],
      species: species.split('/'),
      resource: HEALTH_USERS.has(d.id) ? 'Santé' : (RESOURCE_FIX[d.partype] ?? d.partype),
      rangeType: d.range > 250 ? 'Distance' : 'Mêlée',
      regions: regions.split('/') as Region[],
      releaseYear: year,
      quote,
      abilities,
      loreSnippet: sentences(d.blurb, 280),
      emojis: emojis.split(' ').filter(Boolean),
      skins: d.skins,
    } satisfies Champion;
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

export const CHAMPION_BY_ID: Record<string, Champion> = Object.fromEntries(CHAMPIONS.map((c) => [c.id, c]));

export const DDRAGON_VERSION = DD_VERSION;

export function portraitUrl(id: string): string {
  return `https://ddragon.leagueoflegends.com/cdn/${DD_VERSION}/img/champion/${id}.png`;
}

/** Riot range les illustrations de Fiddlesticks sous une autre orthographe : sans elle, ses skins récents restent vides. */
export const artId = (id: string) => (id === 'Fiddlesticks' ? 'FiddleSticks' : id);
export function splashUrl(id: string, skin = 0): string {
  return `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${artId(id)}_${skin}.jpg`;
}

/** Illustration d'écran de chargement (portrait 308×560, champion centré). */
export function loadingUrl(id: string, skin = 0): string {
  return `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${artId(id)}_${skin}.jpg`;
}
