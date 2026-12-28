import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const CORAL = '#ff8a66', CREAM = '#f2f0ed', INK = '#161619', MONO = '"JetBrains Mono", monospace', SANS = '"Schibsted Grotesk", sans-serif';

export const mat = (color, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
export const make = () => ({ coral: mat(CORAL, 0.42), cream: mat('#e9e5df', 0.5), slate: mat('#3c3c45', 0.42, 0.25), dark: mat('#2a2a31', 0.42, 0.15), metal: mat('#b9b6b2', 0.25, 1) });
export const box = (w, h, d, m, r = 0.03) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m);
export const drum = (r, h, m, sides = 40) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, sides), m);
export const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), m);
export const at = (o, x, y, z = 0) => { o.position.set(x, y, z); return o; };
export const tube = (points, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), 32, r, 10), m);
export const group = (...parts) => { const g = new THREE.Group(); if (parts.length) g.add(...parts); return g; };

export function decal(w, h, draw, px = 512) {
  const c = document.createElement('canvas');
  c.width = px; c.height = Math.round(px * h / w);
  const g = c.getContext('2d');
  draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  mesh.userData.redraw = again => { again(g, c.width, c.height); t.needsUpdate = true; };
  return mesh;
}
export const picture = (w, h, img) => decal(w, h, (g, W, H) => { g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, W, H); g.drawImage(img, 5, 5, W - 10, H - 10); }, 640);

export function rounded(w, h, r, tail) {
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
export const extrude = (shape, depth, m, bevel = 0.02) => {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 16 });
  geo.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geo, m);
};

export const image = url => new THREE.ImageLoader().loadAsync(url);
export const fonts = () => Promise.all([`600 40px ${SANS}`, `600 40px ${MONO}`].map(f => document.fonts?.load(f)));
export const shade = root => root.traverse(x => { if (x.isMesh && !x.material.transparent && !x.material.isMeshBasicMaterial) x.castShadow = x.receiveShadow = true; });
export const ease = (t, a, b) => THREE.MathUtils.smoothstep(t, a, b);
export const pop = t => { const x = Math.min(Math.max(t, 0), 1) - 1; return 1 + 2.4 * x ** 3 + 1.4 * x ** 2; };

export function plinth(w, d, m) {
  const g = group(at(box(w, 0.16, d, mat('#1d1d21', 0.6, 0.1), 0.05), 0, -0.08, 0), at(box(w - 0.12, 0.022, 0.02, m.coral, 0.008), 0, -0.08, d / 2 + 0.004));
  g.traverse(x => { x.receiveShadow = true; });
  return g;
}

export function mountScene(container, { fov = 30, near = 0.3, target, look, tick, light = 3.6, sun = [3.2, 6, 4.5], zoom = [5, 12], onLost = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(2);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.55;
  room.dispose(); pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(fov, 1, near, 40);
  const key = new THREE.DirectionalLight('#ffe9dd', 2.6);
  key.position.set(...sun); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = 0.02; key.shadow.bias = -0.0004; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -light, right: light, top: 3.6, bottom: -3.6, near: 1, far: 14 });
  const back = new THREE.DirectionalLight('#ffb59c', 1.1); back.position.set(-4, 3, -5);
  scene.add(key, back);

  const canvas = renderer.domElement;
  container.appendChild(canvas);
  let last = 0, mx = 0, my = 0, px = 0, py = 0, running = true, paused = false;
  const aim = () => look(camera, px, py);
  const size = () => { const r = container.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); aim(); };
  const loop = now => {
    const dt = Math.min((now - (last || now)) / 1000, 0.1);
    last = now;
    px += (mx - px) * (1 - Math.exp(-3 * dt)); py += (my - py) * (1 - Math.exp(-3 * dt));
    tick(paused ? 0 : dt, px, py); aim(); renderer.render(scene, camera);
  };
  const onPointer = e => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  canvas.addEventListener('webglcontextlost', onLost);
  addEventListener('pointermove', onPointer);
  addEventListener('resize', size);
  const io = new IntersectionObserver(seen => { last = 0; renderer.setAnimationLoop(running && seen.at(-1).isIntersecting ? loop : null); });

  const ray = new THREE.Raycaster(), spot = new THREE.Vector2();
  const hit = (e, roots) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(spot.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
    let o = ray.intersectObjects(roots)[0]?.object;
    while (o && o.userData.index === undefined) o = o.parent;
    return o?.userData.index;
  };
  const stop = () => { running = false; io.disconnect(); renderer.setAnimationLoop(null); };
  return {
    renderer, scene, camera, canvas, hit,
    start() { size(); renderer.render(scene, camera); io.observe(container); },
    pause(on) { paused = on; },
    dispose() {
      stop();
      canvas.removeEventListener('webglcontextlost', onLost);
      removeEventListener('resize', size);
      removeEventListener('pointermove', onPointer);
      scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
      scene.environment.dispose(); key.dispose(); renderer.dispose();
      canvas.remove();
    },
    debug: { renderer, scene, camera, stop, controls: { target, minDistance: zoom[0], maxDistance: zoom[1], autoRotateSpeed: 2, update() { camera.lookAt(target); } },
      frame() { renderer.render(scene, camera); return canvas.toDataURL(); }, rest() { px = py = 0; aim(); } }
  };
}
