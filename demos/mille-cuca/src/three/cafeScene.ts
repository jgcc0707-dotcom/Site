/**
 * Cena 3D do topo: cookie recheado, xícara com latte art e grãos de café — tudo modelado em código
 * (sem arquivos 3D externos). Interação: segue o mouse, arraste para girar, reage à rolagem.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ImprovedNoise } from 'three/examples/jsm/math/ImprovedNoise.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Opts = { reducedMotion: boolean; onReady?: () => void };

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, srgb = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/* ---------------------------------------------------------------- cookie */
function makeCookie(rand: () => number) {
  const noise = new ImprovedNoise();
  const geo = new THREE.SphereGeometry(1, 160, 80);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const base = new THREE.Color('#A8682F');
  const light = new THREE.Color('#C4884A');
  const toast = new THREE.Color('#7A4220');
  const dough = new THREE.Color('#D6A66A');
  const v = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const ang = Math.atan2(v.z, v.x);
    const r = Math.hypot(v.x, v.z);
    // contorno irregular + topo abaulado, base reta
    const rim = 1 + 0.05 * noise.noise(Math.cos(ang) * 1.6, Math.sin(ang) * 1.6, 3.1) + 0.025 * noise.noise(Math.cos(ang) * 5, Math.sin(ang) * 5, 7.7);
    let y = v.y > 0 ? v.y * 0.27 : v.y * 0.12;
    const bump = noise.noise(v.x * 2.6, v.y * 2.6, v.z * 2.6) * 0.05 + noise.noise(v.x * 7, v.y * 7, v.z * 7) * 0.015;
    // rachaduras no topo
    const cr = Math.abs(noise.noise(v.x * 3.4 + 10, 0.5, v.z * 3.4 + 10));
    const crack = v.y > 0.25 && cr < 0.05 ? (0.05 - cr) * 0.9 : 0;
    y += v.y > 0 ? bump - crack : bump * 0.3;
    pos.setXYZ(i, v.x * rim * (1 + bump * 0.4), y, v.z * rim * (1 + bump * 0.4));
    // cor: centro mais claro, bordas tostadas, massa clara nas rachaduras
    const edge = THREE.MathUtils.smoothstep(r, 0.55, 1);
    c.copy(light).lerp(base, 0.4 + edge * 0.6).lerp(toast, Math.max(0, edge - 0.35) * 0.9 + Math.max(0, noise.noise(v.x * 4, 1, v.z * 4)) * 0.35);
    if (v.y < 0) c.lerp(toast, 0.35);
    if (crack > 0) c.lerp(dough, Math.min(0.55, crack * 14));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const grain = canvasTex(
    512,
    (g, s) => {
      g.fillStyle = '#808080';
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 9000; i++) {
        const k = Math.floor(rand() * 255);
        g.fillStyle = `rgb(${k},${k},${k})`;
        const w = 1 + rand() * 3;
        g.fillRect(rand() * s, rand() * s, w, w);
      }
    },
    false,
  );
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.repeat.set(3, 3);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, bumpMap: grain, bumpScale: 2.2 });
  const body = new THREE.Mesh(geo, mat);

  // pedaços de chocolate apoiados na superfície
  const group = new THREE.Group();
  group.add(body);
  const ray = new THREE.Raycaster();
  const chunkNoise = new ImprovedNoise();
  const choc = new THREE.MeshStandardMaterial({ color: '#33190E', roughness: 0.3, metalness: 0 });
  const milk = new THREE.MeshStandardMaterial({ color: '#5E3620', roughness: 0.42 });
  const white = new THREE.MeshStandardMaterial({ color: '#EADBC0', roughness: 0.45 });
  for (let i = 0; i < 17; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * 0.82;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    ray.set(new THREE.Vector3(x, 2, z), new THREE.Vector3(0, -1, 0));
    const hit = ray.intersectObject(body)[0];
    if (!hit) continue;
    // pedaço "derretido": esfera deformada por ruído, bem achatada e afundada na massa
    const g = mergeVertices(new THREE.IcosahedronGeometry(0.1 + rand() * 0.05, 4));
    const p = g.attributes.position as THREE.BufferAttribute;
    const off = rand() * 50;
    for (let k = 0; k < p.count; k++) {
      const f = 1 + 0.28 * chunkNoise.noise(p.getX(k) * 14 + off, p.getY(k) * 14, p.getZ(k) * 14);
      p.setXYZ(k, p.getX(k) * f, p.getY(k) * f, p.getZ(k) * f);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, i === 5 || i === 12 ? white : i % 3 === 0 ? milk : choc);
    m.position.copy(hit.point).y -= 0.045;
    m.scale.set(1.15, 0.42 + rand() * 0.2, 1.2);
    m.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.6);
    group.add(m);
  }
  return group;
}

