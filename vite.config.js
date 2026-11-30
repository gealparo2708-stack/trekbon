import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Sitio multipágina: cada HTML es una etapa. /admin se sirve tal cual desde public/.
const page = (name) => resolve(import.meta.dirname, name);

export default defineConfig({
  build: {
    // three.js (~145 kB gzip) se carga bajo demanda solo en Inicio y Mapa 3D.
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      input: {
        inicio: page('index.html'),
        cataratas: page('cataratas.html'),
        mapa: page('mapa.html'),
        naturaleza: page('naturaleza.html'),
        planifica: page('planifica.html'),
      },
    },
  },
  server: {
    allowedHosts: ['terminal.local'],
    proxy: {
      '/api/bongara': {
        target: 'http://127.0.0.1:8787',
        // El backend compara el origen del navegador con Host al iniciar sesión.
        changeOrigin: false,
      },
    },
  },
});
