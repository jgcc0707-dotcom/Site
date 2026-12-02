import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { Choice, Field, Sheet, useConfirm } from '../components/ui';
import { weekdays } from '../lib/hours';
import type { Neighborhood, OpeningPeriod, Settings, Weekday } from '../lib/types';
import type { AdminCtx } from './AdminApp';
import { Badge, ImageInput, makeId, money, MoneyInput, Section, Toggle } from './kit';

function useSettingsForm(ctx: AdminCtx) {
  const [s, setS] = useState<Settings>(ctx.cat.settings);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setS((x) => ({ ...x, [k]: v }));
  const save = async (validate?: (s: Settings) => string | null) => {
    const err = validate?.(s);
    if (err) return err;
    setBusy(true);
    await ctx.saveSettings(s);
    setBusy(false);
    return null;
  };
  const dirty = JSON.stringify(s) !== JSON.stringify(ctx.cat.settings);
  return { s, set, save, busy, dirty };
}

function SaveBar({ dirty, busy, onSave, error }: { dirty: boolean; busy: boolean; onSave: () => void; error?: string | null }) {
  return (
    <div className="sticky bottom-0 mt-6 flex items-center justify-end gap-3 border-t border-line bg-paper/95 py-3 backdrop-blur">
      {error && <p role="alert" className="mr-auto text-[0.85rem] font-medium text-brand">{error}</p>}
      {dirty && !error && <p className="mr-auto text-[0.82rem] text-ink-3">Alterações não salvas</p>}
      <button type="button" className="btn-primary" disabled={!dirty || busy} onClick={onSave}>{busy ? 'Salvando…' : 'Salvar alterações'}</button>
    </div>
  );
}

