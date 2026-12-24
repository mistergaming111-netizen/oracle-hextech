import { Coins, Gem, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ModeShell } from '../components/ModeShell';
import type { ModeMeta } from '../data/modes';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { endGig, gigBest, gigRunsLeft } from '../lib/foundry';
import { L } from '../lib/i18n';
import { cssColor } from '../lib/theme';
import { Rate } from './SmiteMode';

const SECONDS = 45;
const W = 760;
const H = 440;
/** Places de la vague : deux rangées de quatre. */
const SLOTS = Array.from({ length: 8 }, (_, i) => ({ x: 120 + (i % 4) * 172 + (i > 3 ? 40 : 0), y: i > 3 ? 318 : 168 }));

interface Unit {
  slot: number;
  x: number;
  hp: number;
  /** PV perdus par seconde */
  rate: number;
  jolt: number;
  cannon: boolean;
  /** fin de vie : temps écoulé depuis la mort, et si le joueur l'a achevé */
  dead: number;
  mine: boolean;
}

export function MinionMode({ meta }: { meta: ModeMeta }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'intro' | 'play' | 'over'>('intro');
  const [hud, setHud] = useState({ coins: 0, kills: 0, left: SECONDS });
  const [end, setEnd] = useState({ kills: 0, missed: 0, paid: 0, record: false });

  useEffect(() => {
    if (phase !== 'play') return;
    const c = cv.current!;
    const g = c.getContext('2d')!;
    const col = { gold: cssColor('gold-2'), dim: cssColor('gold-4'), magic: cssColor('magic'), light: cssColor('magic-light'), dark: cssColor('void'), mid: cssColor('void-3'), teal: cssColor('void-teal') };
    let time = 0;
    let wait = 0;
    let reload = 0;
    let coins = 0;
    let kills = 0;
    let missed = 0;
    let shown = '';
    let raf = 0;
    let last = performance.now();
    const units: Unit[] = [];
    const pops: { x: number; y: number; t: number; s: string; c: string }[] = [];
    const bolts: { x: number; y: number; t: number }[] = [];
    const window_ = () => 0.24 - (time / SECONDS) * 0.07;

    const shoot = (u: Unit | undefined, x: number, y: number) => {
      if (reload > 0) return;
      bolts.push({ x, y, t: 0 });
      if (u && u.hp <= window_()) {
        u.dead = 0.001;
        u.mine = true;
        kills++;
        const n = u.cannon ? 5 : 1;
        coins += n;
        pops.push({ x: u.x, y: SLOTS[u.slot].y - 60, t: 0, s: `+${n}`, c: col.gold });
        sfx.coin();
      } else {
        reload = 0.65;
        sfx.tile('wrong');
      }
    };
    const down = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * W;
      const y = ((e.clientY - r.top) / r.height) * H;
      e.preventDefault();
      shoot(units.filter((u) => !u.dead).map((u) => ({ u, d: Math.hypot(u.x - x, SLOTS[u.slot].y - y) })).filter((o) => o.d < 74).sort((p, q) => p.d - q.d)[0]?.u, x, y);
    };
    const key = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!(n >= 1 && n <= 8)) return;
      const u = units.find((o) => o.slot === n - 1 && !o.dead);
      shoot(u, SLOTS[n - 1].x, SLOTS[n - 1].y);
    };

    const drawUnit = (u: Unit) => {
      const s = SLOTS[u.slot];
      const k = u.cannon ? 1.35 : 1;
      const ready = u.hp <= window_();
      g.save();
      g.translate(u.x + (u.jolt > 0 ? Math.sin(time * 90) * 3 : 0), s.y + Math.sin(time * 5 + u.slot) * 3);
      g.scale(k, k);
      if (u.dead) {
        g.globalAlpha = Math.max(0, 1 - u.dead * 3);
        g.scale(1 + u.dead * (u.mine ? 1.6 : 0.3), 1 + u.dead * (u.mine ? 1.6 : -0.6));
      }
      // Corps : hexagone de laiton, œil de cristal, chenilles.
      g.fillStyle = col.dark;
      g.fillRect(-24, 22, 48, 13);
      g.fillStyle = col.dim;
      for (let i = 0; i < 4; i++) g.fillRect(-21 + i * 12, 25, 7, 7);
      g.beginPath();
      for (let i = 0; i < 6; i++) g.lineTo(Math.cos((i * Math.PI) / 3 + Math.PI / 6) * 28, Math.sin((i * Math.PI) / 3 + Math.PI / 6) * 28);
      g.closePath();
      g.fillStyle = ready ? col.gold : col.teal;
      g.strokeStyle = col.gold;
      g.lineWidth = 3;
      g.fill();
      g.stroke();
      if (u.cannon) {
        g.fillStyle = col.gold;
        g.fillRect(-46, -9, 26, 18);
        g.fillStyle = col.dark;
        g.fillRect(-49, -6, 7, 12);
      }
      g.fillStyle = ready ? col.dark : col.magic;
      g.beginPath();
      g.moveTo(0, -12);
      g.lineTo(10, 0);
      g.lineTo(0, 12);
      g.lineTo(-10, 0);
      g.fill();
      g.restore();
      if (u.dead) return;
      const bw = u.cannon ? 84 : 62;
      const by = s.y - (u.cannon ? 58 : 48);
      g.fillStyle = col.dark;
      g.fillRect(u.x - bw / 2 - 2, by - 2, bw + 4, 12);
      g.fillStyle = ready ? col.gold : '#d6455d';
      g.fillRect(u.x - bw / 2, by, bw * Math.max(0, u.hp), 8);
      g.fillStyle = '#fff';
      g.fillRect(u.x - bw / 2 + bw * window_(), by - 4, 2, 16);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      wait -= dt;
      reload = Math.max(0, reload - dt);
      const k = time / SECONDS;
      const free = SLOTS.map((_, i) => i).filter((i) => !units.some((u) => u.slot === i));
      if (wait <= 0 && free.length && time < SECONDS - 2) {
        wait = 0.62 - k * 0.3;
        const slot = free[Math.floor(Math.random() * free.length)];
        const cannon = Math.random() < 0.09;
        units.push({ slot, x: W + 60, hp: 1, rate: (cannon ? 0.24 : 0.3 + Math.random() * 0.22) * (1 + k * 0.5), jolt: 0, cannon, dead: 0, mine: false });
      }
      for (let i = units.length - 1; i >= 0; i--) {
        const u = units[i];
        if (u.dead) {
          u.dead += dt;
          if (u.dead > 0.35) units.splice(i, 1);
          continue;
        }
        const goal = SLOTS[u.slot].x;
        if (u.x > goal) u.x = Math.max(goal, u.x - 900 * dt);
        else {
          u.jolt = Math.max(0, u.jolt - dt);
          // Les alliés frappent par à-coups : la barre ne descend jamais tout droit.
          if (Math.random() < dt * 5) {
            u.hp -= u.rate * 0.12;
            u.jolt = 0.08;
          }
          u.hp -= u.rate * 0.4 * dt;
          if (u.hp <= 0) {
            u.dead = 0.001;
            missed++;
          }
        }
      }
      // Décor : la voie, ses rails et ses balises.
      const bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, col.mid);
      bg.addColorStop(1, col.dark);
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);
      g.strokeStyle = col.dim;
      g.lineWidth = 2;
      for (const y of [84, 216, 236, 366]) {
        g.globalAlpha = 0.55;
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(W, y);
        g.stroke();
      }
      g.globalAlpha = 0.25;
      for (let i = -1; i < 14; i++) {
        const x = ((i * 64 - time * 40) % (W + 64)) + (i * 64 - time * 40 < -64 ? W + 64 : 0);
        g.strokeRect(x, 100, 34, 100);
        g.strokeRect(x, 252, 34, 98);
      }
      g.globalAlpha = 1;
      units.forEach(drawUnit);
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.t += dt;
        if (b.t > 0.18) {
          bolts.splice(i, 1);
          continue;
        }
        g.strokeStyle = col.light;
        g.globalAlpha = 1 - b.t / 0.18;
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(W / 2, H + 10);
        g.lineTo(b.x, b.y);
        g.stroke();
        g.globalAlpha = 1;
      }
      // Arme en recharge
      if (reload > 0) {
        g.fillStyle = 'rgba(0,0,0,.35)';
        g.fillRect(0, 0, W, H);
        g.fillStyle = col.magic;
        g.fillRect(W / 2 - 70, H - 22, 140 * (1 - reload / 0.65), 8);
        g.strokeStyle = col.gold;
        g.strokeRect(W / 2 - 71, H - 23, 142, 10);
      }
      g.font = '900 28px Cinzel, serif';
      g.textAlign = 'center';
      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.t += dt;
        g.globalAlpha = Math.max(0, 1 - p.t * 1.3);
        g.fillStyle = p.c;
        g.fillText(p.s, p.x, p.y - p.t * 50);
        g.globalAlpha = 1;
        if (p.t > 0.8) pops.splice(i, 1);
      }
      const left = Math.max(0, SECONDS - time);
      const s = `${coins}-${Math.ceil(left)}`;
      if (s !== shown) {
        shown = s;
        setHud({ coins, kills, left: Math.ceil(left) });
      }
      if (left <= 0) {
        if (kills >= 40) unlock('cs_40');
        if (kills >= 70) unlock('cs_70');
        const record = kills > gigBest('cs');
        setEnd({ kills, missed, paid: endGig('cs', kills, coins * 2), record });
        sfx.victory();
        return setPhase('over');
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    c.addEventListener('pointerdown', down);
    window.addEventListener('keydown', key);
    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener('pointerdown', down);
      window.removeEventListener('keydown', key);
    };
  }, [phase]);

  const start = () => {
    sfx.click();
    setHud({ coins: 0, kills: 0, left: SECONDS });
    setPhase('play');
  };
  return (
    <ModeShell meta={meta} daily={false} onDailyChange={() => {}} noSwitch>
      <div className="hx-panel mx-auto max-w-4xl p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between px-1 font-mono text-xl font-bold text-gold-1">
          <span className="flex items-center gap-2" data-testid="cs-coins"><Coins className="h-5 w-5 text-gold-3" /> {hud.coins}</span>
          <span className={hud.left <= 10 && phase === 'play' ? 'text-ko' : ''}>{hud.left} s</span>
        </div>
        <div className="relative overflow-hidden border border-gold-4/50 bg-void" style={{ aspectRatio: `${W}/${H}` }}>
          <canvas ref={cv} width={W} height={H} className={`h-full w-full touch-none ${phase === 'play' ? 'cursor-crosshair' : ''}`} data-testid="cs-canvas" />
          {phase !== 'play' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-void/85 p-3 text-center sm:gap-3" data-testid={`cs-${phase}`}>
              {phase === 'over' ? (
                <>
                  <p className="hx-gold-text font-display text-2xl font-black sm:text-5xl">{L(`${end.kills} sbires achevés`, `${end.kills} minions finished`)}</p>
                  <p className="flex flex-wrap items-center justify-center gap-2 text-gold-1">{end.record && <strong className="text-magic">{L('Nouveau record.', 'New record.')}</strong>} {L(`${end.missed} perdus.`, `${end.missed} lost.`)} <Gem className="h-4 w-4 text-magic" /> +{end.paid}</p>
                </>
              ) : (
                <p className="hx-gold-text font-display text-2xl font-black sm:text-5xl">{L('Frappe quand la barre est dorée', 'Strike when the bar is gold')}</p>
              )}
              <button className="hx-btn hx-btn-magic !px-8" onClick={start} data-testid="cs-start"><Play className="h-4 w-4" /> {phase === 'over' ? L('Encore', 'Again') : L('Commencer', 'Start')}</button>
              <Rate runs={gigRunsLeft('cs')} best={gigBest('cs')} />
            </div>
          )}
        </div>
        <p className="mt-2 hidden text-center text-xs text-gold-2/60 sm:block">{L('Au clavier : les touches 1 à 8, une par emplacement.', 'On a keyboard: keys 1 to 8, one per slot.')}</p>
      </div>
    </ModeShell>
  );
}
