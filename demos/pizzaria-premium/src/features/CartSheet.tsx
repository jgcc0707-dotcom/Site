import { AlertCircle, ArrowLeft, Check, Pencil, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { Field, Sheet, Stepper, useToast } from '../components/ui';
import { brl, parseMoney, phoneMask } from '../lib/format';
import { openStatus } from '../lib/hours';
import { cartTotals, unitPrice } from '../lib/pricing';
import { buildMessage, describeItem, whatsappLink, type CheckoutData } from '../lib/whatsapp';
import { useCart } from '../state/cart';
import { useCatalog } from '../state/catalog';

const SAVED = 'brasita:cliente:v1';
type Step = 'cart' | 'checkout' | 'sent';
type Errors = Partial<Record<keyof CheckoutData | 'form', string>>;

const empty: CheckoutData = { name: '', phone: '', mode: 'delivery', street: '', number: '', neighborhood: '', complement: '', reference: '', payment: '', changeFor: null, notes: '' };

export function CartSheet() {
  const { catalog } = useCatalog();
  const cart = useCart();
  const toast = useToast();
  const [step, setStep] = useState<Step>('cart');
  const [data, setData] = useState<CheckoutData>(() => {
    try {
      return { ...empty, ...JSON.parse(localStorage.getItem(SAVED) || '{}'), notes: '', changeFor: null, payment: '' };
    } catch {
      return empty;
    }
  });
  const [neighborhoodId, setNeighborhoodId] = useState<string>('');
  const [changeText, setChangeText] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [lastLink, setLastLink] = useState('');

  const s = catalog?.settings;
  const modes = useMemo(() => [...(s?.deliveryEnabled ? (['delivery'] as const) : []), ...(s?.pickupEnabled ? (['pickup'] as const) : [])], [s]);

  useEffect(() => {
    if (modes.length && !modes.includes(data.mode)) setData((d) => ({ ...d, mode: modes[0] }));
  }, [modes, data.mode]);
  useEffect(() => {
    if (!cart.cartOpen) setTimeout(() => setStep((st) => (st === 'sent' ? 'cart' : st)), 300);
  }, [cart.cartOpen]);

  if (!catalog || !s) return null;
  const byNeighborhood = s.deliveryFeeMode === 'by_neighborhood';
  const totals = cart.items.length ? cartTotals(cart.items, catalog, { mode: data.mode, neighborhoodId }) : { subtotal: 0, deliveryFee: 0, total: 0 };
  const isCash = !!data.payment && data.payment === s.cashMethod;
  const status = openStatus(s.hours);
  const belowMin = s.minOrder > 0 && totals.subtotal < s.minOrder;
  const set = <K extends keyof CheckoutData>(k: K, v: CheckoutData[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined, form: undefined }));
  };

  const removeItem = (id: string) => {
    const index = cart.items.findIndex((i) => i.id === id);
    const it = cart.remove(id);
    if (it) toast({ text: 'Item removido', action: { label: 'Desfazer', run: () => cart.restore(it, index) } });
  };

  const validate = (): Errors => {
    const e: Errors = {};
    const schema = z.object({
      name: z.string().trim().min(2, 'Informe seu nome'),
      phone: z.string().refine((v) => v.replace(/\D/g, '').length >= 10, 'Informe um telefone com DDD'),
    });
    const r = schema.safeParse(data);
    if (!r.success) r.error.issues.forEach((i) => (e[i.path[0] as keyof CheckoutData] = i.message));
    if (data.mode === 'delivery') {
      if (data.street.trim().length < 3) e.street = 'Informe a rua';
      if (!data.number.trim()) e.number = 'Informe o número';
      if (byNeighborhood ? !neighborhoodId : data.neighborhood.trim().length < 2) e.neighborhood = 'Informe o bairro';
    }
    if (s.paymentMethods.length && !data.payment) e.payment = 'Escolha a forma de pagamento';
    if (isCash && changeText.trim()) {
      const v = parseMoney(changeText);
      if (v == null || v < totals.total) e.changeFor = `O valor para troco deve ser maior que ${brl(totals.total)}`;
    }
    if (belowMin) e.form = `Pedido mínimo de ${brl(s.minOrder)} (sem a entrega).`;
    return e;
  };

  const send = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e).find((k) => k !== 'form');
      if (first) document.getElementById(`ck-${first}`)?.focus();
      return;
    }
    const final: CheckoutData = {
      ...data,
      neighborhood: byNeighborhood ? catalog.neighborhoods.find((n) => n.id === neighborhoodId)?.name ?? '' : data.neighborhood,
      changeFor: isCash && changeText.trim() ? parseMoney(changeText) : null,
      payment: data.payment,
    };
    try {
      const link = whatsappLink(s.whatsapp, buildMessage(cart.items, catalog, final, totals));
      try {
        const { name, phone, street, number, neighborhood, complement, reference, mode } = final;
        localStorage.setItem(SAVED, JSON.stringify({ name, phone, street, number, neighborhood, complement, reference, mode }));
      } catch {
        /* sem armazenamento */
      }
      setLastLink(link);
      window.open(link, '_blank', 'noopener');
      setStep('sent');
    } catch (err) {
      setErrors({ form: (err as Error).message });
    }
  };

  const finish = () => {
    cart.clear();
    cart.setCartOpen(false);
  };

  /* ---------------- conteúdo por etapa ---------------- */
  let body: JSX.Element;
  let footer: JSX.Element | undefined;

  if (step === 'sent') {
    body = (
      <div className="px-6 pb-10 pt-12 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ok text-white"><Check className="h-7 w-7" strokeWidth={2.6} /></span>
        <h2 className="mt-4 font-serif text-[2rem] leading-none">Pedido pronto no WhatsApp</h2>
        <p className="mx-auto mt-3 max-w-sm text-[0.92rem] leading-relaxed text-ink-2">Confira a mensagem e toque em <b>enviar</b>. A {s.storeName} confirma o pedido{totals.deliveryFee == null && data.mode === 'delivery' ? ', a taxa de entrega' : ''} e o tempo de preparo pela conversa.</p>
        <a href={lastLink} target="_blank" rel="noopener noreferrer" className="btn-primary mx-auto mt-6 w-full max-w-xs">Abrir o WhatsApp novamente</a>
        <button type="button" onClick={finish} className="mt-3 text-[0.88rem] font-semibold text-ink-2 underline underline-offset-2">Já enviei · limpar o pedido</button>
      </div>
    );
  } else if (!cart.items.length) {
    body = (
      <div className="px-6 pb-12 pt-14 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-paper text-ink-3"><ShoppingBag className="h-6 w-6" /></span>
        <h2 className="mt-4 font-serif text-[1.8rem] leading-none">Seu pedido está vazio</h2>
        <p className="mt-2 text-[0.9rem] text-ink-2">Escolha um sabor no cardápio para começar.</p>
        <Link to="/cardapio" onClick={() => cart.setCartOpen(false)} className="btn-primary mx-auto mt-6">Ver cardápio</Link>
      </div>
    );
  } else if (step === 'cart') {
    body = (
      <div className="px-4 pb-6 pt-6 md:px-5">
        <h2 className="pr-10 font-serif text-[2rem] leading-none">Seu pedido</h2>
        <p className="mt-1 text-[0.82rem] text-ink-3">{s.storeName}</p>
        {!status.open && (
          <p className="mt-4 flex gap-2 rounded-xl bg-brand-soft px-3 py-2.5 text-[0.82rem] text-brand-deep">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {status.text}. Você pode enviar o pedido; a loja responde quando abrir.
          </p>
        )}
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {cart.items.map((it) => {
            const d = describeItem(it, catalog);
            const product = it.choice.kind === 'pizza' ? catalog.products.find((p) => p.id === (it.choice as { flavorIds: string[] }).flavorIds[0]) : catalog.products.find((p) => p.id === (it.choice as { productId: string }).productId);
            return (
              <li key={it.id} className="py-4">
                <div className="flex justify-between gap-3">
                  <p className="text-[0.95rem] font-semibold">{d.title}</p>
                  <p className="shrink-0 text-[0.95rem]">{brl(unitPrice(it.choice, catalog) * it.quantity)}</p>
                </div>
                <ul className="mt-1 space-y-0.5 text-[0.8rem] leading-snug text-ink-3">{d.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[0.78rem] text-ink-3">{brl(unitPrice(it.choice, catalog))} cada</span>
                  <div className="flex items-center gap-1">
                    {product && (
                      <button type="button" onClick={() => cart.openProduct(product, it)} aria-label={`Editar ${d.title}`} className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-ink"><Pencil className="h-4 w-4" /></button>
                    )}
                    <button type="button" onClick={() => removeItem(it.id)} aria-label={`Remover ${d.title}`} className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-brand"><Trash2 className="h-4 w-4" /></button>
                    <Stepper small value={it.quantity} onChange={(n) => cart.setQty(it.id, n)} label={`Quantidade de ${d.title}`} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => cart.setCartOpen(false)} className="mt-4 text-[0.88rem] font-semibold text-brand">+ Continuar comprando</button>
        {belowMin && <p className="mt-4 rounded-xl bg-accent-soft px-3 py-2.5 text-[0.82rem]">Pedido mínimo: {brl(s.minOrder)}. Faltam {brl(s.minOrder - totals.subtotal)}.</p>}
      </div>
    );
    footer = (
      <>
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-[0.88rem] text-ink-2">Subtotal</span>
          <span className="text-[1.15rem] font-bold">{brl(totals.subtotal)}</span>
        </div>
        <button type="button" disabled={belowMin} onClick={() => setStep('checkout')} className="btn-primary h-12 w-full">Finalizar pedido</button>
      </>
    );
  } else {
    body = (
      <div className="px-4 pb-6 pt-5 md:px-5">
        <button type="button" onClick={() => setStep('cart')} className="inline-flex items-center gap-1 text-[0.85rem] font-semibold text-ink-2 hover:text-ink"><ArrowLeft className="h-4 w-4" /> Voltar ao pedido</button>
        <h2 className="mt-2 pr-10 font-serif text-[2rem] leading-none">Finalizar</h2>

        <fieldset className="mt-6">
          <legend className="text-[0.95rem] font-semibold">Seus dados</legend>
          <div className="mt-3 grid gap-3">
            <Field htmlFor="ck-name" label="Nome" error={errors.name}>
              <input id="ck-name" className={`input ${errors.name ? 'border-brand' : ''}`} value={data.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" aria-invalid={!!errors.name} />
            </Field>
            <Field htmlFor="ck-phone" label="Telefone (WhatsApp)" error={errors.phone}>
              <input id="ck-phone" className={`input ${errors.phone ? 'border-brand' : ''}`} value={data.phone} onChange={(e) => set('phone', phoneMask(e.target.value))} inputMode="tel" autoComplete="tel" placeholder="(18) 99999-9999" aria-invalid={!!errors.phone} />
            </Field>
          </div>
        </fieldset>

        {modes.length > 1 && (
          <fieldset className="mt-7">
            <legend className="text-[0.95rem] font-semibold">Como quer receber?</legend>
            <div role="radiogroup" className="mt-3 grid grid-cols-2 gap-2">
              {modes.map((m) => (
                <button key={m} type="button" role="radio" aria-checked={data.mode === m} onClick={() => set('mode', m)} className={`rounded-xl border px-3 py-3 text-left transition ${data.mode === m ? 'border-brand bg-brand-soft' : 'border-line bg-white hover:border-ink-3'}`}>
                  <span className={`block text-[0.9rem] font-semibold ${data.mode === m ? 'text-brand' : ''}`}>{m === 'delivery' ? 'Entrega' : 'Retirada'}</span>
                  <span className="block text-[0.74rem] text-ink-3">{m === 'delivery' ? (s.deliveryFeeMode === 'fixed' ? `Taxa ${brl(s.deliveryFee)}` : byNeighborhood ? 'Taxa por bairro' : 'Taxa a combinar') : s.address}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {data.mode === 'delivery' && (
          <fieldset className="mt-7">
            <legend className="text-[0.95rem] font-semibold">Endereço de entrega</legend>
            <div className="mt-3 grid grid-cols-[1fr_6.5rem] gap-3">
              <Field htmlFor="ck-street" label="Rua" error={errors.street}>
                <input id="ck-street" className={`input ${errors.street ? 'border-brand' : ''}`} value={data.street} onChange={(e) => set('street', e.target.value)} autoComplete="address-line1" />
              </Field>
              <Field htmlFor="ck-number" label="Número" error={errors.number}>
                <input id="ck-number" className={`input ${errors.number ? 'border-brand' : ''}`} value={data.number} onChange={(e) => set('number', e.target.value)} inputMode="numeric" />
              </Field>
            </div>
            <div className="mt-3 grid gap-3">
              <Field htmlFor="ck-neighborhood" label="Bairro" error={errors.neighborhood}>
                {byNeighborhood ? (
                  <select id="ck-neighborhood" className={`input ${errors.neighborhood ? 'border-brand' : ''}`} value={neighborhoodId} onChange={(e) => (setNeighborhoodId(e.target.value), setErrors((x) => ({ ...x, neighborhood: undefined })))}>
                    <option value="">Selecione o bairro</option>
                    {catalog.neighborhoods.map((n) => <option key={n.id} value={n.id}>{n.name} — {brl(n.fee)}</option>)}
                  </select>
                ) : (
                  <input id="ck-neighborhood" className={`input ${errors.neighborhood ? 'border-brand' : ''}`} value={data.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} autoComplete="address-level3" />
                )}
              </Field>
              <Field htmlFor="ck-complement" label="Complemento" optional>
                <input id="ck-complement" className="input" value={data.complement} onChange={(e) => set('complement', e.target.value)} placeholder="Apto, bloco, casa…" autoComplete="address-line2" />
              </Field>
              <Field htmlFor="ck-reference" label="Ponto de referência" optional>
                <input id="ck-reference" className="input" value={data.reference} onChange={(e) => set('reference', e.target.value)} />
              </Field>
            </div>
          </fieldset>
        )}

        <fieldset className="mt-7">
          <legend className="text-[0.95rem] font-semibold">Pagamento</legend>
          {s.paymentMethods.length ? (
            <>
              <div role="radiogroup" aria-describedby={errors.payment ? 'ck-payment-erro' : undefined} className="mt-3 flex flex-wrap gap-2">
                {s.paymentMethods.map((m, i) => (
                  <button key={m} id={i === 0 ? 'ck-payment' : undefined} type="button" role="radio" aria-checked={data.payment === m} onClick={() => set('payment', m)} className={`h-10 rounded-full border px-4 text-[0.88rem] transition ${data.payment === m ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink-3'}`}>
                    {m}
                  </button>
                ))}
              </div>
              {errors.payment && <p id="ck-payment-erro" className="mt-1 text-[0.75rem] font-medium text-brand">{errors.payment}</p>}
              {isCash && (
                <div className="mt-3">
                  <Field htmlFor="ck-changeFor" label="Troco para quanto?" optional error={errors.changeFor} hint="Deixe em branco se não precisar de troco.">
                    <input id="ck-changeFor" className={`input ${errors.changeFor ? 'border-brand' : ''}`} value={changeText} onChange={(e) => (setChangeText(e.target.value), setErrors((x) => ({ ...x, changeFor: undefined })))} inputMode="decimal" placeholder="Ex.: 100,00" />
                  </Field>
                </div>
              )}
            </>
          ) : (
            <p className="mt-2 text-[0.85rem] text-ink-2">A forma de pagamento é combinada com a pizzaria pelo WhatsApp.</p>
          )}
        </fieldset>

        <div className="mt-7">
          <Field htmlFor="ck-notes" label="Observações do pedido" optional>
            <textarea id="ck-notes" rows={2} maxLength={300} className="input h-auto resize-none py-2.5" value={data.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Ex.: interfone, portão azul…" />
          </Field>
        </div>

        <dl className="mt-7 space-y-1.5 rounded-xl bg-paper p-4 text-[0.9rem]">
          <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd className="">{brl(totals.subtotal)}</dd></div>
          {data.mode === 'delivery' && (
            <div className="flex justify-between"><dt className="text-ink-2">Taxa de entrega</dt><dd className="">{totals.deliveryFee == null ? <span className="text-ink-3">{byNeighborhood ? 'escolha o bairro' : 'a combinar'}</span> : brl(totals.deliveryFee)}</dd></div>
          )}
          <div className="flex justify-between border-t border-line pt-2 text-[1.05rem] font-bold"><dt>Total</dt><dd className="">{brl(totals.total)}{data.mode === 'delivery' && totals.deliveryFee == null ? <span className="text-[0.8rem] font-normal text-ink-3"> + entrega</span> : null}</dd></div>
        </dl>
        {errors.form && <p role="alert" className="mt-3 text-[0.85rem] font-medium text-brand">{errors.form}</p>}
        <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-3">Ao enviar, abrimos o WhatsApp da {s.storeName} com o pedido pronto. A pizzaria confirma tudo pela conversa.</p>
      </div>
    );
    footer = (
      <button type="button" onClick={send} className="btn-primary h-12 w-full justify-between px-4">
        <span>Enviar pedido pelo WhatsApp</span>
        <span className="">{brl(totals.total)}</span>
      </button>
    );
  }

  return (
    <Sheet open={cart.cartOpen} onClose={() => cart.setCartOpen(false)} label="Seu pedido" footer={footer} side>
      {body}
    </Sheet>
  );
}
