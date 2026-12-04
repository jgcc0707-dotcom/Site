// Supabase Edge Function: e-mail de aviso a cada pedido novo.
// Disparada por um Database Webhook (INSERT em public.orders). Opcional — o painel já avisa em tempo real.
// Segredos (supabase secrets set ...): RESEND_API_KEY, WEBHOOK_SECRET, MAIL_FROM (ex.: "Mille Cuca <pedidos@seudominio.com.br>").
// SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são injetados automaticamente pelo Supabase (ficam só no servidor).
import { createClient } from 'npm:@supabase/supabase-js@2';

const brl = (n: number) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = (s: string) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('method', { status: 405 });
  const secret = Deno.env.get('WEBHOOK_SECRET');
  if (!secret || req.headers.get('x-webhook-secret') !== secret) return new Response('unauthorized', { status: 401 });

  const body = await req.json().catch(() => null);
  const order = body?.record;
  if (body?.type !== 'INSERT' || body?.table !== 'orders' || !order?.id) return new Response('ignored');

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const { data: s } = await db.from('settings').select('notify_email').eq('id', 1).single();
  const to = s?.notify_email?.trim();
  const key = Deno.env.get('RESEND_API_KEY');
  if (!to || !key) return new Response('email off');

  const { data: items } = await db.from('order_items').select('name, quantity, notes, line_total').eq('order_id', order.id).order('id');
  const rows = (items ?? [])
    .map((i) => `<tr><td>${i.quantity}× ${esc(i.name)}${i.notes ? `<br><small>Obs.: ${esc(i.notes)}</small>` : ''}</td><td align="right">${brl(i.line_total)}</td></tr>`)
    .join('');
  const html = `<div style="font-family:Arial,sans-serif;color:#4B2E21">
    <h2 style="color:#C9560D">Novo pedido nº ${order.number}</h2>
    <p><b>${esc(order.customer_name)}</b> · ${esc(order.customer_phone)}<br>
    ${order.mode === 'retirada' ? 'Retirada na loja' : `Entrega: ${esc(order.address)}`} · ${esc(order.payment_method)}</p>
    <table width="100%" cellpadding="4" style="border-collapse:collapse">${rows}
    <tr><td><b>Total</b></td><td align="right"><b>${brl(order.total)}</b></td></tr></table>
    ${order.notes ? `<p>Obs.: ${esc(order.notes)}</p>` : ''}
    <p>Aceite ou recuse no painel da loja.</p></div>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: Deno.env.get('MAIL_FROM') ?? 'Mille Cuca <onboarding@resend.dev>', to: [to], subject: `Novo pedido nº ${order.number} · ${brl(order.total)}`, html }),
  });
  return new Response(r.ok ? 'sent' : `resend ${r.status}`, { status: r.ok ? 200 : 502 });
});
