import EXTRA from '../data/emojis.json';
import type { Champion } from '../data/types';
import { L } from './i18n';
import { shuffle } from './random';
import type { Variant } from './variants';

export type EmojiKind = 'portrait' | 'histoire' | 'pouvoirs' | 'style' | 'melange';
export const EMOJI_KINDS: Variant<EmojiKind>[] = [
  { key: 'portrait', name: L('Portrait', 'Portrait'), hint: L('Cinq émojis qui résument le champion.', 'Five emojis that sum up the champion.') },
  { key: 'pouvoirs', name: L('Pouvoirs', 'Powers'), hint: L('Uniquement ce qu’il fait en jeu : ses sorts, son passif.', 'Only what they do in game: spells and passive.') },
  { key: 'histoire', name: L('Histoire', 'Story'), hint: L('D’où il vient, qui il aime, qui il traque.', 'Where they come from, who they love, who they hunt.') },
  { key: 'style', name: 'Style', hint: L('Son look, son caractère, ses skins connus.', 'Their look, their temper, their famous skins.') },
  { key: 'melange', name: L('Mélange', 'Mixed'), hint: L('Des émojis de tous les thèmes, jamais les mêmes.', 'Emojis from every theme, never the same ones.') },
];
const SETS = EXTRA as unknown as Record<string, [string[], string[], string[]]>;

/** Cinq émojis pour ce champion et ce thème, du plus vague au plus parlant. */
export function emojiSet(c: Champion, kind: EmojiKind, rng: () => number): string[] {
  const x = SETS[c.id];
  if (!x || kind === 'portrait') return c.emojis;
  if (kind === 'histoire') return x[0];
  if (kind === 'pouvoirs') return x[1];
  if (kind === 'style') return x[2];
  // Un émoji par rang, pris dans un thème au hasard : l'ordre du plus vague au plus parlant est gardé.
  const all = [c.emojis, ...x];
  const out: string[] = [];
  for (let i = 0; i < 5; i++) out.push(shuffle(all.map((s) => s[i]).filter((e) => e && !out.includes(e)), rng)[0] ?? c.emojis[i]);
  return out;
}
