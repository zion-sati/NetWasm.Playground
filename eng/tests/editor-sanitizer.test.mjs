import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));

// vite.config.ts replaces the DOMPurify inside Monaco by its import path. If a Monaco update changes that path, the
// site would ship Monaco's own copy again.
test('Monaco loads DOMPurify only through the import that the build replaces', () => {
  const source = `${root}node_modules/monaco-editor/esm/`;
  const imports = readdirSync(source, { recursive: true })
    .filter(file => file.endsWith('.js'))
    .flatMap(file => [...readFileSync(source + file, 'utf8').matchAll(/from\s*['"]([^'"]*purify[^'"]*)['"]/gi)])
    .map(match => match[1]);
  assert.deepEqual([...new Set(imports)], ['./dompurify/dompurify.js']);
  assert.match(readFileSync(`${root}vite.config.ts`, 'utf8'), /replacement: 'dompurify'/);
});
