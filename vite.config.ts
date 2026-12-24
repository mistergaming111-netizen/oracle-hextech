import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Chemins relatifs : le build fonctionne aussi dans un sous-dossier (ex. GitHub Pages).
  base: './',
  // L'adresse publique vient du déploiement ; en local, un chemin relatif suffit.
  plugins: [react(), { name: 'adresse', transformIndexHtml: { order: 'pre', handler: (h) => h.split('%VITE_SITE%').join(loadEnv('', '.', 'VITE_').VITE_SITE ?? './') } }],
  server: { port: 5181, strictPort: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('/src/data/ddragon_en')) return 'champions-en';
          if (id.includes('/src/data/ddragon')) return 'champions-data';
          if (id.includes('node_modules')) return 'vendor';
          return undefined;
        },
      },
    },
  },
});
