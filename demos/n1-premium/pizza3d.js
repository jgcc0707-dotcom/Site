/* Pizza 3D em tempo real (three.js): fatias com relevo, borda assada, tábua de madeira,
   luz de forno, vapor, queijo que estica ao servir uma fatia. */
{
const sec = document.getElementById('pizza3d');
const cv = document.getElementById('p3dCanvas');
const temGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
if (!sec || !cv || !window.THREE || !temGL) { if (sec) sec.classList.add('no3d'); }
else iniciar();

function iniciar() {
const T = THREE;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 760px)').matches;
const R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 2 : 1.75));
R.outputEncoding = T.sRGBEncoding;
R.toneMapping = T.ACESFilmicToneMapping;
R.toneMappingExposure = .92;
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
const maxAniso = R.capabilities.getMaxAnisotropy();

const scene = new T.Scene();
const BG = new T.Color('#0c1309');
scene.background = BG;
scene.fog = new T.Fog(BG, 8, 15);
const pm = new T.PMREMGenerator(R);
scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture;
const cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
const mundo = new T.Group(); scene.add(mundo);

/* ---------- utilidades ---------- */
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const texDe = (c, srgb = true, rep) => { const t = new T.CanvasTexture(c); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = maxAniso; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); } return t; };
const carregar = src => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* normal map a partir da luminância (Sobel) */
function normalDe(img, N, forca) {
  const c = tela(N, N), g = c.getContext('2d'); g.drawImage(img, 0, 0, N, N);
  const src = g.getImageData(0, 0, N, N).data, L = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) L[i] = (src[i * 4] * .3 + src[i * 4 + 1] * .59 + src[i * 4 + 2] * .11) / 255;
  const out = g.createImageData(N, N), d = out.data, at = (x, y) => L[clamp(y, 0, N - 1) * N + clamp(x, 0, N - 1)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1)) - (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1));
    const dy = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1)) - (at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1));
    let nx = -dx * forca, ny = dy * forca, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const k = (y * N + x) * 4; d[k] = (nx * .5 + .5) * 255; d[k + 1] = (ny * .5 + .5) * 255; d[k + 2] = (nz * .5 + .5) * 255; d[k + 3] = 255;
  }
  g.putImageData(out, 0, 0); return texDe(c, false);
}
/* mapa de altura suavizado e cor média da borda */
function alturaDe(img) {
  const N = 192, c = tela(N, N), g = c.getContext('2d'); g.filter = 'blur(1.5px)'; g.drawImage(img, 0, 0, N, N);
  const d = g.getImageData(0, 0, N, N).data, H = new Float32Array(N * N); let br = 0, bg = 0, bb = 0, n = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4, r = d[k] / 255, gg = d[k + 1] / 255, b = d[k + 2] / 255;
    const lum = r * .3 + gg * .59 + b * .11, verm = Math.max(0, r - (gg + b) / 2);
    H[y * N + x] = (lum - .5) * .9 + verm * .8;
    const rr = Math.hypot(x / N - .5, y / N - .5) * 2; if (rr > .9 && rr < .97) { br += r; bg += gg; bb += b; n++; }
  }
  return { N, H, borda: new T.Color(br / n, bg / n, bb / n) };
}

