import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const CORAL = '#ff8a66', CREAM = '#f2f0ed', INK = '#161619', MONO = '"JetBrains Mono", monospace', SANS = '"Schibsted Grotesk", sans-serif';
const RADIUS = 2.05, HOLD = 4200;

const mat = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const make = () => ({ coral: mat(CORAL, 0.42), cream: mat('#e9e5df', 0.5), slate: mat('#3c3c45', 0.42, 0.25), dark: mat('#2a2a31', 0.42, 0.15), metal: mat('#b9b6b2', 0.25, 1) });
const box = (w, h, d, m, r = 0.03) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m);
const at = (o, x, y, z = 0) => { o.position.set(x, y, z); return o; };
const tube = (points, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), 32, r, 10), m);

function decal(w, h, draw, px = 512) {
  const c = document.createElement('canvas');
  c.width = px; c.height = Math.round(px * h / w);
  const g = c.getContext('2d');
  draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
}
const picture = (w, h, img) => decal(w, h, (g, W, H) => { g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, W, H); g.drawImage(img, 5, 5, W - 10, H - 10); }, 640);

function rounded(w, h, r, tail) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y);
  if (tail < 0) { s.lineTo(-x + r + 0.04, -y); s.lineTo(-x + r - 0.02, -y - 0.15); s.lineTo(-x + r + 0.2, -y); }
  if (tail > 0) { s.lineTo(x - r - 0.2, -y); s.lineTo(x - r + 0.02, -y - 0.15); s.lineTo(x - r - 0.04, -y); }
  s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}
const extrude = (shape, depth, m, bevel = 0.02) => {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 16 });
  geo.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geo, m);
};

function chat(m) {
  const g = new THREE.Group();
  const ask = at(new THREE.Group(), -0.14, 1.07, 0.02), reply = at(new THREE.Group(), 0.1, 0.44, 0.1);
  ask.add(extrude(rounded(0.98, 0.42, 0.1, -1), 0.1, m.coral), at(decal(0.86, 0.32, (c, W, H) => {
    c.fillStyle = CORAL; c.fillRect(0, 0, W, H);
    c.fillStyle = '#1a0f0b'; c.font = `600 ${H * 0.33}px ${SANS}`; c.fillText('Which category', W * 0.03, H * 0.4); c.fillText('sold the most?', W * 0.03, H * 0.84);
  }), 0, 0, 0.074));
  reply.add(extrude(rounded(1.1, 0.56, 0.1, 1), 0.1, m.slate), at(decal(0.98, 0.45, (c, W, H) => {
    c.fillStyle = INK; c.fillRect(0, 0, W, H);
    c.font = `600 ${H * 0.2}px ${MONO}`;
    ['SELECT', 'FROM', 'GROUP BY'].forEach((word, i) => {
      const y = H * (0.28 + i * 0.29);
      c.fillStyle = CORAL; c.fillText(word, W * 0.05, y);
      c.fillStyle = '#8f8c94'; c.fillRect(W * 0.05 + c.measureText(word + ' ').width, y - H * 0.12, W * [0.42, 0.3, 0.25][i], H * 0.09);
    });
  }), 0, 0, 0.074));
  g.add(ask, reply);
  return { g, tick(t, k) { ask.position.y = 1.07 + Math.sin(t * 1.3) * 0.018; reply.position.y = 0.44 + Math.sin(t * 1.3 + 1.6) * 0.018; reply.scale.setScalar(0.94 + 0.06 * k); } };
}

