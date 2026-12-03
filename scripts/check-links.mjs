import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RESUMES, MOD_LINKS } from '../src/data/site.js';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = { 'index.html': read('index.html'), 'mods.html': read('mods.html') };
function read(f) { const p = join(dist, f); return existsSync(p) ? readFileSync(p, 'utf8') : ''; }
const ids = html => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const pageIds = Object.fromEntries(Object.entries(pages).map(([f, h]) => [f, ids(h)]));

const failures = [];
let checked = 0;
const expectFile = (f, why) => { checked++; if (!existsSync(join(dist, decodeURIComponent(f)))) failures.push(`missing file ${f} (${why})`); };
const expectId = (page, id, why) => { checked++; if (!pageIds[page]?.has(id)) failures.push(`missing #${id} on ${page} (${why})`); };

for (const f of ['index.html', 'mods.html']) expectFile(f, 'URL to keep');
for (const r of RESUMES) expectFile(`resumes/${r.file}`, 'URL to keep');
for (const id of ['start', 'late-trip', 'video-editing', 'inbox-triage', 'resumes', 'tools', 'video', 'mods']) expectId('index.html', id, 'anchor to keep');
for (const m of MOD_LINKS) expectId('mods.html', m.anchor, 'anchor to keep');

for (const [page, html] of Object.entries(pages)) {
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [path, hash] = url.split('?')[0].split('#');
    const file = path.replace(/^\//, '') || page;
    if (path) expectFile(file, `linked from ${page}`);
    if (hash && pages[file] !== undefined) expectId(file, hash, `linked from ${page}`);
  }
}

for (const [page, text] of [['index.html', 'Late-trip monitor'], ['index.html', 'Resumes'], ['mods.html', 'Tested outside the game']]) {
  checked++;
  if (!pages[page].includes(text)) failures.push(`"${text}" is not in the pre-rendered ${page}`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`all ${checked} links ok`);
