import { CHAMPIONS, CHAMPION_BY_ID } from '../data/champions';
import type { Position, Region } from '../data/types';
import { unlock } from './achievements';
import { giveBonusChest } from './bonus';
import { cards, givePacks, rarityOf } from './cards';
import { isFree, LORD, ALL_LANDS } from './conquest';
import { gainEssence } from './profile';
import { hashString, mulberry32, shuffle } from './random';
import { get, set } from './store';

/* Arène : cinq champions contre cinq, le combat se déroule tout seul. */

const BODY: Record<Position, { hp: number; atk: number; every: number; far: boolean }> = {
  Top: { hp: 1150, atk: 62, every: 1.1, far: false }, Jungle: { hp: 900, atk: 80, every: 1, far: false }, Mid: { hp: 690, atk: 88, every: 1.15, far: true },
  ADC: { hp: 640, atk: 84, every: 0.75, far: true }, Support: { hp: 860, atk: 42, every: 1.1, far: true },
};
export const roleOf = (id: string): Position => CHAMPION_BY_ID[id]?.positions[0] ?? 'Mid';
export const starOf = (id: string) => cards()[id]?.s ?? 1;
const RARE = [1, 1.12, 1.26];
export const powerOf = (id: string, star = starOf(id)) => RARE[rarityOf(id)] * (1 + 0.32 * (star - 1));

export interface Fighter { key: number; id: string; side: 0 | 1; role: Position; slot: number; star: number; hp: number; max: number; atk: number; every: number; wait: number; energy: number; shield: number; far: boolean }
export interface Fx { t: number; from: number; to: number; n: number; kind: 'hit' | 'crit' | 'heal' | 'skill' | 'shield' }
export interface Battle { t: number; team: Fighter[]; over: null | 0 | 1; rng: () => number; cheer: boolean }

/** Liens de région : dès deux champions de la même terre. */
export function bonds(ids: string[]): { region: Region; n: number }[] {
  const count = new Map<Region, number>();
  for (const id of ids) for (const r of CHAMPION_BY_ID[id]?.regions ?? []) if (r !== 'Runeterra') count.set(r, (count.get(r) ?? 0) + 1);
  return [...count].filter(([, n]) => n > 1).map(([region, n]) => ({ region, n })).sort((a, b) => b.n - a.n);
}
export const balanced = (ids: string[]) => new Set(ids.map(roleOf)).size === 5;
const power = (ids: string[], of: (id: string) => number) => {
  const b = bonds(ids);
  return Math.round(ids.reduce((n, id) => n + of(id) * 100 * (1 + ((b.find((x) => CHAMPION_BY_ID[id].regions.includes(x.region))?.n ?? 1) - 1) * 0.07), 0) * (balanced(ids) ? 1.08 : 1));
};
export const teamPower = (ids: string[]) => power(ids, powerOf);

