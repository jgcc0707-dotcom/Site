import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Dialog } from '../components/Dialog';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { orderMessage, waUrl } from './messages';
import { brl, useOrder } from './OrderContext';

export function OrderDrawer() {
  const { lines, total, open, setOpen, setQty, remove, clear, count } = useOrder();
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Seu pedido" side>
      <div className="border-b border-forest/10 px-6 pb-5 pt-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-tangerine-deep">Astrud</p>
        <h2 className="mt-1 font-logo text-4xl">Seu pedido</h2>
      </div>
      <div className="flex-1 overflow-y-auto px-6">
        {lines.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-logo text-2xl">Nenhum item ainda</p>
            <p className="mt-2 text-sm text-forest/65">Escolha no cardápio e monte seu pedido.</p>
            <a href="#cardapio" onClick={() => setOpen(false)} className="mt-6 inline-flex h-11 items-center rounded-full bg-forest px-6 text-sm font-semibold text-cream">
              Ver cardápio
            </a>
          </div>
        ) : (
          <ul className="divide-y divide-forest/10">
            <AnimatePresence initial={false}>
              {lines.map((l) => (
                <motion.li key={l.key} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{l.name}</p>
                      {l.variant && <p className="text-sm text-forest/60">{l.variant}</p>}
                    </div>
                    <p className="font-semibold tabular-nums">{brl(l.unitPrice * l.qty)}</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div role="group" aria-label={`Quantidade de ${l.name}`} className="inline-flex items-center rounded-full border border-forest/15">
                      <button type="button" aria-label="Diminuir" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <output className="w-7 text-center text-sm font-semibold tabular-nums">{l.qty}</output>
                      <button type="button" aria-label="Aumentar" onClick={() => setQty(l.key, l.qty + 1)} className="grid h-9 w-9 place-items-center">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button type="button" onClick={() => remove(l.key)} aria-label={`Remover ${l.name}`} className="inline-flex items-center gap-1 text-xs text-forest/55 hover:text-[#B81D30]">
                      <Trash2 className="h-3.5 w-3.5" /> Remover
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {lines.length > 0 && (
          <div className="space-y-4 py-5">
            <label className="block text-sm">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest/60">Seu nome</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1 w-full rounded-xl border border-forest/15 bg-white/60 px-4 py-3 outline-none focus:border-tangerine focus:ring-2 focus:ring-tangerine/30" />
            </label>
            <label className="block text-sm">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest/60">Observações</span>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-1 w-full resize-none rounded-xl border border-forest/15 bg-white/60 px-4 py-3 outline-none focus:border-tangerine focus:ring-2 focus:ring-tangerine/30" />
            </label>
            {confirmClear ? (
              <p className="text-sm">
                Limpar todos os itens?{' '}
                <button type="button" className="font-semibold text-[#B81D30]" onClick={() => (clear(), setConfirmClear(false))}>
                  Sim
                </button>{' '}
                ·{' '}
                <button type="button" className="text-forest/60" onClick={() => setConfirmClear(false)}>
                  Cancelar
                </button>
              </p>
            ) : (
              <button type="button" onClick={() => setConfirmClear(true)} className="text-xs text-forest/55 underline-offset-4 hover:underline">
                Limpar pedido
              </button>
            )}
          </div>
        )}
      </div>
      {lines.length > 0 && (
        <div className="border-t border-forest/10 bg-cream-2 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-forest/70">Total estimado ({count} {count === 1 ? 'item' : 'itens'})</span>
            <span className="font-logo text-3xl tabular-nums">{brl(total)}</span>
          </div>
          <a
            href={waUrl(orderMessage(lines, total, { name, notes }))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-forest text-sm font-semibold text-cream transition hover:bg-forest-light"
          >
            <WhatsAppIcon className="h-4 w-4" /> Enviar pedido pelo WhatsApp
          </a>
          <p className="mt-2 text-center text-[0.7rem] text-forest/55">O restaurante confirma o pedido pelo WhatsApp.</p>
        </div>
      )}
    </Dialog>
  );
}
