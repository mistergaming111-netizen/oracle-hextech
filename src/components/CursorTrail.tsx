import { useEffect, useRef } from 'react';
import { BIT_COLORS, drawBit } from '../lib/bits';
import { equipped, useProfile } from '../lib/profile';

/** Traînée achetée en boutique, qui suit la souris ou le doigt. */
export function CursorTrail() {
  useProfile();
  const kind = equipped('trail');
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext('2d');
    if (kind === 'none' || !c || !g || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = (BIT_COLORS[kind] ?? BIT_COLORS.shard)();
    const bits: { x: number; y: number; vx: number; vy: number; s: number; r: number; t: number; c: string }[] = [];
    let raf = 0;
    let lx = 0;
    let ly = 0;
    const size = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    const frame = () => {
      g.clearRect(0, 0, c.width, c.height);
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.t += 0.022;
        b.x += b.vx;
        b.y += b.vy;
        b.vy += kind === 'ember' ? -0.02 : 0.03;
        b.r += 0.05;
        if (b.t >= 1) {
          bits.splice(i, 1);
          continue;
        }
        g.save();
        g.globalAlpha = 1 - b.t;
        g.translate(b.x, b.y);
        g.rotate(b.r);
        drawBit(g, kind, b.s * (1 - b.t * 0.5), b.c);
        g.restore();
      }
      raf = bits.length ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - lx, e.clientY - ly) < 16) return;
      lx = e.clientX;
      ly = e.clientY;
      if (bits.length < 60) bits.push({ x: lx, y: ly, vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.3) * 0.8, s: 4 + Math.random() * 5, r: Math.random() * 6, t: 0, c: colors[Math.floor(Math.random() * colors.length)] });
      if (!raf) raf = requestAnimationFrame(frame);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
      g.clearRect(0, 0, c.width, c.height);
    };
  }, [kind]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[80]" aria-hidden />;
}