/* ---------------------------------------------------------------- xícara */
function makeCup() {
  const g = new THREE.Group();
  const ceramic = new THREE.MeshPhysicalMaterial({ color: '#F7F1E8', roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.15 });
  const green = new THREE.MeshPhysicalMaterial({ color: '#0D2618', roughness: 0.5, clearcoat: 0.25, envMapIntensity: 0.4 });
  const P = (pts: number[][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));
  const cup = new THREE.Mesh(
    new THREE.LatheGeometry(P([[0, 0], [0.34, 0], [0.4, 0.04], [0.5, 0.34], [0.56, 0.66], [0.585, 0.78], [0.6, 0.8], [0.565, 0.8], [0.54, 0.68], [0.47, 0.36], [0.38, 0.1], [0, 0.1]]), 96),
    ceramic,
  );
  g.add(cup);
  // faixa laranja da marca
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.535, 0.505, 0.09, 96, 1, true), new THREE.MeshPhysicalMaterial({ color: '#EE6F1C', roughness: 0.3, clearcoat: 0.7 }));
  band.position.y = 0.5;
  band.scale.setScalar(1.012);
  g.add(band);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 20, 48, Math.PI * 1.25), ceramic);
  handle.position.set(0.56, 0.44, 0);
  handle.rotation.z = -Math.PI * 0.62;
  g.add(handle);
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(P([[0, -0.04], [0.82, -0.04], [0.98, 0.04], [1.0, 0.07], [0.96, 0.075], [0.62, 0.02], [0.4, 0.015], [0, 0.015]]), 96), green);
  g.add(saucer);

  // café com latte art desenhada em canvas
  const art = canvasTex(512, (x, s) => {
    const c = s / 2;
    const grd = x.createRadialGradient(c, c, 10, c, c, c);
    grd.addColorStop(0, '#8C5A30');
    grd.addColorStop(0.7, '#6A3D1E');
    grd.addColorStop(1, '#3E200E');
    x.fillStyle = grd;
    x.fillRect(0, 0, s, s);
    x.filter = 'blur(6px)';
    x.fillStyle = '#F4E6CF';
    x.beginPath();
    x.moveTo(c, c + 150);
    x.bezierCurveTo(c - 210, c - 10, c - 120, c - 190, c, c - 80);
    x.bezierCurveTo(c + 120, c - 190, c + 210, c - 10, c, c + 150);
    x.fill();
    x.fillStyle = '#8C5A30';
    x.beginPath();
    x.ellipse(c, c - 30, 70, 40, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = '#F4E6CF';
    x.beginPath();
    x.ellipse(c, c - 25, 40, 22, 0, 0, Math.PI * 2);
    x.fill();
    x.fillRect(c - 3, c - 20, 6, 175);
  });
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.555, 64), new THREE.MeshStandardMaterial({ map: art, roughness: 0.35 }));
  coffee.rotation.x = -Math.PI / 2;
  coffee.rotation.z = Math.PI / 2;
  coffee.position.y = 0.72;
  g.add(coffee);
  return g;
}

