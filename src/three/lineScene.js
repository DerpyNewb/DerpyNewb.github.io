import * as THREE from 'three';
import { CORAL, MONO, SANS, at, ball, box, decal, drum, ease, extrude, fonts, group, make, mat, mountScene, plinth, pop, rounded, shade } from './kit.js';

const GAP = 1.86, X = [-1.5, -0.5, 0.5, 1.5].map(n => n * GAP), RAIL = 0.66, BACK = -0.52, BIG = 1.24, REACH = (RAIL - BACK) / BIG;
const START = 0.7, DWELL = 1.25, MOVE = 0.85, END = START + DWELL * 4 + MOVE * 3 + 0.6;
const PAPER = '#e9e5df', GREY = '#a9a5a0', DARK = '#1a1412', GLASS = '#26262c';

export const LINES = [
  { item: 'card', stops: ['form', 'ai', 'person', 'crm'] },
  { item: 'ask', stops: ['person', 'book', 'stamp', 'chat'] },
  { item: 'van', stops: ['phone', 'clock', 'bell', 'person'] },
  { item: 'mail', stops: ['trays', 'ai', 'stamp', 'sheet'] },
  { item: 'file', stops: ['files', 'stamp', 'store', 'board'] },
  { item: 'link', stops: ['form', 'ai', 'stamp', 'sheet'] }
];

const bars = (c, W, H, rows, x0 = 0.1, color = GREY) => { c.fillStyle = color; rows.forEach(([y, w]) => c.fillRect(W * x0, H * y, W * w, H * 0.05)); };
const tick = (c, s, x = 0, y = 0) => { c.lineWidth = s * 0.13; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + s * 0.2, y + s * 0.53); c.lineTo(x + s * 0.42, y + s * 0.74); c.lineTo(x + s * 0.82, y + s * 0.28); c.stroke(); };
const face = (w, h, draw, z, px) => at(decal(w, h, draw, px), 0, 0, z);

function screen(m, w, h, y, draw) {
  const g = group(), panel = at(group(box(w, h, 0.08, m.slate, 0.04), face(w - 0.1, h - 0.1, draw, 0.0415)), 0, y, 0);
  panel.rotation.x = -0.1;
  g.add(panel, at(box(0.5, 0.05, 0.4, m.slate, 0.02), 0, 0.025, -0.05), at(box(0.12, y - h / 2 + 0.06, 0.06, m.metal, 0.02), 0, (y - h / 2) / 2 + 0.02, -0.08));
  return { g, panel };
}

function form(m) {
  const s = screen(m, 1.12, 1.16, 0.88, (c, W, H) => {
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
    c.fillStyle = DARK; c.fillRect(W * 0.1, H * 0.09, W * 0.42, H * 0.06);
    c.strokeStyle = GREY; c.lineWidth = W * 0.008;
    for (const [y, h] of [[0.22, 0.12], [0.4, 0.3]]) c.strokeRect(W * 0.1, H * y, W * 0.8, H * h);
    bars(c, W, H, [[0.265, 0.4], [0.46, 0.64], [0.54, 0.5]], 0.15);
  });
  const button = at(box(0.42, 0.14, 0.06, m.coral, 0.03), 0.22, -0.4, 0.06);
  s.panel.add(button);
  return { g: s.g, act(k) { button.position.z = 0.06 - 0.04 * Math.sin(Math.PI * Math.min(k * 2.4, 1)); } };
}

