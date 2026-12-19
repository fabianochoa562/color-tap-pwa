import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/color-tap-pwa/',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false, // Uses your public/manifest.json directly
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ]
});
