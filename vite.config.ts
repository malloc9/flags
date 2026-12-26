import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // GitHub Pages serves the project under this path.
  base: '/flags/',
  plugins: [
    VitePWA({
      // "prompt" without a prompt: a new version waits until the app is closed, so it never interrupts a round.
      registerType: 'prompt',
      injectRegister: 'script-defer',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      // The icons already match the pattern below; listing them twice would make the install fail.
      includeManifestIcons: false,
      injectManifest: { globPatterns: ['**/*.{html,js,css,svg,png,woff2}'] },
      manifest: {
        name: 'Zászlókvíz',
        short_name: 'Zászlókvíz',
        description: 'Tanuld meg a világ zászlóit.',
        lang: 'hu',
        display: 'standalone',
        background_color: '#f4f4f8',
        theme_color: '#5b2a9d',
        categories: ['education', 'games'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
