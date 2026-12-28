async (page, names = ['hero', 'line', 'video', 'shelf', 'pages']) => {
  // A busy browser can deliver "off screen" and "on screen" in one batch. Every scene must load, draw at once and keep drawing.
  const AT = { hero: '#stage', line: '#automation .scene', video: '#video-editing .view', shelf: '#tools .scene', pages: '#this-site .scene' };
  await page.addInitScript(() => {
    const Real = window.IntersectionObserver;
    window.IntersectionObserver = class extends Real {
      constructor(callback, options) {
        super((entries, self) => callback(entries.flatMap(e => e.isIntersecting ? [{ target: e.target, isIntersecting: false }, e] : [e]), self), options);
      }
    };
    const draw = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...a) { this.canvas.draws = (this.canvas.draws || 0) + 1; return draw.apply(this, a); };
  });
  const scenes = [];
  await page.goto(`http://127.0.0.1:8793/?v=${Date.now()}`);
  for (const name of names) {
    await page.locator(AT[name]).scrollIntoViewIfNeeded();
    const canvas = page.locator(`${AT[name]} canvas`);
    const loaded = await canvas.waitFor({ timeout: 8000 }).then(() => true, () => false);
    await page.waitForTimeout(1200);
    const draws = () => loaded ? canvas.evaluate(c => c.draws || 0) : 0;
    const before = await draws();
    await page.waitForTimeout(500);
    scenes.push({ name, loaded, before, after: await draws() });
  }
  return { pass: scenes.every(s => s.loaded && s.after > s.before), scenes };
}
