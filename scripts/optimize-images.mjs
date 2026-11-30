/**
 * Pipeline de imagens da Tramonti.
 *
 * Coloque fotografias originais (JPG/PNG/WebP) em `assets/photos/` e rode:
 *   npm run images
 *
 * Para cada foto são geradas versões AVIF + WebP em várias larguras em
 * `public/images/`, e o manifesto `src/data/images.generated.json`
 * (dimensões reais + placeholder desfocado) usado pelo componente <Picture>.
 * O nome do arquivo (sem extensão) é a chave usada no código e no cardápio.
 */
import sharp from 'sharp';
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'assets/photos');
const OUT = join(ROOT, 'public/images');
const MANIFEST = join(ROOT, 'src/data/images.generated.json');
const WIDTHS = [480, 960, 1600];
const MAX_SOURCE = 1600;
const MAX_SOURCE_HEIGHT = 2000;

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const { name } = parse(file);
  const input = join(SRC, file);
  const meta = await sharp(input).metadata();

  // Mantém os originais leves no repositório.
  if ((meta.width > MAX_SOURCE || meta.height > MAX_SOURCE_HEIGHT) && /\.jpe?g$/i.test(file)) {
    const buf = await sharp(input)
      .resize({ width: MAX_SOURCE, height: MAX_SOURCE_HEIGHT, fit: 'inside' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    await writeFile(input, buf);
  }
  const { width, height } = await sharp(input).metadata();
  const uniq = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];

  for (const w of uniq) {
    const base = sharp(input).resize({ width: w });
    const avif = join(OUT, `${name}-${w}.avif`);
    const webp = join(OUT, `${name}-${w}.webp`);
    const exists = await stat(avif).then(() => true, () => false);
    if (!exists) {
      await base.clone().avif({ quality: 45, effort: 4 }).toFile(avif);
      await base.clone().webp({ quality: 68 }).toFile(webp);
    }
  }
  const tiny = await sharp(input).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    width,
    height,
    widths: uniq,
    placeholder: `data:image/webp;base64,${tiny.toString('base64')}`,
  };
  console.log(`✓ ${name} (${width}×${height}) → ${uniq.join(', ')}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`\nManifesto: ${Object.keys(manifest).length} imagens.`);
