async (page) => {
  // Edge shimmer against a 4x supersampled reference: jumpShare alone rises with edge contrast and speed, so each view
  // passes when its normal frame's share of full-pixel jumps is no more than 5 points above the reference's.
  const MAX_POINTS = 5;
  await page.goto(`http://127.0.0.1:8793/?debug&v=${Date.now()}`);
  await page.waitForFunction(() => window.debugScene, null, { timeout: 15000 });
  await page.waitForTimeout(1500);
  const views = await page.evaluate(async () => {
    const { renderer, scene, camera, controls, stop, set } = window.debugScene;
    stop();
    const W = renderer.domElement.width, H = renderer.domElement.height, pr = renderer.getPixelRatio();
    const bg = getComputedStyle(document.body).backgroundColor;
    const grab = async (ss) => {
      renderer.setPixelRatio(pr * ss);
      renderer.render(scene, camera);
      const img = new Image(); img.src = renderer.domElement.toDataURL(); await img.decode();
      renderer.setPixelRatio(pr);
      let src = img, w = img.width;
      while (w > W) {
        w = Math.max(W, w / 2);
        const c = new OffscreenCanvas(w, Math.round(H * w / W)); const x = c.getContext('2d');
        x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); src = c;
      }
      // the canvas is transparent over the page, so composite over the page colour
      const c = new OffscreenCanvas(W, H); const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, W, H); x.drawImage(src, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H).data, l = new Float32Array(W * H);
      for (let i = 0; i < l.length; i++) l[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2];
      return l;
    };
    const step = (2 * Math.PI / 3600) * controls.autoRotateSpeed;
    const radius = camera.position.distanceTo(controls.target);
    const out = [];
    const orbit = (d, polar) => k => { camera.position.setFromSphericalCoords(d, polar, 0.6 + k * step).add(controls.target); controls.update(); };
    const table = from => k => set(from + k * 0.012, 1 + k / 60);
    for (const [name, move] of [['table turning, 1 to 2', table(0.5)], ['table turning, 4 to 5', table(3.6)], ...[[controls.minDistance, 0.9], [radius, 1.0], [controls.maxDistance, 1.0], [controls.maxDistance, 1.35]].map(([d, polar]) => [`camera at ${d.toFixed(1)}, ${polar}`, orbit(d, polar)])]) {
      const js = { n: [0, 0], r: [0, 0] }; let prev = {};
      for (let k = 0; k < 6; k++) {
        move(k);
        const frames = { n: await grab(1), r: await grab(4) };
        for (const key of ['n', 'r']) {
          const l = frames[key];
          if (prev[key]) for (let i = 0; i < l.length; i++) { const dl = Math.abs(l[i] - prev[key][i]); if (dl > 6) js[key][1]++; if (dl > 48) js[key][0]++; }
          prev[key] = l;
        }
      }
      const pct = ([b, a]) => a ? +(b / a * 100).toFixed(1) : 0;
      out.push({ name, jumpShareNormal: pct(js.n), jumpShareReference: pct(js.r) });
    }
    return out;
  });
  const worst = Math.max(...views.map(v => v.jumpShareNormal - v.jumpShareReference));
  return { pass: worst <= MAX_POINTS, worstPoints: +worst.toFixed(1), views };
}
