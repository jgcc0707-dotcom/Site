import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset, brl } from '../lib/format';
import type { Product } from '../lib/types';
import { useStore } from '../state/store';

/** Carrossel 3D (coverflow): o card do centro em destaque, os vizinhos girados em perspectiva. */
export function Coverflow({ items }: { items: Product[] }) {
  const { add, notify } = useStore();
  const [i, setI] = useState(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = items.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  if (!n) return <div className="h-[420px]" />;
  return (
    <div
      className="relative select-none"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques do cardápio"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null)}
      onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
      onPointerMove={(e) => {
        const d = drag.current;
        if (d && Math.abs(e.clientX - d.x) > 50) {
          go(e.clientX < d.x ? 1 : -1);
          d.x = e.clientX;
          d.moved = true;
        }
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
      style={{ touchAction: 'pan-y' }}
    >
      <div className="relative mx-auto h-[430px] w-full max-w-[1000px] [perspective:1400px]">
        {items.map((p, k) => {
          let o = k - i;
          if (o > n / 2) o -= n;
          if (o < -n / 2) o += n;
          const a = Math.abs(o);
          const orderable = p.price != null && p.available;
          return (
            <article
              key={p.id}
              aria-hidden={o !== 0}
              onClick={() => o !== 0 && !drag.current?.moved && setI(k)}
              className="absolute left-1/2 top-0 flex w-[min(250px,68vw)] flex-col overflow-hidden bg-white text-choco shadow-[0_30px_60px_-25px_rgba(0,0,0,.7)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{
                transform: `translateX(-50%) translateX(${o * 62}%) translateZ(${-a * 170}px) rotateY(${-o * 32}deg)`,
                opacity: a > 2 ? 0 : 1,
                filter: a ? `brightness(${1 - a * 0.22})` : 'none',
                zIndex: 10 - a,
                pointerEvents: a > 2 ? 'none' : 'auto',
                cursor: o ? 'pointer' : 'default',
              }}
            >
              <div className="relative aspect-[4/3.5] overflow-hidden bg-creme-2">
                {p.image_url && <img src={asset(p.image_url)} alt={`${p.name} (imagem ilustrativa)`} draggable={false} className="h-full w-full object-cover" />}
                {p.badge && <span className="absolute left-2 top-2 bg-laranja px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-white">{p.badge}</span>}
                <span className="tag-ilus">Imagem ilustrativa</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-serif text-lg font-semibold leading-tight text-laranja-deep">{p.name}</h3>
                <p className="mt-1.5 line-clamp-2 min-h-[2.4em] text-[0.8rem] leading-snug text-choco-2">{p.description || 'Consulte no cardápio.'}</p>
                <p className={`mt-2 text-sm font-bold ${p.price == null ? 'text-choco-3' : ''}`}>{p.price == null ? 'Preço a confirmar' : brl(p.price)}</p>
                {orderable ? (
                  <button type="button" tabIndex={o ? -1 : 0} onClick={(e) => (e.stopPropagation(), add(p.id), notify(`${p.name} no carrinho`))} aria-label={`Adicionar ${p.name} ao pedido`} className="mt-3 inline-flex items-center justify-between border-t border-linha pt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition hover:text-laranja-deep">
                    Adicionar <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <Link to="/cardapio" tabIndex={o ? -1 : 0} className="mt-3 inline-flex items-center justify-between border-t border-linha pt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition hover:text-laranja-deep">
                    Ver no cardápio <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Destaque anterior" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-laranja hover:bg-laranja"><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex gap-1.5" aria-hidden>
          {items.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-laranja' : 'w-1.5 bg-white/30'}`} />)}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Próximo destaque" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-laranja hover:bg-laranja"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <p className="sr-only" aria-live="polite">{items[i].name}, {i + 1} de {n}</p>
    </div>
  );
}
