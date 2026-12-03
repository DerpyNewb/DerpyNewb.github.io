import { describe, it, expect } from 'vitest';
import { render } from '../src/entry-server.jsx';

describe('pre-rendered pages', () => {
  for (const page of ['index', 'mods']) {
    it(`${page} renders a main landmark and a heading`, () => {
      const html = render(page);
      expect(html).toContain('<main');
      expect(html).toContain('<h1');
    });
    it(`${page} has no leaked undefined or object values`, () => {
      const html = render(page);
      expect(html).not.toContain('undefined');
      expect(html).not.toContain('[object Object]');
    });
  }
});

import { RESUMES, MOD_LINKS } from '../src/data/site.js';

describe('home page', () => {
  const html = render('index');
  it('keeps every old section anchor', () => {
    for (const id of ['start', 'late-trip', 'video-editing', 'inbox-triage', 'resumes', 'tools', 'video', 'mods'])
      expect(html, id).toContain(`id="${id}"`);
  });
  it('links all eight resumes at their old paths', () => {
    for (const r of RESUMES) expect(html, r.file).toContain(`href="resumes/${r.file}"`);
  });
  it('links each mod into mods.html', () => {
    for (const m of MOD_LINKS) expect(html, m.anchor).toContain(`href="mods.html#${m.anchor}"`);
  });
  it('has exactly one main landmark and no checked blocks', () => {
    expect(html.match(/<main/g)).toHaveLength(1);
    expect(html).not.toContain("What's checked");
  });
  it('puts the name in the h1', () => {
    expect(html).toMatch(/<h1[^>]*>Yohann Mar Gayao<\/h1>/);
  });
});

import { readFileSync } from 'node:fs';

describe('interactive parts', () => {
  const html = render('index');
  const css = readFileSync(new URL('../src/styles/site.css', import.meta.url), 'utf8');
  it('renders the keyboard slider and the motion spec button', () => {
    expect(html).toMatch(/<input[^>]*type="range"[^>]*aria-label="Compare 21 November with 28 November"/);
    expect(html).toContain('Play the entrance');
  });
  it('hides rising blocks only when JavaScript runs', () => {
    expect(css).toContain('.js .rise');
    const bare = css.match(/(^|[};,])\s*\.rise\s*\{[^}]*\}/g) || [];
    for (const rule of bare) expect(rule).not.toMatch(/opacity:\s*0/);
  });
  it('shows rising blocks at rest under reduced motion', () => {
    const block = css.slice(css.indexOf('prefers-reduced-motion'));
    expect(block).toMatch(/\.rise[^{]*\{[^}]*opacity:\s*1[^}]*transform:\s*none/);
  });
});

import { MODS_PAGE } from '../src/data/mods.js';

describe('mods page', () => {
  const html = render('mods');
  const esc = s => s.replace(/&/g, '&amp;').replace(/'/g, '&#x27;');
  it('keeps every mod anchor', () => {
    for (const m of MOD_LINKS) expect(html, m.anchor).toContain(`id="${m.anchor}"`);
  });
  it('keeps the tested-outside-the-game intro', () => {
    expect(html).toMatch(/<h2[^>]*>Tested outside the game<\/h2>/);
  });
  it('has exactly one main landmark', () => {
    expect(html.match(/<main/g)).toHaveLength(1);
  });
  it('gives each mod an h2 with its name', () => {
    for (const m of MODS_PAGE.mods) expect(html, m.name).toMatch(new RegExp(`<h2[^>]*>${esc(m.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h2>`));
  });
  it('keeps every ledger row and link', () => {
    for (const m of MODS_PAGE.mods) {
      for (const l of m.ledger) expect(html, m.id).toContain(esc(l.text));
      for (const [, href] of m.links) expect(html, href).toContain(`href="${href}"`);
    }
  });
});
