import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Connect, type Plugin} from 'vite';
import live from './api/live.js';

// Serves the same /api/live function locally that Vercel runs in production.
const serveLive = (server: {middlewares: Connect.Server}) => {server.middlewares.use('/api/live', (req, res) => {void live(req, res);});};
const liveApi: Plugin = {name: 'live-api', configureServer: serveLive, configurePreviewServer: serveLive};

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), liveApi],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
