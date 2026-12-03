import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { CASES } from '../src/data/cases.js';
import { RESUMES, TOOLS, ADS, MOD_LINKS, NAV, PERSON } from '../src/data/site.js';
import { MODS_PAGE } from '../src/data/mods.js';

const MOD_ANCHORS = ['grand-trade-exchange', 'iron-court', 'great-guilds', 'house-ancillaries',
  'third-person-battles', 'artillery-on-walls', 'hashut-legendary-lords', 'resource-overhaul'];
const img = name => existsSync(`public/img/${name}.webp`);

describe('case files', () => {
  it('come in the agreed order', () => {
    expect(CASES.map(c => c.id)).toEqual(['late-trip', 'video-editing', 'inbox-triage', 'job-tracker', 'this-site']);
  });
  it('each have a problem, constraints, at least three decisions and a link', () => {
    for (const c of CASES) {
      expect(c.problem, c.id).toBeTruthy();
      expect(c.constraints, c.id).toBeTruthy();
      expect(c.decisions.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.links.length, c.id).toBeGreaterThanOrEqual(1);
    }
  });
  it('place every pin inside the image', () => {
    for (const p of CASES.flatMap(c => c.pins)) {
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
    for (const name of [...CASES.map(c => c.img), ...CASES.map(c => c.before).filter(Boolean), ...TOOLS.map(t => t.img).filter(Boolean), ADS.img])
      expect(img(name), name).toBe(true);
  });
  it('keeps the mods anchors in order on both pages', () => {
    expect(MOD_LINKS.map(m => m.anchor)).toEqual(MOD_ANCHORS);
    expect(MODS_PAGE.mods.map(m => m.id)).toEqual(MOD_ANCHORS);
  });
  it('lists the six other tools', () => {
    expect(TOOLS.map(t => t.id)).toEqual(['dash', 'n8n', 'calc', 'sql', 'qa', 'crm']);
  });
  it('links the bar to the agreed sections', () => {
    expect(NAV.map(n => n.href)).toEqual(['#start', '#resumes', '#tools', '#video', 'mods.html']);
    expect(PERSON.name).toBe('Yohann Mar Gayao');
  });
});
