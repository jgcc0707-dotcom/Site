import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Emblem } from '@/components/brand/Emblem';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { ChoiceGroup, TextArea, TextField } from '@/components/ui/Field';
import { WhatsAppIcon } from '@/components/ui/icons';
import { useToast } from '@/components/ui/Toast';
import { site } from '@/config/site';
import { formatTotal, maskPhone, plural } from '@/lib/format';
import { useCart } from '@/modules/cart/CartContext';
import { emptyCustomer, itemTitle, paymentAsksChange, type CartItem, type CustomerDetails } from '@/modules/cart/types';
import { buildOrderMessage, validateCustomer, whatsappUrl, type ValidationErrors } from '@/modules/cart/whatsapp';
import { useMenu } from '@/modules/menu/useMenu';
import { CartItemRow } from './CartItemRow';
import { RepeatOrder } from './RepeatOrder';
import { saveLastOrder } from '@/modules/cart/lastOrder';

type Step = 'itens' | 'dados' | 'enviado';
const CUSTOMER_KEY = 'tramonti:cliente:v1';

function loadCustomer(): CustomerDetails {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOMER_KEY) || 'null');
    if (!saved) return emptyCustomer;
    const payment = site.payments.some((p) => p.id === saved.payment) ? saved.payment : emptyCustomer.payment;
    return { ...emptyCustomer, ...saved, payment, notes: '', changeFor: '' };
  } catch {
    return emptyCustomer;
  }
}