const ORDER: Record<Position, number> = { Top: 0, Jungle: 1, Support: 2, Mid: 3, ADC: 4 };
function enlist(ids: string[], side: 0 | 1, power: (id: string) => number, star: (id: string) => number): Fighter[] {
  const b = bonds(ids);
  const all = balanced(ids) ? 1.08 : 1;
  return [...ids].sort((x, y) => ORDER[roleOf(x)] - ORDER[roleOf(y)]).map((id, slot) => {
    const role = roleOf(id);
    const body = BODY[role];
    const link = 1 + Math.max(0, (b.find((x) => CHAMPION_BY_ID[id].regions.includes(x.region))?.n ?? 1) - 1) * 0.07;
    const k = power(id) * link * all;
    const hp = Math.round(body.hp * k * (side === 0 && isFree('Demacia') ? 1.08 : 1));
    return { key: side * 5 + slot, id, side, role, slot, star: star(id), hp, max: hp, atk: body.atk * k * (side === 0 && isFree('Noxus') ? 1.08 : 1), every: body.every, wait: 0.5 + slot * 0.13 + side * 0.07, energy: 0, shield: 0, far: body.far };
  });
}
export interface Rival { n: number; ids: string[]; power: number; boss: boolean; stars: number }
/** Adversaire numéro n : toujours le même. Tous les cinq, un seigneur de région et ses proches. */
export function rival(n: number): Rival {
  const rng = mulberry32(hashString(`arene-${n}`));
  const boss = n % 5 === 0;
  const need: Position[] = ['Top', 'Jungle', 'Support', 'Mid', 'ADC'];
  const lord = boss ? LORD[ALL_LANDS[(n / 5 - 1) % ALL_LANDS.length]].id : null;
  const land = lord ? CHAMPION_BY_ID[lord].regions.find((r) => r !== 'Runeterra') : null;
  const ids: string[] = lord ? [lord] : [];
  const pool = shuffle([...CHAMPIONS].sort((a, b) => (a.id < b.id ? -1 : 1)), rng).filter((c) => c.id !== lord).sort((a, b) => (land ? Number(b.regions.includes(land)) - Number(a.regions.includes(land)) : 0));
  for (const role of need) if (ids.length < 5 && !(lord && roleOf(lord) === role)) { const c = pool.find((x) => x.positions[0] === role && !ids.includes(x.id)); if (c) ids.push(c.id); }
  return { n, ids, boss, stars: Math.min(5, 1 + Math.floor(n / 7)), power: (0.5 + n * 0.028) * Math.pow(1.035, n) * (boss ? 1.03 : 1) };
}
export const rivalPower = (r: Rival) => power(r.ids, () => r.power);
export function start(ids: string[], r: Rival): Battle {
  return { t: 0, over: null, cheer: true, rng: Math.random, team: [...enlist(ids, 0, powerOf, starOf), ...enlist(r.ids, 1, () => r.power, () => r.stars)] };
}
const alive = (b: Battle, side: number) => b.team.filter((f) => f.side === side && f.hp > 0);
function hurt(b: Battle, from: Fighter, to: Fighter, n: number, kind: Fx['kind'], out: Fx[]) {
  let x = Math.max(1, Math.round(n * (0.88 + b.rng() * 0.24)));
  out.push({ t: b.t, from: from.key, to: to.key, n: x, kind });
  const soak = Math.min(to.shield, x);
  to.shield -= soak;
  x -= soak;
  to.hp = Math.max(0, to.hp - x);
  to.energy = Math.min(100, to.energy + 9);
}
function skill(b: Battle, f: Fighter, out: Fx[]) {
  const foes = alive(b, 1 - f.side);
  const mates = alive(b, f.side);
  if (f.role === 'Top') {
    f.shield += f.max * 0.28;
    out.push({ t: b.t, from: f.key, to: f.key, n: Math.round(f.max * 0.28), kind: 'shield' });
  } else if (f.role === 'Support') {
    for (const m of mates) { const n = Math.round(m.max * 0.15); m.hp = Math.min(m.max, m.hp + n); out.push({ t: b.t, from: f.key, to: m.key, n, kind: 'heal' }); }
  } else if (f.role === 'Mid') foes.forEach((e) => hurt(b, f, e, f.atk * 1.05, 'skill', out));
  else if (f.role === 'Jungle') hurt(b, f, [...foes].sort((x, y) => x.hp / x.max - y.hp / y.max)[0], f.atk * 2.9, 'skill', out);
  else for (let i = 0; i < 4 && alive(b, 1 - f.side).length; i++) { const l = alive(b, 1 - f.side); hurt(b, f, l[Math.floor(b.rng() * l.length)], f.atk * 0.95, 'skill', out); }
}
/** Avance le combat de dt secondes et renvoie ce qui s'est passé. */
export function step(b: Battle, dt: number): Fx[] {
  const out: Fx[] = [];
  if (b.over !== null) return out;
  b.t += dt;
  // La fatigue évite les combats sans fin.
  const rage = 1 + Math.max(0, b.t - 25) * 0.06;
  for (const f of b.team) {
    if (f.hp <= 0) continue;
    f.wait -= dt;
    if (f.wait > 0) continue;
    const foes = alive(b, 1 - f.side);
    if (!foes.length) break;
    f.wait = f.every * (0.92 + b.rng() * 0.16);
    if (f.energy >= 100) {
      f.energy = 0;
      skill(b, f, out);
      continue;
    }
    // Les combattants de mêlée frappent la ligne avant, les autres choisissent parfois plus loin.
    const target = f.far && b.rng() < 0.3 ? foes[Math.floor(b.rng() * foes.length)] : foes[0];
    const crit = b.rng() < (f.role === 'ADC' ? 0.25 : 0.1);
    hurt(b, f, target, f.atk * (crit ? 1.8 : 1) * rage, crit ? 'crit' : 'hit', out);
    f.energy = Math.min(100, f.energy + 19);
  }
  for (const s of [0, 1] as const) if (!alive(b, s).length) b.over = (1 - s) as 0 | 1;
  return out;
}
/** Un cri par combat : toute l'équipe récupère 15 % de vie et de l'énergie. */
export function cheer(b: Battle): Fx[] {
  if (!b.cheer || b.over !== null) return [];
  b.cheer = false;
  return alive(b, 0).map((f) => { const n = Math.round(f.max * 0.15); f.hp = Math.min(f.max, f.hp + n); f.energy = Math.min(100, f.energy + 40); return { t: b.t, from: f.key, to: f.key, n, kind: 'heal' as const }; });
}

/* Progression */
export const stage = () => get('arena', { n: 1 }).n;
export const team = () => get<string[]>('team', []).filter((id) => cards()[id]);
export const setTeam = (ids: string[]) => set('team', ids);
/** Meilleure équipe possible : un champion par poste, le plus fort d'abord. */
export function autoTeam(): string[] {
  const own = Object.keys(cards()).sort((a, b) => powerOf(b) - powerOf(a));
  const out: string[] = [];
  for (const r of ['Top', 'Jungle', 'Mid', 'ADC', 'Support'] as Position[]) { const id = own.find((x) => roleOf(x) === r && !out.includes(x)); if (id) out.push(id); }
  for (const id of own) if (out.length < 5 && !out.includes(id)) out.push(id);
  return out;
}
export const prize = (n: number) => ({ essence: 45 + n * 8, pack: n % 3 === 0 || n % 5 === 0, chest: n % 10 === 0 });
export function winStage(n: number) {
  const p = prize(n);
  gainEssence(p.essence);
  if (p.pack) givePacks(1);
  if (p.chest) giveBonusChest();
  set('arena', { n: n + 1 });
  if (n >= 5) unlock('arena_5');
  if (n >= 20) unlock('arena_20');
  return p;
}
