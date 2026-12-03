import { AlertTriangle, ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { repo, UserError } from '../data';
import { brand } from '../lib/brand';
import { asset, brl, money, phoneMask, uuid } from '../lib/format';
import { useStore } from '../state/store';
import { Sheet } from './Sheet';

type Step = 'carrinho' | 'dados' | 'conferir';
interface Form { name: string; phone: string; mode: 'retirada' | 'entrega'; address: string; payment: string; notes: string }
const SAVED = 'mc:cliente:v1';

export function DemoNotice() {
  if (repo.mode !== 'demo') return null;
  return (
    <p role="note" className="flex gap-2 rounded-xl bg-laranja-soft px-3 py-2.5 text-[0.8rem] text-laranja-deep">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        <b>Demonstração:</b> o banco de dados ainda não foi conectado. Este pedido fica só neste navegador e <b>não chega à loja</b>.
      </span>
    </p>
  );
}

export function CartSheet() {
  const s = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState<Step>('carrinho');
  const [f, setF] = useState<Form>(() => {
    try {
      return { name: '', phone: '', mode: 'retirada', address: '', payment: '', notes: '', ...JSON.parse(localStorage.getItem(SAVED) || '{}') };
    } catch {
      return { name: '', phone: '', mode: 'retirada', address: '', payment: '', notes: '' };
    }
  });
  const [err, setErr] = useState<Partial<Record<keyof Form | 'form', string>>>({});
  const [sending, setSending] = useState(false);
  // chave de idempotência: a mesma enquanto este carrinho não for enviado (evita pedido duplicado)
  const key = useRef(uuid());

  useEffect(() => {
    if (!s.open) setTimeout(() => setStep('carrinho'), 300);
  }, [s.open]);
  const store = s.menu?.store;
  useEffect(() => {
    if (!store) return;
    setF((x) => ({ ...x, mode: store.pickup_enabled ? (x.mode === 'entrega' && store.delivery_enabled ? 'entrega' : 'retirada') : 'entrega' }));
  }, [store]);
  if (!store) return null;

  const fee = f.mode === 'entrega' ? store.delivery_fee : 0;
  const total = money(s.subtotal + fee);
  const removed = s.lines.length - s.valid.length;
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((x) => ({ ...x, [k]: v }));
    setErr((e) => ({ ...e, [k]: undefined, form: undefined }));
  };

  const validate = () => {
    const e: typeof err = {};
    if (f.name.trim().length < 2) e.name = 'Informe seu nome';
    const d = f.phone.replace(/\D/g, '');
    if (d.length < 10 || d.length > 11) e.phone = 'Informe um telefone com DDD';
    if (f.mode === 'entrega' && f.address.trim().length < 8) e.address = 'Informe o endereço completo';
    if (store.payment_methods.length && !store.payment_methods.includes(f.payment)) e.payment = 'Escolha como vai pagar';
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`ck-${first}`)?.focus();
    return !first;
  };

  const confirm = async () => {
    if (sending) return;
    setSending(true);
    setErr({});
    try {
      const r = await repo.placeOrder({
        idempotency_key: key.current,
        customer_name: f.name.trim(),
        customer_phone: f.phone,
        mode: f.mode,
        address: f.address.trim(),
        payment_method: f.payment,
        notes: f.notes.trim(),
        items: s.valid.map((l) => ({ product_id: l.productId, quantity: l.qty, notes: l.notes.trim() })),
      });
      try {
        const { name, phone, address } = f;
        localStorage.setItem(SAVED, JSON.stringify({ name, phone, address }));
        localStorage.setItem(`mc:pedido:${r.id}`, r.access_token);
      } catch {
        /* sem armazenamento */
      }
      key.current = uuid();
      s.clear();
      s.setOpen(false);
      nav(`/pedido/${r.id}?t=${r.access_token}`);
    } catch (e) {
      setErr({ form: e instanceof UserError ? e.message : 'Não conseguimos enviar o pedido. Verifique sua internet e tente de novo — ele não será duplicado.' });
    } finally {
      setSending(false);
    }
  };

  let body;
  let footer;
  if (!s.lines.length) {
    body = (
      <div className="px-6 pb-12 pt-16 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-creme-2 text-choco-3"><ShoppingBag className="h-7 w-7" /></span>
        <h2 className="mt-4 font-serif text-2xl font-semibold">Seu carrinho está vazio</h2>
        <p className="mt-2 text-sm text-choco-2">Que tal começar por um cookie quentinho?</p>
        <button type="button" className="btn-laranja mt-6" onClick={() => (s.setOpen(false), nav('/cardapio'))}>Ver cardápio</button>
      </div>
    );
  } else if (step === 'carrinho') {
    body = (
      <div className="px-5 pb-6 pt-6">
        <p className="font-script text-2xl text-laranja">Mille Cuca</p>
        <h2 className="font-serif text-3xl font-semibold">Seu carrinho</h2>
        {!store.accepting_orders && <p className="mt-3 rounded-xl bg-laranja-soft px-3 py-2 text-sm text-laranja-deep">A loja não está recebendo pedidos online neste momento.</p>}
        {removed > 0 && <p className="mt-3 rounded-xl bg-creme-2 px-3 py-2 text-sm">{removed} item(ns) saíram do carrinho porque ficaram indisponíveis.</p>}
        <ul className="mt-4 divide-y divide-linha">
          {s.valid.map((l) => (
            <li key={l.productId} className="flex gap-3 py-4">
              <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-creme-2">
                {l.product.image_url && <img src={asset(l.product.image_url)} alt="" className="h-full w-full object-cover" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <p className="font-serif text-[1.05rem] font-semibold leading-tight">{l.product.name}</p>
                  <p className="shrink-0 font-bold">{brl((l.product.price ?? 0) * l.qty)}</p>
                </div>
                <p className="text-xs text-choco-3">{brl(l.product.price ?? 0)} cada</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex h-9 items-center rounded-full border border-linha bg-white" role="group" aria-label={`Quantidade de ${l.product.name}`}>
                    <button type="button" aria-label="Diminuir" onClick={() => s.setQty(l.productId, l.qty - 1)} className="grid h-full w-9 place-items-center text-laranja"><Minus className="h-4 w-4" /></button>
                    <output className="w-6 text-center text-sm font-bold">{l.qty}</output>
                    <button type="button" aria-label="Aumentar" onClick={() => s.setQty(l.productId, l.qty + 1)} className="grid h-full w-9 place-items-center text-laranja"><Plus className="h-4 w-4" /></button>
                  </div>
                  <button type="button" aria-label={`Remover ${l.product.name}`} onClick={() => s.setQty(l.productId, 0)} className="grid h-9 w-9 place-items-center rounded-full text-choco-3 hover:bg-white hover:text-laranja-deep"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="sr-only" htmlFor={`obs-${l.productId}`}>Observação para {l.product.name}</label>
                <input id={`obs-${l.productId}`} value={l.notes} onChange={(e) => s.setNotes(l.productId, e.target.value)} placeholder="Observação (opcional)" className="input mt-2 h-9 text-sm" maxLength={140} />
              </div>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => (s.setOpen(false), nav('/cardapio'))} className="mt-2 text-sm font-bold text-laranja-deep">+ Adicionar mais itens</button>
      </div>
    );
    footer = (
      <>
        <div className="mb-3 flex justify-between text-lg font-bold"><span>Subtotal</span><span>{brl(s.subtotal)}</span></div>
        <button type="button" className="btn-laranja h-12 w-full" disabled={!s.valid.length || !store.accepting_orders} onClick={() => setStep('dados')}>Continuar</button>
      </>
    );
  } else if (step === 'dados') {
    const modes = [store.pickup_enabled && 'retirada', store.delivery_enabled && 'entrega'].filter(Boolean) as Form['mode'][];
    body = (
      <form className="px-5 pb-6 pt-6" onSubmit={(e) => (e.preventDefault(), validate() && setStep('conferir'))} noValidate id="ck-form">
        <button type="button" onClick={() => setStep('carrinho')} className="inline-flex items-center gap-1 text-sm font-semibold text-choco-2"><ArrowLeft className="h-4 w-4" /> Carrinho</button>
        <h2 className="mt-2 font-serif text-3xl font-semibold">Seus dados</h2>
        <div className="mt-5 grid gap-4">
          <div>
            <label className="label" htmlFor="ck-name">Nome</label>
            <input id="ck-name" className={`input ${err.name ? 'border-laranja-deep' : ''}`} value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" maxLength={60} aria-invalid={!!err.name} />
            {err.name && <p className="mt-1 text-xs font-semibold text-laranja-deep">{err.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="ck-phone">Telefone (WhatsApp)</label>
            <input id="ck-phone" className={`input ${err.phone ? 'border-laranja-deep' : ''}`} value={f.phone} onChange={(e) => set('phone', phoneMask(e.target.value))} inputMode="tel" autoComplete="tel" placeholder="(14) 99999-9999" aria-invalid={!!err.phone} />
            {err.phone && <p className="mt-1 text-xs font-semibold text-laranja-deep">{err.phone}</p>}
          </div>
          {modes.length > 1 && (
            <fieldset>
              <legend className="label">Como você quer receber?</legend>
              <div className="grid grid-cols-2 gap-2">
                {modes.map((m) => (
                  <label key={m} className="relative cursor-pointer">
                    <input type="radio" name="modo" className="peer sr-only" checked={f.mode === m} onChange={() => set('mode', m)} />
                    <span className="block rounded-xl border border-linha bg-white px-3 py-3 text-center text-sm font-bold transition peer-checked:border-laranja peer-checked:bg-laranja-soft peer-checked:text-laranja-deep peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-laranja">{m === 'retirada' ? 'Retirar na loja' : `Entrega (+ ${brl(store.delivery_fee)})`}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {modes.length === 1 && <p className="rounded-xl bg-white px-3 py-2.5 text-sm"><b>{modes[0] === 'retirada' ? 'Retirada na loja' : 'Entrega'}</b>{modes[0] === 'retirada' ? ` · ${brand.address}` : ''}</p>}
          {f.mode === 'entrega' && (
            <div>
              <label className="label" htmlFor="ck-address">Endereço completo</label>
              <textarea id="ck-address" rows={2} className={`input h-auto py-2.5 ${err.address ? 'border-laranja-deep' : ''}`} value={f.address} onChange={(e) => set('address', e.target.value)} autoComplete="street-address" />
              {err.address && <p className="mt-1 text-xs font-semibold text-laranja-deep">{err.address}</p>}
            </div>
          )}
          {store.payment_methods.length > 0 && (
            <fieldset id="ck-payment" tabIndex={-1}>
              <legend className="label">Forma de pagamento <span className="font-normal text-choco-3">(na retirada/entrega)</span></legend>
              <div className="flex flex-wrap gap-2">
                {store.payment_methods.map((p) => (
                  <label key={p} className="relative cursor-pointer">
                    <input type="radio" name="pag" className="peer sr-only" checked={f.payment === p} onChange={() => set('payment', p)} />
                    <span className="inline-flex h-10 items-center rounded-full border border-linha bg-white px-4 text-sm font-semibold transition peer-checked:border-choco peer-checked:bg-choco peer-checked:text-creme peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-laranja">{p}</span>
                  </label>
                ))}
              </div>
              {err.payment && <p className="mt-1 text-xs font-semibold text-laranja-deep">{err.payment}</p>}
            </fieldset>
          )}
          <div>
            <label className="label" htmlFor="ck-notes">Observações <span className="font-normal text-choco-3">(opcional)</span></label>
            <textarea id="ck-notes" rows={2} maxLength={300} className="input h-auto py-2.5" value={f.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Ex.: horário que vai retirar" />
          </div>
        </div>
      </form>
    );
    footer = <button type="submit" form="ck-form" className="btn-laranja h-12 w-full">Conferir pedido</button>;
  } else {
    body = (
      <div className="px-5 pb-6 pt-6">
        <button type="button" onClick={() => setStep('dados')} className="inline-flex items-center gap-1 text-sm font-semibold text-choco-2"><ArrowLeft className="h-4 w-4" /> Editar dados</button>
        <h2 className="mt-2 font-serif text-3xl font-semibold">Confira seu pedido</h2>
        <div className="mt-4"><DemoNotice /></div>
        <div className="card mt-4 p-4">
          <ul className="space-y-2 text-sm">
            {s.valid.map((l) => (
              <li key={l.productId} className="flex justify-between gap-3">
                <span><b>{l.qty}×</b> {l.product.name}{l.notes.trim() && <span className="block text-xs text-choco-3">Obs.: {l.notes.trim()}</span>}</span>
                <span className="shrink-0">{brl((l.product.price ?? 0) * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-1 border-t border-linha pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{brl(s.subtotal)}</dd></div>
            {f.mode === 'entrega' && <div className="flex justify-between"><dt>Entrega</dt><dd>{brl(fee)}</dd></div>}
            <div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd>{brl(total)}</dd></div>
          </dl>
        </div>
        <dl className="card mt-3 grid gap-2 p-4 text-sm">
          <div><dt className="text-xs text-choco-3">Nome</dt><dd className="font-semibold">{f.name}</dd></div>
          <div><dt className="text-xs text-choco-3">Telefone</dt><dd className="font-semibold">{f.phone}</dd></div>
          <div><dt className="text-xs text-choco-3">Recebimento</dt><dd className="font-semibold">{f.mode === 'retirada' ? `Retirada na loja — ${brand.address}` : `Entrega — ${f.address}`}</dd></div>
          {f.payment && <div><dt className="text-xs text-choco-3">Pagamento</dt><dd className="font-semibold">{f.payment} (na {f.mode === 'retirada' ? 'retirada' : 'entrega'})</dd></div>}
          {f.notes.trim() && <div><dt className="text-xs text-choco-3">Observações</dt><dd>{f.notes}</dd></div>}
        </dl>
        <p className="mt-3 text-xs text-choco-3">O valor final é calculado pela loja no momento do envio. O pedido só é preparado depois que a loja aceitar.</p>
        {err.form && <p role="alert" className="mt-3 rounded-xl bg-laranja-soft px-3 py-2.5 text-sm font-semibold text-laranja-deep">{err.form}</p>}
      </div>
    );
    footer = (
      <button type="button" className="btn-laranja h-12 w-full justify-between px-5" onClick={confirm} disabled={sending} aria-busy={sending}>
        <span>{sending ? 'Enviando…' : 'Confirmar pedido'}</span>
        <span>{brl(total)}</span>
      </button>
    );
  }

  return (
    <Sheet open={s.open} onClose={() => s.setOpen(false)} label="Carrinho" footer={footer}>
      {body}
    </Sheet>
  );
}
