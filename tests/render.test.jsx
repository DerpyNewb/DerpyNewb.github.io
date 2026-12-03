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