export function CartDrawer() {
  const cart = useCart();
  const { items, count, subtotal, hasUnpricedItems, isOpen, close } = cart;
  const { menu } = useMenu();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('itens');
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [confirmClear, setConfirmClear] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setCustomer(loadCustomer());
  }, []);

  useEffect(() => {
    if (isOpen) {
      setConfirmClear(false);
      if (step === 'enviado' && items.length) setStep('itens');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!items.length && step === 'dados') setStep('itens');
  }, [items.length, step]);

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [step]);

  const update = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => {
    setCustomer((c) => ({ ...c, [key]: value }));
    if (errors[key as string]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const removeItem = (item: CartItem) => {
    const snapshot = items;
    cart.remove(item.key);
    toast({
      tone: 'info',
      title: `${itemTitle(item)} removido`,
      action: { label: 'Desfazer', onClick: () => cart.restore(snapshot) },
    });
  };

  const clearAll = () => {
    const snapshot = items;
    cart.clear();
    setConfirmClear(false);
    toast({ tone: 'info', title: 'Pedido limpo', action: { label: 'Desfazer', onClick: () => cart.restore(snapshot) } });
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateCustomer(customer);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      toast({ tone: 'error', title: 'Confira os dados do pedido', description: 'Alguns campos obrigatórios estão vazios.' });
      return;
    }
    try {
      const { notes: _n, changeFor: _c, ...persist } = customer;
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(persist));
    } catch {
      /* sem persistência disponível */
    }
    saveLastOrder(items);
    const message = buildOrderMessage(items, customer, {
      subtotal,
      hasUnpricedItems,
      menuIsExample: menu?.status === 'exemplo',
    });
    const url = whatsappUrl(message);
    // Sem "noopener" nas features: com ele window.open sempre retorna null e não
    // daria para detectar bloqueio de pop-up. O opener é anulado manualmente.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    // Pop-up bloqueado: o cliente continua no site e a próxima tela traz o link direto.
    setPopupBlocked(!win);
    setStep('enviado');
  };

  const title = step === 'itens' ? 'Seu pedido' : step === 'dados' ? 'Finalizar pedido' : 'Pedido enviado';

  return (
    <Dialog open={isOpen} onClose={close} title={title} variant="drawer">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-4 border-b border-cream/10 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          {step === 'dados' && (
            <button
              type="button"
              onClick={() => setStep('itens')}
              className="-ml-2 grid h-10 w-10 place-items-center text-cream/70 transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
              aria-label="Voltar para os itens"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div>
            <p aria-hidden className="font-display text-[1.75rem] leading-none text-cream">
              {title}
            </p>
            {step !== 'enviado' && count > 0 && (
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/60">
                {plural(count, 'item', 'itens')}
                {step === 'dados' && ' · etapa 2 de 2'}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
          aria-label="Fechar pedido"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      <div ref={body} className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'enviado' ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-full flex-col items-center justify-center py-16 text-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-flame text-ink">
                <Check className="h-7 w-7" strokeWidth={2.4} />
              </span>
              <p className="mt-8 font-display text-3xl text-cream">Quase lá!</p>
              <p className="mt-4 max-w-sm text-cream/70">
                {popupBlocked ? 'Seu pedido está pronto. Toque no botão abaixo para abrir o WhatsApp' : 'Abrimos o WhatsApp com o seu pedido já formatado'}{' '}
                e toque em <strong className="text-cream">enviar</strong> na conversa. A Tramonti confirma disponibilidade, taxa de entrega e
                tempo de preparo por lá.
              </p>
              <div className="mt-10 flex w-full flex-col gap-3">
                <a
                  href={whatsappUrl(
                    buildOrderMessage(items, customer, { subtotal, hasUnpricedItems, menuIsExample: menu?.status === 'exemplo' }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    popupBlocked
                      ? 'inline-flex h-14 items-center justify-center gap-2 bg-brand text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-brand-bright'
                      : 'inline-flex h-12 items-center justify-center gap-2 border border-cream/25 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-cream transition hover:border-flame hover:text-flame'
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" /> {popupBlocked ? 'Abrir o WhatsApp com o pedido' : 'Abrir o WhatsApp novamente'}
                </a>
                <Button
                  onClick={() => {
                    cart.clear();
                    setStep('itens');
                    close();
                    toast({ tone: 'success', title: 'Pedido finalizado', description: 'Bom apetite!' });
                  }}
                >
                  Já enviei — limpar pedido
                </Button>
                <button
                  type="button"
                  onClick={() => setStep('itens')}
                  className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/60 underline-offset-4 hover:text-cream hover:underline"
                >
                  Voltar e editar
                </button>
              </div>
            </motion.div>
          ) : items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-full flex-col items-center justify-center py-16 text-center"
            >
              <div className="relative">
                <Emblem className="h-24 w-24 text-flame/25" />
                <ShoppingBag className="absolute -bottom-1 -right-1 h-8 w-8 text-flame" strokeWidth={1.3} />
              </div>
              <p className="mt-8 font-display text-3xl text-cream">Seu pedido está vazio</p>
              <p className="mt-3 max-w-xs text-cream/60">Escolha suas pizzas no cardápio. Elas aparecem aqui para revisão antes do envio.</p>
              <RepeatOrder className="mt-8 max-w-sm" />
              <Button
                className="mt-9"
                onClick={() => {
                  close();
                  navigate('/cardapio');
                }}
              >
                Explorar cardápio
              </Button>
            </motion.div>
          ) : step === 'itens' ? (
            <motion.div key="items" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
              <ul className="divide-y divide-cream/10">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CartItemRow item={item} onRemove={removeItem} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </ul>
              <div className="border-t border-cream/10 py-5">
                {confirmClear ? (
                  <div className="flex flex-wrap items-center gap-3 text-sm" role="group" aria-label="Confirmar limpeza do pedido">
                    <span className="text-cream/70">Remover todos os itens?</span>
                    <button type="button" onClick={clearAll} className="font-semibold text-[#f0a3ad] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame">
                      Sim, limpar
                    </button>
                    <button type="button" autoFocus onClick={() => setConfirmClear(false)} className="text-cream/60 underline-offset-4 hover:text-cream hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame">
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="text-xs uppercase tracking-[0.2em] text-cream/60 underline-offset-4 transition hover:text-cream hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
                  >
                    Limpar pedido
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              id="checkout"
              noValidate
              onSubmit={send}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-6 py-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Nome" autoComplete="name" value={customer.name} onChange={(e) => update('name', e.target.value)} error={errors.name} />
                <TextField
                  label="Telefone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(18) 99999-9999"
                  value={customer.phone}
                  onChange={(e) => update('phone', maskPhone(e.target.value))}
                  error={errors.phone}
                />
              </div>

              <ChoiceGroup
                legend="Como deseja receber?"
                name="fulfillment"
                value={customer.fulfillment}
                onChange={(v) => update('fulfillment', v)}
                options={[
                  { value: 'entrega', label: 'Entrega' },
                  { value: 'retirada', label: 'Retirar no local' },
                ]}
              />

              <AnimatePresence initial={false} mode="wait">
                {customer.fulfillment === 'entrega' ? (
                  <motion.div
                    key="addr"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-[1fr_6.5rem] gap-x-4 gap-y-5 overflow-hidden p-px"
                  >
                    <TextField label="Rua / Avenida" autoComplete="address-line1" value={customer.street} onChange={(e) => update('street', e.target.value)} error={errors.street} />
                    <TextField label="Número" inputMode="numeric" value={customer.number} onChange={(e) => update('number', e.target.value)} error={errors.number} />
                    <TextField wrapperClassName="col-span-2" label="Bairro" autoComplete="address-level3" value={customer.neighborhood} onChange={(e) => update('neighborhood', e.target.value)} error={errors.neighborhood} />
                    <TextField wrapperClassName="col-span-2" label="Complemento" optional autoComplete="address-line2" placeholder="Apto, bloco, casa…" value={customer.complement} onChange={(e) => update('complement', e.target.value)} />
                    <TextField wrapperClassName="col-span-2" label="Ponto de referência" optional value={customer.reference} onChange={(e) => update('reference', e.target.value)} />
                  </motion.div>
                ) : (
                  <motion.p key="pickup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-l-2 border-flame/60 bg-graphite/60 px-4 py-3 text-sm text-cream/75">
                    Retirada em <strong className="font-semibold text-cream">{site.address.full}</strong>.
                  </motion.p>
                )}
              </AnimatePresence>

              <ChoiceGroup
                legend="Pagamento (na entrega ou retirada)"
                name="payment"
                value={customer.payment}
                onChange={(v) => update('payment', v)}
                options={site.payments.map((p) => ({ value: p.id, label: p.label }))}
              />
              {paymentAsksChange(customer.payment) && (
                <TextField label="Troco para" optional inputMode="decimal" placeholder="Ex.: R$ 100,00" value={customer.changeFor} onChange={(e) => update('changeFor', e.target.value)} />
              )}

              <TextArea label="Observações gerais" optional maxLength={300} placeholder="Algo que a cozinha ou o entregador precisa saber?" value={customer.notes} onChange={(e) => update('notes', e.target.value)} />

              <p className="text-xs leading-relaxed text-cream/60">
                Nenhum pagamento é feito pelo site. O pedido é enviado ao WhatsApp da Tramonti, que confirma valores, taxa de entrega e prazo.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Resumo + ação */}
      {items.length > 0 && step !== 'enviado' && (
        <div className="border-t border-flame/15 bg-graphite/70 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 backdrop-blur sm:px-7">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between text-cream/70">
              <dt>Subtotal ({plural(count, 'item', 'itens')})</dt>
              <dd className="tabular-nums">{formatTotal(subtotal, hasUnpricedItems)}</dd>
            </div>
            <div className="flex justify-between text-cream/60">
              <dt>Taxa de entrega</dt>
              <dd>a confirmar</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-cream/10 pt-3">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Total estimado</dt>
              <dd className="font-display text-3xl tabular-nums text-flame">
                {formatTotal(subtotal, hasUnpricedItems)}
                {hasUnpricedItems && subtotal > 0 && <span className="ml-1 text-sm text-cream/60">+ itens sob consulta</span>}
              </dd>
            </div>
          </dl>
          {step === 'itens' ? (
            <Button size="lg" className="mt-5 w-full" onClick={() => setStep('dados')}>
              Continuar
            </Button>
          ) : (
            <Button type="submit" form="checkout" size="lg" variant="green" className="mt-5 w-full">
              <WhatsAppIcon className="h-4 w-4" />
              Enviar pedido pelo WhatsApp
            </Button>
          )}
        </div>
      )}
    </Dialog>
  );
}
