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

import { RESUMES, MOD_LINKS, FOCUS, EXPERIENCE, MOD_SUBS } from '../src/data/site.js';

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
  it('names every focus area in the header and links it to the work', () => {
    expect(FOCUS).toHaveLength(7);
    for (const f of FOCUS) {
      expect(html, f.name).toContain(`<a href="${f.href}">${f.name}</a>`);
      if (f.href.startsWith('#')) expect(html, f.href).toContain(`id="${f.href.slice(1)}"`);
    }
  });
  it('shows the experience before the case files, starting with CrimeXPerience', () => {
    expect(EXPERIENCE[0].title).toContain('CrimeXPerience');
    for (const e of EXPERIENCE) expect(html, e.title).toContain(e.title);
    expect(html.indexOf('id="experience"')).toBeLessThan(html.indexOf('id="start"'));
  });
  it('offers both demos and the Steam count in the header', () => {
    const hero = html.slice(html.indexOf('id="top"'), html.indexOf('id="stage"'));
    for (const href of ['https://derpynewb.github.io/support-agent/', 'https://derpynewb.github.io/lead-crm-automation/'])
      expect(hero, href).toContain(`href="${href}"`);
    expect(hero.replace(/<!-- -->/g, '')).toContain(`about ${MOD_SUBS} Steam subscriptions`);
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
  it('shows each Workshop mod\'s subscriptions and their total', () => {
    const text = html.replace(/<!-- -->/g, '');
    for (const m of MODS_PAGE.mods) expect(text, m.id).toContain(`${m.subs.toLocaleString('en-US')} Steam subscriptions`);
    expect(text).toContain(`all ${MODS_PAGE.workshop.items} together have ${MODS_PAGE.workshop.subs.toLocaleString('en-US')} subscriptions`);
  });
  it('keeps every ledger row and link', () => {
    for (const m of MODS_PAGE.mods) {
      for (const l of m.ledger) expect(html, m.id).toContain(esc(l.text));
      for (const [, href] of m.links) expect(html, href).toContain(`href="${href}"`);
    }
  });
});

describe('final review fixes', () => {
  const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  const css = read('src/styles/site.css');
  it('lets the card hover lift beat the finished entrance', () => {
    expect(css).toMatch(/\.js \.ads\.rise\.in:hover[^{]*\{[^}]*translateY\(-3px\)/);
  });
  it('drops the js class if the bundle never runs, and the hook says it ran', () => {
    for (const f of ['index.html', 'mods.html']) expect(read(f), f).toMatch(/setTimeout[\s\S]*__risen[\s\S]*classList\.remove\('js'\)/);
    expect(read('src/hooks/useRise.js')).toContain('window.__risen = true');
  });
  it('keeps both meta descriptions and the empty favicon', () => {
    for (const f of ['index.html', 'mods.html']) {
      expect(read(f), f).toContain('<meta name="description"');
      expect(read(f), f).toContain('<link rel="icon" href="data:,">');
    }
  });
  for (const page of ['index', 'mods']) {
    it(`${page}: links with the same name go to the same place`, () => {
      const seen = new Map();
      for (const [, href, inner] of render(page).matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
        const name = inner.replace(/<[^>]+>/g, '').replace(/<!-- -->/g, '');
        if (seen.has(name) && seen.get(name) !== href) throw new Error(`"${name}" names both ${seen.get(name)} and ${href}`);
        seen.set(name, href);
      }
    });
  }
});

describe('deferred minors', () => {
  it('mods page has one banner header and marks its own nav link as current', () => {
    const html = render('mods');
    expect(html.match(/<header/g)).toHaveLength(1);
    expect(html).toMatch(/<a[^>]*href="mods.html"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="mods.html"/);
  });
  it('home page marks no nav link as current', () => {
    expect(render('index')).not.toContain('aria-current');
  });
});

describe('automation portfolio case', () => {
  const html = render('index');
  it('is case 01 with each project as its own heading and anchor', () => {
    expect(html).toContain('id="automation"');
    for (const [id, name] of [['late-trip', 'Late-trip monitor'], ['inbox-triage', 'Inbox triage'], ['operations-dashboard', 'Business operations dashboard'], ['lead-crm', 'Lead-to-CRM automation'], ['support-agent', 'Support agent with sources'], ['job-posting-triage', 'Job posting triage in n8n']]) {
      expect(html, id).toMatch(new RegExp(`<article[^>]*id="${id}"`));
      expect(html, name).toMatch(new RegExp(`<h3[^>]*>${name}</h3>`));
    }
  });
  it('shows the dashboard, CRM and n8n tools once, not again under More tools', () => {
    for (const name of ['Business operations dashboard', 'Lead-to-CRM automation', 'Job posting triage in n8n'])
      expect(html.match(new RegExp(`>${name}</h3>`, 'g')), name).toHaveLength(1);
  });
});

describe('created software case', () => {
  const html = render('index');
  it('holds the four software projects under the old #tools anchor', () => {
    expect(html).toMatch(/<article[^>]*id="tools"/);
    for (const [id, name] of [['job-tracker', 'Job tracker'], ['rust-calculator', 'Rust calculator'], ['sql-agent', 'SQL Query Agent'], ['gameplay-qa', 'Gameplay video QA']]) {
      expect(html, id).toMatch(new RegExp(`<article[^>]*id="${id}"`));
      expect(html.match(new RegExp(`>${name}</h3>`, 'g')), name).toHaveLength(1);
    }
  });
  it('no longer has a separate More tools section', () => {
    expect(html).not.toContain('More tools');
  });
});

import { CASES } from '../src/data/cases.js';
import { DEMOS, TALL_DEMOS } from '../src/data/videos.js';
import { LINES } from '../src/three/lineScene.js';

describe('case headers', () => {
  const html = render('index');
  it('open every case with a moving scene and a still behind it', () => {
    expect(CASES.map(c => c.stage)).toEqual(['line', 'video', 'shelf', 'pages']);
    for (const s of ['line', 'shelf', 'pages']) expect(html, s).toContain(`img/stage-${s}.webp`);
  });
  it('run one line per automation project, with a caption for each stop', () => {
    expect(LINES).toHaveLength(CASES[0].projects.length);
    CASES[0].projects.forEach((p, i) => { expect(p.run, p.id).toHaveLength(LINES[i].stops.length); for (const s of p.run) expect(html, s).toContain(s); });
  });
  it('keep the side links in the order the scene shows the projects', () => {
    for (const c of [CASES[0], CASES[2]]) expect(c.links.map(l => l[1])).toEqual(c.projects.map(p => `#${p.id}`));
  });
  it('credit every demo and link its file, so both work without JavaScript', () => {
    for (const d of [...DEMOS, ...TALL_DEMOS]) { expect(html, d.name).toContain(`href="${d.src}"`); for (const [, href] of d.credits) expect(html, href).toContain(`href="${href}"`); }
    expect(DEMOS).toHaveLength(10);
    expect(TALL_DEMOS).toHaveLength(12);
    for (const list of [DEMOS, TALL_DEMOS]) expect(new Set(list.map(d => d.name)).size).toBe(list.length);
    expect(new Set([...DEMOS, ...TALL_DEMOS].map(d => d.name)).size).toBe(13);
  });
});