/* ------------------------------------------------------------ Loja e WhatsApp */
export function StoreAdmin({ ctx }: { ctx: AdminCtx }) {
  const { s, set, save, busy, dirty } = useSettingsForm(ctx);
  const [err, setErr] = useState<string | null>(null);
  const wa = s.whatsapp.replace(/\D/g, '');
  const onSave = async () =>
    setErr(
      await save((x) => {
        const d = x.whatsapp.replace(/\D/g, '');
        if (d.length < 12 || d.length > 13 || !d.startsWith('55')) return 'WhatsApp inválido: use DDI + DDD + número, ex.: 5518999999999';
        if (!x.storeName.trim()) return 'Informe o nome da loja';
        if (!/^#[0-9a-f]{6}$/i.test(x.brandColor)) return 'Cor inválida (use o formato #7F0416)';
        return null;
      }),
    );
  return (
    <Section title="Loja e WhatsApp" desc="Dados exibidos no site e número que recebe os pedidos.">
      <div className="card grid gap-4 p-5 md:grid-cols-2">
        <Field htmlFor="st-name" label="Nome da loja"><input id="st-name" className="input" value={s.storeName} onChange={(e) => set('storeName', e.target.value)} /></Field>
        <Field htmlFor="st-wa" label="WhatsApp que recebe os pedidos" hint={wa ? `Os pedidos abrem em wa.me/${wa}` : 'DDI + DDD + número, só dígitos'}>
          <input id="st-wa" className="input" inputMode="tel" value={s.whatsapp} onChange={(e) => set('whatsapp', e.target.value.replace(/[^\d]/g, ''))} placeholder="5518999999999" />
        </Field>
        <Field htmlFor="st-phone" label="Telefone exibido"><input id="st-phone" className="input" value={s.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
        <Field htmlFor="st-ig" label="Instagram" optional><input id="st-ig" className="input" value={s.instagram} onChange={(e) => set('instagram', e.target.value)} placeholder="@perfil" /></Field>
        <Field htmlFor="st-addr" label="Endereço"><input id="st-addr" className="input" value={s.address} onChange={(e) => set('address', e.target.value)} /></Field>
        <Field htmlFor="st-city" label="Cidade / CEP"><input id="st-city" className="input" value={s.city} onChange={(e) => set('city', e.target.value)} /></Field>
        <Field htmlFor="st-maps" label="Endereço para o mapa" hint="Texto buscado no Google Maps."><input id="st-maps" className="input" value={s.mapsQuery} onChange={(e) => (set('mapsQuery', e.target.value), set('mapsUrl', `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.target.value)}`))} /></Field>
        <Field htmlFor="st-color" label="Cor da marca">
          <span className="flex gap-2">
            <input id="st-color" type="color" className="h-11 w-14 cursor-pointer rounded-lg border border-line bg-white p-1" value={s.brandColor} onChange={(e) => set('brandColor', e.target.value)} />
            <input aria-label="Cor em hexadecimal" className="input" value={s.brandColor} onChange={(e) => set('brandColor', e.target.value)} />
          </span>
        </Field>
        <Field htmlFor="st-hero" label="Frase principal do banner"><input id="st-hero" className="input" value={s.heroTitle} onChange={(e) => set('heroTitle', e.target.value)} maxLength={90} /></Field>
        <Field htmlFor="st-sub" label="Texto de apoio do banner"><input id="st-sub" className="input" value={s.heroSubtitle} onChange={(e) => set('heroSubtitle', e.target.value)} maxLength={160} /></Field>
        <ImageInput label="Logotipo" value={s.logoUrl} onChange={(v) => set('logoUrl', v)} upload={ctx.upload} />
        <ImageInput label="Foto do banner (de preferência pizza recortada, fundo transparente)" value={s.heroImage} onChange={(v) => set('heroImage', v)} upload={ctx.upload} />
      </div>
      <SaveBar dirty={dirty} busy={busy} onSave={onSave} error={err} />
    </Section>
  );
}

/* ------------------------------------------------------------ Entrega e pagamento */
export function DeliveryAdmin({ ctx }: { ctx: AdminCtx }) {
  const { s, set, save, busy, dirty } = useSettingsForm(ctx);
  const [err, setErr] = useState<string | null>(null);
  const [newMethod, setNewMethod] = useState('');
  const onSave = async () =>
    setErr(
      await save((x) => {
        if (!x.deliveryEnabled && !x.pickupEnabled) return 'Ative entrega ou retirada';
        if (x.deliveryFeeMode === 'fixed' && !(x.deliveryFee >= 0)) return 'Informe a taxa de entrega';
        return null;
      }),
    );
  const addMethod = () => {
    const m = newMethod.trim();
    if (m && !s.paymentMethods.includes(m)) set('paymentMethods', [...s.paymentMethods, m]);
    setNewMethod('');
  };
  return (
    <>
      <Section title="Entrega e pagamento" desc="Regras usadas no carrinho e na mensagem do WhatsApp.">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card space-y-4 p-5">
            <h3 className="font-semibold">Modalidades</h3>
            <Toggle checked={s.deliveryEnabled} onChange={(v) => set('deliveryEnabled', v)} label="Entrega" />
            <Toggle checked={s.pickupEnabled} onChange={(v) => set('pickupEnabled', v)} label="Retirada no local" />
            <fieldset>
              <legend className="label">Taxa de entrega</legend>
              <Choice type="radio" name="fee" checked={s.deliveryFeeMode === 'none'} onChange={() => set('deliveryFeeMode', 'none')} label="A combinar pelo WhatsApp" />
              <Choice type="radio" name="fee" checked={s.deliveryFeeMode === 'fixed'} onChange={() => set('deliveryFeeMode', 'fixed')} label="Valor fixo" />
              <Choice type="radio" name="fee" checked={s.deliveryFeeMode === 'by_neighborhood'} onChange={() => set('deliveryFeeMode', 'by_neighborhood')} label="Por bairro (cadastre abaixo)" />
            </fieldset>
            {s.deliveryFeeMode === 'fixed' && <Field htmlFor="dl-fee" label="Taxa fixa"><MoneyInput id="dl-fee" value={s.deliveryFee} onChange={(v) => set('deliveryFee', v ?? 0)} /></Field>}
            <Field htmlFor="dl-min" label="Pedido mínimo" hint="0 = sem mínimo"><MoneyInput id="dl-min" value={s.minOrder} onChange={(v) => set('minOrder', v ?? 0)} /></Field>
          </div>
          <div className="card space-y-4 p-5">
            <h3 className="font-semibold">Pagamento</h3>
            <p className="text-[0.82rem] text-ink-3">Sem formas cadastradas, o checkout informa que o pagamento é combinado pelo WhatsApp.</p>
            <ul className="flex flex-wrap gap-2">
              {s.paymentMethods.map((m) => (
                <li key={m} className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1.5 text-[0.85rem]">
                  {m}
                  <button type="button" aria-label={`Remover ${m}`} onClick={() => set('paymentMethods', s.paymentMethods.filter((x) => x !== m))} className="text-ink-3 hover:text-brand"><X className="h-3.5 w-3.5" /></button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <label htmlFor="dl-new" className="sr-only">Nova forma de pagamento</label>
              <input id="dl-new" className="input" placeholder="Ex.: Pix, Cartão na entrega, Dinheiro" value={newMethod} onChange={(e) => setNewMethod(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMethod())} />
              <button type="button" className="btn-ghost shrink-0" onClick={addMethod}>Adicionar</button>
            </div>
            <Field htmlFor="dl-cash" label="Qual forma pede troco?" hint="Quando o cliente escolher esta forma, o site pergunta o troco.">
              <select id="dl-cash" className="input" value={s.cashMethod} onChange={(e) => set('cashMethod', e.target.value)}>
                <option value="">Nenhuma</option>
                {s.paymentMethods.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </Field>
            <h3 className="pt-2 font-semibold">Pizza com mais de um sabor</h3>
            <p className="text-[0.82rem] text-ink-3">Vale para os tamanhos que aceitam mais de um sabor (configure em Tamanhos).</p>
            <Choice type="radio" name="fp" checked={s.flavorPricing === 'highest'} onChange={() => set('flavorPricing', 'highest')} label="Cobrar o sabor mais caro" />
            <Choice type="radio" name="fp" checked={s.flavorPricing === 'average'} onChange={() => set('flavorPricing', 'average')} label="Cobrar a média dos sabores" />
            <Choice type="radio" name="fp" checked={s.flavorPricing === 'proportional'} onChange={() => set('flavorPricing', 'proportional')} label="Cobrar cada fração proporcionalmente" />
          </div>
        </div>
        <SaveBar dirty={dirty} busy={busy} onSave={onSave} error={err} />
      </Section>
      <NeighborhoodsAdmin ctx={ctx} />
    </>
  );
}

function NeighborhoodsAdmin({ ctx }: { ctx: AdminCtx }) {
  const [edit, setEdit] = useState<Neighborhood | null>(null);
  const [err, setErr] = useState('');
  const { ask, dialog } = useConfirm();
  const save = async () => {
    if (!edit) return;
    if (!edit.name.trim()) return setErr('Informe o bairro');
    const ok = await ctx.upsert('neighborhoods', { ...edit, name: edit.name.trim(), id: edit.id || makeId(edit.name, ctx.cat.neighborhoods.map((n) => n.id)) });
    if (ok) setEdit(null);
  };
  return (
    <Section title="Bairros atendidos" desc="Usados quando a taxa de entrega é por bairro." action={<button type="button" className="btn-ghost" onClick={() => (setErr(''), setEdit({ id: '', name: '', fee: 0, active: true }))}><Plus className="h-4 w-4" /> Adicionar bairro</button>}>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {ctx.cat.neighborhoods.map((n) => (
          <li key={n.id} className="flex items-center gap-3 px-4 py-3">
            <span className="flex-1 text-[0.92rem]"><b>{n.name}</b> <span className="text-ink-3">· {money(n.fee)}</span></span>
            <Badge on={n.active}>{n.active ? 'Ativo' : 'Inativo'}</Badge>
            <button type="button" aria-label={`Editar ${n.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper" onClick={() => (setErr(''), setEdit(n))}><Pencil className="h-4 w-4" /></button>
            <button type="button" aria-label={`Excluir ${n.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-brand" onClick={async () => (await ask(`Excluir o bairro ${n.name}?`, 'Excluir')) && ctx.remove('neighborhoods', n.id)}><Trash2 className="h-4 w-4" /></button>
          </li>
        ))}
        {!ctx.cat.neighborhoods.length && <li className="px-4 py-8 text-center text-[0.9rem] text-ink-3">Nenhum bairro cadastrado.</li>}
      </ul>
      {edit && (
        <Sheet open onClose={() => setEdit(null)} label="Bairro" footer={<div className="flex gap-2"><button type="button" className="btn-ghost flex-1" onClick={() => setEdit(null)}>Cancelar</button><button type="button" className="btn-primary flex-1" onClick={save}>Salvar</button></div>}>
          <div className="grid gap-4 p-5 pt-8">
            <Field htmlFor="nb-name" label="Bairro" error={err}><input id="nb-name" className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field>
            <Field htmlFor="nb-fee" label="Taxa de entrega"><MoneyInput id="nb-fee" value={edit.fee} onChange={(v) => setEdit({ ...edit, fee: v ?? 0 })} /></Field>
            <Toggle checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} label="Ativo" />
          </div>
        </Sheet>
      )}
      {dialog}
    </Section>
  );
}

/* ------------------------------------------------------------ Horários */
export function HoursAdmin({ ctx }: { ctx: AdminCtx }) {
  const { s, set, save, busy, dirty } = useSettingsForm(ctx);
  const [err, setErr] = useState<string | null>(null);
  const valid = (h: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(h);
  const update = (i: number, patch: Partial<OpeningPeriod>) => set('hours', s.hours.map((h, k) => (k === i ? { ...h, ...patch } : h)));
  return (
    <Section title="Horário de funcionamento" desc="Usado no aviso de aberto/fechado do site. Para horários que passam da meia-noite, use o fechamento do dia seguinte (ex.: 18:00 às 01:00).">
      <div className="card divide-y divide-line p-0">
        {weekdays.map((d, wd) => {
          const list = s.hours.map((h, i) => ({ h, i })).filter((x) => x.h.weekday === wd);
          return (
            <div key={d} className="flex flex-wrap items-center gap-3 px-5 py-3">
              <span className="w-24 font-semibold">{d}</span>
              {list.length === 0 && <span className="text-[0.88rem] text-ink-3">Fechado</span>}
              {list.map(({ h, i }) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <label className="sr-only" htmlFor={`h-o-${i}`}>Abre</label>
                  <input id={`h-o-${i}`} type="time" className="input h-10 w-[7.5rem]" value={h.opens} onChange={(e) => update(i, { opens: e.target.value })} />
                  <span className="text-ink-3">às</span>
                  <label className="sr-only" htmlFor={`h-c-${i}`}>Fecha</label>
                  <input id={`h-c-${i}`} type="time" className="input h-10 w-[7.5rem]" value={h.closes} onChange={(e) => update(i, { closes: e.target.value })} />
                  <button type="button" aria-label={`Remover horário de ${d}`} onClick={() => set('hours', s.hours.filter((_, k) => k !== i))} className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-brand"><X className="h-4 w-4" /></button>
                </span>
              ))}
              <button type="button" onClick={() => set('hours', [...s.hours, { weekday: wd as Weekday, opens: '18:00', closes: '23:00' }])} className="ml-auto text-[0.85rem] font-semibold text-brand">+ período</button>
            </div>
          );
        })}
      </div>
      <SaveBar dirty={dirty} busy={busy} error={err} onSave={async () => setErr(await save((x) => (x.hours.every((h) => valid(h.opens) && valid(h.closes)) ? null : 'Confira os horários (formato 00:00)')))} />
    </Section>
  );
}