function flow(m) {
  const g = new THREE.Group(), board = at(new THREE.Group(), 0, 0.66, 0);
  board.rotation.x = -0.1;
  board.add(box(1.32, 0.98, 0.07, m.dark, 0.03));
  const spots = { mail: [-0.45, 0.02], ai: [-0.02, 0.02], done: [0.44, 0.27], look: [0.44, -0.25] };
  const icons = {
    mail: (c, s) => { c.strokeRect(s * 0.22, s * 0.31, s * 0.56, s * 0.38); c.beginPath(); c.moveTo(s * 0.22, s * 0.33); c.lineTo(s * 0.5, s * 0.54); c.lineTo(s * 0.78, s * 0.33); c.stroke(); },
    ai: (c, s) => { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = s * (i % 2 ? 0.1 : 0.33); c.lineTo(s / 2 + Math.sin(a) * r, s / 2 - Math.cos(a) * r); } c.closePath(); c.fill(); },
    done: (c, s) => { c.beginPath(); c.moveTo(s * 0.25, s * 0.52); c.lineTo(s * 0.43, s * 0.7); c.lineTo(s * 0.76, s * 0.32); c.stroke(); },
    look: (c, s) => { for (const y of [0.32, 0.5, 0.68]) { c.beginPath(); c.moveTo(s * 0.26, s * y); c.lineTo(s * 0.74, s * y); c.stroke(); } }
  };
  for (const [name, [x, y]] of Object.entries(spots)) {
    const hot = name === 'ai';
    board.add(at(box(0.3, 0.3, 0.09, hot ? m.coral : m.cream, 0.035), x, y, 0.09), at(decal(0.22, 0.22, (c, s) => {
      c.fillStyle = hot ? CORAL : '#e9e5df'; c.fillRect(0, 0, s, s);
      c.strokeStyle = c.fillStyle = '#1a1412'; c.lineWidth = s * 0.075; c.lineCap = c.lineJoin = 'round'; icons[name](c, s);
    }, 256), x, y, 0.142));
  }
  const wire = (a, b) => new THREE.CubicBezierCurve3(new THREE.Vector3(a[0] + 0.15, a[1], 0.085), new THREE.Vector3((a[0] + b[0]) / 2, a[1], 0.085), new THREE.Vector3((a[0] + b[0]) / 2, b[1], 0.085), new THREE.Vector3(b[0] - 0.15, b[1], 0.085));
  const wires = [wire(spots.mail, spots.ai), wire(spots.ai, spots.done), wire(spots.ai, spots.look)];
  for (const w of wires) board.add(new THREE.Mesh(new THREE.TubeGeometry(w, 32, 0.014, 8), m.metal));
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.034, 20, 14), m.coral);
  board.add(pulse);
  for (const x of [-0.45, 0.45]) g.add(at(box(0.1, 0.12, 0.4, m.slate, 0.02), x, 0.075, 0));
  g.add(board);
  return { g, tick(t) {
    const run = (t * 0.55) % 4, second = run % 2 >= 1;
    wires[second ? (run >= 2 ? 2 : 1) : 0].getPoint(run % 1, pulse.position);
    pulse.scale.setScalar(Math.max(0.01, Math.sin((run % 1) * Math.PI)) ** 0.4);
  } };
}

function headset(m) {
  const g = new THREE.Group(), kit = at(new THREE.Group(), -0.12, 0.78, 0.1);
  const goggles = (w, h, r) => {
    const s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(-0.15, -y); s.quadraticCurveTo(-0.07, -y, -0.05, -y + 0.09); s.quadraticCurveTo(0, -y + 0.15, 0.05, -y + 0.09); s.quadraticCurveTo(0.07, -y, 0.15, -y);
    s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    return s;
  };
  kit.add(extrude(goggles(0.94, 0.46, 0.17), 0.28, m.cream, 0.05));
  kit.add(at(extrude(goggles(0.88, 0.4, 0.15), 0.05, new THREE.MeshStandardMaterial({ color: '#101014', roughness: 0.12, metalness: 0.5 }), 0.03), 0, 0, 0.2));
  kit.add(at(box(0.3, 0.02, 0.02, m.coral, 0.008), 0, 0.15, 0.255));
  const strap = new THREE.Shape(), outer = 0.5, inner = 0.462;
  strap.absellipse(0, 0, outer, 0.62, 0, Math.PI); strap.lineTo(-inner, 0); strap.absellipse(0, 0, inner, 0.58, Math.PI, 0, true); strap.lineTo(outer, 0);
  const band = extrude(strap, 0.13, m.slate, 0.01);
  band.rotation.x = -Math.PI / 2; band.position.z = -0.12;
  kit.add(band, tube([[0, 0.24, -0.02], [0, 0.42, -0.24], [0, 0.34, -0.55], [0, 0.03, -0.71]], 0.035, m.slate));
  kit.rotation.x = 0.1;
  const post = at(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.5, 24), m.metal), -0.12, 0.28, -0.05);
  const base = at(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.05, 48), m.slate), -0.12, 0.035, -0.02);
  const pad = at(new THREE.Group(), 0.44, 0.3, 0.32), grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.24, 8, 20), m.cream);
  const ring = at(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 14, 48), m.coral), 0, 0.27, 0.03);
  ring.rotation.x = 0.9; pad.add(grip, ring, at(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 20), m.dark), 0, 0.17, 0.04));
  pad.rotation.set(-0.25, 0, -0.3);
  g.add(kit, post, base, pad);
  return { g, tick(t) { kit.rotation.y = -0.5 + Math.sin(t * 0.8) * 0.12; pad.position.y = 0.32 + Math.sin(t * 1.5) * 0.02; } };
}

