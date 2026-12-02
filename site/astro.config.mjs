import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yuliublog.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  redirects: {
    '/papers/': '/research/',
    '/blogs/': '/writing/',
    '/notes/': '/writing/',
    '/notes/efficiency-is-design/': '/writing/',
    '/notes/offline-gains/': '/writing/',
    '/notes/reusable-foundations/': '/writing/',
  },
});
