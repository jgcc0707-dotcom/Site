/** Redimensiona e converte a foto para WebP antes do envio (fotos de celular costumam ter 3–8 MB). */
export async function compressImage(file: File, maxSide = 1200, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith('image/')) throw new Error('Envie um arquivo de imagem (JPG, PNG ou WebP)');
  if (file.size > 15 * 1024 * 1024) throw new Error('Imagem muito grande (máx. 15 MB)');
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('Falha ao processar a imagem'))), 'image/webp', quality));
}

/** Resolve caminhos relativos (img/...) e URLs absolutas. */
export const asset = (url: string | null | undefined) => (!url ? '' : /^(https?:|data:|blob:)/.test(url) ? url : `${import.meta.env.BASE_URL}${url.replace(/^\//, '')}`);