function clapper(m, img) {
  const g = new THREE.Group(), slate = at(new THREE.Group(), 0, 0.5, 0);
  slate.rotation.x = -0.14;
  slate.add(box(1.24, 0.84, 0.07, m.slate, 0.03), at(picture(1.12, 0.63, img), 0, -0.05, 0.041));
  const stripes = () => decal(1.2, 0.11, (c, W, H) => {
    c.fillStyle = INK; c.fillRect(0, 0, W, H); c.fillStyle = CREAM;
    for (let x = -H; x < W; x += H * 1.8) { c.beginPath(); c.moveTo(x, H * 0.94); c.lineTo(x + H * 0.9, H * 0.94); c.lineTo(x + H * 1.5, H * 0.06); c.lineTo(x + H * 0.6, H * 0.06); c.fill(); }
  });
  const arm = at(new THREE.Group(), -0.62, 0.5, 0);
  arm.add(at(box(1.24, 0.14, 0.07, m.dark, 0.02), 0.62, 0, 0), at(stripes(), 0.62, 0, 0.041));
  const pin = at(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 24), m.coral), -0.56, 0.44, 0);
  pin.rotation.x = Math.PI / 2;
  slate.add(arm, pin);
  const leg = at(box(0.5, 0.86, 0.04, m.dark, 0.015), 0, 0.42, -0.26); leg.rotation.x = 0.3;
  g.add(slate, leg);
  return { g, tick(t, k) { const s = (t % 3.4) / 3.4; arm.rotation.z = 0.07 + 0.34 * (s < 0.72 ? THREE.MathUtils.smoothstep(s, 0.1, 0.6) : 1 - THREE.MathUtils.smoothstep(s, 0.72, 0.78)) * k; } };
}

function editor(m, img) {
  const g = new THREE.Group();
  g.add(at(box(1.3, 0.79, 0.06, m.dark, 0.025), 0, 0.86, -0.12), at(picture(1.2, 0.675, img), 0, 0.87, -0.085));
  g.add(at(box(0.12, 0.45, 0.05, m.metal, 0.02), 0, 0.27, -0.17), at(box(0.5, 0.035, 0.28, m.metal, 0.015), 0, 0.03, -0.15));
  const deck = at(new THREE.Group(), 0, 0.09, 0.36); deck.rotation.x = 0.42;
  deck.add(box(1.3, 0.05, 0.42, m.slate, 0.02));
  const rows = [[[0.3, 'cream'], [0.42, 'coral'], [0.24, 'cream'], [0.18, 'dark']], [[0.5, 'dark'], [0.28, 'cream'], [0.38, 'dark']], [[0.22, 'coral'], [0.6, 'cream'], [0.34, 'coral']]];
  rows.forEach((row, i) => { let x = -0.6; for (const [w, c] of row) { deck.add(at(box(w - 0.02, 0.05, 0.095, m[c], 0.012), x + w / 2, 0.05, -0.125 + i * 0.125)); x += w; } });
  const head = at(box(0.022, 0.1, 0.44, m.metal, 0.008), 0, 0.075, 0);
  deck.add(head); g.add(deck);
  return { g, tick(t) { head.position.x = -0.6 + ((t * 0.16) % 1) * 1.2; } };
}

function chart(m) {
  const g = new THREE.Group(), counts = [27.1, 36.7, 48.1, 60.7, 76.5, 92.3, 109.0];
  g.add(at(box(1.34, 0.07, 0.42, m.slate, 0.025), 0, 0.055, 0));
  const bars = counts.map((n, i) => {
    const h = n / 109 * 1.12, b = new THREE.Mesh(new RoundedBoxGeometry(0.135, h, 0.2, 4, 0.02).translate(0, h / 2, 0), i === 6 ? m.coral : m.cream);
    g.add(at(b, -0.54 + i * 0.18, 0.092, 0));
    return b;
  });
  return { g, tick(t, k) { bars.forEach((b, i) => { b.scale.y = 0.55 + 0.45 * THREE.MathUtils.smoothstep(k, i * 0.07, 0.55 + i * 0.07); }); } };
}

