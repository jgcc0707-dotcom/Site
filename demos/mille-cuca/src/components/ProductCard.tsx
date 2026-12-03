import { Plus } from 'lucide-react';
import { asset, brl } from '../lib/format';
import type { Product } from '../lib/types';
import { useStore } from '../state/store';
import { Tilt } from './fx3d';

/** Fotos em img/p/ são fotos reais da loja (cardápio do iFood); as demais são ilustrativas. */
const real = (u: string | null) => !!u && u.startsWith('img/p/');

export function ProductCard({ p, compact = false }: { p: Product; compact?: boolean }) {
  const { add, notify, lines } = useStore();
  const inCart = lines.find((l) => l.productId === p.id)?.qty ?? 0;
  const orderable = p.available && p.price != null;
  return (
    <Tilt className="h-full rounded-2xl" max={7}>
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-linha bg-white shadow-card transition duration-300 hover:shadow-lift">
      <div className={`relative overflow-hidden bg-creme-2 ${compact ? 'aspect-[4/3.4]' : 'aspect-[4/3]'}`}>
        {p.image_url ? (
          <img src={asset(p.image_url)} alt={real(p.image_url) ? p.name : `${p.name} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <span aria-hidden className="grid h-full w-full place-items-center bg-laranja-soft font-script text-4xl text-laranja">{p.name.replace(/^Mille /, '')}</span>
        )}
        {p.image_url && !real(p.image_url) && <span className="tag-ilus">Imagem ilustrativa</span>}
        {p.badge && <span className="absolute left-3 top-3 rounded-full bg-verde px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-creme">{p.badge}</span>}
        {!p.available && <span className="absolute inset-0 grid place-items-center bg-creme/70 text-sm font-bold uppercase tracking-[0.1em] text-choco">Esgotado hoje</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 text-center">
        <h3 className="font-serif text-[1.15rem] font-semibold leading-snug">{p.name}</h3>
        {!compact && p.description && <p className="mt-1 text-[0.85rem] leading-snug text-choco-2">{p.description}</p>}
        <p className={`mt-auto pt-3 font-bold ${p.price != null ? 'text-[1.05rem]' : 'text-[0.82rem] text-choco-3'}`}>{p.price != null ? brl(p.price) : 'Preço a confirmar'}</p>
        {!compact && (
          <button
            type="button"
            disabled={!orderable}
            onClick={() => (add(p.id), notify(`${p.name} no carrinho`))}
            className={`mx-auto mt-3 inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[0.75rem] font-bold uppercase tracking-[0.08em] transition disabled:cursor-not-allowed ${inCart ? 'bg-verde text-creme' : 'bg-choco text-creme hover:bg-laranja'} disabled:bg-creme-2 disabled:text-choco-3`}
            aria-label={orderable ? `Adicionar ${p.name} ao carrinho` : `${p.name} indisponível para pedido`}
          >
            {!orderable ? (p.available ? 'Em breve' : 'Esgotado') : inCart ? `No carrinho (${inCart})` : (<><Plus className="h-4 w-4" /> Adicionar</>)}
          </button>
        )}
      </div>
    </article>
    </Tilt>
  );
}