function ai(m) {
  const g = group(at(drum(0.34, 0.06, m.slate), 0, 0.03, 0), at(drum(0.05, 0.62, m.metal, 20), 0, 0.34, 0));
  const head = at(group(box(0.78, 0.62, 0.5, m.coral, 0.12), face(0.56, 0.36, (c, W, H) => {
    c.fillStyle = CORAL; c.fillRect(0, 0, W, H);
    c.fillStyle = DARK; c.font = `600 ${H * 0.92}px ${MONO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AI', W / 2, H * 0.55);
  }, 0.2515, 320)), 0, 0.95, 0);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.32, 0.9, 40, 1, true).translate(0, -0.45, 0), new THREE.MeshBasicMaterial({ color: CORAL, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.set(0, 0.8, 0.2); beam.rotation.x = -1.0;
  g.add(head, beam);
  return { g, act(k, t) { head.position.y = 0.95 + Math.sin(t * 1.6) * 0.015; head.rotation.x = 0.16 * ease(k, 0, 0.2) * (1 - ease(k, 0.85, 1)); beam.material.opacity = 0.3 * ease(k, 0.05, 0.25) * (1 - ease(k, 0.75, 0.95)) * (0.85 + 0.15 * Math.sin(t * 14)); beam.visible = beam.material.opacity > 0.005; } };
}

function person(m) {
  const wear = mat('#74747f', 0.6), g = group(), body = at(group(), 0, 0, -0.1);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.34, 10, 32), wear); torso.scale.z = 0.72;
  const head = at(ball(0.225, m.cream), 0, 1.16, 0.02), hair = new THREE.Mesh(new THREE.SphereGeometry(0.243, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.48), m.dark);
  hair.position.set(0, 1.18, -0.02); hair.rotation.x = -0.35;
  const arm = at(group(), 0.29, 0.86, 0.04), limb = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.3, 8, 20).translate(0, -0.18, 0), wear), palm = at(ball(0.085, m.cream), 0, -0.42, 0);
  const sign = at(group(box(0.5, 0.5, 0.05, m.coral, 0.1), face(0.36, 0.36, (c, s) => { c.fillStyle = CORAL; c.fillRect(0, 0, s, s); c.strokeStyle = DARK; tick(c, s); }, 0.0265, 192)), 0, -0.68, 0.06);
  sign.rotation.z = -2.88;
  arm.add(limb, palm, sign);
  const rest = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.3, 8, 20).translate(0, -0.18, 0), wear);
  for (const x of [-0.075, 0.075]) head.add(at(ball(0.026, m.dark), x, 0.01, 0.212));
  at(rest, -0.3, 0.86, 0.02); rest.rotation.set(-0.5, 0, -0.16);
  body.add(at(torso, 0, 0.66, 0), head, hair, arm, rest);
  g.add(body, at(box(1.2, 0.07, 0.42, m.cream, 0.025), 0, 0.5, 0.2), at(box(0.94, 0.32, 0.04, m.slate, 0.01), 0, 0.31, 0.3), at(box(0.09, 0.47, 0.34, m.dark, 0.02), -0.5, 0.235, 0.2), at(box(0.09, 0.47, 0.34, m.dark, 0.02), 0.5, 0.235, 0.2));
  return { g, act(k, t) { const up = ease(k, 0.25, 0.5) * (1 - ease(k, 1.6, 2)); arm.rotation.set(-0.5 * (1 - up), 0, 0.16 + 2.72 * up); sign.visible = up > 0.03; sign.scale.setScalar(Math.max(up, 0.01)); head.rotation.x = 0.28 * ease(k, 0, 0.15) * (1 - up); hair.rotation.x = -0.35 + head.rotation.x; head.position.y = 1.16 + Math.sin(t * 1.5) * 0.006; } };
}

function crm(m) {
  const s = screen(m, 1.3, 1.1, 0.88, (c, W, H) => {
    c.fillStyle = GLASS; c.fillRect(0, 0, W, H);
    c.fillStyle = PAPER; c.font = `600 ${H * 0.11}px ${SANS}`; c.fillText('Contacts', W * 0.07, H * 0.15);
    for (let i = 1; i < 3; i++) { const y = H * (0.36 + i * 0.25); c.fillStyle = '#5a5a64'; c.beginPath(); c.arc(W * 0.14, y, H * 0.065, 0, 7); c.fill(); c.fillRect(W * 0.26, y - H * 0.045, W * 0.4, H * 0.035); c.fillRect(W * 0.26, y + H * 0.02, W * 0.26, H * 0.03); }
  });
  const row = at(group(box(1.12, 0.24, 0.05, m.coral, 0.04), at(ball(0.065, m.cream), -0.42, 0, 0.03), at(box(0.44, 0.04, 0.02, m.dark, 0.008), -0.05, 0.035, 0.026), at(box(0.28, 0.035, 0.02, m.dark, 0.008), -0.13, -0.04, 0.026)), 0, 0.13, 0.07);
  s.panel.add(row);
  return { g: s.g, act(k) { const p = pop(ease(k, 0.4, 0.8)); row.visible = k > 0.4; row.scale.setScalar(Math.max(p, 0.01)); } };
}

function book(m) {
  const g = group(at(box(0.6, 0.06, 0.4, m.slate, 0.02), 0, 0.03, 0), at(box(0.1, 0.5, 0.08, m.metal, 0.02), 0, 0.3, -0.06)), open = at(group(), 0, 0.84, 0);
  open.rotation.x = -0.42;
  const half = side => { const p = group(at(box(0.62, 0.84, 0.05, m.dark, 0.02), side * 0.31, 0, -0.03), at(box(0.57, 0.78, 0.07, m.cream, 0.012), side * 0.3, 0, 0.02)); p.rotation.y = -side * 0.2; return p; };
  const text = (side, draw) => { const p = group(at(decal(0.5, 0.7, draw), side * 0.3, 0, 0.0565)); p.rotation.y = -side * 0.2; return p; };
  const lines = (c, W, H, from) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.fillStyle = DARK; c.fillRect(W * 0.06, H * 0.05, W * 0.5, H * 0.05); bars(c, W, H, [0.18, 0.27, 0.36, 0.45, 0.54, 0.63, 0.72, 0.81].slice(from).map((y, i) => [y, i % 3 === 2 ? 0.55 : 0.86]), 0.06); };
  const leaf = group(at(box(0.55, 0.76, 0.008, m.cream, 0.003), 0.3, 0, 0)); leaf.position.z = 0.062;
  const mark = group(at(box(0.46, 0.2, 0.02, m.coral, 0.01), 0.3, 0.06, 0.066)); mark.rotation.y = -0.2;
  open.add(half(-1), half(1), text(-1, (c, W, H) => lines(c, W, H, 0)), text(1, (c, W, H) => lines(c, W, H, 0)), leaf, mark);
  g.add(open);
  return { g, act(k) { const turn = ease(k, 0.02, 0.5); leaf.visible = turn > 0.01 && turn < 0.99; leaf.rotation.y = -0.2 - (Math.PI - 0.4) * turn; mark.visible = k > 0.5; mark.scale.set(1, Math.max(pop(ease(k, 0.5, 0.75)), 0.01), 1); } };
}

function stamp(m) {
  const g = group(at(box(0.62, 0.1, 0.5, m.slate, 0.03), 0, 0.05, -0.1), at(box(0.22, 1.04, 0.2, m.dark, 0.05), 0, 0.56, -0.14), at(box(0.22, 0.16, REACH + 0.32, m.slate, 0.05), 0, 1.02, REACH / 2 - 0.08));
  const press = at(group(at(drum(0.045, 0.4, m.metal, 20), 0, 0.2, 0), at(drum(0.2, 0.09, m.coral), 0, 0, 0)), 0, 0.9, REACH);
  const plate = at(group(box(0.66, 0.6, 0.08, m.cream, 0.1), face(0.44, 0.44, (c, s) => { c.fillStyle = PAPER; c.fillRect(0, 0, s, s); c.strokeStyle = DARK; tick(c, s); }, 0.0415, 256)), 0, 1.4, 0);
  g.add(press, plate);
  return { g, act(k) { const d = ease(k, 0.2, 0.42) * (1 - ease(k, 0.55, 0.85)); press.position.y = 0.9 - 0.2 * d; plate.rotation.y = Math.sin(Math.PI * ease(k, 0.4, 0.9)) * 0.35; } };
}

function chat(m) {
  const g = group(at(drum(0.3, 0.06, m.slate), 0, 0.03, -0.05), at(drum(0.045, 0.5, m.metal, 20), 0, 0.28, -0.05));
  const bubble = at(group(extrude(rounded(1.24, 0.8, 0.14, -1), 0.1, m.cream), face(1.08, 0.64, (c, W, H) => {
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
    bars(c, W, H, [[0.1, 0.86], [0.26, 0.7], [0.42, 0.8]], 0.04, DARK);
    c.fillStyle = CORAL; c.beginPath(); c.roundRect(W * 0.04, H * 0.64, W * 0.1, H * 0.26, H * 0.06); c.fill();
    c.fillStyle = DARK; c.font = `600 ${H * 0.19}px ${MONO}`; c.textAlign = 'center'; c.fillText('1', W * 0.09, H * 0.835);
    c.textAlign = 'left'; c.font = `600 ${H * 0.16}px ${SANS}`; c.fillText('Handbook section', W * 0.18, H * 0.83);
  }, 0.0715)), 0, 1.0, 0);
  const waiting = at(group(extrude(rounded(0.8, 0.46, 0.12, -1), 0.08, m.slate), ...[-0.2, 0, 0.2].map(x => at(ball(0.045, m.cream), x, 0, 0.07))), 0, 0.92, 0);
  g.add(bubble, waiting);
  return { g, act(k, t) { const p = pop(ease(k, 0.35, 0.75)); bubble.visible = k > 0.35; waiting.visible = !bubble.visible; bubble.scale.setScalar(Math.max(p, 0.01)); bubble.position.y = 1 + Math.sin(t * 1.4) * 0.012; } };
}

function phone(m) {
  const g = group(at(box(0.5, 0.08, 0.42, m.slate, 0.03), 0, 0.04, 0)), set = at(group(box(0.72, 1.36, 0.08, m.dark, 0.09), face(0.62, 1.22, (c, W, H) => {
    c.fillStyle = '#26262c'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#4a4a54'; c.lineWidth = W * 0.05;
    for (const [a, b, d, e] of [[0, 0.3, 1, 0.18], [0.24, 0, 0.36, 1], [0, 0.66, 1, 0.52], [0.74, 0, 0.82, 1]]) { c.beginPath(); c.moveTo(W * a, H * b); c.lineTo(W * d, H * e); c.stroke(); }
    c.strokeStyle = CORAL; c.lineWidth = W * 0.045; c.lineJoin = 'round'; c.beginPath(); c.moveTo(W * 0.33, H * 0.86); c.lineTo(W * 0.3, H * 0.605); c.lineTo(W * 0.77, H * 0.545); c.lineTo(W * 0.75, H * 0.32); c.stroke();
  }, 0.0415)), 0, 0.78, 0);
  set.rotation.x = -0.12;
  const pin = at(group(at(ball(0.1, m.coral), 0, 0.16, 0), at(new THREE.Mesh(new THREE.ConeGeometry(0.066, 0.16, 24).rotateX(Math.PI), m.coral), 0, 0.055, 0)), 0.155, 0.22, 0.09);
  set.add(pin); g.add(set);
  return { g, act(k, t) { pin.position.y = 0.22 + Math.abs(Math.sin(t * 2.6)) * 0.05; } };
}

function clock(m) {
  const g = group(at(box(0.62, 0.1, 0.42, m.slate, 0.03), 0, 0.05, 0), at(box(0.12, 0.3, 0.1, m.metal, 0.02), 0, 0.22, -0.02)), dial = at(group(), 0, 0.93, 0), rim = drum(0.58, 0.12, m.dark, 72);
  rim.rotation.x = Math.PI / 2;
  const plate = new THREE.Mesh(new THREE.CircleGeometry(0.53, 72), m.cream); plate.position.z = 0.062;
  const slot = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.5, 48, 1, Math.PI * 0.12, Math.PI * 0.38), m.coral); slot.position.z = 0.066;
  dial.add(rim, plate, slot);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, p = at(box(0.022, i % 3 ? 0.05 : 0.09, 0.008, m.dark, 0.003), Math.sin(a) * 0.46, Math.cos(a) * 0.46, 0.072); p.rotation.z = -a; dial.add(p); }
  const hand = (w, h, z) => { const p = group(at(box(w, h, 0.016, m.dark, 0.007), 0, h / 2 - 0.04, 0)); p.position.z = z; return p; };
  const hour = hand(0.045, 0.3, 0.086), minute = hand(0.032, 0.44, 0.106);
  dial.add(hour, minute, at(ball(0.035, m.dark), 0, 0, 0.1)); g.add(dial);
  return { g, act(k) { const a = ease(k, 0, 0.7); minute.rotation.z = -0.35 - a * (Math.PI * 2 + 0.5); hour.rotation.z = 1.9 - a * 0.52; } };
}

function bell(m) {
  const g = group(at(drum(0.42, 0.08, m.slate, 56), 0, 0.04, 0), at(drum(0.05, 0.4, m.metal, 20), 0, 0.26, 0)), swing = at(group(), 0, 1.42, 0);
  const shape = [[0, 0], [0.09, -0.005], [0.2, -0.07], [0.27, -0.2], [0.31, -0.46], [0.4, -0.62], [0.46, -0.68], [0.46, -0.73], [0.38, -0.73]].map(([x, y]) => new THREE.Vector2(x, y));
  const cup = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(shape).getPoints(48), 64), new THREE.MeshStandardMaterial({ color: CORAL, roughness: 0.36, side: THREE.DoubleSide }));
  swing.add(cup, at(ball(0.07, m.metal), 0, 0.03, 0), at(ball(0.1, m.dark), 0, -0.74, 0)); g.add(swing);
  return { g, act(k, t) { swing.rotation.z = Math.sin(t * 17) * 0.24 * ease(k, 0, 0.08) * (1 - ease(k, 0.55, 1)); } };
}

function trays(m) {
  const g = group();
  for (const y of [0.28, 0.78]) {
    g.add(at(box(1.14, 0.05, 0.72, m.slate, 0.02), 0, y, 0), at(box(0.05, 0.2, 0.72, m.slate, 0.02), -0.55, y + 0.08, 0), at(box(0.05, 0.2, 0.72, m.slate, 0.02), 0.55, y + 0.08, 0), at(box(1.14, 0.2, 0.05, m.slate, 0.02), 0, y + 0.08, -0.34));
    for (let i = 0; i < 3; i++) { const e = at(envelope(m, 0.82), (i - 1) * 0.05, y + 0.06 + i * 0.055, 0.04 - i * 0.03); e.rotation.set(-Math.PI / 2, 0, (i - 1) * 0.07); g.add(e); }
  }
  for (const x of [-0.52, 0.52]) g.add(at(box(0.05, 1.05, 0.05, m.metal, 0.015), x, 0.52, -0.33));
  return { g, act() {} };
}

function files(m) {
  const g = group(at(box(1.3, 0.1, 0.62, m.slate, 0.03), 0, 0.05, 0)), sheets = [-0.36, 0, 0.36].map((x, i) => { const f = at(sheetOf(m, 0.62, 0.84), x, 0.5 + 0.06 * (i % 2), -0.12 + i * 0.12); f.rotation.set(-0.12, -0.14, 0.03 * (i - 1)); g.add(f); return f; });
  return { g, act(k, t) { sheets.forEach((f, i) => { f.position.y = 0.52 + 0.05 * (i % 2) + Math.sin(t * 1.4 + i * 1.7) * 0.014; }); } };
}

function store(m) {
  const g = group(at(drum(0.6, 0.08, m.slate, 64), 0, 0.04, 0)), discs = [0.27, 0.63, 0.99].map(y => { const d = at(group(drum(0.5, 0.29, m.slate, 64), at(drum(0.508, 0.05, m.cream, 64), 0, 0.06, 0)), 0, y, 0); g.add(d); return d; });
  const glow = at(drum(0.512, 0.06, m.coral, 64), 0, 0.06, 0); discs[2].add(glow);
  return { g, act(k) { const lit = Math.min(2, Math.floor(ease(k, 0.05, 0.8) * 3)); discs[lit].add(glow); discs.forEach((d, i) => { d.position.y = 0.27 + i * 0.36 + (i === 2 ? 0.05 * Math.sin(Math.PI * ease(k, 0, 0.5)) : 0); }); } };
}

function sheet(m) {
  const cols = [0.05, 0.36, 0.68], s = screen(m, 1.3, 1.1, 0.88, (c, W, H) => {
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.fillStyle = '#c9c5bf'; c.fillRect(0, 0, W, H * 0.16);
    c.strokeStyle = '#bdb9b3'; c.lineWidth = W * 0.005;
    for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, H * (0.16 + i * 0.168)); c.lineTo(W, H * (0.16 + i * 0.168)); c.stroke(); }
    for (const x of cols.slice(1)) { c.beginPath(); c.moveTo(W * (x - 0.025), 0); c.lineTo(W * (x - 0.025), H); c.stroke(); }
    for (const [r, w] of [[0, [0.2, 0.24, 0.18]], [1, [0.24, 0.18, 0.22]], [2, [0.18, 0.26, 0.14]], [4, [0.22, 0.2, 0.2]]]) cols.forEach((x, i) => { c.fillStyle = GREY; c.fillRect(W * x, H * (0.225 + r * 0.168), W * w[i], H * 0.045); });
  });
  const row = at(group(box(1.24, 0.17, 0.04, m.coral, 0.02), ...cols.map((x, i) => at(box([0.26, 0.22, 0.2][i], 0.045, 0.016, m.dark, 0.006), -0.6 + x * 1.2 + 0.13, 0, 0.02))), 0, -0.245, 0.062);
  s.panel.add(row);
  return { g: s.g, act(k) { const p = pop(ease(k, 0.4, 0.8)); row.visible = k > 0.4; row.scale.set(Math.max(p, 0.01), 1, 1); } };
}

function board(m) {
  const s = screen(m, 1.44, 1.1, 0.88, (c, W, H) => {
    c.fillStyle = GLASS; c.fillRect(0, 0, W, H); c.fillStyle = '#3c3c45';
    for (const x of [0.05, 0.37, 0.69]) c.fillRect(W * x, H * 0.07, W * 0.27, H * 0.22);
    c.fillRect(W * 0.05, H * 0.93, W * 0.9, H * 0.012);
    c.fillStyle = PAPER; for (const x of [0.08, 0.4, 0.72]) c.fillRect(W * x, H * 0.12, W * 0.1, H * 0.06);
    c.fillStyle = GREY; for (const x of [0.08, 0.4, 0.72]) c.fillRect(W * x, H * 0.22, W * 0.18, H * 0.025);
  });
  const cols = [0.22, 0.36, 0.3, 0.46, 0.4, 0.54].map((h, i) => { const b = new THREE.Mesh(box(0.13, h, 0.09, m.cream, 0.015).geometry.translate(0, h / 2, 0), i === 5 ? m.coral : m.cream); s.panel.add(at(b, -0.52 + i * 0.21, -0.43, 0.09)); return b; });
  return { g: s.g, act(k) { cols.forEach((b, i) => { b.scale.y = 0.3 + 0.7 * pop(ease(k, 0.35 + i * 0.06, 0.7 + i * 0.06)); }); } };
}

function envelope(m, w = 0.62) {
  const h = w * 0.64, g = group(box(w, h, 0.05, m.cream, 0.02), face(w - 0.06, h - 0.05, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.strokeStyle = DARK; c.lineWidth = W * 0.022; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, H * 0.04); c.lineTo(W / 2, H * 0.58); c.lineTo(W, H * 0.04); c.stroke(); }, 0.0265, 256));
  return g;
}
function sheetOf(m, w = 0.46, h = 0.6) {
  return group(box(w, h, 0.04, m.cream, 0.025), face(w - 0.06, h - 0.06, (c, W, H) => {
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.fillStyle = CORAL; c.fillRect(0, 0, W, H * 0.24);
    c.fillStyle = DARK; c.font = `600 ${H * 0.18}px ${MONO}`; c.textAlign = 'center'; c.fillText('CSV', W / 2, H * 0.185);
    bars(c, W, H, [[0.38, 0.22], [0.52, 0.22], [0.66, 0.22], [0.8, 0.22]], 0.04); bars(c, W, H, [[0.38, 0.22], [0.52, 0.22], [0.66, 0.22], [0.8, 0.22]], 0.38); bars(c, W, H, [[0.38, 0.22], [0.52, 0.22], [0.66, 0.22], [0.8, 0.22]], 0.72);
  }, 0.0215, 256));
}

const ITEMS = {
  card: m => group(box(0.74, 0.46, 0.05, m.cream, 0.04), face(0.66, 0.38, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.fillStyle = CORAL; c.beginPath(); c.arc(W * 0.2, H * 0.36, H * 0.17, 0, 7); c.fill(); c.beginPath(); c.arc(W * 0.2, H * 0.92, H * 0.31, Math.PI, 0); c.fill(); bars(c, W, H, [[0.2, 0.42], [0.42, 0.3], [0.64, 0.46]], 0.46, DARK); }, 0.0265, 256)),
  ask: m => at(group(extrude(rounded(0.66, 0.46, 0.12, -1), 0.08, m.coral), face(0.36, 0.38, (c, W, H) => { c.fillStyle = CORAL; c.fillRect(0, 0, W, H); c.fillStyle = DARK; c.font = `800 ${H * 0.98}px ${SANS}`; c.textAlign = 'center'; c.fillText('?', W / 2, H * 0.86); }, 0.0615, 192)), 0, 0.1, 0),
  van: m => {
    const g = group(at(box(0.62, 0.36, 0.34, m.cream, 0.05), -0.1, 0.05, 0), at(box(0.3, 0.24, 0.33, m.cream, 0.06), 0.28, -0.01, 0), at(box(0.13, 0.13, 0.342, m.dark, 0.02), 0.31, 0.04, 0), at(box(0.62, 0.055, 0.344, m.coral, 0.01), -0.1, -0.03, 0), at(box(0.16, 0.12, 0.343, m.dark, 0.015), -0.02, 0.12, 0), at(box(0.16, 0.12, 0.343, m.dark, 0.015), -0.26, 0.12, 0));
    for (const x of [-0.24, 0.24]) { const w = at(drum(0.085, 0.37, m.dark, 32), x, -0.14, 0); w.rotation.x = Math.PI / 2; g.add(w); }
    return g;
  },
  mail: m => envelope(m, 0.72),
  file: m => sheetOf(m, 0.46, 0.58),
  link: m => group(box(0.74, 0.46, 0.05, m.cream, 0.04), face(0.66, 0.38, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); c.strokeStyle = DARK; c.lineWidth = H * 0.05; c.beginPath(); c.roundRect(W * 0.05, H * 0.12, W * 0.9, H * 0.3, H * 0.15); c.stroke(); c.fillStyle = CORAL; c.beginPath(); c.arc(W * 0.14, H * 0.27, H * 0.065, 0, 7); c.fill(); bars(c, W, H, [[0.245, 0.56]], 0.24, DARK); bars(c, W, H, [[0.58, 0.8], [0.74, 0.55]], 0.08); }, 0.0265, 256))
};
const STOPS = { form, ai, person, crm, book, stamp, chat, phone, clock, bell, trays, files, store, sheet, board };

export async function createLineScene(container, { onFocus = () => {}, onHand = () => {}, onStep = () => {}, onLost } = {}) {
  await fonts();
  const target = new THREE.Vector3(0, 0.82, 0.1);
  let pan = 0, clock = 0, run = 0, front = 0, step = 0;

  const stage = mountScene(container, { fov: 26, target, onLost, light: 5.2, sun: [2.4, 6.5, 5], zoom: [6, 8.6],
    look(camera, px, py) {
      const close = camera.aspect < 1.6, d = Math.max((close ? 2 : 3.95) / (Math.tan(camera.fov * Math.PI / 360) * camera.aspect), 6);
      target.x = close ? THREE.MathUtils.clamp(pan, -1.9, 1.9) : 0;
      camera.position.set(target.x + px * 1.1, target.y + d * (0.27 - py * 0.05), target.z + d * 0.963); camera.lookAt(target);
    },
    tick(dt) {
      clock += dt; run += dt;
      if (run > END) show((front + 1) % LINES.length);
      pose(dt);
    } });
  const { scene } = stage, m = make();
  scene.add(at(plinth(7.5, 2.5, m), 0, 0, 0.02));
  for (const z of [RAIL - 0.13, RAIL + 0.13]) scene.add(at(box(6.9, 0.045, 0.05, m.slate, 0.015), 0, 0.022, z));
  for (let i = 0; i < 23; i++) scene.add(at(box(0.09, 0.016, 0.42, m.dark, 0.006), -3.3 + i * 0.3, 0.008, RAIL));
  const trail = new THREE.Mesh(box(1, 0.02, 0.07, m.coral, 0.008).geometry.translate(0.5, 0, 0), m.coral);
  scene.add(at(trail, X[0], 0.02, RAIL));

  const stops = Object.fromEntries(Object.entries(STOPS).map(([name, build]) => { const s = build(m); s.g.position.z = BACK; s.size = 0; s.x = null; scene.add(s.g); shade(s.g); return [name, s]; }));
  const cart = group(at(box(0.84, 0.07, 0.4, m.slate, 0.03), 0, 0.15, 0)), badge = at(group(drum(0.13, 0.05, m.coral, 40)), 0.34, 0.62, 0.1);
  for (const x of [-0.27, 0.27]) { const w = at(drum(0.07, 0.34, m.metal, 28), x, 0.075, 0); w.rotation.x = Math.PI / 2; cart.add(w); }
  badge.children[0].rotation.x = Math.PI / 2;
  badge.add(at(decal(0.15, 0.15, (c, s) => { c.fillStyle = CORAL; c.fillRect(0, 0, s, s); c.strokeStyle = DARK; tick(c, s); }, 128), 0, 0, 0.0265));
  const items = Object.fromEntries(Object.entries(ITEMS).map(([name, build]) => { const g = group(build(m)); g.visible = false; cart.add(g); shade(g); return [name, g]; }));
  cart.add(badge); cart.position.z = RAIL; shade(cart); scene.add(cart);

  function pose(dt) {
    const line = LINES[front], t = Math.max(run - START, 0), leg = Math.min(Math.floor(t / (DWELL + MOVE)), 3), into = t - leg * (DWELL + MOVE);
    const go = leg < 3 ? ease(into, DWELL, DWELL + MOVE) : 0, x = X[leg] + go * GAP, near = go > 0.5 ? leg + 1 : leg;
    for (const [name, s] of Object.entries(stops)) {
      const slot = line.stops.indexOf(name), want = slot >= 0 && run > 0.08 * slot ? 1 : 0;
      if (want && s.size < 0.02) s.x = X[slot];
      if (dt === null) { s.size = slot >= 0 ? 1 : 0; s.x = X[slot] ?? 0; } else {
        s.size = THREE.MathUtils.clamp(s.size + (want ? dt * 2.6 : -dt * 4.5), 0, 1);
        if (want) s.x += (X[slot] - s.x) * (1 - Math.exp(-6 * dt));
      }
      s.g.visible = s.size > 0.001;
      if (!s.g.visible) continue;
      s.g.position.x = s.x;
      s.g.scale.setScalar(BIG * Math.max(want ? pop(s.size) : s.size, 0.001));
      s.g.rotation.y = -s.x * 0.05 + (1 - s.size) * 0.7;
      s.act(slot < 0 || leg < slot ? 0 : (t - slot * (DWELL + MOVE)) / DWELL, clock);
    }
    const last = leg === 3 ? ease(into, 0.1, 0.55) : 0, enter = ease(run, START - 0.45, START);
    cart.position.x = x;
    pan += (x - pan) * (dt === null ? 1 : 1 - Math.exp(-4 * dt));
    cart.scale.setScalar(Math.max(enter * (1 - (leg === 3 ? ease(into, 0.5, 0.8) : 0)), 0.001));
    const lean = (go > 0 && go < 1) ? Math.sin(go * Math.PI) * -0.07 : 0;
    for (const [name, g] of Object.entries(items)) {
      g.visible = name === line.item && last < 1;
      if (!g.visible) continue;
      const tall = name === 'file' ? 0.49 : name === 'van' ? 0.41 : 0.43;
      g.position.set(0, tall + last * 0.75 + Math.sin(last * Math.PI) * 0.35, 0.02 - last * 1.1);
      g.scale.setScalar(Math.max(1 - last * 0.8, 0.01));
      g.rotation.set(name === 'van' ? 0 : -0.16, name === 'van' ? 0.22 : 0, lean);
    }
    const stamped = line.stops.indexOf('stamp') >= 0 ? line.stops.indexOf('stamp') : line.stops.indexOf('person'), k = (t - stamped * (DWELL + MOVE)) / DWELL;
    badge.visible = stamped < 3 && stamped > 0 && k > 0.45 && last === 0;
    badge.scale.setScalar(Math.max(pop(ease(k, 0.45, 0.65)), 0.01)); badge.position.y = line.item === 'file' ? 0.78 : 0.66; badge.position.z = 0.09;
    trail.scale.x = Math.max(x - X[0], 0.001); trail.visible = x - X[0] > 0.01;
    if (near !== step) onStep(step = near);
  }
  function show(i, byHand) {
    if (byHand) { stage.pause(false); onHand(true); if (i === front) return; }
    run = 0; front = i; onFocus(i);
    if (step) onStep(step = 0);
  }
  pose(null);
  stage.start();
  return {
    show: i => show(i, true),
    auto(on) { stage.pause(!on); },
    dispose: stage.dispose,
    debug: { ...stage.debug, length: LINES.length, set(i, t = 0) { front = i; run = START + t; clock = t; pose(null); stage.debug.rest(); } }
  };
}
