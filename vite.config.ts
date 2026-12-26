import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

const packageManifest = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as { version: string };

export default defineConfig({
  base: process.env.PLAYGROUND_BASE || '/',
  define: {
    __PLAYGROUND_VERSION__: JSON.stringify(process.env.PLAYGROUND_VERSION || packageManifest.version),
  },
  // Monaco carries its own copy of DOMPurify, which npm neither updates nor reports: use the package instead.
  resolve: { alias: [{ find: /^\.\/dompurify\/dompurify\.js$/, replacement: 'dompurify' }] },
  build: { target: 'es2022' },
});
