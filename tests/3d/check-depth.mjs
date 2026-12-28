async (page, names = ['hero', 'line', 'shelf', 'pages']) => {
  // Depth fighting: halving the near clip must change no more than 0.01% of pixels at every view.
  const MAX_PERCENT = 0.01;
  const AT = { hero: '#stage', line: '#automation .scene', shelf: '#tools .scene', pages: '#this-site .scene' };
  await page.goto(`http://127.0.0.1:8793/?debug&v=${Date.now()}`);
  const views = [];
  for (const name of names) {
  await page.locator(AT[name]).scrollIntoViewIfNeeded();
  await page.waitForFunction(n => window.debugScenes?.[n], name, { timeout: 25000 });
  await page.waitForTimeout(500);

  views.push(...await page.evaluate(async (name) => {
    const { camera, controls, stop, frame, set, length = 7 } = window.debugScenes[name];
    stop();
    const bg = getComputedStyle(document.body).backgroundColor;
    const pixels = async (url) => {
      const img = new Image(); img.src = url; await img.decode();
      const c = new OffscreenCanvas(img.width, img.height); const x = c.getContext('2d');
      x.fillStyle = bg; x.fillRect(0, 0, img.width, img.height); x.drawImage(img, 0, 0);
      return x.getImageData(0, 0, img.width, img.height).data;
    };
    const changed = (a, b) => {
      let n = 0;
      for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 30) n++;
      return n / (a.length / 4);
    };
    const near = camera.near, out = [];
    const test = async (label) => {
        camera.near = near; camera.updateProjectionMatrix();
        const a = await pixels(frame());
        camera.near = near / 2; camera.updateProjectionMatrix();
        const b = await pixels(frame());
        camera.near = near; camera.updateProjectionMatrix();
        out.push({ scene: name, ...label, nearClipChanged: +(changed(a, b) * 100).toFixed(3) });
    };
    for (let i = 0; i < length; i++) for (const t of name === 'pages' ? [0, 0.35] : [1, 4.9]) { set(i, t); await test({ item: i, t }); }
    set(0, 2);
    const radius = camera.position.distanceTo(controls.target);
    for (const d of [controls.minDistance, radius, controls.maxDistance]) {
      for (const [azimuth, polar] of [[0.6, 1.0], [name === 'hero' ? 2.4 : -0.7, 0.8], [name === 'hero' ? 4.2 : 0.2, 1.25]]) {
        camera.position.setFromSphericalCoords(d, polar, azimuth).add(controls.target);
        controls.update();
        await test({ distance: +d.toFixed(1), azimuth, polar });
      }
    }
    return out;
  }, name));
  }
  const worst = Math.max(...views.map(v => v.nearClipChanged));
  return { pass: worst <= MAX_PERCENT, worstPercent: worst, views };
}
