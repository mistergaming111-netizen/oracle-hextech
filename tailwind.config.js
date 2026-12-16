/** Couleurs pilotées par des variables CSS (thèmes visuels). */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: v('void'), 2: v('void-2'), 3: v('void-3'), teal: v('void-teal') },
        gold: { 1: v('gold-1'), 2: v('gold-2'), 3: v('gold-3'), 4: v('gold-4'), 5: v('gold-5') },
        magic: { DEFAULT: v('magic'), 2: v('magic-2'), deep: v('magic-deep'), light: v('magic-light') },
        ok: '#16a34a',
        mid: '#d97706',
        ko: '#dc2626',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { hex: '0.22em' },
      boxShadow: {
        gold: '0 0 0 1px rgb(var(--gold-4)), 0 0 24px -6px rgb(var(--gold-3) / .45)',
        magic: '0 0 28px -4px rgb(var(--magic) / .55)',
      },
    },
  },
  plugins: [],
};
