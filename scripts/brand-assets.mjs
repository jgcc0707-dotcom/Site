/** Gera ícones (favicon PNG, apple-touch, PWA) e a imagem Open Graph 1200×630. */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const pub = (f) => join(ROOT, 'public', f);
const svg = await readFile(pub('favicon.svg'));

for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(svg, { density: 600 }).resize(size, size).png().toFile(pub(file));
}

// Open Graph: foto do forno + vinheta + assinatura tipográfica
const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#111" stop-opacity=".92"/><stop offset=".55" stop-color="#111" stop-opacity=".55"/><stop offset="1" stop-color="#111" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#C6A36A" stroke-opacity=".35"/>
  <text x="80" y="250" font-family="Georgia, serif" font-size="30" letter-spacing="10" fill="#C6A36A">TRAMONTI · PIZZA DELIVERY</text>
  <text x="80" y="340" font-family="Georgia, serif" font-size="66" fill="#F3EBDD">Uma experiência italiana</text>
  <text x="80" y="420" font-family="Georgia, serif" font-style="italic" font-size="66" fill="#d9bf92">em cada fatia.</text>
  <text x="80" y="500" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="4" fill="#F3EBDD" fill-opacity=".75">FORNO A LENHA · MASSA DE LONGA FERMENTAÇÃO</text>
</svg>`);
await sharp(join(ROOT, 'assets/photos/hero-forno-a-lenha.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'right' })
  .composite([{ input: overlay }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(pub('og-image.jpg'));
console.log('Ícones e og-image gerados.');
