import { CheckCircle2, Clock, RefreshCw, XCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { DemoNotice } from '../components/CartSheet';
import { repo } from '../data';
import { brand } from '../lib/brand';
import { brl, fmtTime } from '../lib/format';
import { STATUS, type OrderStatus, type OrderTrack } from '../lib/types';

const FLOW: OrderStatus[] = ['novo', 'aceito', 'em_preparo', 'pronto', 'finalizado'];

/** Acompanhamento do pedido: mostra apenas o que está registrado no banco (atualiza sozinho). */
export default function OrderPage() {
  const { id = '' } = useParams();
  const [sp] = useSearchParams();
  const token = sp.get('t') || (() => { try { return localStorage.getItem(`mc:pedido:${id}`) || ''; } catch { return ''; } })();
  const [o, setO] = useState<OrderTrack | null | undefined>(undefined);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    try {
      setErr('');
      setO(await repo.trackOrder(id, token));
    } catch {
      setErr('Sem conexão. Tentando de novo…');
    }
  }, [id, token]);
  useEffect(() => {
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [load]);

  if (o === undefined) return <p className="py-24 text-center text-choco-3">Carregando pedido…</p>;
  if (o === null)
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold">Pedido não encontrado</h1>
        <p className="mt-2 text-sm text-choco-2">Confira o link do pedido ou fale com a loja pelo {brand.phone ?? `Instagram ${brand.instagram}`}.</p>
        <Link to="/cardapio" className="btn-choco mt-6">Ver cardápio</Link>
      </div>
    );
  const flow = o.mode === 'entrega' ? ['novo', 'aceito', 'em_preparo', 'saiu_entrega', 'finalizado'] as OrderStatus[] : FLOW;
  const idx = flow.indexOf(o.status);
  const refused = o.status === 'recusado';
  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <div className="card overflow-hidden">
        <div className={`px-6 py-8 text-center ${refused ? 'bg-creme-2' : 'bg-verde text-creme'}`}>
          {refused ? <XCircle className="mx-auto h-12 w-12 text-laranja-deep" /> : <CheckCircle2 className="mx-auto h-12 w-12 text-laranja-soft" />}
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] opacity-80">Pedido</p>
          <h1 className="font-serif text-5xl font-semibold">nº {o.number}</h1>
          <p role="status" aria-live="polite" className="mt-3 text-lg font-semibold">{STATUS[o.status].customer}</p>
          {refused && o.refusal_reason && <p className="mt-1 text-sm">Motivo: {o.refusal_reason}</p>}
        </div>
        <div className="p-6">
          <DemoNotice />
          {!refused && (
            <ol className="mt-2 space-y-3">
              {flow.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 text-sm ${i <= idx ? 'font-semibold text-choco' : 'text-choco-3'}`}>
                  <span className={`grid h-7 w-7 place-items-center rounded-full border-2 ${i < idx ? 'border-verde bg-verde text-creme' : i === idx ? 'animate-ring border-laranja bg-laranja text-white' : 'border-linha'}`}>{i < idx ? '✓' : i + 1}</span>
                  {STATUS[s].label}
                </li>
              ))}
            </ol>
          )}
          <dl className="mt-6 space-y-1 border-t border-linha pt-4 text-sm">
            <div className="flex justify-between"><dt>Total</dt><dd className="font-bold">{brl(o.total)}</dd></div>
            <div className="flex justify-between"><dt>Recebimento</dt><dd>{o.mode === 'retirada' ? 'Retirada na loja' : 'Entrega'}</dd></div>
            <div className="flex justify-between text-choco-3"><dt>Última atualização</dt><dd className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {fmtTime(o.updated_at)}</dd></div>
          </dl>
          {err && <p className="mt-3 text-xs text-laranja-deep">{err}</p>}
          <p className="mt-4 text-xs text-choco-3">Esta página atualiza sozinha. Guarde o link para acompanhar. Dúvidas: {brand.phone ?? `Instagram ${brand.instagram}`}.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={load} className="btn-line"><RefreshCw className="h-4 w-4" /> Atualizar</button>
            <Link to="/cardapio" className="btn-choco">Fazer outro pedido</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
