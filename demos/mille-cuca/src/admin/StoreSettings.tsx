import { useEffect, useState } from 'react';
import { repo } from '../data';
import type { Settings } from '../lib/types';

export function StoreSettings() {
  const [s, setS] = useState<Settings | null>(null);
  const [msg, setMsg] = useState('');
  const [methods, setMethods] = useState('');
  useEffect(() => {
    repo.loadSettings().then((x) => (setS(x), setMethods(x.payment_methods.join(', '))));
  }, []);
  if (!s) return <p className="py-10 text-center text-choco-3">Carregando…</p>;
  const save = async () => {
    try {
      const fee = Number(String(s.delivery_fee).replace(',', '.'));
      if (!s.pickup_enabled && !s.delivery_enabled) return setMsg('Ative retirada ou entrega.');
      await repo.saveSettings({ ...s, delivery_fee: fee >= 0 ? fee : 0, payment_methods: methods.split(',').map((m) => m.trim()).filter(Boolean) });
      setMsg('Configurações salvas.');
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  const tog = (k: 'accepting_orders' | 'pickup_enabled' | 'delivery_enabled', l: string, hint?: string) => (
    <label className="flex items-start gap-3">
      <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#1E4630]" checked={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.checked })} />
      <span><b>{l}</b>{hint && <span className="block text-xs text-choco-3">{hint}</span>}</span>
    </label>
  );
  return (
    <div className="card max-w-xl space-y-5 p-6">
      <h1 className="font-serif text-2xl font-semibold">Loja</h1>
      {tog('accepting_orders', 'Recebendo pedidos online', 'Desligue para pausar os pedidos pelo site (o cardápio continua visível).')}
      {tog('pickup_enabled', 'Retirada na loja')}
      {tog('delivery_enabled', 'Entrega')}
      {s.delivery_enabled && (
        <div><label className="label" htmlFor="s-fee">Taxa de entrega (R$)</label><input id="s-fee" inputMode="decimal" className="input" value={String(s.delivery_fee)} onChange={(e) => setS({ ...s, delivery_fee: e.target.value as unknown as number })} /></div>
      )}
      <div><label className="label" htmlFor="s-pay">Formas de pagamento</label><input id="s-pay" className="input" value={methods} onChange={(e) => setMethods(e.target.value)} /><p className="mt-1 text-xs text-choco-3">Separe por vírgula. O pagamento é feito na retirada/entrega.</p></div>
      <div><label className="label" htmlFor="s-mail">E-mail para aviso de novos pedidos</label><input id="s-mail" type="email" className="input" value={s.notify_email} onChange={(e) => setS({ ...s, notify_email: e.target.value })} /><p className="mt-1 text-xs text-choco-3">Funciona depois de configurar o envio de e-mail (veja o README).</p></div>
      <button type="button" className="btn-laranja" onClick={save}>Salvar</button>
      {msg && <p role="status" className="text-sm font-semibold">{msg}</p>}
    </div>
  );
}
