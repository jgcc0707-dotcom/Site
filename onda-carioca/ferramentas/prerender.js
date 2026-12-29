// Gera o HTML estático das seções montadas pelo CONFIG (quartos, galeria, FAQ...),
// para o Google e para quem navega sem JavaScript. Rode depois de editar o CONFIG:
//   python3 -m http.server 8767   (dentro da pasta do site)
//   node ferramentas/prerender.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'index.html');
const IDS = ['rooms','mosaic','amen','vrow','gal','bars','near','dist','faq'];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('http://localhost:8767/', { waitUntil: 'domcontentloaded' });
  const out = await p.evaluate(ids => {
    document.querySelectorAll('.in').forEach(e => e.classList.remove('in'));
    const r = {};
    ids.forEach(i => { const el = document.getElementById(i); r[i] = el.innerHTML.replace(/<!--\/?pre:\w+-->/g, ''); });
    r.ldfaq = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CONFIG.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
    return r;
  }, IDS);
  await b.close();
  let s = fs.readFileSync(FILE, 'utf8');
  for (const i of [...IDS, 'ldfaq']) {
    const re = new RegExp(`<!--pre:${i}-->[\\s\\S]*?<!--/pre:${i}-->`);
    if (!re.test(s)) throw new Error('marcador não encontrado: ' + i);
    s = s.replace(re, () => `<!--pre:${i}-->${out[i]}<!--/pre:${i}-->`);
  }
  fs.writeFileSync(FILE, s); console.log('ok: seções pré-renderizadas');
})();
