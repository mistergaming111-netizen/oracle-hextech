import { cssColor } from './theme';

/** Petits motifs dessinés sur canvas : victoires et traînées de la souris. */
export const BIT_COLORS: Record<string, () => string[]> = {
  shard: () => ['gold-1', 'gold-2', 'gold-3', 'magic', 'magic-light', 'magic-deep'].map((c) => cssColor(c)),
  gear: () => ['#f0c674', '#b98235', '#8a8f98', '#d8dde4'],
  petal: () => ['#ffc2d8', '#ff9dbf', '#ffe3ec', '#f47aa6'],
  coin: () => ['#ffd54a', '#f5b52a', '#ffe894'],
  flake: () => ['#ffffff', '#cfeeff', '#9fd8ff'],
  ember: () => ['#ffb03a', '#ff7a2e', '#ff4b2e', '#ffe08a'],
  star: () => ['#ffffff', '#ffe9a8', '#c9b6ff', '#8fd0ff'],
  rune: () => ['magic', 'magic-light', 'gold-1'].map((c) => cssColor(c)),
};
/** Motif centré sur l'origine, de rayon s, dans la couleur courante. */
export function drawBit(g: CanvasRenderingContext2D, kind: string, s: number, color: string) {
  g.fillStyle = color;
  g.strokeStyle = color;
  g.beginPath();
  if (kind === 'gear') {
    for (let i = 0; i < 16; i++) {
      const r = i % 4 < 2 ? s : s * 0.72;
      g.lineTo(Math.cos((i / 16) * 6.283) * r, Math.sin((i / 16) * 6.283) * r);
    }
    g.closePath();
    g.moveTo(s * 0.32, 0);
    g.arc(0, 0, s * 0.32, 0, 6.283, true);
    g.fill('evenodd');
  } else if (kind === 'petal') {
    g.moveTo(0, -s);
    g.bezierCurveTo(s * 0.9, -s * 0.5, s * 0.6, s * 0.8, 0, s);
    g.bezierCurveTo(-s * 0.6, s * 0.8, -s * 0.9, -s * 0.5, 0, -s);
    g.fill();
  } else if (kind === 'coin') {
    g.arc(0, 0, s * 0.85, 0, 6.283);
    g.fill();
    g.strokeStyle = '#9a6410';
    g.lineWidth = Math.max(1, s * 0.16);
    g.beginPath();
    g.arc(0, 0, s * 0.52, 0, 6.283);
    g.stroke();
  } else if (kind === 'flake') {
    g.lineWidth = Math.max(1, s * 0.18);
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      g.moveTo(-Math.cos(a) * s, -Math.sin(a) * s);
      g.lineTo(Math.cos(a) * s, Math.sin(a) * s);
    }
    g.stroke();
  } else if (kind === 'ember') {
    g.arc(0, 0, s * 0.45, 0, 6.283);
    g.fill();
  } else if (kind === 'star') {
    for (let i = 0; i < 8; i++) {
      const r = i % 2 ? s * 0.32 : s;
      g.lineTo(Math.cos((i / 8) * 6.283) * r, Math.sin((i / 8) * 6.283) * r);
    }
    g.fill();
  } else if (kind === 'rune') {
    g.lineWidth = Math.max(1, s * 0.2);
    g.moveTo(-s * 0.4, s);
    g.lineTo(-s * 0.4, -s);
    g.lineTo(s * 0.5, -s * 0.3);
    g.lineTo(-s * 0.4, s * 0.15);
    g.moveTo(0, 0);
    g.lineTo(s * 0.5, s);
    g.stroke();
  } else {
    g.moveTo(0, -s);
    g.lineTo(s * 0.6, 0);
    g.lineTo(0, s);
    g.lineTo(-s * 0.6, 0);
    g.fill();
  }
}
