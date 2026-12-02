import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Field, Sheet, useConfirm } from '../components/ui';
import type { Entity, EntityMap } from '../data/repo';
import type { Category, Crust, Extra, Promotion, Size } from '../lib/types';
import type { AdminCtx } from './AdminApp';
import { Badge, ImageInput, makeId, money, MoneyInput, Section, Toggle } from './kit';

/** Lista + editor genérico para entidades simples. */
function EntityAdmin<K extends Entity>({ ctx, table, title, desc, rows, blank, line, editor, validate, deleteGuard }: {
  ctx: AdminCtx;
  table: K;
  title: string;
  desc: ReactNode;
  rows: EntityMap[K][];
  blank: () => EntityMap[K];
  line: (r: EntityMap[K]) => { title: string; sub: string; active: boolean };
  editor: (r: EntityMap[K], set: (patch: Partial<EntityMap[K]>) => void, errors: Record<string, string>) => ReactNode;
  validate: (r: EntityMap[K]) => Record<string, string>;
  deleteGuard?: (r: EntityMap[K]) => string | null;
}) {
  const [edit, setEdit] = useState<EntityMap[K] | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const { ask, dialog } = useConfirm();

  const save = async () => {
    if (!edit) return;
    const e = validate(edit);
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    const name = (edit as { name?: string; title?: string }).name ?? (edit as { title?: string }).title ?? 'item';
    const row = { ...edit, id: edit.id || makeId(name, rows.map((r) => r.id)) };
    const ok = await ctx.upsert(table, row);
    setBusy(false);
    if (ok) setEdit(null);
  };

  return (
    <Section title={title} desc={desc} action={<button type="button" className="btn-primary" onClick={() => (setErrors({}), setEdit(blank()))}><Plus className="h-4 w-4" /> Adicionar</button>}>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {rows.map((r) => {
          const l = line(r);
          return (
            <li key={r.id} className="flex items-center gap-3 px-4 py-3">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.92rem] font-semibold">{l.title}</span>
                <span className="block truncate text-[0.78rem] text-ink-3">{l.sub}</span>
              </span>
              <Badge on={l.active}>{l.active ? 'Ativo' : 'Inativo'}</Badge>
              <button type="button" className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-ink" aria-label={`Editar ${l.title}`} onClick={() => (setErrors({}), setEdit(r))}><Pencil className="h-4 w-4" /></button>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-brand"
                aria-label={`Excluir ${l.title}`}
                onClick={async () => {
                  const guard = deleteGuard?.(r);
                  if (guard) return void (await ask(guard, 'Entendi'));
                  if (await ask(`Excluir "${l.title}"?`, 'Excluir')) ctx.remove(table, r.id);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          );
        })}
        {!rows.length && <li className="px-4 py-10 text-center text-[0.9rem] text-ink-3">Nada cadastrado ainda.</li>}
      </ul>
      {edit && (
        <Sheet open onClose={() => setEdit(null)} label={title} footer={<div className="flex gap-2"><button type="button" className="btn-ghost flex-1" onClick={() => setEdit(null)}>Cancelar</button><button type="button" className="btn-primary flex-1" disabled={busy} onClick={save}>{busy ? 'Salvando…' : 'Salvar'}</button></div>}>
          <div className="grid gap-4 p-5 pt-8">
            <h2 className="font-serif text-[1.8rem] leading-none">{edit.id ? 'Editar' : 'Adicionar'} · {title}</h2>
            {editor(edit, (patch) => setEdit((x) => (x ? { ...x, ...patch } : x)), errors)}
          </div>
        </Sheet>
      )}
      {dialog}
    </Section>
  );
}

const required = (v: string, msg: string): Record<string, string> => (v.trim() ? {} : { name: msg });

export function CategoriesAdmin({ ctx }: { ctx: AdminCtx }) {
  return (
    <EntityAdmin<'categories'>
      ctx={ctx}
      table="categories"
      title="Categorias"
      desc="Categorias do tipo Pizza usam tamanhos, divisão de sabores, bordas e adicionais. As do tipo Simples têm preço único (bebidas, sobremesas, combos). Categorias sem produtos ativos não aparecem no site."
      rows={ctx.cat.categories}
      blank={(): Category => ({ id: '', name: '', description: '', kind: 'simple', sort: ctx.cat.categories.length, active: true })}
      line={(r) => ({ title: r.name, sub: `${r.kind === 'pizza' ? 'Pizza' : 'Simples'} · ${ctx.cat.products.filter((p) => p.categoryId === r.id).length} produtos`, active: r.active })}
      validate={(r) => required(r.name, 'Informe o nome')}
      deleteGuard={(r) => (ctx.cat.products.some((p) => p.categoryId === r.id) ? 'Esta categoria tem produtos. Mova ou exclua os produtos antes de excluí-la (ou apenas desative a categoria).' : null)}
      editor={(r, set, e) => (
        <>
          <Field htmlFor="ce-name" label="Nome" error={e.name}><input id="ce-name" className="input" value={r.name} onChange={(ev) => set({ name: ev.target.value })} /></Field>
          <Field htmlFor="ce-desc" label="Descrição" optional><input id="ce-desc" className="input" value={r.description} onChange={(ev) => set({ description: ev.target.value })} /></Field>
          <Field htmlFor="ce-kind" label="Tipo">
            <select id="ce-kind" className="input" value={r.kind} onChange={(ev) => set({ kind: ev.target.value as Category['kind'] })}>
              <option value="pizza">Pizza (tamanhos, sabores, bordas)</option>
              <option value="simple">Simples (preço único)</option>
            </select>
          </Field>
          <Field htmlFor="ce-sort" label="Ordem"><input id="ce-sort" type="number" className="input w-28" value={r.sort} onChange={(ev) => set({ sort: Number(ev.target.value) || 0 })} /></Field>
          <Toggle checked={r.active} onChange={(v) => set({ active: v })} label="Ativa" />
        </>
      )}
    />
  );
}

export function SizesAdmin({ ctx }: { ctx: AdminCtx }) {
  return (
    <EntityAdmin<'sizes'>
      ctx={ctx}
      table="sizes"
      title="Tamanhos"
      desc={<>Defina quantos sabores cada tamanho aceita. A forma de cobrar pizzas com mais de um sabor fica em <b>Entrega e pagamento</b>.</>}
      rows={ctx.cat.sizes}
      blank={(): Size => ({ id: '', name: '', detail: '', maxFlavors: 1, sort: ctx.cat.sizes.length, active: true })}
      line={(r) => ({ title: r.name, sub: `${r.detail ? `${r.detail} · ` : ''}até ${r.maxFlavors} sabor${r.maxFlavors > 1 ? 'es' : ''}`, active: r.active })}
      validate={(r): Record<string, string> => ({ ...required(r.name, 'Informe o nome'), ...(r.maxFlavors < 1 || r.maxFlavors > 6 ? { max: 'Entre 1 e 6' } : {}) })}
      editor={(r, set, e) => (
        <>
          <Field htmlFor="se-name" label="Nome" error={e.name}><input id="se-name" className="input" value={r.name} onChange={(ev) => set({ name: ev.target.value })} placeholder="Ex.: Grande" /></Field>
          <Field htmlFor="se-detail" label="Detalhe" optional hint="Ex.: 8 fatias · 35 cm"><input id="se-detail" className="input" value={r.detail} onChange={(ev) => set({ detail: ev.target.value })} /></Field>
          <Field htmlFor="se-max" label="Máximo de sabores" error={e.max}><input id="se-max" type="number" min={1} max={6} className="input w-28" value={r.maxFlavors} onChange={(ev) => set({ maxFlavors: Number(ev.target.value) || 1 })} /></Field>
          <Field htmlFor="se-sort" label="Ordem"><input id="se-sort" type="number" className="input w-28" value={r.sort} onChange={(ev) => set({ sort: Number(ev.target.value) || 0 })} /></Field>
          <Toggle checked={r.active} onChange={(v) => set({ active: v })} label="Ativo" />
        </>
      )}
    />
  );
}

export function CrustsAdmin({ ctx }: { ctx: AdminCtx }) {
  return (
    <EntityAdmin<'crusts'>
      ctx={ctx}
      table="crusts"
      title="Bordas recheadas"
      desc="Preço por tamanho. Deixe em branco o tamanho em que a borda não é oferecida."
      rows={ctx.cat.crusts}
      blank={(): Crust => ({ id: '', name: '', sizePrices: {}, active: true, sort: ctx.cat.crusts.length })}
      line={(r) => ({ title: r.name, sub: ctx.cat.sizes.filter((s) => r.sizePrices[s.id] != null).map((s) => `${s.name} ${money(r.sizePrices[s.id])}`).join(' · ') || 'Sem preço', active: r.active })}
      validate={(r): Record<string, string> => ({ ...required(r.name, 'Informe o nome'), ...(Object.keys(r.sizePrices).length ? {} : { prices: 'Informe o preço em pelo menos um tamanho' }) })}
      editor={(r, set, e) => (
        <>
          <Field htmlFor="be-name" label="Nome" error={e.name}><input id="be-name" className="input" value={r.name} onChange={(ev) => set({ name: ev.target.value })} placeholder="Ex.: Catupiry" /></Field>
          <div>
            <p className="label">Preço por tamanho</p>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {ctx.cat.sizes.map((s) => (
                <div key={s.id}>
                  <label htmlFor={`be-${s.id}`} className="text-[0.75rem] text-ink-3">{s.name}</label>
                  <MoneyInput id={`be-${s.id}`} value={r.sizePrices[s.id] ?? null} placeholder="não oferece" onChange={(v) => { const sp = { ...r.sizePrices }; if (v == null) delete sp[s.id]; else sp[s.id] = v; set({ sizePrices: sp }); }} />
                </div>
              ))}
            </div>
            {e.prices && <p className="mt-1 text-[0.75rem] font-medium text-brand">{e.prices}</p>}
          </div>
          <Toggle checked={r.active} onChange={(v) => set({ active: v })} label="Ativa" />
        </>
      )}
    />
  );
}

export function ExtrasAdmin({ ctx }: { ctx: AdminCtx }) {
  return (
    <EntityAdmin<'extras'>
      ctx={ctx}
      table="extras"
      title="Ingredientes adicionais"
      desc="Oferecidos na montagem de qualquer pizza."
      rows={ctx.cat.extras}
      blank={(): Extra => ({ id: '', name: '', price: 0, active: true, sort: ctx.cat.extras.length })}
      line={(r) => ({ title: r.name, sub: money(r.price), active: r.active })}
      validate={(r) => required(r.name, 'Informe o nome')}
      editor={(r, set, e) => (
        <>
          <Field htmlFor="xe-name" label="Nome" error={e.name}><input id="xe-name" className="input" value={r.name} onChange={(ev) => set({ name: ev.target.value })} placeholder="Ex.: Bacon" /></Field>
          <Field htmlFor="xe-price" label="Preço"><MoneyInput id="xe-price" value={r.price} onChange={(v) => set({ price: v ?? 0 })} /></Field>
          <Toggle checked={r.active} onChange={(v) => set({ active: v })} label="Ativo" />
        </>
      )}
    />
  );
}

export function PromotionsAdmin({ ctx }: { ctx: AdminCtx }) {
  const { cat } = ctx;
  return (
    <EntityAdmin<'promotions'>
      ctx={ctx}
      table="promotions"
      title="Promoções"
      desc="Descontos percentuais em um produto ou em uma categoria inteira (aplicados automaticamente nos preços), ou apenas um aviso na página inicial. Datas opcionais."
      rows={cat.promotions}
      blank={(): Promotion => ({ id: '', title: '', description: '', kind: 'percent_product', value: 10, productId: cat.products[0]?.id ?? null, categoryId: null, imageUrl: null, startsAt: null, endsAt: null, active: true })}
      line={(r) => ({
        title: r.title,
        sub: `${r.kind === 'banner' ? 'Aviso' : `-${r.value}% em ${r.kind === 'percent_product' ? cat.products.find((p) => p.id === r.productId)?.name ?? '?' : cat.categories.find((c) => c.id === r.categoryId)?.name ?? '?'}`}${r.endsAt ? ` · até ${new Date(r.endsAt + 'T12:00:00').toLocaleDateString('pt-BR')}` : ''}`,
        active: r.active,
      })}
      validate={(r) => ({
        ...(r.title.trim() ? {} : { name: 'Informe o título' }),
        ...(r.kind !== 'banner' && (r.value <= 0 || r.value > 100) ? { value: 'Entre 1 e 100' } : {}),
        ...(r.kind === 'percent_product' && !r.productId ? { target: 'Escolha o produto' } : {}),
        ...(r.kind === 'percent_category' && !r.categoryId ? { target: 'Escolha a categoria' } : {}),
        ...(r.startsAt && r.endsAt && r.endsAt < r.startsAt ? { dates: 'A data final deve ser depois da inicial' } : {}),
      })}
      editor={(r, set, e) => (
        <>
          <Field htmlFor="pr-title" label="Título" error={e.name}><input id="pr-title" className="input" value={r.title} onChange={(ev) => set({ title: ev.target.value })} /></Field>
          <Field htmlFor="pr-desc" label="Descrição" optional><input id="pr-desc" className="input" value={r.description} onChange={(ev) => set({ description: ev.target.value })} /></Field>
          <Field htmlFor="pr-kind" label="Tipo">
            <select id="pr-kind" className="input" value={r.kind} onChange={(ev) => { const k = ev.target.value as Promotion['kind']; set({ kind: k, productId: k === 'percent_product' ? cat.products[0]?.id ?? null : null, categoryId: k === 'percent_category' ? cat.categories[0]?.id ?? null : null }); }}>
              <option value="percent_product">Desconto em um produto</option>
              <option value="percent_category">Desconto em uma categoria</option>
              <option value="banner">Somente aviso</option>
            </select>
          </Field>
          {r.kind === 'percent_product' && (
            <Field htmlFor="pr-prod" label="Produto" error={e.target}>
              <select id="pr-prod" className="input" value={r.productId ?? ''} onChange={(ev) => set({ productId: ev.target.value })}>
                {cat.products.map((p) => <option key={p.id} value={p.id}>{p.code ? `${p.code} · ` : ''}{p.name}</option>)}
              </select>
            </Field>
          )}
          {r.kind === 'percent_category' && (
            <Field htmlFor="pr-cat" label="Categoria" error={e.target}>
              <select id="pr-cat" className="input" value={r.categoryId ?? ''} onChange={(ev) => set({ categoryId: ev.target.value })}>
                {cat.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
          )}
          {r.kind !== 'banner' && <Field htmlFor="pr-val" label="Desconto (%)" error={e.value}><input id="pr-val" type="number" min={1} max={100} className="input w-28" value={r.value} onChange={(ev) => set({ value: Number(ev.target.value) || 0 })} /></Field>}
          <div className="grid grid-cols-2 gap-3">
            <Field htmlFor="pr-start" label="Início" optional><input id="pr-start" type="date" className="input" value={r.startsAt ?? ''} onChange={(ev) => set({ startsAt: ev.target.value || null })} /></Field>
            <Field htmlFor="pr-end" label="Fim" optional error={e.dates}><input id="pr-end" type="date" className="input" value={r.endsAt ?? ''} onChange={(ev) => set({ endsAt: ev.target.value || null })} /></Field>
          </div>
          <ImageInput value={r.imageUrl} onChange={(v) => set({ imageUrl: v })} upload={ctx.upload} label="Imagem (opcional)" />
          <Toggle checked={r.active} onChange={(v) => set({ active: v })} label="Ativa" />
        </>
      )}
    />
  );
}
