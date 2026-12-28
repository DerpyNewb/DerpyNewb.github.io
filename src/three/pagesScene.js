import * as THREE from 'three';
import { CORAL, SANS, at, box, decal, ease, fonts, group, image, make, mountScene, plinth, shade } from './kit.js';

const HOLD = 3.8, W = 2.4, H = 1.5;

export async function createPagesScene(container, { onFocus = () => {}, onHand = () => {}, onLost, pages: versions = [] } = {}) {
  const [shots] = await Promise.all([Promise.all(versions.map(v => image(`img/${v.img}.webp`))), fonts()]);
  const target = new THREE.Vector3(-0.02, 0.92, -0.5);
  let since = 0, clock = 0, front = 0, place = 0;

  const stage = mountScene(container, { fov: 26, target, onLost, light: 4.2, sun: [2.6, 6, 5.5], zoom: [6.4, 9.2],
    look(camera, px, py) {
      const d = Math.max(2.8 / (Math.tan(camera.fov * Math.PI / 360) * camera.aspect), 6.4);
      camera.position.set(target.x - 0.7 + px * 1.1, target.y + d * (0.22 - py * 0.05), target.z + d * 0.96); camera.lookAt(target);
    },
    tick(dt) {
      clock += dt; since += dt;
      if (since > HOLD) show((front + 1) % pages.length);
      place += (front - place) * (1 - Math.exp(-4.2 * dt));
      pose();
    } });
  const { scene, canvas } = stage, m = make();
  scene.add(at(plinth(5.2, 4, m), 0.12, 0, -0.8));
  const pages = shots.map((img, i) => {
    const g = group(at(box(W + 0.08, H + 0.08, 0.05, m.dark, 0.03), 0, H / 2 + 0.06, 0), at(decal(W, H, (c, w, h) => { c.imageSmoothingQuality = 'high'; c.drawImage(img, 0, 0, w, h); }, 1024), 0, H / 2 + 0.06, 0.0265), at(box(W + 0.08, 0.035, 0.07, m.coral, 0.012), 0, 0.02, 0),
      at(box(0.48, 0.22, 0.05, m.coral, 0.05), W / 2 - 0.26, H + 0.165, -0.002), at(decal(0.4, 0.12, (c, w, h) => { c.fillStyle = CORAL; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1412'; c.font = `600 ${h * 0.92}px ${SANS}`; c.textAlign = 'center'; c.fillText(versions[i].name, w / 2, h * 0.82); }, 384), W / 2 - 0.26, H + 0.19, 0.0245));
    g.userData.index = i; scene.add(g); shade(g);
    return g;
  });

  function pose() {
    pages.forEach((g, i) => {
      const n = pages.length, back = THREE.MathUtils.euclideanModulo(i - place + 0.5, n) - 0.5, gone = back < 0 ? -back * 2 : ease(back, n - 1, n - 0.5);
      const behind = Math.min(back, n - 1);
      if (back < 0) { g.position.set(-0.86 - gone * 0.5, 0, 0.55 + gone * 0.5); g.rotation.set(-gone * 1.45, 0, 0); } else { g.position.set(-0.86 + behind * 0.6, 0, 0.55 - behind * 0.55); g.rotation.set(0, 0, 0); }
      g.scale.setScalar(Math.max(1 - gone, 0.001));
      g.visible = gone < 0.995;
    });
  }
  function show(i, byHand) {
    if (byHand) { stage.pause(false); onHand(true); }
    since = 0;
    if (i === front) return;
    if (!byHand && i === 0) place -= pages.length;
    onFocus(front = i);
  }
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = stage.hit(e, pages) === undefined ? '' : 'pointer'; });
  canvas.addEventListener('click', e => { const i = stage.hit(e, pages); if (i !== undefined) show(i === front ? (i + 1) % pages.length : i, true); });
  pose();
  stage.start();
  return {
    show: i => show(i, true),
    auto(on) { stage.pause(!on); },
    dispose: stage.dispose,
    debug: { ...stage.debug, length: shots.length, set(i, t = 0) { front = i; place = i + t; pose(); stage.debug.rest(); } }
  };
}
