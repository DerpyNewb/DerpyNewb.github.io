import * as THREE from 'three';
import { CORAL, CREAM, INK, MONO, SANS, at, box, decal, ease, extrude, fonts, group, image, make, mat, mountScene, plinth, pop, rounded, shade } from './kit.js';

const GAP = 2.75, HOLD = 6.5, DARK = '#1a1412', PAPER = '#e9e5df';

function crop(img, w, h, [x, y, cw, ch], px = 512) {
  return decal(w, h, (c, W, H) => { c.imageSmoothingQuality = 'high'; c.drawImage(img, x, y, cw, ch, 0, 0, W, H); }, px);
}

function tracker(m, img) {
  const g = group(at(box(0.7, 0.05, 0.5, m.metal, 0.02), 0, 0.025, -0.1), at(box(0.16, 0.4, 0.06, m.metal, 0.02), 0, 0.22, -0.16)), W = 2, H = 1.25;
  const set = at(group(box(W + 0.1, H + 0.1, 0.08, m.dark, 0.04), at(crop(img, W, H, [0, 0, 720, 450], 1440), 0, 0, 0.0415)), 0, 1.02, -0.1);
  set.rotation.x = -0.06;
  const u = W / 720, cards = [[22, 111, 221, 124], [22, 247, 221, 107], [22, 366, 221, 84]].map(([x, y, w, h]) => {
    const slab = at(group(box(w * u, h * u, 0.03, m.cream, 0.012), at(crop(img, w * u - 0.02, h * u - 0.02, [x + 3, y + 3, w - 6, h - 6], 720), 0, 0, 0.0165)), (x + w / 2) * u - W / 2, H / 2 - (y + h / 2) * u, 0.05);
    set.add(slab);
    return slab;
  });
  const home = cards.map(c => c.position.clone());
  g.add(set);
  return { g, act(t) { cards.forEach((c, i) => {
    const k = ease(t, 0.5 + i * 0.35, 1.3 + i * 0.35);
    c.position.set(home[i].x - 0.1 * k, home[i].y + (0.05 - i * 0.05) * k, 0.05 + (0.42 - i * 0.06) * k + Math.sin(t * 1.3 + i) * 0.008 * k);
    c.rotation.y = 0.12 * k; c.scale.setScalar(1 + 0.22 * k);
  }); } };
}

