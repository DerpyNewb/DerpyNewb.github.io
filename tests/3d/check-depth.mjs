async (page) => {
  // Depth fighting: halving the near clip must change no more than 0.01% of pixels at every view.
  const MAX_PERCENT = 0.01;
  await page.goto(`http://127.0.0.1:8793/?debug&v=${Date.now()}`);
  await page.waitForFunction(() => window.debugScene, null, { timeout: 15000 });
  await page.waitForTimeout(500);

  const views = await page.evaluate(async () => {
    const { camera, controls, stop, frame } = window.debugScene;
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
    const near = camera.near, radius = camera.position.distanceTo(controls.target), out = [];
    for (const d of [controls.minDistance, radius, controls.maxDistance]) {
      for (const [azimuth, polar] of [[0.6, 1.0], [2.4, 0.8], [4.2, 1.25]]) {
        camera.position.setFromSphericalCoords(d, polar, azimuth).add(controls.target);
        controls.update();
        camera.near = near; camera.updateProjectionMatrix();
        const a = await pixels(frame());
        camera.near = near / 2; camera.updateProjectionMatrix();
        const b = await pixels(frame());
        camera.near = near; camera.updateProjectionMatrix();
        out.push({ distance: +d.toFixed(1), azimuth, polar, nearClipChanged: +(changed(a, b) * 100).toFixed(3) });
      }
    }
    return out;
  });
  const worst = Math.max(...views.map(v => v.nearClipChanged));
  return { pass: worst <= MAX_PERCENT, worstPercent: worst, views };
}
