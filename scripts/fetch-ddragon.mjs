// Télécharge les données officielles de Data Dragon et génère :
//   src/data/ddragon.ts     champions en français (chargés au démarrage)
//   src/data/ddragon_en.ts  champions en anglais (chargés seulement en version anglaise)
//   src/data/items.ts       objets de la Faille de l'invocateur, en français et en anglais
import { writeFileSync } from 'node:fs';

const V = '14.24.1';
const cdn = (lang) => `https://ddragon.leagueoflegends.com/cdn/${V}/data/${lang}`;
const strip = (s) =>
  s
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\{\{[^}]+\}\}/g, '…')
    .replace(/\s+/g, ' ')
    .trim();

async function champions(lang, defaultSkin) {
  const base = cdn(lang);
  const list = await fetch(`${base}/champion.json`).then((r) => r.json());
  const ids = Object.keys(list.data).sort();
  const out = [];
  for (let i = 0; i < ids.length; i += 12) {
    const chunk = await Promise.all(
      ids.slice(i, i + 12).map(async (id) => {
        const c = (await fetch(`${base}/champion/${id}.json`).then((r) => r.json())).data[id];
        return {
          id,
          name: c.name,
          title: c.title.charAt(0).toUpperCase() + c.title.slice(1),
          partype: c.partype,
          range: c.stats.attackrange,
          blurb: strip(c.blurb),
          passive: { name: c.passive.name, description: strip(c.passive.description), image: c.passive.image.full },
          spells: c.spells.map((s) => ({ name: s.name, description: strip(s.description), image: s.image.full })),
          skins: c.skins.map((s) => ({ num: s.num, name: s.name === 'default' ? defaultSkin : s.name })),
        };
      }),
    );
    out.push(...chunk);
  }
  return out;
}

const TYPES = `export interface DDSpell { name: string; description: string; image: string }\nexport interface DDChampion { id: string; name: string; title: string; partype: string; range: number; blurb: string; passive: DDSpell; spells: DDSpell[]; skins: { num: number; name: string }[] }\n`;

const fr = await champions('fr_FR', 'Classique');
writeFileSync(
  new URL('../src/data/ddragon.ts', import.meta.url),
  `/* Fichier généré par scripts/fetch-ddragon.mjs depuis Data Dragon ${V} (fr_FR). Ne pas éditer à la main. */\n${TYPES}\nexport const DD_VERSION = '${V}';\n\nexport const DDRAGON: DDChampion[] = ${JSON.stringify(fr, null, 1)};\n`,
);
console.log(fr.length, 'champions FR');

const en = await champions('en_US', 'Original');
writeFileSync(
  new URL('../src/data/ddragon_en.ts', import.meta.url),
  `/* Fichier généré par scripts/fetch-ddragon.mjs depuis Data Dragon ${V} (en_US). Ne pas éditer à la main. */\nimport type { DDChampion } from './ddragon';\n\nexport const DDRAGON_EN: DDChampion[] = ${JSON.stringify(en, null, 1)};\n`,
);
console.log(en.length, 'champions EN');

/* ---------- Objets ---------- */
function splitItem(desc) {
  const stats = (desc.match(/<stats>([\s\S]*?)<\/stats>/i)?.[1] ?? '')
    .split(/<br\s*\/?>/i)
    .map(strip)
    .filter(Boolean);
  const effect = strip(desc.replace(/<stats>[\s\S]*?<\/stats>/i, ''));
  return { stats, effect };
}

const [itemsFr, itemsEn] = await Promise.all(['fr_FR', 'en_US'].map((l) => fetch(`${cdn(l)}/item.json`).then((r) => r.json())));
const seen = new Set();
const items = Object.entries(itemsFr.data)
  .filter(([id, it]) => {
    const n = Number(id);
    return (
      n < 10000 &&
      it.maps?.['11'] &&
      it.gold?.purchasable &&
      it.gold.total >= 300 &&
      it.inStore !== false &&
      !it.hideFromAll &&
      !it.requiredChampion &&
      !it.requiredAlly &&
      !(it.tags ?? []).some((t) => ['Consumable', 'Trinket', 'Jungle', 'Lane'].includes(t)) &&
      itemsEn.data[id]
    );
  })
  .map(([id, it]) => {
    const e = itemsEn.data[id];
    const f = splitItem(it.description);
    const g = splitItem(e.description);
    return {
      id,
      name: { fr: it.name, en: e.name },
      gold: it.gold.total,
      stats: { fr: f.stats, en: g.stats },
      effect: { fr: f.effect.slice(0, 320), en: g.effect.slice(0, 320) },
      from: it.from ?? [],
      tier: it.into?.length ? (it.from?.length ? 2 : 1) : 3,
    };
  })
  .filter((it) => {
    if (seen.has(it.name.fr) || !it.stats.fr.length) return false;
    seen.add(it.name.fr);
    return true;
  })
  .sort((a, b) => a.name.fr.localeCompare(b.name.fr, 'fr'));

writeFileSync(
  new URL('../src/data/items.ts', import.meta.url),
  `/* Fichier généré par scripts/fetch-ddragon.mjs depuis Data Dragon ${V}. Ne pas éditer à la main. */\nexport interface Item { id: string; name: { fr: string; en: string }; gold: number; stats: { fr: string[]; en: string[] }; effect: { fr: string; en: string }; from: string[]; tier: number }\n\nexport const ITEMS: Item[] = ${JSON.stringify(items)};\n`,
);
console.log(items.length, 'objets');
