/* Abertura: brasas do forno em WebGL com profundidade + paralaxe do vídeo.
   Rodízio: carrossel 3D de pizzas. Cards: inclinação 3D com reflexo. */
{
const $ = s => document.querySelector(s);
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hero = $('.hero'), vw = $('.hero-vw'), hin = $('.hero-in');
let mx = 0, my = 0, sx = 0, sy = 0;
if (fino && !reduz) hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; });
hero.addEventListener('pointerleave', () => { mx = 0; my = 0; });

/* ---------- brasas ---------- */
let brasa = null;
const cv = document.getElementById('brasas');
try {
  if (window.THREE && cv && !reduz) {
    const T = THREE, R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: false });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 10;
    const N = innerWidth < 700 ? 70 : 160, sd = new Float32Array(N * 4), pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 4; i++) sd[i] = Math.random();
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aS', new T.BufferAttribute(sd, 4));
    const mat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uW: { value: 8 }, uH: { value: 5 }, uPx: { value: R.getPixelRatio() } },
      vertexShader: `attribute vec4 aS; uniform float uT,uW,uH,uPx; varying float vA; varying vec3 vC; varying float vB;
        void main(){
          float vel = .045 + aS.x*.06; float vida = fract(uT*vel + aS.y);
          float z = (aS.z-.5)*9.;
          float esc = (10.-z)/10.;
          vec3 p;
          p.x = (-1.05 + aS.w*1.35)*uW*esc + sin(uT*.6 + aS.y*40.)*.35 + vida*(aS.x-.35)*2.2;
          p.y = (-.25 + vida*1.45)*uH*esc + sin(uT*1.3 + aS.z*30.)*.12;
          p.z = z;
          vec4 mv = modelViewMatrix*vec4(p,1.);
          gl_Position = projectionMatrix*mv;
          float perto = smoothstep(2.,4.4,z);
          gl_PointSize = (2.2 + aS.x*3.5 + perto*26.) * uPx * (10./-mv.z);
          float pisca = .65 + .35*sin(uT*(8.+aS.w*14.) + aS.y*60.);
          vA = smoothstep(0.,.12,vida)*(1.-smoothstep(.55,1.,vida))*pisca*mix(1.,.22,perto);
          vB = perto;
          vC = mix(vec3(1.,.42,.08), vec3(1.,.78,.35), aS.w*aS.x);
        }`,
      fragmentShader: `varying float vA; varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord-.5);
          float nucleo = smoothstep(.5,0.,d); nucleo = pow(nucleo, mix(2.2,.6,vB));
          float disco = smoothstep(.5,.42,d)*.6 + smoothstep(.5,.2,d)*.4;
          float a = mix(nucleo, disco, vB)*vA; if(a<.003) discard;
          gl_FragColor = vec4(vC*a, a); }`
    });
    scene.add(new T.Points(g, mat));
    let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(hero);
    const medir = () => { const w = hero.clientWidth, h = hero.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const hh = Math.tan(25 * Math.PI / 180) * 10; mat.uniforms.uH.value = hh; mat.uniforms.uW.value = hh * w / h; };
    medir(); addEventListener('resize', medir);
    brasa = t => { if (!vis) return; mat.uniforms.uT.value = t / 1000; cam.position.x = sx * .9; cam.position.y = -sy * .55; cam.lookAt(0, 0, 0); R.render(scene, cam); };
  }
} catch (e) { brasa = null; }

/* ---------- carrossel do rodízio ---------- */
const anel = $('#anel'), palco = $('#anelPalco');
let ang = 0, vel = 0, arr = null, itens = [], raio = 400, anelVis = false;
if (anel && window.N1) {
  const fotos = ['calabresa', 'catupiry', 'marguerita', 'mussarela', 'portuguesa', 'rucula', 'tomate-seco', 'quatro-queijos', 'kitkat', 'nutella'];
  const nomes = {}; N1.categorias.forEach(c => c.grupos.forEach(g => g.itens.forEach(i => { if (i.foto && !nomes[i.foto]) nomes[i.foto] = i.nome; })));
  anel.innerHTML = fotos.map(f => `<figure class="an-it"><img src="img/${f}.webp" alt="${nomes[f] || ''}" loading="lazy" draggable="false"><figcaption>${nomes[f] || ''}</figcaption></figure>`).join('');
  itens = [...anel.children];
  const medirAnel = () => { const w = itens[0].offsetWidth || 200; raio = Math.round(w / 2 / Math.tan(Math.PI / itens.length)) + 28; };
  medirAnel(); addEventListener('resize', medirAnel);
  palco.addEventListener('pointerdown', e => { arr = { x: e.clientX, a: ang, t: performance.now() }; palco.setPointerCapture(e.pointerId); palco.classList.add('arrastando'); });
  palco.addEventListener('pointermove', e => { if (!arr) return; const na = arr.a + (e.clientX - arr.x) * .25; vel = (na - ang) * .5; ang = na; });
  const solta = () => { arr = null; palco.classList.remove('arrastando'); };
  palco.addEventListener('pointerup', solta); palco.addEventListener('pointercancel', solta);
  $('#anelAnt').addEventListener('click', () => { vel = -6; });
  $('#anelProx').addEventListener('click', () => { vel = 6; });
  palco.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') vel = -6; if (e.key === 'ArrowRight') vel = 6; });
  new IntersectionObserver(e => anelVis = e[0].isIntersecting).observe(palco);
}
function girarAnel(dt) {
  if (!anelVis || !itens.length) return;
  if (!arr) { ang += vel; vel *= .93; if (Math.abs(vel) < .02 && !reduz) ang += dt * 9; }
  const passo = 360 / itens.length;
  itens.forEach((el, i) => {
    const a = i * passo + ang, c = Math.cos(a * Math.PI / 180);
    el.style.transform = `rotateY(${a}deg) translateZ(${raio}px)`;
    el.style.filter = `brightness(${(.38 + .62 * (c * .5 + .5)).toFixed(3)})`;
    el.style.zIndex = Math.round(c * 100) + 100;
  });
}

/* ---------- cards com inclinação 3D ---------- */
if (fino && !reduz) {
  document.addEventListener('pointermove', e => {
    const c = e.target.closest('.dcard, .mc'); document.querySelectorAll('.tilt-on').forEach(x => { if (x !== c) solta3d(x); });
    if (!c) return;
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.classList.add('tilt-on');
    c.style.transform = `perspective(900px) rotateX(${((.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - .5) * 11).toFixed(2)}deg) translateZ(8px)`;
    c.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  });
  const solta3d = c => { c.classList.remove('tilt-on'); c.style.transform = ''; };
}

/* ---------- laço ---------- */
let t0 = performance.now();
function laco(t) {
  requestAnimationFrame(laco);
  const dt = Math.min(.05, (t - t0) / 1000); t0 = t;
  sx += (mx - sx) * .06; sy += (my - sy) * .06;
  if (vw && (Math.abs(sx) + Math.abs(sy) > .0005)) { vw.style.transform = `translate3d(${(-sx * 16).toFixed(2)}px,${(-sy * 11).toFixed(2)}px,0) scale(1.07)`; hin.style.transform = `translate3d(${(sx * 10).toFixed(2)}px,${(sy * 7).toFixed(2)}px,0)`; }
  if (brasa) brasa(t);
  girarAnel(dt);
}
requestAnimationFrame(laco);
}
