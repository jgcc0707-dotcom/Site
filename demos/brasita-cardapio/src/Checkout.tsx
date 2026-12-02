import { AlertCircle, Check, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Bag } from './bag';
import { casa, brl, wa } from './data';
import { Stepper } from './ItemSheet';
import { Sheet } from './Sheet';

const phoneMask = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

type Form = { nome: string; telefone: string; rua: string; bairro: string; complemento: string; obs: string };
const empty: Form = { nome: '', telefone: '', rua: '', bairro: '', complemento: '', obs: '' };

function Field({ id, label, value, onChange, error, optional, ...rest }: { id: keyof Form; label: string; value: string; onChange: (v: string) => void; error?: string; optional?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'id'>) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="text-[0.8rem] font-medium text-tinta-2">
        {label} {optional && <span className="font-normal text-tinta-3">(opcional)</span>}
      </label>
      <input
        id={`f-${id}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `e-${id}` : undefined}
        className={`mt-1 h-11 w-full rounded-lg border bg-white px-3 outline-none transition focus:border-tinta-2 ${error ? 'border-vinho' : 'border-linha'}`}
        {...rest}
      />
      {error && <p id={`e-${id}`} className="mt-1 text-[0.75rem] font-medium text-vinho">{error}</p>}
    </div>
  );
}

export function Checkout({ bag, open, onClose, status }: { bag: Bag; open: boolean; onClose: () => void; status: { open: boolean; text: string } }) {
  const [f, setF] = useState<Form>(() => {
    try {
      return { ...empty, ...JSON.parse(localStorage.getItem('brasita:cliente') || '{}'), obs: '' };
    } catch {
      return empty;
    }
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [mode, setMode] = useState<'Entrega' | 'Retirada'>('Entrega');
  const set = (k: keyof Form) => (v: string) => {
    setF((x) => ({ ...x, [k]: k === 'telefone' ? phoneMask(v) : v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const message = () => {
    const l = [`*Pedido — ${casa.name}*`, ''];
    bag.items.forEach((i) => {
      l.push(`*${i.qty}x ${i.title}* — ${brl(i.unit * i.qty)}`);
      i.details.forEach((d) => l.push(`   • ${d}`));
    });
    l.push('', `Subtotal: ${brl(bag.total)}`, ...(mode === 'Entrega' ? ['Taxa de entrega: a combinar'] : []), '', `*${mode === 'Entrega' ? 'Entrega' : 'Retirada no local'}*`, `*Nome:* ${f.nome.trim()}`, `*Telefone:* ${f.telefone}`);
    if (mode === 'Entrega') l.push(`*Endereço:* ${f.rua.trim()} — ${f.bairro.trim()}`);
    if (mode === 'Entrega' && f.complemento.trim()) l.push(`*Complemento/referência:* ${f.complemento.trim()}`);
    if (f.obs.trim()) l.push(`*Observações:* ${f.obs.trim()}`);
    return l.join('\n');
  };

  const submit = async () => {
    const e: typeof errors = {};
    if (f.nome.trim().length < 2) e.nome = 'Informe seu nome';
    if (f.telefone.replace(/\D/g, '').length < 10) e.telefone = 'Informe um telefone com DDD';
    if (mode === 'Entrega' && f.rua.trim().length < 4) e.rua = 'Informe rua e número';
    if (mode === 'Entrega' && f.bairro.trim().length < 2) e.bairro = 'Informe o bairro';
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    try {
      const { obs: _obs, ...keep } = f;
      localStorage.setItem('brasita:cliente', JSON.stringify(keep));
    } catch {
      /* sem armazenamento */
    }
    window.open(wa(message()), '_blank', 'noopener');
    setSent(true);
  };

  const close = () => {
    onClose();
    if (sent) {
      bag.clear();
      setTimeout(() => setSent(false), 300);
    }
  };

  if (sent)
    return (
      <Sheet open={open} onClose={close} label="Pedido enviado">
        <div className="px-5 pb-8 pt-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-aberto text-white">
            <Check className="h-7 w-7" strokeWidth={2.6} />
          </span>
          <h2 className="mt-4 text-[1.2rem] font-bold">Pedido aberto no WhatsApp</h2>
          <p className="mx-auto mt-2 max-w-sm text-[0.9rem] leading-relaxed text-tinta-2">Confira a mensagem e toque em enviar. A Brasita confirma valores, taxa de entrega e forma de pagamento pela conversa.</p>
          <a href={wa(message())} target="_blank" rel="noopener noreferrer" className="mx-auto mt-6 flex h-11 max-w-xs items-center justify-center rounded-lg bg-vinho text-[0.92rem] font-semibold text-white">Abrir o WhatsApp de novo</a>
          <button type="button" onClick={close} className="mt-3 text-[0.88rem] font-semibold text-tinta-2 underline underline-offset-2">Fechar e limpar sacola</button>
        </div>
      </Sheet>
    );

  return (
    <Sheet
      open={open}
      onClose={onClose}
      label="Sua sacola"
      footer={
        bag.items.length > 0 && (
          <>
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-[0.85rem] text-tinta-2">{mode === 'Entrega' ? 'Total sem entrega' : 'Total'}</span>
              <span className="text-[1.1rem] font-bold tabular-nums">{brl(bag.total)}</span>
            </div>
            <button type="button" onClick={submit} className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-vinho text-[0.95rem] font-semibold text-white transition hover:bg-vinho-deep active:scale-[0.99]">
              Enviar pedido pelo WhatsApp
            </button>
          </>
        )
      }
    >
      <div className="px-4 pb-6 pt-5">
        <h2 className="pr-10 text-[1.2rem] font-bold">Sua sacola</h2>
        <p className="text-[0.82rem] text-tinta-3">{casa.name}</p>

        {!status.open && (
          <p className="mt-4 flex gap-2 rounded-lg bg-vinho-soft px-3 py-2.5 text-[0.82rem] text-vinho-deep">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {status.text}. Você pode montar o pedido agora e enviar quando a pizzaria abrir.
            </span>
          </p>
        )}

        {bag.items.length === 0 ? (
          <p className="py-14 text-center text-[0.9rem] text-tinta-3">Sua sacola está vazia.</p>
        ) : (
          <>
            <ul className="mt-4 divide-y divide-linha border-y border-linha">
              {bag.items.map((i) => (
                <li key={i.id} className="py-3.5">
                  <div className="flex justify-between gap-3">
                    <p className="text-[0.92rem] font-semibold">{i.title}</p>
                    <p className="shrink-0 text-[0.92rem] tabular-nums">{brl(i.unit * i.qty)}</p>
                  </div>
                  <ul className="mt-1 space-y-0.5 text-[0.78rem] leading-snug text-tinta-3">
                    {i.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[0.78rem] tabular-nums text-tinta-3">{brl(i.unit)} cada</span>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => bag.setQty(i.id, 0)} aria-label={`Remover ${i.title}`} className="grid h-9 w-9 place-items-center text-tinta-3 hover:text-vinho">
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <Stepper value={i.qty} onChange={(n) => bag.setQty(i.id, n)} label={`Quantidade de ${i.title}`} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-1.5 text-[0.88rem]">
              <div className="flex justify-between"><dt className="text-tinta-2">Subtotal</dt><dd className="tabular-nums">{brl(bag.total)}</dd></div>
              {mode === 'Entrega' && <div className="flex justify-between"><dt className="text-tinta-2">Taxa de entrega</dt><dd className="text-tinta-3">a combinar</dd></div>}
            </dl>

            <h3 className="mt-7 text-[0.95rem] font-semibold">Seus dados</h3>
            <div className="mt-3 grid gap-3">
              <Field id="nome" label="Nome" value={f.nome} onChange={set('nome')} error={errors.nome} autoComplete="name" />
              <Field id="telefone" label="Telefone" value={f.telefone} onChange={set('telefone')} error={errors.telefone} inputMode="tel" autoComplete="tel" placeholder="(18) 99999-9999" />
            </div>

            <h3 className="mt-7 text-[0.95rem] font-semibold">Como quer receber?</h3>
            <div role="radiogroup" aria-label="Entrega ou retirada" className="mt-3 grid grid-cols-2 gap-2">
              {(['Entrega', 'Retirada'] as const).map((m) => (
                <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={`rounded-lg border px-3 py-2.5 text-left text-[0.88rem] transition ${mode === m ? 'border-vinho bg-vinho-soft font-semibold text-vinho' : 'border-linha bg-white'}`}>
                  {m === 'Entrega' ? 'Entrega' : 'Retirada no local'}
                  <span className="block text-[0.72rem] font-normal text-tinta-3">{m === 'Entrega' ? 'Taxa a combinar' : casa.address}</span>
                </button>
              ))}
            </div>
            {mode === 'Entrega' && (
              <div className="mt-3 grid gap-3">
                <Field id="rua" label="Rua e número" value={f.rua} onChange={set('rua')} error={errors.rua} autoComplete="address-line1" />
                <Field id="bairro" label="Bairro" value={f.bairro} onChange={set('bairro')} error={errors.bairro} autoComplete="address-level3" />
                <Field id="complemento" label="Complemento ou ponto de referência" value={f.complemento} onChange={set('complemento')} optional autoComplete="address-line2" />
              </div>
            )}

            <h3 className="mt-7 text-[0.95rem] font-semibold">Observações do pedido</h3>
            <textarea value={f.obs} onChange={(e) => set('obs')(e.target.value)} rows={2} maxLength={200} placeholder="Ex.: troco, interfone, portão azul…" aria-label="Observações do pedido" className="mt-2 w-full resize-none rounded-lg border border-linha p-3 outline-none placeholder:text-tinta-3 focus:border-tinta-2" />
            {errors.obs && <p role="alert" className="mt-1 text-[0.78rem] font-medium text-vinho">{errors.obs}</p>}

            <p className="mt-5 text-[0.75rem] leading-relaxed text-tinta-3">
              O pedido abre no WhatsApp da Brasita ({casa.phone.display}), que confirma valores, taxa de entrega e forma de pagamento.
            </p>
          </>
        )}
      </div>
    </Sheet>
  );
}
