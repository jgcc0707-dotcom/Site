import { useCallback, useState } from 'react';
import manifest from '@/data/images.generated.json';
import { cn } from '@/lib/format';
import { Emblem } from '@/components/brand/Emblem';
import { asset } from '@/lib/asset';

type Entry = { width: number; height: number; widths: number[]; placeholder: string };
const images = manifest as Record<string, Entry>;

export const imageEntry = (key?: string) => (key ? images[key] : undefined);

export const imageUrl = (key: string, width = 1200, format: 'webp' | 'avif' = 'webp') => {
  const e = images[key];
  if (!e) return key;
  const w = e.widths.reduce((best, cur) => (Math.abs(cur - width) < Math.abs(best - width) ? cur : best));
  return asset(`images/${key}-${w}.${format}`);
};

interface PictureProps {
  /** Chave do manifesto (ex.: "margherita-farinha") ou URL absoluta. */
  src?: string;
  alt: string;
  /** Atributo sizes do srcset. */
  sizes?: string;
  /** Imagem acima da dobra: carregamento imediato e prioridade alta. */
  priority?: boolean;
  /** Preenche o contêiner pai (position: absolute + object-cover). */
  fill?: boolean;
  className?: string;
  imgClassName?: string;
  /** Proporção forçada (ex.: "4/5"). Sem ela, usa a proporção real da foto. */
  aspect?: string;
}

/**
 * <picture> com AVIF + WebP responsivos, dimensões reservadas (zero CLS),
 * placeholder desfocado e estado de erro elegante.
 */
export function Picture({ src, alt, sizes = '100vw', priority, fill, className, imgClassName, aspect }: PictureProps) {
  const entry = src ? images[src] : undefined;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!src);

  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  const style: React.CSSProperties = {};
  if (!fill) style.aspectRatio = aspect ?? (entry ? `${entry.width}/${entry.height}` : '4/3');
  if (entry && !loaded && !priority) {
    style.backgroundImage = `url(${entry.placeholder})`;
    style.backgroundSize = 'cover';
    style.backgroundPosition = 'center';
  }

  const srcSet = (fmt: string) => entry?.widths.map((w) => `${asset(`images/${src}-${w}.${fmt}`)} ${w}w`).join(', ');
  const fallbackSrc = entry ? asset(`images/${src}-${entry.widths[Math.min(1, entry.widths.length - 1)]}.webp`) : src;

  return (
    <div
      className={cn('overflow-hidden bg-graphite', fill ? 'absolute inset-0' : 'relative', className)}
      style={style}
    >
      {failed ? (
        <div className="absolute inset-0 grid place-items-center bg-graphite" role="img" aria-label={alt}>
          <Emblem className="h-14 w-14 text-flame/40" />
        </div>
      ) : (
        <picture>
          {entry && <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />}
          {entry && <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />}
          <img
            ref={ref}
            src={fallbackSrc}
            alt={alt}
            width={entry?.width}
            height={entry?.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            // @ts-expect-error — atributo válido em navegadores modernos; React 18 ainda não o tipa.
            fetchpriority={priority ? 'high' : 'auto'}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover',
              !priority && 'transition-opacity duration-700 ease-lux',
              !priority && !loaded && 'opacity-0',
              imgClassName,
            )}
          />
        </picture>
      )}
    </div>
  );
}
