import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { CASES } from '../src/data/cases.js';
import { RESUMES, ADS, MOD_LINKS, NAV, PERSON } from '../src/data/site.js';
import * as SITE from '../src/data/site.js';
import { MODS_PAGE } from '../src/data/mods.js';
import { DEMOS, TALL_DEMOS } from '../src/data/videos.js';

const MOD_ANCHORS = ['grand-trade-exchange', 'iron-court', 'great-guilds', 'house-ancillaries',
  'third-person-battles', 'artillery-on-walls', 'hashut-legendary-lords', 'resource-overhaul'];
const img = name => existsSync(`public/img/${name}.webp`);

describe('case files', () => {
  it('come in the agreed order', () => {
    expect(CASES.map(c => c.id)).toEqual(['automation', 'video-editing', 'tools', 'this-site']);
    expect(CASES.map(c => c.no)).toEqual(['01', '02', '03', '04']);
  });
  it('group the six automation projects in case 01, keeping the old anchors', () => {
    expect(CASES[0].name).toBe('Automation portfolio');
    expect(CASES[0].projects.map(p => p.id)).toEqual(['lead-crm', 'support-agent', 'late-trip', 'inbox-triage', 'operations-dashboard', 'job-posting-triage']);
    expect(CASES[2].name).toBe('Created software');
    expect(CASES[2].projects.map(p => p.id)).toEqual(['job-tracker', 'rust-calculator', 'sql-agent', 'gameplay-qa']);
    for (const p of CASES.flatMap(c => c.projects || [])) { expect(p.line, p.id).toBeTruthy(); expect(p.stack.length, p.id).toBeGreaterThan(0); expect(p.links.length, p.id).toBeGreaterThan(0); }
  });
  it('each have a link, and single cases a problem, constraints and at least three decisions', () => {
    for (const c of CASES) {
      expect(c.links.length, c.id).toBeGreaterThanOrEqual(1);
      if (c.projects) continue;
      expect(c.problem, c.id).toBeTruthy();
      expect(c.constraints, c.id).toBeTruthy();
      expect(c.decisions.length, c.id).toBeGreaterThanOrEqual(3);
    }
  });
  it('place every pin inside the image', () => {
    for (const p of CASES.flatMap(c => [...c.pins, ...(c.projects || []).flatMap(q => q.pins || [])])) {
      expect(p.x).toBeGreaterThanOrEqual(0); expect(p.x).toBeLessThanOrEqual(100);
      expect(p.y).toBeGreaterThanOrEqual(0); expect(p.y).toBeLessThanOrEqual(100);
    }
  });
  it('give this site a before image and no pins', () => {
    const site = CASES.find(c => c.id === 'this-site');
    expect(site.before).toBe('site-before');
    expect(site.pins).toHaveLength(0);
  });
});

describe('site data', () => {
  it('lists eight resumes whose files exist', () => {
    expect(RESUMES).toHaveLength(8);
    for (const r of RESUMES) expect(existsSync(`public/resumes/${r.file}`), r.file).toBe(true);
  });
  it('points every image at a file that exists', () => {
    for (const name of [...CASES.map(c => c.img), ...CASES.flatMap(c => c.projects || []).map(q => q.img).filter(Boolean), ...CASES.map(c => c.before).filter(Boolean), ...CASES.flatMap(c => c.versions || []).map(v => v.img), ...CASES.filter(c => c.stage !== 'video').map(c => `stage-${c.stage}`), ADS.img])
      expect(img(name), name).toBe(true);
  });
  it('points every clip and its poster at a file that exists', () => {
    for (const clip of [...DEMOS, ...TALL_DEMOS]) for (const f of [clip.src, clip.poster]) expect(existsSync(`public/${f}`), f).toBe(true);
  });
  it('keeps the mods anchors in order on both pages', () => {
    expect(MOD_LINKS.map(m => m.anchor)).toEqual(MOD_ANCHORS);
    expect(MODS_PAGE.mods.map(m => m.id)).toEqual(MOD_ANCHORS);
  });
  it('has no separate tool list left', () => {
    expect(SITE.TOOLS).toBeUndefined();
  });
  it('links the bar to the agreed sections', () => {
    expect(NAV.map(n => n.href)).toEqual(['#start', '#resumes', '#tools', '#video', 'mods.html']);
    expect(PERSON.name).toBe('Yohann Mar Gayao');
  });
  it('downloads the general resume from the header', () => {
    expect(PERSON.resumeHref).toBe(`resumes/${RESUMES[0].file}`);
  });
  it('gives every mod a Workshop page and a Steam count, and the home page rounds the overall total down', () => {
    for (const m of MODS_PAGE.mods) {
      expect(m.subs, m.id).toBeGreaterThan(0);
      expect(m.links.map(([label]) => label), m.id).toContain('Steam Workshop page');
    }
    expect(MODS_PAGE.mods.reduce((sum, m) => sum + m.subs, 0)).toBeLessThan(MODS_PAGE.workshop.subs);
    expect(SITE.MOD_SUBS).toBe((Math.floor(MODS_PAGE.workshop.subs / 1000) * 1000).toLocaleString('en-US'));
  });
});