function bug(m) {
  const g = new THREE.Group(), plate = at(new THREE.Group(), 0, 0.6, 0);
  plate.rotation.x = -0.32;
  plate.add(box(1.16, 1.0, 0.07, m.dark, 0.03), at(decal(1.06, 0.9, (c, W, H) => {
    c.fillStyle = '#26262c'; c.fillRect(0, 0, W, H); c.strokeStyle = '#4a4a54'; c.lineWidth = W * 0.008;
    for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(W * i / 6, 0); c.lineTo(W * i / 6, H); c.stroke(); }
    for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, H * i / 5); c.lineTo(W, H * i / 5); c.stroke(); }
  }), 0, 0, 0.041));
  const insect = at(new THREE.Group(), -0.1, 0.06, 0.12), shell = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), m.coral);
  shell.scale.set(0.18, 0.235, 0.1);
  const skull = at(new THREE.Mesh(new THREE.SphereGeometry(0.1, 28, 20), m.cream), 0, 0.25, 0);
  insect.add(shell, skull, tube([[0, 0.2, 0.062], [0, 0.08, 0.1], [0, -0.08, 0.1], [0, -0.21, 0.052]], 0.011, m.dark));
  for (const [x, y] of [[-0.08, 0.1], [0.08, 0.1], [-0.09, -0.06], [0.09, -0.06]]) insect.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.034, 18, 12), m.dark), x, y, 0.078));
  const legs = [];
  for (const s of [-1, 1]) for (const y of [0.12, 0, -0.12]) {
    const leg = tube([[s * 0.13, 0, 0], [s * 0.24, y * 0.5, 0.035], [s * 0.32, y * 1.1, -0.045]], 0.016, m.cream);
    leg.position.y = y * 0.8; legs.push(leg); insect.add(leg);
  }
  for (const s of [-1, 1]) insect.add(tube([[s * 0.04, 0.32, 0.01], [s * 0.08, 0.4, 0.04], [s * 0.15, 0.43, 0.04]], 0.011, m.cream));
  insect.rotation.z = -0.35;
  const lens = at(new THREE.Group(), 0.06, 0.04, 0.34);
  lens.add(new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.034, 18, 72), m.metal));
  const pane = new THREE.Mesh(new THREE.CircleGeometry(0.345, 56), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.07, depthWrite: false }));
  const handle = at(new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.34, 8, 24), m.slate), 0.42, -0.42, 0); handle.rotation.z = Math.PI / 4;
  lens.add(pane, handle); plate.add(insect, lens);
  const leg = at(box(0.5, 0.9, 0.04, m.slate, 0.015), 0, 0.42, -0.32); leg.rotation.x = 0.36;
  g.add(plate, leg);
  return { g, tick(t, k) { legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 7 + i * 2.1) * 0.1 * k; }); lens.position.x = 0.06 + Math.sin(t * 0.9) * 0.05; lens.position.y = 0.04 + Math.cos(t * 0.7) * 0.03; } };
}

const image = url => new THREE.ImageLoader().loadAsync(url);