function makeBean(mat: THREE.Material) {
  const geo = new THREE.SphereGeometry(0.1, 48, 24);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    let y = p.getY(i) * 0.68;
    if (y > 0) y -= 0.035 * Math.max(0, 1 - Math.abs(x) / 0.018); // sulco do grão
    p.setXYZ(i, x, y, p.getZ(i) * 1.38);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

function makeSteam() {
  const tex = canvasTex(64, (g, s) => {
    const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    r.addColorStop(0, 'rgba(255,255,255,0.55)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, s, s);
  });
  const parts: { s: THREE.Sprite; t: number; x: number }[] = [];
  const g = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    const p = { s, t: i / 26, x: (Math.random() - 0.5) * 0.3 };
    g.add(s);
    parts.push(p);
  }
  const update = (dt: number, time: number) => {
    for (const p of parts) {
      p.t = (p.t + dt * 0.22) % 1;
      const k = p.t;
      p.s.position.set(p.x + Math.sin(time * 1.3 + k * 6 + p.x * 9) * 0.12 * k, 0.8 + k * 1.4, Math.cos(time + p.x * 7) * 0.05);
      p.s.scale.setScalar(0.18 + k * 0.5);
      (p.s.material as THREE.SpriteMaterial).opacity = Math.sin(k * Math.PI) * 0.32;
    }
  };
  return { group: g, update };
}

/* ---------------------------------------------------------------- montagem */
export function mountCafeScene(host: HTMLElement, { reducedMotion, onReady }: Opts) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.6, 7.2);
  camera.lookAt(0, 0, 0);

  const key = new THREE.DirectionalLight('#FFE3C2', 2.6);
  key.position.set(3, 5, 4);
  const rim = new THREE.DirectionalLight('#EE6F1C', 4);
  rim.position.set(-4, 2.5, -3);
  const fill = new THREE.HemisphereLight('#FFF4E6', '#2A170D', 0.6);
  scene.add(key, rim, fill);

  const rand = rng(1907);
  const world = new THREE.Group();
  scene.add(world);

  const cookie = makeCookie(rand);
  const cookieHolder = new THREE.Group();
  cookieHolder.add(cookie);
  cookieHolder.position.set(-0.35, 0.25, 0.4);
  cookieHolder.rotation.set(0.78, 0, -0.2);
  cookieHolder.scale.setScalar(1.25);
  world.add(cookieHolder);

  const cup = makeCup();
  cup.position.set(0.95, -1.2, -1.2);
  cup.rotation.set(0.32, -0.5, 0.05);
  cup.scale.setScalar(1.05);
  const steam = makeSteam();
  cup.add(steam.group);
  world.add(cup);

  const beanMat = new THREE.MeshStandardMaterial({ color: '#3B2314', roughness: 0.32 });
  const beans = Array.from({ length: 11 }, (_, i) => {
    const b = makeBean(beanMat);
    const a = (i / 11) * Math.PI * 2;
    const r = 1.9 + rand() * 0.7;
    b.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.65 + 0.1, -0.6 + rand() * 1.4);
    b.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    b.scale.setScalar(0.9 + rand() * 0.9);
    world.add(b);
    return { b, phase: rand() * 6, spin: 0.2 + rand() * 0.5 };
  });

  /* ---- interação */
  const target = { x: 0, y: 0 };
  let spinVel = reducedMotion ? 0 : 0.18;
  let dragging = false;
  let lastX = 0;
  let scrollK = 0;
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (dragging) {
      spinVel += (e.clientX - lastX) * 0.004;
      lastX = e.clientX;
    }
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return; // no toque, deixa a página rolar
    dragging = true;
    lastX = e.clientX;
    renderer.domElement.style.cursor = 'grabbing';
  };
  const onUp = () => {
    dragging = false;
    renderer.domElement.style.cursor = 'grab';
  };
  const onScroll = () => {
    const r = host.getBoundingClientRect();
    scrollK = THREE.MathUtils.clamp(-r.top / Math.max(1, r.height), -1, 1.5);
  };
  addEventListener('pointermove', onMove, { passive: true });
  renderer.domElement.addEventListener('pointerdown', onDown);
  addEventListener('pointerup', onUp);
  addEventListener('scroll', onScroll, { passive: true });

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // em telas estreitas, afasta a câmera para caber tudo
    camera.position.z = camera.aspect < 0.9 ? 8.6 : camera.aspect < 1.1 ? 7.8 : 7.2;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(host);

  const clock = new THREE.Clock();
  let raf = 0;
  let spin = 0;
  let first = true;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) {
      clock.getDelta();
      return;
    }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const base = reducedMotion ? 0 : 0.18;
    spinVel += (base - spinVel) * Math.min(1, dt * 1.5);
    spin += spinVel * dt;
    cookie.rotation.y = spin;
    world.rotation.y += (target.x * 0.28 - world.rotation.y) * Math.min(1, dt * 3);
    world.rotation.x += (target.y * 0.12 + scrollK * 0.35 - world.rotation.x) * Math.min(1, dt * 3);
    world.position.y = scrollK * 0.8;
    if (!reducedMotion) {
      cookieHolder.position.y = 0.25 + Math.sin(t * 0.9) * 0.06;
      cup.position.y = -1.2 + Math.sin(t * 0.7 + 1) * 0.04;
      for (const { b, phase, spin: s } of beans) {
        b.rotation.x += s * dt;
        b.rotation.y += s * 0.7 * dt;
        b.position.y += Math.sin(t * 0.8 + phase) * 0.0015;
      }
      steam.update(dt, t);
    }
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onReady?.();
    }
  };
  if (reducedMotion) steam.update(0, 0.5);
  loop();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener('pointermove', onMove);
    removeEventListener('pointerup', onUp);
    removeEventListener('scroll', onScroll);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      mats.forEach((x) => {
        Object.values(x).forEach((v) => v instanceof THREE.Texture && v.dispose());
        x.dispose();
      });
    });
    scene.environment?.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
