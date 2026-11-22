// @ts-check
import { defineConfig } from 'astro/config';
import path from 'node:path';

// Reload the browser whenever a file in /content changes.
/** @returns {import('vite').Plugin} */
const reloadOnContent = () => ({
  name: 'reload-on-content',
  configureServer(server) {
    const dir = path.resolve('content');
    server.watcher.add(dir);
    server.watcher.on('change', (f) => {
      if (f.startsWith(dir) && f.endsWith('.yaml')) server.ws.send({ type: 'full-reload' });
    });
  },
});

// For GitHub Pages:
//   user site    (username.github.io)       → site: 'https://username.github.io', no base
//   project site (username.github.io/repo)  → also set base: '/repo'
// For Vercel / Netlify you can leave both as they are.
export default defineConfig({
  site: 'https://example.github.io', // TODO: replace with your URL
  // base: '/profile-site',
  vite: { plugins: [reloadOnContent()] },
});
