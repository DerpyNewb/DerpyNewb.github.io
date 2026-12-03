async (page) => {
  const browser = page.context().browser();
  const out = {};
  for (const p of ['', 'mods.html']) {
    const ctx = await browser.newContext({ viewport: { width: 320, height: 700 } }); const pg = await ctx.newPage();
    await pg.goto(`http://127.0.0.1:8793/${p}?v=${Date.now()}`); await pg.waitForTimeout(800);
    out[`320 ${p || 'index'}`] = await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
    await pg.goto(`http://127.0.0.1:8793/?v=${Date.now()}`); await pg.waitForTimeout(800);
    const card = pg.locator('#tools .tool').first();
    await card.scrollIntoViewIfNeeded(); await pg.waitForTimeout(1200);
    const b = await card.boundingBox();
    await pg.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await pg.waitForTimeout(400);
    out.hoverLift = await card.evaluate(e => getComputedStyle(e).transform);
    await ctx.close();
  }
  for (const p of ['', 'mods.html']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage();
    await pg.route('**/assets/*.js', r => r.abort());
    await pg.goto(`http://127.0.0.1:8793/${p}?v=${Date.now()}`); await pg.waitForTimeout(3600);
    out[`noBundle ${p || 'index'}`] = await pg.evaluate(() => [...document.querySelectorAll('.rise')].filter(e => getComputedStyle(e).opacity !== '1').length + ' hidden of ' + document.querySelectorAll('.rise').length);
    await ctx.close();
  }
  return out;
}
