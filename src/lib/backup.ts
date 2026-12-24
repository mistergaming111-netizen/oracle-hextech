import { unlock } from './achievements';
import { L } from './i18n';
import { todayKey } from './random';

const MARK = 'oracle-hextech';
const MAX = 3_000_000;

/** Télécharge toute la progression dans un fichier. Rien n'est envoyé sur Internet. */
export function exportSave() {
  unlock('backup');
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    if (k.startsWith('hx:')) data[k] = localStorage.getItem(k)!;
  }
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: MARK, version: 1, data })], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `oracle-hextech-${todayKey()}.json`;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Lit un fichier de sauvegarde. Lève une erreur lisible si ce n'en est pas un. */
export async function readSave(file: File): Promise<Record<string, string>> {
  const bad = new Error(L('Ce fichier n’est pas une sauvegarde de l’Oracle Hextech.', 'This file isn’t an Oracle Hextech save.'));
  if (file.size > MAX) throw bad;
  let json: { app?: unknown; data?: unknown };
  try {
    json = JSON.parse(await file.text());
  } catch {
    throw bad;
  }
  if (json?.app !== MARK || typeof json.data !== 'object' || !json.data) throw bad;
  const entries = Object.entries(json.data).filter((e): e is [string, string] => e[0].startsWith('hx:') && typeof e[1] === 'string');
  if (!entries.length) throw bad;
  return Object.fromEntries(entries);
}

/** Remplace la progression actuelle, puis recharge la page. */
export function restoreSave(data: Record<string, string>) {
  Object.keys(localStorage).filter((k) => k.startsWith('hx:')).forEach((k) => localStorage.removeItem(k));
  Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
  window.location.reload();
}
