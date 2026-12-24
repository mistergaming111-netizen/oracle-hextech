import { CHAMPION_BY_ID } from '../data/champions';
import type { Route } from '../data/modes';
import { stage, teamPower, team, rival, rivalPower } from './arena';
import { cards, merges, needFor, packsReady } from './cards';
import { ALL_LANDS, freed, isFree, reachable, STAGES, stepOf } from './conquest';
import { contracts } from './foundry';
import { L } from './i18n';
import { tv } from './labels';
import { combo, flame, flameToday } from './live';
import { league, PLACEMENTS, rankOf } from './ranked';
import { GIFTS, season, seasonState } from './season';
import { loadStats } from './storage';
import { levelInfo } from './profile';

export interface Goal { text: string; ratio: number; to: Route }
/** Les objectifs les plus proches d'aboutir, du plus avancé au moins avancé. */
export function goals(): Goal[] {
  const out: Goal[] = [];
  const add = (ratio: number, text: string, to: Route) => out.push({ ratio: Math.min(0.99, ratio), text, to });
  const l = league();
  const r = rankOf(l.lp);
  if (l.placed < PLACEMENTS) add(l.placed / PLACEMENTS, L(`${PLACEMENTS - l.placed} ${PLACEMENTS - l.placed > 1 ? 'parties' : 'partie'} avant de connaître ton rang`, `${PLACEMENTS - l.placed} games until you get your rank`), 'ligue');
  else if (l.promo) add(0.95, L('Un match de promotion t’attend en ligue', 'A promotion match awaits in the league'), 'ligue');
  else if (r.div) add(r.pts / 100, L(`${100 - r.pts} points avant la prochaine division`, `${100 - r.pts} points to the next division`), 'ligue');
  const front = ALL_LANDS.filter((x) => !isFree(x) && reachable(x)).sort((a, b) => stepOf(b) - stepOf(a))[0];
  if (front && stepOf(front)) add(0.3 + (stepOf(front) / STAGES) * 0.6, stepOf(front) >= STAGES ? L(`Plus que le gardien pour libérer : ${tv(front)}`, `Only the guardian left to free ${tv(front)}`) : L(`${tv(front)} : encore ${STAGES - stepOf(front)} épreuve${STAGES - stepOf(front) > 1 ? 's' : ''} avant le gardien`, `${tv(front)}: ${STAGES - stepOf(front)} more trial${STAGES - stepOf(front) > 1 ? 's' : ''} before the guardian`), 'carte');
  else if (front) add(0.12, freed() ? L(`Nouvelle région à portée : ${tv(front)}`, `New region within reach: ${tv(front)}`) : L('Choisis ta première région à libérer', 'Pick your first region to free'), 'carte');
  if (merges()) add(0.97, L(`${merges()} ${merges() > 1 ? 'cartes prêtes' : 'carte prête'} à fusionner`, `${merges()} card${merges() > 1 ? 's' : ''} ready to merge`), 'cartes');
  else {
    const c = Object.entries(cards()).filter(([, x]) => x.s < 5 && x.n > 1).map(([id, x]) => ({ id, left: needFor(x.s) - x.n + 1, k: (x.n - 1) / needFor(x.s) })).sort((a, b) => b.k - a.k)[0];
    if (c) add(c.k, L(`${CHAMPION_BY_ID[c.id].name} : ${c.left} ${c.left > 1 ? 'doubles' : 'double'} avant une nouvelle étoile`, `${CHAMPION_BY_ID[c.id].name}: ${c.left} more duplicate${c.left > 1 ? 's' : ''} for a new star`), 'cartes');
  }
  if (packsReady()) add(0.96, L('Un paquet de cartes à ouvrir', 'A card pack to open'), 'cartes');
  if (team().length) { const k = teamPower(team()) / rivalPower(rival(stage())); add(Math.min(0.94, k * 0.85), L(`Arène : combat ${stage()} à portée`, `Arena: battle ${stage()} within reach`), 'arene'); }
  const lv = levelInfo(loadStats().score);
  add(lv.ratio, L(`${lv.needed - lv.current} points avant le niveau ${lv.level + 1}`, `${lv.needed - lv.current} points to level ${lv.level + 1}`), 'profil');
  for (const q of contracts()) if (!q.claimed) add(q.done >= q.goal ? 0.98 : q.done / q.goal, q.done >= q.goal ? L(`Contrat rempli : ${q.reward} essence à prendre`, `Contract done: ${q.reward} essence to collect`) : `${q.text} (${q.done}/${q.goal})`, 'fonderie');
  const s = season();
  if (s) { const x = seasonState(s); const g = GIFTS[x.taken]; if (g && x.n < g.at) add(x.n / g.at, L(`${g.at - x.n} ${s.tokens} avant : ${g.name.toLowerCase()}`, `${g.at - x.n} ${s.tokens} to go: ${g.name.toLowerCase()}`), 'home'); }
  if (flame() > 1 && !flameToday()) add(0.94, L(`Joue une partie pour garder ta flamme de ${flame()} jours`, `Play one game to keep your ${flame()}-day flame`), 'classique');
  if (combo() >= 3) add(0.93, L(`${combo()} victoires d’affilée : continue sur ta lancée`, `${combo()} wins in a row: keep it going`), 'classique');
  return out.sort((a, b) => b.ratio - a.ratio);
}
