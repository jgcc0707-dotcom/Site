/**
 * Pré-renderização estática (SEO): após o build, abre cada rota num navegador
 * headless e salva o HTML final (com título, metatags, Open Graph e JSON-LD
 * de cada página) em dist/<rota>/index.html. Também gera o sitemap.xml e o
 * robots.txt com a URL definitiva do site (VITE_SITE_URL).
 */
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.tramontipizzadelivery.com.br').replace(/\/$/, '');
const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/cardapio', priority: '0.9', changefreq: 'weekly' },
  { path: '/a-casa', priority: '0.7', changefreq: 'monthly' },
  { path: '/galeria', priority: '0.6', changefreq: 'monthly' },
  { path: '/contato', priority: '0.8', changefreq: 'monthly' },
];
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
};

let chromium = null;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.warn('⚠ Playwright não encontrado: rotas serão publicadas como SPA (sem pré-renderização).');
}

const shell = await readFile(join(DIST, 'index.html'));
const menuJson = (await readFile(join(DIST, 'cardapio.json'), 'utf8')).replace(/</g, '\\u003c');
const server = createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = join(DIST, url);
  try {
    if ((await stat(file)).isFile()) {
      res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
      return res.end(await readFile(file));
    }
  } catch {}
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(shell);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const browser = chromium ? await chromium.launch() : null;
const page = browser ? await browser.newPage({ viewport: { width: 1280, height: 900 } }) : null;
await page?.emulateMedia({ reducedMotion: 'reduce' });

for (const route of [...ROUTES, { path: '/404' }]) {
  if (!page) {
    // Sem navegador: replica o shell da SPA para que cada URL responda 200.
    if (route.path !== '/') {
      const dir = route.path === '/404' ? DIST : join(DIST, route.path);
      await mkdir(dir, { recursive: true });
      await writeFile(route.path === '/404' ? join(DIST, '404.html') : join(dir, 'index.html'), shell);
    }
    continue;
  }
  await page.goto(base + route.path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  // Remove portais (modais/toasts) e estados transitórios antes de salvar.
  let html = await page.evaluate((menu) => {
    document.querySelectorAll('body > div:not(#root)').forEach((n) => n.remove());
    // a descrição estática do shell é substituída pela de cada página (Helmet)
    document.querySelectorAll('meta[name="description"]:not([data-rh])').forEach((n) => n.remove());
    // a imagem LCP é pedida antes dos scripts: move o preload para o topo do <head>
    const viewport = document.querySelector('meta[name="viewport"]');
    document.querySelectorAll('link[rel="preload"][as="image"]').forEach((l) => viewport?.after(l));
    // cardápio embutido para hidratação sem divergência
    const data = document.createElement('script');
    data.type = 'application/json';
    data.id = 'menu-data';
    data.textContent = menu;
    document.body.appendChild(data);
    return '<!doctype html>\n' + document.documentElement.outerHTML;
  }, menuJson);
  html = html.replaceAll(base, SITE_URL);
  const outDir = route.path === '/' ? DIST : route.path === '/404' ? DIST : join(DIST, route.path);
  const outFile = route.path === '/404' ? join(DIST, '404.html') : join(outDir, 'index.html');
  await mkdir(outDir, { recursive: true });
  await writeFile(outFile, html);
  console.log(`✓ ${route.path} → ${outFile.replace(ROOT, '')}`);
}

await browser?.close();
server.close();

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>\n    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
await writeFile(join(DIST, 'sitemap.xml'), sitemap);
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('✓ sitemap.xml e robots.txt');
