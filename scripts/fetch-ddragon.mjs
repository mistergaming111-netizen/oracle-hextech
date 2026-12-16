// Télécharge les données officielles FR de Data Dragon et génère src/data/ddragon.ts
import { writeFileSync } from 'node:fs';

const V = '14.24.1';
const base = `https://ddragon.leagueoflegends.com/cdn/${V}/data/fr_FR`;
const strip = (s) =>
  s
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\{\{[^}]+\}\}/g, '…')
    .replace(/\s+/g, ' ')
    .trim();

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
        skins: c.skins.map((s) => ({ num: s.num, name: s.name === 'default' ? 'Classique' : s.name })),
      };
    }),
  );
  out.push(...chunk);
}
const header = `/* Fichier généré par scripts/fetch-ddragon.mjs depuis Data Dragon ${V} (fr_FR). Ne pas éditer à la main. */\n`;
const body = `export interface DDSpell { name: string; description: string; image: string }\nexport interface DDChampion { id: string; name: string; title: string; partype: string; range: number; blurb: string; passive: DDSpell; spells: DDSpell[]; skins: { num: number; name: string }[] }\n\nexport const DD_VERSION = '${V}';\n\nexport const DDRAGON: DDChampion[] = ${JSON.stringify(out, null, 1)};\n`;
writeFileSync(new URL('../src/data/ddragon.ts', import.meta.url), header + body);
console.log(out.length, 'champions');
console.log(JSON.stringify([...new Set(out.map((c) => c.partype))]));
console.log(out.map((c) => c.id).join(' '));
