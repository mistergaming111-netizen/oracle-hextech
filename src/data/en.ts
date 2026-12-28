/* Chargé uniquement quand la langue est l'anglais : remplace en place les textes FR des champions et du quiz. */
import { CHAMPIONS } from './champions';
import { DDRAGON_EN } from './ddragon_en';
import { LORE_QUESTIONS } from './lore';
import { LORE_EN } from './lore_en';
import { QUOTES_EN } from './quotes_en';
import type { AbilityKey } from './types';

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

const KEYS: AbilityKey[] = ['Q', 'W', 'E', 'R'];

export function applyEnglish() {
  const byId = new Map(DDRAGON_EN.map((d) => [d.id, d]));
  for (const c of CHAMPIONS) {
    const d = byId.get(c.id);
    if (d) {
      c.name = d.name;
      c.title = d.title;
      c.loreSnippet = sentences(d.blurb, 280);
      c.abilities.P = { ...c.abilities.P, name: d.passive.name, description: sentences(d.passive.description, 260) };
      d.spells.forEach((s, i) => {
        const k = KEYS[i];
        if (c.abilities[k]) c.abilities[k] = { ...c.abilities[k], name: s.name, description: sentences(s.description, 260) };
      });
      c.skins = d.skins;
    }
    if (QUOTES_EN[c.id]) c.quote = QUOTES_EN[c.id];
  }
  // L'ordre de CHAMPIONS ne change pas : les défis du jour y piochent par position, dans toutes les langues.
  for (const q of LORE_QUESTIONS) {
    const e = LORE_EN[q.id];
    if (e) Object.assign(q, e);
  }
}
