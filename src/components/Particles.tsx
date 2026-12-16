import { useEffect, useRef } from 'react';
import { cssColor } from '../lib/theme';

interface P {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  hue: 0 | 1;
  life: number;
}

function sprite(color: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, color);
  grd.addColorStop(0.25, color.replace('1)', '0.55)'));
  grd.addColorStop(1, color.replace('1)', '0)'));
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  return c;
}

/** Poussière d'or et étincelles de magie cyan qui flottent en arrière-plan. */
export function Particles({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sprites = [sprite(cssColor('gold-2')), sprite(cssColor('magic'))];
    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let parts: P[] = [];

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 1 + Math.random() * 2.6,
      vy: 0.15 + Math.random() * 0.45,
      sway: 0.3 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.68 ? 0 : 1,
      life: Math.random(),
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000) * density);
      parts = Array.from({ length: count }, () => spawn(true));
    };

    let t = 0;
    const frame = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        p.y -= p.vy;
        p.x += Math.sin(t * p.sway + p.phase) * 0.25;
        p.life += 0.004;
        if (p.y < -12) Object.assign(p, spawn(false));
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 + p.phase));
        ctx.globalAlpha = tw * (p.hue ? 0.85 : 0.7);
        const s = p.r * 7;
        ctx.drawImage(sprites[p.hue], p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    if (reduce) {
      frame();
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(frame);
    }
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [density]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden />;
}