/* ---------- madeira procedural ---------- */
function madeira(w, h, base, escura, tabuas, riscos) {
  const c = tela(w, h), g = c.getContext('2d');
  const ph = h / tabuas;
  for (let p = 0; p < tabuas; p++) {
    const y0 = p * ph, tom = (rnd() - .5) * 18;
    g.fillStyle = `hsl(${base[0] + tom * .3},${base[1]}%,${base[2] + tom * .4}%)`; g.fillRect(0, y0, w, ph);
    for (let k = 0; k < 140; k++) {
      const yy = y0 + rnd() * ph, amp = 1 + rnd() * 6, f = .002 + rnd() * .01, fase = rnd() * 9;
      g.strokeStyle = `hsla(${escura[0]},${escura[1]}%,${escura[2] + rnd() * 12}%,${.04 + rnd() * .16})`; g.lineWidth = .5 + rnd() * 2.2;
      g.beginPath(); for (let x = 0; x <= w; x += 8) { const yv = yy + Math.sin(x * f + fase) * amp + Math.sin(x * f * 3.1 + fase) * amp * .3; x ? g.lineTo(x, yv) : g.moveTo(x, yv); } g.stroke();
    }
    if (rnd() < .5) { const kx = rnd() * w, ky = y0 + ph * (.3 + rnd() * .4); for (let r = 22; r > 2; r -= 3) { g.strokeStyle = `hsla(${escura[0]},${escura[1]}%,${escura[2]}%,.18)`; g.lineWidth = 1.4; g.beginPath(); g.ellipse(kx, ky, r * 2.4, r * .8, 0, 0, Math.PI * 2); g.stroke(); } }
    if (tabuas > 1) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, y0, w, 2.5); }
  }
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < riscos; i++) { g.strokeStyle = `rgba(255,235,205,${.04 + rnd() * .08})`; g.lineWidth = .6; const x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI, l = 30 + rnd() * 160; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return c;
}
/* miolo do corte: cobertura em cima, massa aerada embaixo */
function miolo() {
  const c = tela(512, 128), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#d9b277'); gr.addColorStop(1, '#a8743f'); g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,78,35,${.15 + rnd() * .3})`; g.beginPath(); g.ellipse(rnd() * 512, 30 + rnd() * 98, 1 + rnd() * 4, .6 + rnd() * 2, 0, 0, 7); g.fill(); }
  const cob = g.createLinearGradient(0, 0, 0, 44); cob.addColorStop(0, '#e9b84f'); cob.addColorStop(.45, '#a8361a'); cob.addColorStop(1, 'rgba(196,71,31,0)');
  g.save(); g.beginPath(); g.rect(0, 0, 420, 128); g.clip(); g.fillStyle = cob; g.fillRect(0, 0, 512, 44); g.restore();
  const fim = g.createLinearGradient(400, 0, 430, 0); fim.addColorStop(0, 'rgba(241,212,138,0)'); fim.addColorStop(1, 'rgba(241,212,138,1)');
  g.fillStyle = '#7a4520'; g.fillRect(0, 118, 512, 10);
  return texDe(c);
}
/* casca da borda com pontos tostados */
function casca(cor) {
  const c = tela(512, 64), g = c.getContext('2d');
  g.fillStyle = '#' + cor.clone().multiplyScalar(.92).getHexString(); g.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${40 + rnd() * 30},${20 + rnd() * 10},8,${.2 + rnd() * .6})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 64, 1 + rnd() * 7, 1 + rnd() * 4, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,240,215,${rnd() * .25})`; g.fillRect(rnd() * 512, rnd() * 64, 1 + rnd() * 2, 1); }
  g.fillStyle = 'rgba(60,30,10,.6)'; g.fillRect(0, 56, 512, 8);
  return texDe(c);
}
function nuvem() {
  const c = tela(128, 128), g = c.getContext('2d');
  for (let i = 0; i < 22; i++) { const x = 34 + rnd() * 60, y = 34 + rnd() * 60, r = 14 + rnd() * 30, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  return texDe(c, false);
}
function disco() {
  const c = tela(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return texDe(c, false);
}

/* ---------- mesa e tábua ---------- */
const mesaTex = texDe(madeira(1024, 1024, [22, 30, 11], [18, 40, 3], 6, 0), true, 3);
const mesa = new T.Mesh(new T.PlaneGeometry(26, 26), new T.MeshStandardMaterial({ map: mesaTex, roughness: .72, metalness: 0, envMapIntensity: .12 }));
mesa.rotation.x = -Math.PI / 2; mesa.receiveShadow = true; mundo.add(mesa);

const tabTex = texDe(madeira(1024, 1024, [26, 46, 24], [20, 60, 9], 1, 90));
const tabMat = new T.MeshStandardMaterial({ map: tabTex, roughness: .6, envMapIntensity: .2 });
const ESP = .065, RT = 1.2;
const tabTopo = new T.Mesh(new T.CircleGeometry(RT, 128), tabMat); tabTopo.rotation.x = -Math.PI / 2; tabTopo.position.y = ESP; tabTopo.receiveShadow = true;
const tabLado = new T.Mesh(new T.CylinderGeometry(RT, RT - .015, ESP, 128, 1, true), new T.MeshStandardMaterial({ map: texDe(madeira(1024, 64, [25, 45, 22], [20, 55, 10], 1, 0)), roughness: .6, envMapIntensity: .2 }));
tabLado.position.y = ESP / 2; tabLado.castShadow = true; tabLado.receiveShadow = true;
const tabBorda = new T.Mesh(new T.TorusGeometry(RT - .004, .006, 8, 160), tabMat); tabBorda.rotation.x = Math.PI / 2; tabBorda.position.y = ESP - .002;
{ const c = tela(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 60, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(.62, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const ao = new T.Mesh(new T.PlaneGeometry(3.3, 3.3), new T.MeshBasicMaterial({ map: texDe(c, false), transparent: true, depthWrite: false })); ao.rotation.x = -Math.PI / 2; ao.position.y = .002; mundo.add(ao); }
const tabua = new T.Group(); tabua.add(tabTopo, tabLado, tabBorda); mundo.add(tabua);

/* ---------- pizza: 8 fatias com relevo ---------- */
const NF = 8, DA = Math.PI * 2 / NF, NR = mobile ? 34 : 46, NA = mobile ? 12 : 18, UVR = .488;
let hm = null;
const amostra = (u, v) => { const N = hm.N, x = clamp(Math.round(u * (N - 1)), 0, N - 1), y = clamp(Math.round((1 - v) * (N - 1)), 0, N - 1); return hm.H[y * N + x]; };
const borda = r => { const t = (r - .82) / .18; if (t <= 0) return 0; const x = (t - .48) / .52; return .072 * Math.sqrt(Math.max(0, 1 - x * x)); };
function altura(r, a) {
  const base = .03 * (1 - .55 * suave(.975, 1, r)) + .004 * (1 - r);
  const u = .5 + UVR * r * Math.cos(a), v = .5 - UVR * r * Math.sin(a);
  const cob = (1 - suave(.78, .86, r)) * .011 * amostra(u, v);
  return base + borda(r) + cob;
}
function fatiaGeo(k) {
  const a0 = k * DA, P = [], U = [], I = [], grupos = [];
  const add = (x, y, z, u, v) => { P.push(x, y, z); U.push(u, v); return P.length / 3 - 1; };
  const grupo = (ini, mat) => grupos.push([ini, I.length - ini, mat]);
  let ini = I.length;
  const top = [];
  for (let i = 0; i <= NR; i++) { const r = Math.pow(i / NR, .9); top[i] = []; for (let j = 0; j <= NA; j++) { const a = a0 + DA * j / NA; top[i][j] = add(r * Math.cos(a), altura(r, a), r * Math.sin(a), .5 + UVR * r * Math.cos(a), .5 - UVR * r * Math.sin(a)); } }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const A = top[i][j], B = top[i + 1][j], C = top[i + 1][j + 1], D = top[i][j + 1]; I.push(A, C, B, A, D, C); }
  grupo(ini, 0);
  ini = I.length; const lado = [];
  for (let j = 0; j <= NA; j++) { const a = a0 + DA * j / NA, x = Math.cos(a), z = Math.sin(a), h = altura(1, a); lado.push([add(x, h, z, j / NA, 1), add(x * .985, 0, z * .985, j / NA, 0)]); }
  for (let j = 0; j < NA; j++) { const [a, b] = lado[j], [c, d] = lado[j + 1]; I.push(a, c, b, b, c, d); }
  grupo(ini, 1);
  ini = I.length;
  for (const [a, s] of [[a0, 1], [a0 + DA, -1]]) {
    const fila = [];
    for (let i = 0; i <= NR; i++) { const r = Math.pow(i / NR, .9), h = altura(r, a); fila.push([add(r * Math.cos(a), h, r * Math.sin(a), r, 1), add(r * Math.cos(a) * (r > .97 ? .985 : 1), 0, r * Math.sin(a), r, 0)]); }
    for (let i = 0; i < NR; i++) { const [a1, b1] = fila[i], [c1, d1] = fila[i + 1]; s > 0 ? I.push(a1, b1, c1, b1, d1, c1) : I.push(a1, c1, b1, b1, c1, d1); }
  }
  grupo(ini, 2);
  ini = I.length; const c0 = add(0, 0, 0, .5, .5), fundo = [];
  for (let j = 0; j <= NA; j++) { const a = a0 + DA * j / NA; fundo.push(add(Math.cos(a) * .985, 0, Math.sin(a) * .985, .5, .5)); }
  for (let j = 0; j < NA; j++) I.push(c0, fundo[j], fundo[j + 1]);
  grupo(ini, 3);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I);
  grupos.forEach(([s, n, m]) => g.addGroup(s, n, m)); g.computeVertexNormals(); return g;
}

const topoMat = new T.MeshPhysicalMaterial({ roughness: .48, clearcoat: .38, clearcoatRoughness: .42, envMapIntensity: .3, normalScale: new T.Vector2(.9, .9) });
const cascaMat = new T.MeshStandardMaterial({ roughness: .82, side: T.DoubleSide });
const mioloMat = new T.MeshStandardMaterial({ map: miolo(), roughness: .9, side: T.DoubleSide, envMapIntensity: .15 });
const fundoMat = new T.MeshStandardMaterial({ color: '#7b4a22', roughness: .9, side: T.DoubleSide });
const pizza = new T.Group(); pizza.position.y = ESP; mundo.add(pizza);
let fatias = [];
function montar() {
  fatias.forEach(f => { pizza.remove(f); f.geometry.dispose(); });
  fatias = [];
  for (let k = 0; k < NF; k++) { const m = new T.Mesh(fatiaGeo(k), [topoMat, cascaMat, mioloMat, fundoMat]); m.castShadow = true; m.receiveShadow = true; m.userData.a = k * DA + DA / 2; pizza.add(m); fatias.push(m); }
}

/* ---------- acompanhamentos ---------- */
const tomMat = new T.MeshPhysicalMaterial({ color: '#9c0d06', roughness: .26, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .45 });
const caboMat = new T.MeshStandardMaterial({ color: '#476b2c', roughness: .7 });
function tomate(x, z, s) {
  const g = new T.Group(), b = new T.Mesh(new T.SphereGeometry(.085 * s, 48, 32), tomMat); b.scale.y = .9; b.castShadow = true; g.add(b);
  for (let i = 0; i < 5; i++) { const sep = new T.Mesh(new T.ConeGeometry(.012 * s, .06 * s, 6), caboMat); sep.position.y = .072 * s; sep.rotation.z = Math.PI / 2 - .25; sep.rotation.y = i * 1.256; sep.position.x = Math.cos(i * 1.256) * .02 * s; sep.position.z = -Math.sin(i * 1.256) * .02 * s; g.add(sep); }
  const cabo = new T.Mesh(new T.CylinderGeometry(.006 * s, .008 * s, .05 * s, 6), caboMat); cabo.position.y = .095 * s; cabo.rotation.z = .3; g.add(cabo);
  g.position.set(x, .077 * s, z); g.rotation.y = rnd() * 6; mundo.add(g);
}
const folhaMat = new T.MeshPhysicalMaterial({ color: '#1d4d16', roughness: .5, clearcoat: .35, clearcoatRoughness: .4, sheen: .2, sheenColor: new T.Color('#6fae5c'), envMapIntensity: .3, side: T.DoubleSide });
function folha(x, z, rot, s) {
  const sh = new T.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(.05, .03, .08, .09, 0, .2); sh.bezierCurveTo(-.08, .09, -.05, .03, 0, 0);
  const g = new T.ShapeGeometry(sh, 18), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i); p.setZ(i, -X * X * 6 + Math.sin(Y * 14) * .004); }
  g.computeVertexNormals();
  const m = new T.Mesh(g, folhaMat); m.scale.setScalar(s); m.rotation.set(-Math.PI / 2 + .12, 0, rot); m.position.set(x, .012, z); m.castShadow = true; m.receiveShadow = true; mundo.add(m);
}
tomate(1.38, .62, 1.05); tomate(1.52, .38, .95); tomate(1.3, .86, .9); tomate(-1.42, -.7, 1);
folha(1.62, .78, .8, 1.5); folha(1.2, 1.05, -.4, 1.3); folha(-1.55, -.45, 2.4, 1.4); folha(-1.3, -.98, 1.2, 1.2);
{ const n = 900, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd() * 6.283, r = 1.25 + Math.pow(rnd(), 2) * 1.6; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = .004; pos[i * 3 + 2] = Math.sin(a) * r; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
  mundo.add(new T.Points(g, new T.PointsMaterial({ size: .012, map: disco(), color: '#f4efe6', transparent: true, opacity: .55, depthWrite: false }))); }

/* ---------- luzes ---------- */
const sol = new T.SpotLight('#ffd9ad', 3.3, 0, .5, .75, 0); sol.position.set(1.9, 6, 2.6); sol.target.position.set(0, 0, 0); scene.add(sol.target); sol.castShadow = true;
sol.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); Object.assign(sol.shadow.camera, { near: 2, far: 12 });
sol.shadow.bias = -.0004; sol.shadow.normalBias = .02; sol.shadow.radius = 4; scene.add(sol);
scene.add(new T.HemisphereLight('#ffe2bf', '#0a0603', .14));
const preenche = new T.DirectionalLight('#ffe9d2', .35); preenche.position.set(-1, 4, 5); scene.add(preenche);
const forno = new T.PointLight('#ff6a1f', 3.2, 9, 1.6); forno.position.set(-2.8, 1.3, -2.6); scene.add(forno);
const recorte = new T.DirectionalLight('#bcd4ff', .45); recorte.position.set(-2, 2.6, -4); scene.add(recorte);

/* ---------- vapor e luzes ao fundo ---------- */
const vapTex = nuvem(), vapor = [];
for (let i = 0; i < (mobile ? 10 : 16); i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: vapTex, transparent: true, depthWrite: false, opacity: 0 })); s.userData = { t: rnd(), x: (rnd() - .5) * 1.3, z: (rnd() - .5) * 1.3, v: .08 + rnd() * .06, r: rnd() * 6 }; scene.add(s); vapor.push(s); }
const bokTex = disco(), bokeh = [];
for (let i = 0; i < 26; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: bokTex, color: new T.Color().setHSL(.06 + rnd() * .06, .9, .55), transparent: true, opacity: .15 + rnd() * .25, depthWrite: false, blending: T.AdditiveBlending, fog: false })); const sc = .25 + rnd() * .7; s.scale.set(sc, sc, 1); s.position.set((rnd() - .5) * 16, 1.2 + rnd() * 3.5, -7 - rnd() * 5); s.userData = { o: s.material.opacity, f: rnd() * 9 }; scene.add(s); bokeh.push(s); }

/* ---------- fios de queijo ---------- */
const queijoMat = new T.MeshPhysicalMaterial({ color: '#f0c357', roughness: .32, clearcoat: .7, clearcoatRoughness: .25, envMapIntensity: .6 });
const fios = [];
for (let i = 0; i < 14; i++) { const m = new T.Mesh(new T.BufferGeometry(), queijoMat); m.castShadow = true; m.visible = false; m.userData = { r: .14 + (i % 7) * .1 + rnd() * .04, lado: i < 7 ? 0 : 1, max: .35 + rnd() * .75, esp: .013 + rnd() * .014, w: rnd() * 6 }; pizza.add(m); fios.push(m); }
const _v = new T.Vector3();
function atualizarFios(f, ext) {
  fios.forEach(m => {
    const d = m.userData; if (!f || ext <= .001) { m.visible = false; return; }
    const a = f.userData.a + (d.lado ? DA / 2 : -DA / 2) * .999, r = d.r, h = altura(r, a) - .004;
    const p0 = new T.Vector3(r * Math.cos(a), h, r * Math.sin(a));
    const p1 = p0.clone().applyMatrix4(f.matrix);
    const dist = p0.distanceTo(p1);
    if (dist > d.max || dist < .004) { m.visible = false; return; }
    const est = dist / d.max, mid = p0.clone().lerp(p1, .5); mid.y -= .06 * dist + .02 * Math.sin(d.w); mid.x += Math.sin(d.w) * .015;
    const curva = new T.CatmullRomCurve3([p0, p0.clone().lerp(mid, .5).setY(Math.min(p0.y, mid.y + .01)), mid, mid.clone().lerp(p1, .5), p1]);
    m.geometry.dispose(); m.geometry = new T.TubeGeometry(curva, 22, d.esp * (1 - est * .75), 6, false); m.visible = true;
  });
}

/* ---------- sabores ---------- */
const SAB = {
  pepperoni: { img: 'img/pizza3d-pepperoni.webp', nome: 'Pepperoni' },
  marguerita: { img: 'img/pizza3d-marguerita.webp', nome: 'Marguerita' }
};
const cache = {};
async function sabor(id) {
  if (!cache[id]) {
    const img = await carregar(SAB[id].img);
    const fc = tela(img.width, img.height), fg = fc.getContext('2d'); fg.filter = 'contrast(1.14) saturate(1.22) brightness(.9)'; fg.drawImage(img, 0, 0);
    const map = new T.CanvasTexture(fc); map.encoding = T.sRGBEncoding; map.anisotropy = maxAniso; map.needsUpdate = true;
    cache[id] = { map, normal: normalDe(img, mobile ? 512 : 1024, 2.6), hm: alturaDe(img) };
  }
  const c = cache[id]; hm = c.hm;
  topoMat.map = c.map; topoMat.normalMap = c.normal; topoMat.needsUpdate = true;
  cascaMat.map = casca(c.hm.borda); cascaMat.needsUpdate = true;
  montar(); fatiaSel = null; pedir();
  window.dispatchEvent(new CustomEvent('n1:sabor3d', { detail: id }));
}

/* ---------- câmera, rolagem e arraste ---------- */
let W = 1, H = 1, dist = 7, phi = .5, vphi = 0, arr = null, fatiaSel = null, prog = 0, progS = 0, tAnt = performance.now(), visivel = false, sujo = true;
function medir() {
  W = cv.clientWidth; H = cv.clientHeight; R.setSize(W, H, false);
  const asp = W / H, narrow = asp < 1;
  cam.aspect = asp;
  dist = narrow ? Math.max(6.4, 2.5 / (.9 * .5359 * asp)) : 6.6;
  if (narrow) cam.setViewOffset(W, H, 0, H * .2, W, H); else cam.setViewOffset(W, H, -W * .19, 0, W, H);
  cam.updateProjectionMatrix(); scene.fog.near = dist + 1; scene.fog.far = dist + 9; pedir();
}
function progresso() {
  const r = sec.getBoundingClientRect(), tot = r.height - innerHeight;
  prog = tot > 0 ? clamp(-r.top / tot, 0, 1) : 0;
}
cv.addEventListener('pointerdown', e => { arr = { x: e.clientX, phi, t: performance.now() }; cv.setPointerCapture(e.pointerId); cv.classList.add('arrastando'); });
cv.addEventListener('pointermove', e => { if (!arr) return; const np = arr.phi + (e.clientX - arr.x) * .008; vphi = (np - phi) / Math.max(16, performance.now() - arr.t) * 16; arr.t = performance.now(); phi = np; pedir(); });
const solta = () => { arr = null; cv.classList.remove('arrastando'); };
cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
addEventListener('resize', medir);
addEventListener('scroll', () => { progresso(); pedir(); }, { passive: true });
new IntersectionObserver(es => { visivel = es[0].isIntersecting; if (visivel) pedir(); }, { rootMargin: '100px' }).observe(sec);

function pedir() { sujo = true; }
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function quadro(t) {
  requestAnimationFrame(quadro);
  if (!visivel || !hm) return;
  const dt = Math.min(.05, (t - tAnt) / 1000); tAnt = t;
  progS += (prog - progS) * Math.min(1, dt * 7);
  const el = .5 * Math.PI * (1 - .55 * ease(clamp(progS / .35, 0, 1))) - .06;
  const ext = ease(clamp((progS - .38) / .42, 0, 1));
  if (!arr) { if (Math.abs(vphi) > .0001) { phi += vphi; vphi *= .94; } else if (!reduz && ext < .01) phi += dt * .07; }
  mundo.rotation.y = phi;
  cam.position.set(0, .08 + Math.sin(el) * dist, Math.cos(el) * dist); cam.lookAt(0, .12, 0);
  if (ext > .001 && !fatiaSel) {
    let melhor = 1e9; fatias.forEach(f => { const ang = f.userData.a - phi - Math.PI / 2; const d = Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang))); if (d < melhor) { melhor = d; fatiaSel = f; } });
  }
  fatias.forEach(f => { if (f !== fatiaSel) { f.position.set(0, 0, 0); f.quaternion.identity(); } });
  if (fatiaSel) {
    const a = fatiaSel.userData.a, dir = new T.Vector3(Math.cos(a), 0, Math.sin(a)), tan = new T.Vector3(-Math.sin(a), 0, Math.cos(a));
    fatiaSel.position.copy(dir.multiplyScalar(.78 * ext)).setY(.34 * Math.sin(Math.min(1, ext * 1.15) * Math.PI / 2));
    fatiaSel.quaternion.setFromAxisAngle(tan, .13 * ext);
    fatiaSel.updateMatrix();
    if (ext <= .001) fatiaSel = null;
  }
  atualizarFios(fatiaSel, ext);
  forno.intensity = 3 + Math.sin(t * .011) * .35 + Math.sin(t * .029) * .25 + Math.sin(t * .0047) * .3;
  vapor.forEach(s => { const d = s.userData; d.t = (d.t + dt * d.v * (reduz ? .3 : 1)) % 1; const k = d.t; _v.set(d.x + Math.sin(k * 5 + d.r) * .12, .2 + k * 1.5, d.z).applyAxisAngle(new T.Vector3(0, 1, 0), phi); s.position.copy(_v); const sc = .35 + k * 1.1; s.scale.set(sc, sc, 1); s.material.opacity = Math.sin(k * Math.PI) * .16 * (1 - ext * .3); s.material.rotation = d.r + k; });
  bokeh.forEach(s => { s.material.opacity = s.userData.o * (.75 + .25 * Math.sin(t * .0015 + s.userData.f)); });
  R.render(scene, cam);
  sec.style.setProperty('--ext', ext.toFixed(3));
  sujo = false;
}

/* ---------- interface ---------- */
const botoes = [...sec.querySelectorAll('[data-sabor]')];
botoes.forEach(b => b.addEventListener('click', () => { botoes.forEach(x => x.setAttribute('aria-pressed', x === b)); sabor(b.dataset.sabor); }));
medir(); progresso();
sabor('pepperoni').then(() => { sec.classList.add('pronto'); requestAnimationFrame(quadro); }).catch(() => sec.classList.add('no3d'));
}
}
