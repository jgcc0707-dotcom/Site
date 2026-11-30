import { MessageSquarePlus, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import { Picture } from '@/components/ui/Picture';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/modules/cart/CartContext';
import { itemTitle, type CartItem } from '@/modules/cart/types';

export function CartItemRow({ item, onRemove }: { item: CartItem; onRemove: (item: CartItem) => void }) {
  const { setQty, setSize, setNote } = useCart();
  const [editingNote, setEditingNote] = useState(false);
  const [draft, setDraft] = useState(item.note);
  const sizeId = useId();
  const noteId = useId();

  const lineTotal = item.unitPrice == null ? null : item.unitPrice * item.qty;

  return (
    <li className="flex gap-4 py-5">
      <div className="relative h-20 w-20 shrink-0">
        <Picture src={item.image} alt="" sizes="80px" aspect="1/1" className="h-20 w-20" />
        {item.half && (
          <>
            <div className="absolute inset-0 [clip-path:inset(0_0_0_50%)]">
              <Picture src={item.half.image} alt="" sizes="80px" aspect="1/1" className="h-20 w-20" />
            </div>
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-cream" />
          </>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-xl leading-tight text-cream">{itemTitle(item)}</p>
          <p className="shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-flame">{formatPrice(lineTotal)}</p>
        </div>

        {item.sizes.length > 1 ? (
          <div className="mt-2">
            <label htmlFor={sizeId} className="sr-only">
              Tamanho de {itemTitle(item)}
            </label>
            <select
              id={sizeId}
              value={item.sizeId}
              onChange={(e) => {
                const s = item.sizes.find((x) => x.id === e.target.value);
                if (s) setSize(item.key, s);
              }}
              className="w-full max-w-[15rem] cursor-pointer appearance-none border border-cream/15 bg-graphite bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%23C6A36A%22/></svg>')] bg-[length:10px_6px] bg-[right_0.8rem_center] bg-no-repeat py-2 pl-3 pr-8 text-sm text-cream/85 transition focus:border-flame focus:outline-none focus:ring-1 focus:ring-flame"
            >
              {item.sizes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                  {s.detail ? ` · ${s.detail}` : ''} — {formatPrice(s.price)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="mt-1 text-sm text-cream/65">
            {item.sizeLabel}
            {item.sizeDetail ? ` · ${item.sizeDetail}` : ''}
          </p>
        )}

        {item.note && !editingNote && (
          <p className="mt-2 border-l border-flame/40 pl-3 text-[0.82rem] italic text-cream/65">{item.note}</p>
        )}

        {editingNote && (
          <div className="mt-3">
            <label htmlFor={noteId} className="sr-only">
              Observação para {itemTitle(item)}
            </label>
            <textarea
              id={noteId}
              autoFocus
              value={draft}
              maxLength={200}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ex.: sem cebola, bem assada…"
              className="min-h-[4.5rem] w-full resize-none border border-cream/15 bg-graphite px-3 py-2 text-sm text-cream placeholder:text-cream/45 focus:border-flame focus:outline-none focus:ring-1 focus:ring-flame"
            />
            <div className="mt-2 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setNote(item.key, draft);
                  setEditingNote(false);
                }}
                className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-flame hover:text-flame-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
              >
                Salvar
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(item.note);
                  setEditingNote(false);
                }}
                className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-cream/60 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <QuantityStepper
            size="sm"
            min={0}
            value={item.qty}
            onChange={(n) => (n < 1 ? onRemove(item) : setQty(item.key, n))}
            label={`Quantidade de ${itemTitle(item)}`}
          />
          {!editingNote && (
            <button
              type="button"
              onClick={() => {
                setDraft(item.note);
                setEditingNote(true);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 text-xs text-cream/60 transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              {item.note ? 'Editar obs.' : 'Observação'}
            </button>
          )}
          <button
            type="button"
            onClick={() => onRemove(item)}
            className="ml-auto inline-flex min-h-9 items-center gap-1.5 text-xs text-cream/60 transition hover:text-[#f0a3ad] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
            aria-label={`Remover ${itemTitle(item)} do pedido`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden min-[400px]:inline">Remover</span>
          </button>
        </div>
      </div>
    </li>
  );
}
