async (page) => {
  const browser = page.context().browser();
  const base = 'http://127.0.0.1:8793/';
  const out = {};
  {
    const ctx = await browser.newContext({ viewport: { width: 980, height: 900 } }); const pg = await ctx.newPage();
    const reqs = []; pg.on('request', r => reqs.push(r.url()));
    await pg.goto(`${base}?v=${Date.now()}`); await pg.waitForTimeout(2000);
    out.at980NoScene = !reqs.some(u => /screenScene/.test(u));
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
    await pg.goto(`${base}?debug&v=${Date.now()}`);
    await pg.waitForFunction(() => window.debugScenes?.hero, null, { timeout: 15000 });
    const frames = async () => { const a = await pg.evaluate(() => window.debugScenes.hero.renderer.info.render.frame); await pg.waitForTimeout(500); return (await pg.evaluate(() => window.debugScenes.hero.renderer.info.render.frame)) - a; };
    await pg.evaluate(() => scrollTo(0, 3000)); await pg.waitForTimeout(300);
    out.framesWhileAway = await frames();
    await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(300);
    out.framesWhenBack = await frames();
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
    await pg.addInitScript(() => { window.__gl = 0; const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (/webgl/.test(t)) window.__gl++; return g.call(this, t, ...a); }; });
    await pg.route('**/img/mistline.webp', r => r.abort());
    await pg.goto(`${base}?v=${Date.now()}`); await pg.waitForTimeout(2500);
    out.glContextsWhenImageFails = await pg.evaluate(() => window.__gl);
    await ctx.close();
  }
  const playRuns = async (clicks) => {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 900 } }); const pg = await ctx.newPage();
    await pg.addInitScript(() => { window.__raf = 0; const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => { window.__raf++; return r(cb); }; });
    await pg.goto(`${base}?v=${Date.now()}`); await pg.waitForTimeout(800);
    const btn = pg.getByRole('button', { name: 'Play the entrance' });
    await btn.scrollIntoViewIfNeeded(); await pg.waitForTimeout(1000);
    const before = await pg.evaluate(() => window.__raf);
    for (let i = 0; i < clicks; i++) { await btn.click(); await pg.waitForTimeout(100); }
    await pg.waitForTimeout(900);
    const n = (await pg.evaluate(() => window.__raf)) - before;
    const y = await pg.evaluate(() => document.querySelector('.spec rect[stroke="#ff8a66"]').getAttribute('y'));
    await ctx.close();
    return { n, y };
  };
  const one = await playRuns(1), two = await playRuns(2);
  out.play = { one, two, overlap: two.n - one.n > 15 };
  out.pass = out.at980NoScene && out.framesWhileAway === 0 && out.framesWhenBack > 0 && out.glContextsWhenImageFails === 0 && !out.play.overlap && two.y === '52';
  return out;
}
