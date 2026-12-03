import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

for (const page of ['index', 'mods']) {
  const file = resolve(root, 'dist', `${page}.html`);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<!--app-->')) {
    console.error(`prerender: no <!--app--> marker in ${file}`);
    process.exit(1);
  }
  writeFileSync(file, html.replace('<!--app-->', render(page)));
  console.log(`prerendered ${page}.html`);
}
