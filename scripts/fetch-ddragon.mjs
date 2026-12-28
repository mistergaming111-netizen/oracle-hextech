// Télécharge les données officielles de Data Dragon et génère :
//   src/data/ddragon.ts     champions en français (chargés au démarrage)
//   src/data/ddragon_en.ts  champions en anglais (chargés seulement en version anglaise)
//   src/data/textes_fr.json, textes_en.json   histoire et conseils de jeu, chargés à la demande
//   src/data/items.ts       objets de la Faille de l'invocateur, en français et en anglais
import { writeFileSync } from 'node:fs';

const V = '16.24.1';
/** Anciennes variantes de couleur : Riot les liste, mais n'en publie aucune image. */
const NO_IMAGE = new Set(['Bard_2', 'Bard_3', 'Bard_4', 'Blitzcrank_8', 'Blitzcrank_9', 'Blitzcrank_10', 'Caitlyn_7', 'Caitlyn_8', 'Caitlyn_9', 'Cassiopeia_5', 'Cassiopeia_6', 'Cassiopeia_7', 'Darius_5', 'Darius_6', 'Darius_7', 'Fizz_5', 'Fizz_6', 'Fizz_7', 'Garen_7', 'Garen_8', 'Garen_9', 'Lucian_3', 'Lucian_4', 'Lucian_5', 'Morgana_7', 'Morgana_8', 'Morgana_9', 'Zac_3', 'Zac_4', 'Zac_5']);
const cdn = (lang) => `https://ddragon.leagueoflegends.com/cdn/${V}/data/${lang}`;
const strip = (s) =>
  s
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\{\{[^}]+\}\}/g, '…')
    .replace(/\s+/g, ' ')
    .trim();

/** Phrases complètes d'un texte, regroupées quand elles sont trop courtes pour servir d'indice. */
function phrases(text) {
  const parts = strip(text).match(/[^.!?…]+[.!?…]+[»”"]?/g) ?? [];
  const out = [];
  for (const p of parts.map((x) => x.trim())) {
    if (out.length && out[out.length - 1].length < 70) out[out.length - 1] += ` ${p}`;
    else out.push(p);
  }
  return out.filter((p) => p.length >= 45 && p.length <= 420);
}

async function champions(lang, defaultSkin) {
  const textes = {};
  const base = cdn(lang);
  const list = await fetch(`${base}/champion.json`).then((r) => r.json());
  const ids = Object.keys(list.data).sort();
  const out = [];
  for (let i = 0; i < ids.length; i += 12) {
    const chunk = await Promise.all(
      ids.slice(i, i + 12).map(async (id) => {
        const c = (await fetch(`${base}/champion/${id}.json`).then((r) => r.json())).data[id];
        textes[id] = { lore: phrases(c.lore), tips: [...c.allytips, ...c.enemytips].map(strip).filter((t) => t.length >= 45 && t.length <= 320) };
        return {
          id,
          name: c.name,
          title: c.title.charAt(0).toUpperCase() + c.title.slice(1),
          partype: c.partype,
          range: c.stats.attackrange,
          blurb: strip(c.blurb),
          passive: { name: c.passive.name, description: strip(c.passive.description), image: c.passive.image.full },
          spells: c.spells.map((s) => ({ name: s.name, description: strip(s.description), image: s.image.full })),
          skins: c.skins.filter((s) => !s.parentSkin && !NO_IMAGE.has(`${c.id}_${s.num}`)).map((s) => ({ num: s.num, name: s.name === 'default' ? defaultSkin : s.name })),
        };
      }),
    );
    out.push(...chunk);
  }
  const ordre = Object.fromEntries(ids.map((id) => [id, textes[id]]));
  writeFileSync(new URL(`../src/data/textes_${lang.slice(0, 2)}.json`, import.meta.url), JSON.stringify(ordre));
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
