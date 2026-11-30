import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { site } from '@/config/site';
import { cn } from '@/lib/format';

/**
 * Mapa com "fachada": o iframe do Google Maps (pesado) só é carregado quando
 * o visitante pede — preserva LCP/INP e evita cookies de terceiros sem interação.
 */
export function MapEmbed({ className }: { className?: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className={cn('relative overflow-hidden border border-flame/15 bg-ink', className)}>
      {active ? (
        <iframe
          title={`Mapa: ${site.address.full}`}
          src={site.maps.embed}
          className="absolute inset-0 h-full w-full grayscale-[0.6] invert-[0.9] hue-rotate-180 contrast-[0.9]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame"
        >
          {/* Traçado estilizado de ruas — puramente decorativo */}
          <svg aria-hidden className="absolute inset-0 h-full w-full text-cream/[0.07]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 400" fill="none" stroke="currentColor">
            <path d="M-20 120 L420 60M-20 260 L420 200M-20 360 L420 330M80 -20 L120 420M220 -20 L250 420M330 -20 L340 420" strokeWidth="10" />
            <path d="M-20 190 L420 130M150 -20 L180 420M-20 40 L420 0" strokeWidth="4" />
            <path d="M0 300 C 120 250, 260 300, 400 240" strokeWidth="16" className="text-flame/10" stroke="currentColor" />
          </svg>
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-brand text-cream shadow-[0_0_0_10px_rgba(121,31,43,0.25)] transition duration-500 group-hover:shadow-[0_0_0_16px_rgba(121,31,43,0.2)]">
            <MapPin className="h-7 w-7" strokeWidth={1.5} />
          </span>
          <span className="relative max-w-xs">
            <span className="block font-display text-2xl text-cream">{site.address.street}</span>
            <span className="mt-1 block text-sm text-cream/60">
              {site.address.neighborhood} · {site.address.city} – {site.address.state}
            </span>
          </span>
          <span className="relative text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-flame">Ver no mapa interativo</span>
        </button>
      )}
    </div>
  );
}
