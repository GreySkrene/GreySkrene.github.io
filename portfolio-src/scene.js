import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';


export function createScene(host, theme, { moving = true } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    host.dataset.render = 'fallback';
    return { setMotion() {}, dispose() {} };
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = theme === 'forma' ? 1.35 : 1.1;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);
  host.dataset.render = 'webgl';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
  camera.position.set(0, 0, 8.8);
  const group = new THREE.Group();
  scene.add(group);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = new RoomEnvironment();
  const env = pmrem.fromScene(environment, .04);
  scene.environment = env.texture;
  environment.dispose();
  pmrem.dispose();

  const lights = [[0xffe5c6, 5, -4, 5, 4], [0xb4cbff, 4, 4, -1, 3], [0xffffff, 3, 0, 5, -3]];
  lights.forEach(([color, intensity, x, y, z]) => {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  });
  scene.add(new THREE.AmbientLight(0xffffff, .3));

  const animated = [];
  const physical = (color, opts = {}) => new THREE.MeshPhysicalMaterial({ color, metalness: .85, roughness: .24, ...opts });
  const addMesh = (geometry, material, target = group) => { const mesh = new THREE.Mesh(geometry, material); target.add(mesh); return mesh; };


  {
    const sculpture = new THREE.Group();
    group.add(sculpture);
    const ribbon = addMesh(new THREE.TorusKnotGeometry(1.3, .43, 240, 32, 2, 3), physical(0xcbb9ec, { metalness: 1, roughness: .16, clearcoat: 1, clearcoatRoughness: .08 }), sculpture);
    const frame = addMesh(new THREE.TorusGeometry(2.12, .012, 8, 160), physical(0x8f79b9), sculpture);
    frame.rotation.x = 1.1;
    frame.rotation.y = .6;
    const bead = addMesh(new THREE.SphereGeometry(.29, 32, 32), physical(0x6860cb, { roughness: .09 }), sculpture);
    bead.position.set(1.65, 1.22, .3);
    sculpture.rotation.set(.32, -.15, -.3);
    animated.push(t => { ribbon.rotation.y = t * .085; ribbon.rotation.z = -.2 + Math.sin(t * .15) * .12; bead.position.y = 1.22 + Math.sin(t * .5) * .12; });
  }

  let active = true, disposed = false, frame = 0, last = 0, elapsed = 0, motion = moving;
  let targetX = 0, targetY = 0, offset = 0;
  const initial = { x: group.rotation.x, y: group.rotation.y, z: group.rotation.z };
  const render = now => {
    frame = 0;
    if (disposed || !active || document.hidden) return;
    const dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;
    if (motion) elapsed += dt;
    animated.forEach(fn => fn(elapsed));
    group.rotation.x += (initial.x + targetY * .1 - group.rotation.x) * .035;
    group.rotation.y += (initial.y + targetX * .19 + offset - group.rotation.y) * .035;
    renderer.render(scene, camera);
    if (motion) frame = requestAnimationFrame(render);
  };
  const schedule = () => { if (!frame && active && !document.hidden && !disposed) frame = requestAnimationFrame(render); };
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the entire sculpture visible on narrow canvases.
    camera.zoom = camera.aspect < .9 ? camera.aspect / .9 : 1;
    camera.updateProjectionMatrix(); schedule();
  };
  const pointer = e => {
    if (!motion || e.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - .5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - .5) * 2;
  };
  const shift = () => { offset += Math.PI / 5; if (!motion) { group.rotation.y = initial.y + offset; schedule(); } };
  const visibility = () => { last = 0; schedule(); };
  const contextLost = e => { e.preventDefault(); host.dataset.render = 'fallback'; cancelAnimationFrame(frame); frame = 0; active = false; };
  const ro = new ResizeObserver(resize); ro.observe(host);
  const io = new IntersectionObserver(entries => { active = entries[0].isIntersecting; if (!active) { cancelAnimationFrame(frame); frame = 0; } else { last = 0; schedule(); } }, { rootMargin: '100px' });
  io.observe(host);
  host.addEventListener('pointermove', pointer);
  host.addEventListener('minerva:perspective', shift);
  document.addEventListener('visibilitychange', visibility);
  renderer.domElement.addEventListener('webglcontextlost', contextLost);
  resize();

  return {
    setMotion(value) { motion = value; if (!motion) { cancelAnimationFrame(frame); frame = 0; targetX = 0; targetY = 0; } last = 0; schedule(); },
    dispose() {
      disposed = true; cancelAnimationFrame(frame); ro.disconnect(); io.disconnect();
      host.removeEventListener('pointermove', pointer); host.removeEventListener('minerva:perspective', shift);
      document.removeEventListener('visibilitychange', visibility);
      const materials = new Set(), geometries = new Set();
      scene.traverse(obj => { if (obj.geometry) geometries.add(obj.geometry); if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => materials.add(m)); });
      geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); env.dispose(); renderer.dispose();
    },
  };
}
