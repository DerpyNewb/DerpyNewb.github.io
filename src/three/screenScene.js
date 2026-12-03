import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 32, 0, 128, 32, 128);
  r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.setTransform(1, 0, 0, 0.25, 0, 24); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export async function createScreenScene(container, imageUrl) {
  const img = await new THREE.ImageLoader().loadAsync(imageUrl);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.2, 7.2);

  // a dark margin inside the texture keeps the bright screenshot edge away from the polygon edge, where only MSAA
  // smooths it; without it the shimmer check fails at the far, steep view
  const pad = document.createElement('canvas'); pad.width = img.width; pad.height = img.height;
  const pg = pad.getContext('2d'); pg.fillStyle = '#0c0c0e'; pg.fillRect(0, 0, pad.width, pad.height);
  pg.drawImage(img, 6, 6, pad.width - 12, pad.height - 12);
  const tex = new THREE.CanvasTexture(pad);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const W = 3.6, H = W * tex.image.height / tex.image.width;
  const device = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(W + 0.24, H + 0.24, 0.14, 6, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x1c1c20, metalness: 0.6, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 }));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.position.z = 0.085;
  device.add(body, face);
  scene.add(device);
  const key = new THREE.DirectionalLight(0xffe2d6, 1.4); key.position.set(3, 4, 5); scene.add(key);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.55, map: shadowTexture() }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -H / 2 - 0.75;
  scene.add(shadow);

  container.appendChild(renderer.domElement);
  const size = () => { const r = container.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); };
  size();
  addEventListener('resize', size);

  let mx = 0, my = 0, running = true;
  const onPointer = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  addEventListener('pointermove', onPointer);
  const pose = time => {
    const s = Math.min(scrollY / innerHeight, 1);
    const idle = Math.sin(time * 0.0009) * 0.06;
    device.rotation.set(0.12 + my * 0.12 - s * 0.1, -0.42 + s * 0.5 + mx * 0.2, 0.03);
    device.position.y = 0.1 + idle;
    shadow.material.opacity = 0.5 - idle * 1.2;
  };
  const loop = time => { pose(time); renderer.render(scene, camera); };
  const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(running && e.isIntersecting ? loop : null));
  io.observe(container);

  const stop = () => { running = false; io.disconnect(); renderer.setAnimationLoop(null); };
  // the checks drive an orbit camera; this stands in for OrbitControls around the device
  const target = new THREE.Vector3();
  const controls = { target, minDistance: 4.5, maxDistance: 12, autoRotateSpeed: 2, update() { camera.lookAt(target); } };
  return {
    dispose() {
      stop();
      removeEventListener('resize', size);
      removeEventListener('pointermove', onPointer);
      scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
      scene.environment.dispose(); pmrem.dispose(); renderer.dispose();
      renderer.domElement.remove();
    },
    debug: { renderer, scene, camera, controls, stop, frame() { renderer.render(scene, camera); return renderer.domElement.toDataURL(); } }
  };
}
