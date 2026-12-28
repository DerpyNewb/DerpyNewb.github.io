async (page, names = ['hero', 'line', 'shelf', 'pages']) => {
  // Edge shimmer against a 4x supersampled reference: jumpShare alone rises with edge contrast and speed, so each view
  // passes when its normal frame's share of full-pixel jumps is no more than 5 points above the reference's.
  const MAX_POINTS = 5;
  const AT = { hero: '#stage', line: '#automation .scene', shelf: '#tools .scene', pages: '#this-site .scene' };
  await page.goto(`http://127.0.0.1:8793/?debug&v=${Date.now()}`);
  const views = [];
  for (const name of names) {
  await page.locator(AT[name]).scrollIntoViewIfNeeded();
  await page.waitForFunction(n => window.debugScenes?.[n], name, { timeout: 25000 });
  await page.waitForTimeout(1500);
  views.push(...await page.evaluate(async (scenario) => {
    const { renderer, scene, camera, controls, stop, set } = window.debugScenes[scenario];
    stop();
    const el = renderer.domElement, W = Math.round(el.clientWidth * devicePixelRatio), H = Math.round(el.clientHeight * devicePixelRatio), pr = renderer.getPixelRatio();
    const bg = getComputedStyle(document.body).backgroundColor;
    const grab = async (ss) => {
      renderer.setPixelRatio(ss);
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
    set(0, 2);
    const radius = camera.position.distanceTo(controls.target);
    const out = [];
    const orbit = (d, polar) => k => { camera.position.setFromSphericalCoords(d, polar, 0.6 + k * step).add(controls.target); controls.update(); };
    const table = from => k => set(from + k * 0.012, 1 + k / 60);
    const play = (i, t) => k => set(i, t + k / 60);
    const own = { hero: [['table turning, 1 to 2', table(0.5)], ['table turning, 4 to 5', table(3.6)]],
      line: [['lead moving', play(0, 1.5)], ['approval', play(0, 4.5)], ['stamp', play(3, 4.5)], ['van', play(2, 3.5)]],
      shelf: [['cards lifting', play(0, 0.9)], ['keys', play(1, 1.5)], ['SQL', play(2, 2)], ['frames', play(3, 2.2)]],
      pages: [['page falling', k => set(0, 0.2 + k * 0.02)], ['page arriving', k => set(3, 0.7 + k * 0.02)]] }[scenario];
    const tilt = scenario === 'hero' ? [0.9, 1.0, 1.35] : [1.1, 1.2, 1.35];
    for (const [name, move] of [...own, ...[[controls.minDistance, tilt[0]], [radius, tilt[1]], [controls.maxDistance, tilt[1]], [controls.maxDistance, tilt[2]]].map(([d, polar]) => [`camera at ${d.toFixed(1)}, ${polar}`, orbit(d, polar)])]) {
      const js = { n: [0, 0], r: [0, 0] }; let prev = {};
      for (let k = 0; k < 6; k++) {
        move(k);
        const frames = { n: await grab(pr), r: await grab(4 * devicePixelRatio) };
        for (const key of ['n', 'r']) {
          const l = frames[key];
          if (prev[key]) for (let i = 0; i < l.length; i++) { const dl = Math.abs(l[i] - prev[key][i]); if (dl > 6) js[key][1]++; if (dl > 48) js[key][0]++; }
          prev[key] = l;
        }
      }
      const pct = ([b, a]) => a ? +(b / a * 100).toFixed(1) : 0;
      out.push({ scene: scenario, name, jumpShareNormal: pct(js.n), jumpShareReference: pct(js.r) });
    }
    return out;
  }, name));
  }
  const worst = Math.max(...views.map(v => v.jumpShareNormal - v.jumpShareReference));
  return { pass: worst <= MAX_POINTS, worstPoints: +worst.toFixed(1), views };
}
