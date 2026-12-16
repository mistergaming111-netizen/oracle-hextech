import { createPortal } from 'react-dom';
import { useEffect, useRef } from 'react';
import { cssColor } from '../lib/theme';

/** Explosion d'éclats Hextech (losanges or et cyan) au moment de la victoire. */
export function Confetti({ fire }: { fire: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fire || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['gold-1', 'gold-2', 'gold-3', 'magic', 'magic-light', 'magic-deep'].map((c) => cssColor(c));
    const parts = Array.from({ length: 160 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const a = -Math.PI / 2 + side * (0.25 + Math.random() * 0.7);
      const v = 9 + Math.random() * 11;
      return {
        x: w / 2 + side * w * 0.18,
        y: h * 0.75,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        s: 4 + Math.random() * 7,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
      };
    });
    let raf = 0;
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of parts) {
        p.vy += 0.32;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        p.life -= 0.0075;
        if (p.life <= 0 || p.y > h + 20) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.5);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.lineTo(p.s * 0.6, 0);
        ctx.lineTo(0, p.s);
        ctx.lineTo(-p.s * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [fire]);

  return createPortal(<canvas ref={ref} className="pointer-events-none fixed inset-0 z-[90] h-full w-full" aria-hidden />, document.body);
}