const KEYS = [['C', 'Del', '(', ')'], ['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '-'], ['0', '.', '=', '+']];
const TYPED = ['1', '2', '+', '4', '='];
function calculator(m) {
  const g = group(at(box(0.9, 0.09, 0.5, m.slate, 0.03), 0, 0.045, -0.12)), body = at(group(box(1.12, 1.6, 0.12, m.dark, 0.05)), 0, 0.92, 0), caps = {};
  body.rotation.x = -0.16;
  const draw = shown => (c, W, H) => {
    c.fillStyle = '#1b1b1d'; c.fillRect(0, 0, W, H); c.textAlign = 'right';
    c.fillStyle = '#8b898f'; c.font = `500 ${H * 0.23}px ${SANS}`; c.fillText(shown.top, W * 0.97, H * 0.3);
    c.fillStyle = CREAM; c.font = `600 ${H * 0.5}px ${SANS}`; c.fillText(shown.main, W * 0.97, H * 0.87);
  };
  const display = at(decal(1.0, 0.32, draw({ top: '', main: '0' }), 512), 0, 0.58, 0.0615);
  body.add(display);
  const cap = mat('#3d3d42', 0.55), equals = mat('#00658f', 0.45);
  KEYS.forEach((row, r) => row.forEach((name, i) => {
    const hot = name === '=', key = at(group(box(0.225, 0.2, 0.09, hot ? equals : cap, 0.025), at(decal(0.17, 0.14, (c, W, H) => {
      c.fillStyle = hot ? '#00658f' : '#3d3d42'; c.fillRect(0, 0, W, H); c.fillStyle = CREAM; c.font = `600 ${H * (name.length > 1 ? 0.6 : 0.86)}px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, W / 2, H * 0.55);
    }, 128), 0, 0, 0.0465)), -0.385 + i * 0.257, 0.29 - r * 0.232, 0.085);
    caps[name] = key; body.add(key);
  }));
  g.add(body);
  let last = -1;
  return { g, act(t) {
    const at = (t - 0.7) / 0.55, n = Math.max(0, Math.min(TYPED.length, Math.floor(at + 0.5)));
    TYPED.forEach((name, i) => { caps[name].position.z = 0.085 - 0.05 * Math.max(0, 1 - Math.abs(at - i - 0.5) * 3.2); });
    if (n === last) return;
    last = n;
    display.userData.redraw(draw(n === 5 ? { top: '12+4 =', main: '16' } : { top: '', main: TYPED.slice(0, n).join('') || '0' }));
  } };
}

const ROWS = [['Electronics', 410.43], ['Accessories', 194.94], ['Office', 166.75], ['Kitchen', 140]];
function query(m) {
  const g = group(at(box(2, 0.07, 0.86, m.slate, 0.03), 0.1, 0.035, 0.1), at(box(0.06, 1.1, 0.05, m.metal, 0.02), -0.5, 0.6, 0.06), at(box(0.06, 1.1, 0.05, m.metal, 0.02), 0.7, 0.6, 0.06));
  const ask = at(group(extrude(rounded(1.5, 0.42, 0.1, -1), 0.09, m.coral), at(decal(1.38, 0.32, (c, W, H) => {
    c.fillStyle = CORAL; c.fillRect(0, 0, W, H); c.fillStyle = DARK; c.font = `600 ${H * 0.31}px ${SANS}`;
    c.fillText('Which category made the', W * 0.02, H * 0.42); c.fillText('most revenue in Q1?', W * 0.02, H * 0.86);
  }, 640), 0, 0, 0.0665)), -0.22, 1.62, 0.06);
  const lines = [['SELECT', ' category, SUM(price * quantity)'], ['FROM', ' orders JOIN products'], ['  ON', ' product_id = products.id'], ['WHERE', " order_date < '2026-04-01'"], ['GROUP BY', ' category']];
  const type = n => (c, W, H) => {
    c.fillStyle = INK; c.fillRect(0, 0, W, H); c.font = `600 ${H * 0.112}px ${MONO}`;
    let left = n;
    lines.forEach(([word, rest], i) => {
      const y = H * (0.17 + i * 0.19), a = word.slice(0, left), b = rest.slice(0, Math.max(left - word.length, 0));
      left = Math.max(left - word.length - rest.length, 0);
      c.fillStyle = CORAL; c.fillText(a, W * 0.03, y); c.fillStyle = '#d5d2d8'; c.fillText(b, W * 0.03 + c.measureText(word).width, y);
    });
  };
  const total = lines.reduce((n, l) => n + l[0].length + l[1].length, 0);
  const sql = at(group(box(1.9, 0.66, 0.08, m.dark, 0.05)), 0.1, 0.98, 0.14), code = at(decal(1.8, 0.56, type(0), 900), 0, 0, 0.0415);
  sql.add(code);
  const table = at(group(), 0.1, 0.09, 0.42), bars = ROWS.map(([name, value], i) => {
    const w = value / 410.43 * 0.95, row = at(group(), 0, 0.46 - i * 0.125, 0), bar = new THREE.Mesh(box(w, 0.085, 0.09, i ? m.cream : m.coral, 0.015).geometry.translate(w / 2, 0, 0), i ? m.cream : m.coral);
    row.add(at(bar, -0.28, 0, 0), at(decal(0.6, 0.1, (c, W, H) => { c.fillStyle = '#2a2a31'; c.fillRect(0, 0, W, H); c.fillStyle = i ? '#cfcdd1' : CORAL; c.font = `600 ${H * 0.78}px ${SANS}`; c.textAlign = 'right'; c.fillText(name, W * 0.94, H * 0.78); }, 384), -0.61, 0, 0.0));
    table.add(row);
    return bar;
  });
  table.add(at(box(1.9, 0.56, 0.06, m.dark, 0.04), 0, 0.27, -0.036));
  g.add(ask, sql, table);
  let last = -1;
  return { g, act(t) {
    ask.scale.setScalar(Math.max(pop(ease(t, 0.1, 0.6)), 0.01)); ask.position.y = 1.62 + Math.sin(t * 1.4) * 0.012;
    const n = Math.round(ease(t, 0.9, 3) * total);
    if (n !== last) code.userData.redraw(type(last = n));
    bars.forEach((b, i) => { b.scale.x = Math.max(ease(t, 3.2 + i * 0.14, 3.8 + i * 0.14), 0.01); });
  } };
}

const FLAGS = { 7: 'black', 12: 'freeze', 13: 'freeze' };
function footage(m) {
  const g = group(at(box(1.5, 0.07, 0.6, m.slate, 0.03), 0, 0.035, -0.08)), panel = at(group(box(2.14, 1.42, 0.07, m.dark, 0.04)), 0, 0.88, -0.05);
  panel.rotation.x = -0.12;
  const frame = i => (c, W, H) => {
    if (FLAGS[i] === 'black') { c.fillStyle = '#050506'; c.fillRect(0, 0, W, H); return; }
    const n = i === 13 ? 12 : i, sky = c.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#4b4650'); sky.addColorStop(1, '#a87c68'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    c.fillStyle = '#5c4a4c'; c.beginPath(); c.moveTo(0, H * 0.62); for (let x = 0; x <= 8; x++) c.lineTo(W * x / 8, H * (0.48 + 0.12 * Math.sin(x * 1.9 + n * 0.22))); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.fillStyle = '#26222a'; c.fillRect(0, H * 0.76, W, H * 0.24);
    const run = W * (0.16 + (n % 10) * 0.035), hop = Math.abs(Math.sin(n * 0.8)) * H * 0.1;
    c.fillStyle = CREAM; c.beginPath(); c.arc(run, H * 0.52 - hop, H * 0.055, 0, 7); c.fill(); c.fillRect(run - W * 0.022, H * 0.57 - hop, W * 0.044, H * 0.19);
    c.fillStyle = '#17141a'; c.beginPath(); c.roundRect(W * 0.68, H * 0.34, W * 0.18, H * 0.42, H * 0.06); c.fill(); c.fillStyle = CORAL; c.fillRect(W * 0.72, H * 0.43, W * 0.035, H * 0.03); c.fillRect(W * 0.785, H * 0.43, W * 0.035, H * 0.03);
    c.fillStyle = '#1a171c'; c.fillRect(W * 0.05, H * 0.07, W * 0.3, H * 0.05); c.fillStyle = CREAM; c.fillRect(W * 0.05, H * 0.07, W * (0.3 - (n % 10) * 0.012), H * 0.05);
  };
  const place = i => [-0.82 + (i % 5) * 0.41, 0.5 - Math.floor(i / 5) * 0.333];
  const tiles = Array.from({ length: 20 }, (_, i) => {
    const [x, y] = place(i), flag = FLAGS[i], tile = at(group(box(0.375, 0.28, 0.035, flag ? m.coral : m.slate, 0.012), at(decal(0.345, 0.194, frame(i), 256), 0, 0.022, 0.019)), x, y, 0.055);
    tile.add(at(decal(0.33, 0.048, (c, W, H) => { c.fillStyle = flag ? CORAL : '#3c3c45'; c.fillRect(0, 0, W, H); c.fillStyle = flag ? DARK : '#c9c7cc'; c.font = `600 ${H * 0.86}px ${MONO}`; c.fillText(flag || `frame ${i + 1}`, 0, H * 0.78); }, 256), 0, -0.108, 0.019));
    panel.add(tile);
    return tile;
  });
  const lens = at(group(at(box(0.44, 0.03, 0.03, m.cream, 0.01), 0, 0.165, 0), at(box(0.44, 0.03, 0.03, m.cream, 0.01), 0, -0.165, 0), at(box(0.03, 0.33, 0.03, m.cream, 0.01), -0.205, 0, 0), at(box(0.03, 0.33, 0.03, m.cream, 0.01), 0.205, 0, 0)), 0, 0, 0.12);
  panel.add(lens); g.add(panel);
  return { g, act(t) {
    const n = THREE.MathUtils.clamp((t - 0.6) / 0.2, 0, 19), i = Math.floor(n), a = place(i), b = place(Math.min(i + 1, 19)), k = ease(n - i, 0.45, 1);
    lens.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0.12);
    lens.visible = t < 4.9;
    tiles.forEach((tile, j) => { const up = FLAGS[j] ? ease(t, 0.6 + j * 0.2, 1 + j * 0.2) : 0; tile.position.z = 0.055 + 0.26 * up; tile.scale.setScalar(1 + 0.04 * up); });
  } };
}

export async function createShelfScene(container, { onFocus = () => {}, onHand = () => {}, onLost } = {}) {
  const [shot] = await Promise.all([image('img/job-tracker.webp'), fonts()]);
  const target = new THREE.Vector3(0, 0.88, 0);
  let clock = 0, since = 0, front = 0, pan = 0;

  const stage = mountScene(container, { fov: 26, target, onLost, light: 6.4, sun: [2.4, 6.5, 5], zoom: [5.2, 6],
    look(camera, px, py) {
      const d = Math.max(1.62 / (Math.tan(camera.fov * Math.PI / 360) * camera.aspect), 5.5);
      target.x = pan;
      camera.position.set(pan + 0.55 + px * 0.9, target.y + d * (0.24 - py * 0.05), d * 0.97); camera.lookAt(target);
    },
    tick(dt) {
      clock += dt; since += dt;
      if (since > HOLD) show((front + 1) % apps.length);
      pose(dt);
    } });
  const { scene, canvas } = stage, m = make();
  const apps = [tracker(m, shot), calculator(m), query(m), footage(m)], span = GAP * (apps.length - 1);
  scene.add(at(plinth(span + 3.2, 1.9, m), 0, 0, 0.1));
  apps.forEach((o, i) => { o.g.position.x = i * GAP - span / 2; o.g.userData.index = i; scene.add(o.g); shade(o.g); o.time = 0; });
  pan = apps[0].g.position.x;

  function pose(dt) {
    pan += (apps[front].g.position.x - pan) * (dt === null ? 1 : 1 - Math.exp(-3.4 * dt));
    apps.forEach((o, i) => {
      const k = 1 - ease(Math.abs(o.g.position.x - pan), 0, GAP);
      o.time = i === front ? since : Math.min(o.time, HOLD);
      o.g.scale.setScalar(0.84 + 0.16 * k);
      o.g.rotation.y = (o.g.position.x - pan) * -0.12;
      o.act(o.time);
    });
  }
  function show(i, byHand) {
    if (byHand) { stage.pause(false); onHand(true); if (i === front) return; }
    since = 0; onFocus(front = i);
  }
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = stage.hit(e, apps.map(o => o.g)) === undefined ? '' : 'pointer'; });
  canvas.addEventListener('click', e => { const i = stage.hit(e, apps.map(o => o.g)); if (i !== undefined) show(i, true); });
  pose(null);
  stage.start();
  return {
    show: i => show(i, true),
    auto(on) { stage.pause(!on); },
    dispose: stage.dispose,
    debug: { ...stage.debug, length: apps.length, set(i, t = 0) { front = i; since = t; pose(null); stage.debug.rest(); } }
  };
}
