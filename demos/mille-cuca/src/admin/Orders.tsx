import { Phone, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { repo, UserError } from '../data';
import { brl, fmtDate, fmtTime, phoneMask } from '../lib/format';
import { NEXT, STATUS, type Order, type OrderStatus } from '../lib/types';
import type { Feed } from './useOrdersFeed';

const tone: Record<OrderStatus, string> = {
  novo: 'bg-laranja text-white',
  aceito: 'bg-verde-soft text-verde',
  em_preparo: 'bg-[#FFF3C4] text-[#7A5B00]',
  pronto: 'bg-verde text-creme',
  saiu_entrega: 'bg-verde text-creme',
  finalizado: 'bg-creme-2 text-choco-2',
  recusado: 'bg-creme-2 text-choco-3 line-through',
};
const actionLabel: Partial<Record<OrderStatus, string>> = {
  aceito: 'Aceitar',
  recusado: 'Recusar',
  em_preparo: 'Em preparação',
  pronto: 'Pronto p/ retirada',
  saiu_entrega: 'Saiu p/ entrega',
  finalizado: 'Finalizar',
};

export function OrderCard({ o, fresh, onStatus }: { o: Order; fresh?: boolean; onStatus?: (s: OrderStatus, reason?: string) => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const next = NEXT[o.status].filter((s) => s !== 'saiu_entrega' || o.mode === 'entrega');
  const act = async (s: OrderStatus) => {
    let reason = '';
    if (s === 'recusado') {
      const r = prompt('Motivo da recusa (o cliente verá):', 'Produto esgotado');
      if (r === null) return;
      reason = r;
    }
    setBusy(true);
    setErr('');
    try {
      await onStatus?.(s, reason);
    } catch (e) {
      setErr(e instanceof UserError ? e.message : 'Não foi possível atualizar. Tente de novo.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <article className={`card relative p-4 ${fresh ? 'animate-ring border-laranja ring-2 ring-laranja' : ''}`} aria-label={`Pedido ${o.number}`}>
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-2xl font-semibold leading-none">nº {o.number}</p>
          <p className="mt-1 text-xs text-choco-3">{fmtDate(o.created_at)} · {fmtTime(o.created_at)}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold ${tone[o.status]}`}>{fresh && o.status === 'novo' ? 'NOVO!' : STATUS[o.status].label}</span>
      </header>
      <div className="mt-3 text-sm">
        <p className="font-bold">{o.customer_name}</p>
        <a href={`tel:+55${o.customer_phone}`} className="inline-flex items-center gap-1 text-choco-2 hover:text-laranja-deep"><Phone className="h-3.5 w-3.5" /> {phoneMask(o.customer_phone)}</a>
        <p className="mt-1 text-xs"><b>{o.mode === 'retirada' ? 'Retirada na loja' : 'Entrega'}</b>{o.address && ` · ${o.address}`}{o.payment_method && ` · ${o.payment_method}`}</p>
      </div>
      <ul className="mt-3 space-y-1 border-t border-linha pt-3 text-sm">
        {(o.items ?? []).map((i, k) => (
          <li key={k} className="flex justify-between gap-2">
            <span><b>{i.quantity}×</b> {i.name}{i.notes && <span className="block text-xs text-laranja-deep">Obs.: {i.notes}</span>}</span>
            <span className="shrink-0 text-choco-2">{brl(i.line_total)}</span>
          </li>
        ))}
      </ul>
      {o.notes && <p className="mt-2 rounded-lg bg-laranja-soft px-2.5 py-1.5 text-xs"><b>Obs. do pedido:</b> {o.notes}</p>}
      {o.refusal_reason && <p className="mt-2 text-xs text-choco-3">Motivo da recusa: {o.refusal_reason}</p>}
      <p className="mt-3 flex justify-between border-t border-linha pt-2 font-bold"><span>Total</span><span>{brl(o.total)}</span></p>
      {onStatus && next.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {next.map((s) => (
            <button key={s} type="button" disabled={busy} onClick={() => act(s)} className={s === 'recusado' ? 'btn-line h-10 px-4' : 'btn-verde h-10 flex-1 px-4'}>{actionLabel[s]}</button>
          ))}
        </div>
      )}
      {err && <p role="alert" className="mt-2 text-xs font-semibold text-laranja-deep">{err}</p>}
    </article>
  );
}

export function OrdersBoard({ feed }: { feed: Feed }) {
  const today = new Date().toDateString();
  const cols: { t: string; st: OrderStatus[] }[] = [
    { t: 'Novos', st: ['novo'] },
    { t: 'Em andamento', st: ['aceito', 'em_preparo'] },
    { t: 'Prontos / a caminho', st: ['pronto', 'saiu_entrega'] },
  ];
  const doneToday = feed.orders.filter((o) => ['finalizado', 'recusado'].includes(o.status) && new Date(o.created_at).toDateString() === today);
  if (feed.loading) return <p className="py-10 text-center text-choco-3">Carregando pedidos…</p>;
  return (
    <>
      {!feed.sound && <p className="mb-4 rounded-xl bg-laranja-soft px-4 py-3 text-sm font-semibold text-laranja-deep">Toque em “Ativar som” para ouvir o alerta quando chegar pedido novo.</p>}
      {feed.error && <p role="alert" className="mb-4 rounded-xl bg-laranja-soft px-4 py-3 text-sm">{feed.error}</p>}
      <div className="grid gap-5 lg:grid-cols-3">
        {cols.map((c) => {
          const list = feed.orders.filter((o) => c.st.includes(o.status));
          return (
            <section key={c.t} aria-label={c.t}>
              <h2 className="mb-3 flex items-center justify-between font-serif text-xl font-semibold">{c.t} <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-bold">{list.length}</span></h2>
              <div className="space-y-3">
                {list.map((o) => <OrderCard key={o.id} o={o} fresh={feed.fresh.has(o.id)} onStatus={(s, r) => feed.setStatus(o.id, s, r)} />)}
                {!list.length && <p className="rounded-2xl border border-dashed border-linha p-6 text-center text-sm text-choco-3">Nenhum pedido</p>}
              </div>
            </section>
          );
        })}
      </div>
      {doneToday.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-serif text-xl font-semibold">Encerrados hoje</h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{doneToday.map((o) => <OrderCard key={o.id} o={o} />)}</div>
        </section>
      )}
    </>
  );
}

export function History() {
  const [q, setQ] = useState('');
  const [days, setDays] = useState(7);
  const [list, setList] = useState<Order[] | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() - (days - 1));
        setList(await repo.listOrders({ since: d.toISOString(), search: q.trim(), limit: 500 }));
      } catch (e) {
        setErr((e as Error).message);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [q, days]);
  const stats = useMemo(() => {
    const done = (list ?? []).filter((o) => o.status === 'finalizado');
    const revenue = done.reduce((t, o) => t + o.total, 0);
    return { n: done.length, revenue, avg: done.length ? revenue / done.length : 0, refused: (list ?? []).filter((o) => o.status === 'recusado').length };
  }, [list]);
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-choco-3" />
          <label className="sr-only" htmlFor="h-q">Buscar pedido</label>
          <input id="h-q" className="input pl-9" placeholder="Nº do pedido, nome ou telefone" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <label className="sr-only" htmlFor="h-d">Período</label>
        <select id="h-d" className="input sm:w-48" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={1}>Hoje</option>
          <option value={7}>Últimos 7 dias</option>
          <option value={30}>Últimos 30 dias</option>
          <option value={90}>Últimos 90 dias</option>
        </select>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[['Faturamento registrado', brl(stats.revenue)], ['Pedidos finalizados', stats.n], ['Ticket médio', brl(stats.avg)], ['Recusados', stats.refused]].map(([l, v]) => (
          <li key={l as string} className="card p-4"><p className="text-xs text-choco-3">{l}</p><p className="mt-1 font-serif text-2xl font-semibold">{v}</p></li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-choco-3">Faturamento = soma dos pedidos finalizados no período (pagamento feito na loja).</p>
      {err && <p role="alert" className="mt-3 text-sm text-laranja-deep">{err}</p>}
      <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {list === null ? <p className="text-choco-3">Carregando…</p> : list.length ? list.map((o) => <OrderCard key={o.id} o={o} />) : <p className="text-choco-3">Nenhum pedido encontrado.</p>}
      </div>
    </>
  );
}