export async function createFocusScene(container, { onFocus = () => {}, onHand = () => {}, onLost = () => {} } = {}) {
  const [ad, map] = await Promise.all([image('img/mistline.webp'), image('img/style-demo.webp'), document.fonts?.load(`600 40px ${SANS}`), document.fonts?.load(`600 40px ${MONO}`)]);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.55;
  room.dispose(); pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.3, 40), target = new THREE.Vector3(0, 0.3, 0.1);

  const m = make(), table = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.95, 2.95, 0.1, 128), mat('#1d1d21', 0.6, 0.1));
  disc.position.y = -0.05; disc.receiveShadow = true;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.018, 10, 160), m.coral);
  rim.rotation.x = Math.PI / 2; rim.position.y = -0.05;
  scene.add(disc, rim, table);
  const things = [chat(m), flow(m), headset(m), clapper(m, ad), editor(m, map), bug(m), chart(m)];
  const STEP = Math.PI * 2 / things.length;
  things.forEach((o, i) => { o.g.userData.index = i; table.add(o.g); o.g.traverse(x => { if (x.isMesh && !x.material.transparent && !x.material.isMeshBasicMaterial) x.castShadow = x.receiveShadow = true; }); });

  const key = new THREE.DirectionalLight('#ffe9dd', 2.6);
  key.position.set(3.2, 6, 4.5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = 0.02; key.shadow.bias = -0.0004; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 1, far: 14 });
  const back = new THREE.DirectionalLight('#ffb59c', 1.1); back.position.set(-4, 3, -5);
  scene.add(key, back);

  container.appendChild(renderer.domElement);
  let turn = 0, goal = 0, clock = 0, last = 0, since = 0, front = 0, auto = true, mx = 0, my = 0, px = 0, py = 0, running = true, drag = null;

  function pose() {
    things.forEach((o, i) => {
      const a = i * STEP - turn, k = THREE.MathUtils.smoothstep(Math.cos(a), 0.55, 1);
      o.g.position.set(Math.sin(a) * RADIUS * 1.14, 0.004, Math.cos(a) * RADIUS);
      o.g.rotation.y = Math.sin(a) * 0.3 - 0.16 * k + px * 0.25;
      o.g.scale.setScalar(0.86 + 0.24 * k);
      o.tick(clock, k);
    });
  }
  function look() {
    camera.position.set(px * 0.5, 4.45 - py * 0.35, 7.9);
    camera.lookAt(target);
  }
  const size = () => { const r = container.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); };
  function show(i, byHand) {
    const n = things.length;
    if (byHand) { auto = false; onHand(); }
    since = 0;
    const now = Math.round(goal / STEP);
    goal = (now + THREE.MathUtils.euclideanModulo(i - now + (n - 1) / 2, n) - (n - 1) / 2) * STEP;
    if (i !== front) onFocus(front = i);
  }
  const loop = now => {
    const dt = Math.min((now - (last || now)) / 1000, 0.1);
    last = now; clock += dt; since += dt * 1000;
    if (auto && !drag && since > HOLD) show((front + 1) % things.length);
    turn += (goal - turn) * (1 - Math.exp((drag?.moved ? -14 : -4) * dt));
    px += (mx - px) * (1 - Math.exp(-3 * dt)); py += (my - py) * (1 - Math.exp(-3 * dt));
    pose(); look(); renderer.render(scene, camera);
  };

  const onPointer = e => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  const ray = new THREE.Raycaster(), spot = new THREE.Vector2();
  const hit = e => {
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(spot.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
    let o = ray.intersectObjects(table.children)[0]?.object;
    while (o && o.userData.index === undefined) o = o.parent;
    return o?.userData.index;
  };
  const canvas = renderer.domElement;
  let dragged = false;
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, goal, moved: false }; dragged = false; });
  canvas.addEventListener('pointermove', e => {
    if (!drag) { canvas.style.cursor = hit(e) === undefined ? '' : 'pointer'; return; }
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 8) return;
    if (!drag.moved) { drag.moved = dragged = true; canvas.setPointerCapture(e.pointerId); }
    goal = drag.goal - dx / canvas.clientWidth * 3.2;
    since = 0;
  });
  const release = () => {
    if (drag?.moved) show(THREE.MathUtils.euclideanModulo(Math.round(goal / STEP), things.length), true);
    drag = null;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('click', e => { const i = dragged ? undefined : hit(e); if (i !== undefined) show(i, true); });
  canvas.addEventListener('webglcontextlost', onLost);
  addEventListener('pointermove', onPointer);
  addEventListener('resize', size);
  size(); pose(); look();
  const io = new IntersectionObserver(([e]) => { last = 0; renderer.setAnimationLoop(running && e.isIntersecting ? loop : null); });
  io.observe(container);

  const stop = () => { running = false; io.disconnect(); renderer.setAnimationLoop(null); };
  const controls = { target, minDistance: 5, maxDistance: 12, autoRotateSpeed: 2, update() { camera.lookAt(target); } };
  return {
    show: i => show(i, true),
    auto(on) { auto = on; since = 0; },
    dispose() {
      stop();
      canvas.removeEventListener('webglcontextlost', onLost);
      removeEventListener('resize', size);
      removeEventListener('pointermove', onPointer);
      scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
      scene.environment.dispose(); key.dispose(); renderer.dispose();
      renderer.domElement.remove();
    },
    debug: { renderer, scene, camera, controls, stop, frame() { renderer.render(scene, camera); return renderer.domElement.toDataURL(); },
      set(i, t = 0) { turn = goal = i * STEP; clock = t; px = py = 0; pose(); look(); } }
  };
}
