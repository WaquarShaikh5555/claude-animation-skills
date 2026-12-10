import * as THREE from 'three';
import { cam, place, easeInOut, easeOut, range, lerp, smooth } from './anim.js';

export const DURATION = 28.4;

// Caption cues are manually aligned to the supplied 28.4 s voiceover.
export const CAPTIONS = [
  [0.0, 'Your birthday'], [1.0, 'before sunrise?'],
  [4.0, 'One spin: 243 days'], [7.9, 'Its year: 225'],
  [11.9, 'Not the same day'], [15.7, 'Solar day: 117'],
  [19.8, 'Sunrise in the west'], [23.0, 'Venus spins backward'],
  [26.0, 'Three kinds of day', 28.35],
];
export const FADES = [];

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function makeStars(scene, seed = 7) {
  let x = seed;
  const rand = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
  const positions = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) {
    const r = 8 + rand() * 18, theta = rand() * Math.PI * 2, u = rand() * 2 - 1;
    const a = Math.sqrt(1 - u * u);
    positions[i * 3] = r * a * Math.cos(theta);
    positions[i * 3 + 1] = r * u;
    positions[i * 3 + 2] = r * a * Math.sin(theta);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0xbac8ff, size: 0.025, transparent: true, opacity: 0.72, sizeAttenuation: true });
  const stars = new THREE.Points(geo, mat); stars.frustumCulled = false; scene.add(stars);
}

function space(makeStage, seed) {
  const scene = makeStage({ sun: 0.55, sunDir: [-4, 5, 3], shadowSize: 5 });
  scene.userData.sky.visible = false;
  const ground = scene.children.find(o => o.isMesh && o.material?.isShadowMaterial);
  if (ground) ground.visible = false;
  scene.background = new THREE.Color(0x080a18);
  makeStars(scene, seed);
  const fill = new THREE.HemisphereLight(0xa1b8ff, 0x28152b, 0.42); scene.add(fill);
  return scene;
}

function makeVenus(radius = 0.9) {
  const canvas = document.createElement('canvas'); canvas.width = 768; canvas.height = 384;
  const ctx = canvas.getContext('2d');
  const base = ctx.createLinearGradient(0, 0, 0, 384);
  base.addColorStop(0, '#b7593d'); base.addColorStop(0.45, '#e68b52'); base.addColorStop(1, '#9e493d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 768, 384);
  // Procedural cloud streaks: stylized surface detail, not a photograph.
  for (let i = 0; i < 90; i++) {
    const y = (i * 43) % 384, x = (i * 97) % 768, w = 60 + (i * 37) % 220;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + w * 0.25, y - 18, x + w * 0.65, y + 15, x + w, y - 4);
    ctx.strokeStyle = i % 3 ? 'rgba(255,205,145,.13)' : 'rgba(95,40,48,.16)'; ctx.lineWidth = 2 + (i % 4); ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 40), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.82, metalness: 0.02, emissive: 0x3b1009, emissiveIntensity: 0.2 }));
  group.add(sphere);
  const air = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.075, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffa260, transparent: true, opacity: 0.14, side: THREE.BackSide, depthWrite: false }));
  group.add(air);
  return { group, sphere };
}

function makeSun(scene, radius = 0.32) {
  const sun = new THREE.Mesh(new THREE.SphereGeometry(radius, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffd77b }));
  scene.add(sun);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.5, 32, 20), new THREE.MeshBasicMaterial({ color: 0xffa640, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false }));
  sun.add(halo);
  const light = new THREE.PointLight(0xffb75e, 3.5, 16); light.position.copy(sun.position); scene.add(light);
  return sun;
}

function orbit(scene, rx, rz, color = 0x827da8) {
  const pts = [];
  for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(V(Math.cos(a) * rx, 0, Math.sin(a) * rz)); }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.68 })); scene.add(line); return line;
}

function shotHook({ makeStage }) {
  const scene = space(makeStage, 1), v = makeVenus(1.02); scene.add(v.group);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshStandardMaterial({ color: 0x4a9fe8, roughness: 0.55, emissive: 0x06172e }));
  scene.add(earth);
  const c = cam(38);
  return { scene, camera: c, update(t) {
    v.group.rotation.y = -t * 0.16;
    const a = t * 0.8; earth.position.set(Math.cos(a) * 1.75, 0.12, Math.sin(a) * 0.5);
    place(c, [0.05, 0.16 + 0.04 * Math.sin(t), 4.7 - easeOut(range(t, 0, 3.8)) * 0.48], [0, 0, 0]);
    return { dof: { focus: 4, aperture: 0.001, maxblur: 0.006 }, bloom: 0.45 };
  } };
}

function shotSpin({ makeStage }) {
  const scene = space(makeStage, 3), v = makeVenus(1.0); scene.add(v.group);
  const axis = new THREE.ArrowHelper(V(0.16, 1, 0).normalize(), V(0, -1.55, 0), 3.1, 0xffd188, 0.22, 0.12); scene.add(axis);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xffc276, transparent: true, opacity: 0.65 })); ring.rotation.x = Math.PI / 2.3; scene.add(ring);
  const c = cam(36);
  return { scene, camera: c, update(t) {
    v.group.rotation.y = -0.35 - t * 0.22; axis.rotation.y = -t * 0.15;
    place(c, [0.12, 0.16, 4.55], [0, 0, 0]);
    return { dof: { focus: 4, aperture: 0.0015, maxblur: 0.005 }, bloom: 0.4 };
  } };
}

