/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: '#010a13', 2: '#091428', 3: '#0a1428', teal: '#0a323c' },
        gold: { 1: '#f0e6d2', 2: '#c8aa6e', 3: '#c89b3c', 4: '#785a28', 5: '#463714' },
        magic: { DEFAULT: '#0ac8b9', 2: '#0397ab', deep: '#005a82' },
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
        gold: '0 0 0 1px #785a28, 0 0 24px -6px rgba(200,155,60,.45)',
        magic: '0 0 28px -4px rgba(10,200,185,.55)',
      },
    },
  },
  plugins: [],
};
