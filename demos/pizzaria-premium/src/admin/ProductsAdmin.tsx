import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Field, Sheet, useConfirm } from '../components/ui';
import { norm } from '../lib/format';
import { asset } from '../lib/image';
import type { Product } from '../lib/types';
import type { AdminCtx } from './AdminApp';
import { Badge, ImageInput, makeId, money, MoneyInput, Section, Toggle } from './kit';

export function ProductsAdmin({ ctx }: { ctx: AdminCtx }) {
  const { cat } = ctx;
  const [q, setQ] = useState('');
  const [catId, setCatId] = useState('');
  const [edit, setEdit] = useState<Product | null>(null);
  const { ask, dialog } = useConfirm();

  const list = useMemo(() => cat.products.filter((p) => (!catId || p.categoryId === catId) && (!q || norm(`${p.code} ${p.name} ${p.description}`).includes(norm(q)))), [cat, q, catId]);
  const blank = (): Product => ({ id: '', categoryId: catId || cat.categories[0]?.id || '', code: '', name: '', description: '', ingredients: [], imageUrl: null, price: null, sizePrices: {}, options: [], featured: false, active: true, sort: cat.products.length });

  return (
    <Section title="Produtos" desc="Cadastre sabores, bebidas, sobremesas e combos. Desative para esconder do cardápio sem apagar." action={<button type="button" className="btn-primary" onClick={() => setEdit(blank())} disabled={!cat.categories.length}><Plus className="h-4 w-4" /> Novo produto</button>}>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
          <label htmlFor="ap-q" className="sr-only">Buscar produto</label>
          <input id="ap-q" className="input pl-9" placeholder="Buscar produto" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <label htmlFor="ap-cat" className="sr-only">Categoria</label>
        <select id="ap-cat" className="input sm:w-64" value={catId} onChange={(e) => setCatId(e.target.value)}>
          <option value="">Todas as categorias</option>
          {cat.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <p className="mb-2 text-[0.8rem] text-ink-3">{list.length} produtos</p>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {list.map((p) => {
          const c = cat.categories.find((x) => x.id === p.categoryId);
          const prices = c?.kind === 'pizza' ? cat.sizes.filter((s) => p.sizePrices[s.id] != null).map((s) => `${s.name} ${money(p.sizePrices[s.id])}`).join(' · ') || 'Sem preço' : money(p.price);
          return (
            <li key={p.id} className="flex items-center gap-3 px-3 py-2.5">
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-paper-2">{p.imageUrl && <img src={asset(p.imageUrl)} alt="" className="h-full w-full object-cover" />}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.92rem] font-semibold">{p.code && <span className="mr-1.5 font-normal text-ink-3">{p.code}</span>}{p.name}</span>
                <span className="block truncate text-[0.78rem] text-ink-3">{c?.name ?? 'Sem categoria'} · {prices}</span>
              </span>
              <span className="hidden gap-1 sm:flex">
                {p.featured && <Badge on>Destaque</Badge>}
                <Badge on={p.active}>{p.active ? 'Ativo' : 'Inativo'}</Badge>
              </span>
              <button type="button" className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-ink" aria-label={`Editar ${p.name}`} onClick={() => setEdit(p)}><Pencil className="h-4 w-4" /></button>
              <button type="button" className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 hover:bg-paper hover:text-brand" aria-label={`Excluir ${p.name}`} onClick={async () => (await ask(`Excluir "${p.name}"? Esta ação não pode ser desfeita.`, 'Excluir')) && ctx.remove('products', p.id)}><Trash2 className="h-4 w-4" /></button>
            </li>
          );
        })}
        {!list.length && <li className="px-4 py-10 text-center text-[0.9rem] text-ink-3">Nenhum produto encontrado.</li>}
      </ul>
      {edit && <ProductEditor key={edit.id || 'novo'} ctx={ctx} initial={edit} onClose={() => setEdit(null)} />}
      {dialog}
    </Section>
  );
}

function ProductEditor({ ctx, initial, onClose }: { ctx: AdminCtx; initial: Product; onClose: () => void }) {
  const { cat } = ctx;
  const [p, setP] = useState<Product>(initial);
  const [ingredients, setIngredients] = useState(initial.ingredients.join(', '));
  const [options, setOptions] = useState(initial.options.join(', '));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const category = cat.categories.find((c) => c.id === p.categoryId);
  const isPizza = category?.kind === 'pizza';
  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP((x) => ({ ...x, [k]: v }));

  const save = async () => {
    const e: Record<string, string> = {};
    if (!p.name.trim()) e.name = 'Informe o nome';
    if (!p.categoryId) e.categoryId = 'Escolha a categoria';
    if (!isPizza && p.price == null && p.active) e.price = 'Informe o preço (ou desative o produto)';
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    const row: Product = {
      ...p,
      id: p.id || makeId(p.name, cat.products.map((x) => x.id)),
      name: p.name.trim(),
      description: p.description.trim(),
      ingredients: ingredients.split(',').map((s) => s.trim()).filter(Boolean),
      options: isPizza ? [] : options.split(',').map((s) => s.trim()).filter(Boolean),
      price: isPizza ? null : p.price,
      sizePrices: isPizza ? Object.fromEntries(Object.entries(p.sizePrices).filter(([k, v]) => v != null && cat.sizes.some((s) => s.id === k))) : {},
    };
    const ok = await ctx.upsert('products', row);
    setBusy(false);
    if (ok) onClose();
  };

  return (
    <Sheet open onClose={onClose} label={initial.id ? `Editar ${initial.name}` : 'Novo produto'} wide footer={<div className="flex gap-2"><button type="button" className="btn-ghost flex-1" onClick={onClose}>Cancelar</button><button type="button" className="btn-primary flex-1" disabled={busy} onClick={save}>{busy ? 'Salvando…' : 'Salvar produto'}</button></div>}>
      <div className="grid gap-4 p-5 pt-8 md:grid-cols-2">
        <h2 className="font-serif text-[1.8rem] leading-none md:col-span-2">{initial.id ? 'Editar produto' : 'Novo produto'}</h2>
        <Field htmlFor="pe-name" label="Nome" error={errors.name}><input id="pe-name" className="input" value={p.name} onChange={(e) => set('name', e.target.value)} maxLength={100} /></Field>
        <div className="grid grid-cols-[6rem_1fr] gap-3">
          <Field htmlFor="pe-code" label="Número" optional><input id="pe-code" className="input" value={p.code} onChange={(e) => set('code', e.target.value)} maxLength={6} /></Field>
          <Field htmlFor="pe-cat" label="Categoria" error={errors.categoryId}>
            <select id="pe-cat" className="input" value={p.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
              {cat.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field htmlFor="pe-desc" label="Descrição"><textarea id="pe-desc" rows={3} className="input h-auto py-2.5" value={p.description} onChange={(e) => set('description', e.target.value)} maxLength={400} /></Field>
        </div>
        <Field htmlFor="pe-ing" label="Ingredientes" optional hint="Separe por vírgula. Aparecem como etiquetas no produto."><input id="pe-ing" className="input" value={ingredients} onChange={(e) => setIngredients(e.target.value)} /></Field>
        {isPizza ? (
          <div>
            <p className="label">Preço por tamanho</p>
            {!cat.sizes.length && <p className="mt-1 text-[0.8rem] text-brand">Cadastre os tamanhos primeiro.</p>}
            <div className="mt-1 grid grid-cols-2 gap-2">
              {cat.sizes.map((s) => (
                <div key={s.id}>
                  <label htmlFor={`pe-s-${s.id}`} className="text-[0.75rem] text-ink-3">{s.name}{!s.active && ' (inativo)'}</label>
                  <MoneyInput id={`pe-s-${s.id}`} value={p.sizePrices[s.id] ?? null} placeholder="não vende" onChange={(v) => setP((x) => { const sp = { ...x.sizePrices }; if (v == null) delete sp[s.id]; else sp[s.id] = v; return { ...x, sizePrices: sp }; })} />
                </div>
              ))}
            </div>
            <p className="mt-1 text-[0.72rem] text-ink-3">Deixe em branco o tamanho que não é vendido neste sabor.</p>
          </div>
        ) : (
          <>
            <Field htmlFor="pe-price" label="Preço" error={errors.price}><MoneyInput id="pe-price" value={p.price} onChange={(v) => set('price', v)} invalid={!!errors.price} /></Field>
            <Field htmlFor="pe-opt" label="Opções obrigatórias" optional hint="Ex.: Original, Zero Açúcar. O cliente escolhe uma."><input id="pe-opt" className="input" value={options} onChange={(e) => setOptions(e.target.value)} /></Field>
          </>
        )}
        <ImageInput value={p.imageUrl} onChange={(v) => set('imageUrl', v)} upload={ctx.upload} />
        <div className="flex flex-col gap-3">
          <Toggle id="pe-active" checked={p.active} onChange={(v) => set('active', v)} label="Ativo no cardápio" />
          <Toggle id="pe-feat" checked={p.featured} onChange={(v) => set('featured', v)} label="Mostrar nos destaques da página inicial" />
          <Field htmlFor="pe-sort" label="Ordem" hint="Menor aparece primeiro."><input id="pe-sort" type="number" className="input w-28" value={p.sort} onChange={(e) => set('sort', Number(e.target.value) || 0)} /></Field>
        </div>
      </div>
    </Sheet>
  );
}