function shotYear({ makeStage }) {
  const scene = space(makeStage, 5), sun = makeSun(scene, 0.37); sun.position.set(0, 0, 0);
  orbit(scene, 1.9, 1.05, 0xffc47e);
  const v = makeVenus(0.31); scene.add(v.group);
  const c = cam(42);
  return { scene, camera: c, update(t) {
    const a = -t * 1.25 - 0.2; v.group.position.set(1.9 * Math.cos(a), 0, 1.05 * Math.sin(a)); v.group.rotation.y = -t * 0.12;
    place(c, [0, 2.4, 4.8], [0, 0, 0]);
    return { dof: { focus: 4.2, aperture: 0.001, maxblur: 0.005 }, bloom: 0.55 };
  } };
}

function shotDifference({ makeStage }) {
  const scene = space(makeStage, 7), v = makeVenus(0.84); scene.add(v.group);
  const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xa7a0d0, transparent: true, opacity: 0.8 })); orbitRing.rotation.x = Math.PI / 2; orbitRing.position.y = -0.05; scene.add(orbitRing);
  const sun = makeSun(scene, 0.22); sun.position.set(1.75, 0.1, 0);
  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffedc1 })); v.group.add(marker); marker.position.set(0, 0.83, 0);
  const c = cam(39);
  return { scene, camera: c, update(t) {
    v.group.rotation.y = -t * 0.25; orbitRing.rotation.z = t * 0.22; sun.position.set(1.75 * Math.cos(t * 0.18), 0.1, 1.75 * Math.sin(t * 0.18));
    place(c, [0.12, 0.05, 4.5], [0, 0, 0]);
    return { dof: { focus: 4, aperture: 0.0012, maxblur: 0.005 }, bloom: 0.45 };
  } };
}

function shotSolarDay({ makeStage }) {
  const scene = space(makeStage, 9), v = makeVenus(1.25); scene.add(v.group);
  const sun = makeSun(scene, 0.23); const arc = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.014, 8, 140, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffd28c, transparent: true, opacity: 0.72 })); arc.position.set(0, 0.2, 0); scene.add(arc);
  const c = cam(43);
  return { scene, camera: c, update(t) {
    v.group.rotation.y = -t * 0.10;
    const p = range(t, 0, 4.8), a = Math.PI - Math.PI * easeInOut(p);
    sun.position.set(Math.cos(a) * 2.1, 0.3 + Math.sin(a) * 0.4, 0.1);
    place(c, [0.08, 0.38, 5.0], [0, 0.1, 0]);
    return { dof: { focus: 4.8, aperture: 0.001, maxblur: 0.006 }, bloom: 0.55 };
  } };
}

function shotWest({ makeStage }) {
  const scene = space(makeStage, 11), v = makeVenus(1.28); scene.add(v.group);
  const sun = makeSun(scene, 0.28); sun.position.set(-2.4, 0.55, 0.2);
  const arrowPts = [V(1.65, -1.7, 0), V(0.8, -1.7, 0), V(-0.2, -1.7, 0), V(-1.1, -1.7, 0)];
  const curve = new THREE.CatmullRomCurve3(arrowPts); const arrowLine = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.018, 8, false), new THREE.MeshBasicMaterial({ color: 0xffd28c })); scene.add(arrowLine);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 16), new THREE.MeshBasicMaterial({ color: 0xffd28c })); head.rotation.z = Math.PI / 2; scene.add(head);
  const c = cam(42);
  return { scene, camera: c, update(t) {
    v.group.rotation.y = -t * 0.33; const p = easeInOut(range(t, 0, 3.4)); head.position.set(1.65 - 2.75 * p, -1.7, 0);
    place(c, [0, 0.18, 5.1], [0, 0, 0]);
    return { dof: { focus: 4.8, aperture: 0.001, maxblur: 0.006 }, bloom: 0.5 };
  } };
}

function shotPayoff({ makeStage }) {
  const scene = space(makeStage, 13), sun = makeSun(scene, 0.35); sun.position.set(0, 0.1, 0);
  orbit(scene, 1.72, 0.88, 0xffc47e);
  const v = makeVenus(0.42); scene.add(v.group);
  const c = cam(40);
  return { scene, camera: c, update(t) {
    const a = -t * 0.55 - 0.55; v.group.position.set(1.72 * Math.cos(a), 0, 0.88 * Math.sin(a)); v.group.rotation.y = -t * 0.18;
    const k = easeInOut(range(t, 0, 3)); place(c, [0, 1.3 - 0.35 * k, 4.8 - 0.45 * k], [0, 0, 0]);
    return { dof: { focus: 4.4, aperture: 0.001, maxblur: 0.005 }, bloom: 0.55 };
  } };
}

export const SHOTS = [
  { start: 0.0, end: 4.0, build: shotHook },
  { start: 4.0, end: 7.9, build: shotSpin },
  { start: 7.9, end: 11.9, build: shotYear },
  { start: 11.9, end: 15.7, build: shotDifference },
  { start: 15.7, end: 19.8, build: shotSolarDay },
  { start: 19.8, end: 23.0, build: shotWest },
  { start: 23.0, end: 28.4, build: shotPayoff },
];
