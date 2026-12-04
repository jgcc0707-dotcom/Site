import { ImagePlus, Pencil, Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Sheet } from '../components/Sheet';
import { repo, UserError } from '../data';
import { asset, brl } from '../lib/format';
import type { Category, Menu, Product } from '../lib/types';

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'produto';

export function Products() {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [edit, setEdit] = useState<Product | null>(null);
  const [msg, setMsg] = useState('');
  const load = useCallback(async () => setMenu(await repo.loadMenu({ all: true })), []);
  useEffect(() => {
    load();
  }, [load]);
  const quick = async (p: Product, patch: Partial<Product>) => {
    try {
      await repo.saveProduct({ ...p, ...patch });
      await load();
      setMsg('Salvo');
      setTimeout(() => setMsg(''), 1500);
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  if (!menu) return <p className="py-10 text-center text-choco-3">Carregando…</p>;
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-semibold">Produtos</h1>
          <p className="text-sm text-choco-3">Sem preço = “Preço a confirmar” (não pode ser pedido). “Esgotado” some da venda sem sair do cardápio.</p>
        </div>
        <button type="button" className="btn-laranja" onClick={() => setEdit({ id: '', category_id: menu.categories[0]?.id ?? '', name: '', description: '', price: null, image_url: null, badge: '', available: true, active: true, sort: menu.products.length })}><Plus className="h-4 w-4" /> Novo produto</button>
      </div>
      {msg && <p role="status" className="mb-3 text-sm font-semibold text-verde">{msg}</p>}
      {menu.categories.map((c) => (
        <section key={c.id} className="mb-6">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-choco-3">{c.name}</h2>
          <ul className="divide-y divide-linha overflow-hidden rounded-2xl border border-linha bg-white">
            {menu.products.filter((p) => p.category_id === c.id).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-3 px-3 py-3">
                <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-creme-2">{p.image_url && <img src={asset(p.image_url)} alt="" className="h-full w-full object-cover" />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{p.name}</span>
                  <span className={`text-sm ${p.price == null ? 'text-laranja-deep' : 'text-choco-2'}`}>{p.price == null ? 'Preço a confirmar' : brl(p.price)}{!p.active && ' · oculto'}</span>
                </span>
                <label className="flex items-center gap-2 text-xs font-semibold">
                  <input type="checkbox" className="h-5 w-5 accent-[#1E4630]" checked={p.available} onChange={(e) => quick(p, { available: e.target.checked })} />
                  {p.available ? 'Disponível' : 'Esgotado'}
                </label>
                <button type="button" aria-label={`Editar ${p.name}`} onClick={() => setEdit(p)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-creme-2"><Pencil className="h-4 w-4" /></button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {edit && <Editor initial={edit} categories={menu.categories} taken={menu.products.map((p) => p.id)} onClose={() => setEdit(null)} onSaved={async () => (setEdit(null), await load())} />}
    </>
  );
}

function Editor({ initial, categories, taken, onClose, onSaved }: { initial: Product; categories: Category[]; taken: string[]; onClose: () => void; onSaved: () => void }) {
  const [p, setP] = useState(initial);
  const [price, setPrice] = useState(initial.price == null ? '' : initial.price.toFixed(2).replace('.', ','));
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP((x) => ({ ...x, [k]: v }));
  const save = async () => {
    if (p.name.trim().length < 2) return setErr('Informe o nome.');
    const v = price.trim() ? Number(price.replace(/\./g, '').replace(',', '.')) : null;
    if (v !== null && !(v > 0)) return setErr('Preço inválido.');
    setBusy(true);
    try {
      let id = p.id || slug(p.name);
      if (!p.id) for (let n = 2; taken.includes(id); n++) id = `${slug(p.name)}-${n}`;
      await repo.saveProduct({ ...p, id, name: p.name.trim(), description: p.description.trim(), price: v });
      onSaved();
    } catch (e) {
      setErr(e instanceof UserError ? e.message : (e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Sheet open onClose={onClose} label="Editar produto" footer={<button type="button" className="btn-laranja h-12 w-full" disabled={busy} onClick={save}>{busy ? 'Salvando…' : 'Salvar produto'}</button>}>
      <div className="grid gap-4 p-5 pt-8">
        <h2 className="font-serif text-2xl font-semibold">{initial.id ? 'Editar produto' : 'Novo produto'}</h2>
        <div><label className="label" htmlFor="p-name">Nome</label><input id="p-name" className="input" value={p.name} onChange={(e) => set('name', e.target.value)} maxLength={80} /></div>
        <div>
          <label className="label" htmlFor="p-cat">Categoria</label>
          <select id="p-cat" className="input" value={p.category_id} onChange={(e) => set('category_id', e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </div>
        <div><label className="label" htmlFor="p-desc">Descrição</label><textarea id="p-desc" rows={3} className="input h-auto py-2.5" value={p.description} onChange={(e) => set('description', e.target.value)} /></div>
        <div>
          <label className="label" htmlFor="p-price">Preço (R$)</label>
          <input id="p-price" inputMode="decimal" className="input" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Vazio = preço a confirmar" />
        </div>
        <div><label className="label" htmlFor="p-badge">Selo <span className="font-normal text-choco-3">(opcional, ex.: Lançamento)</span></label><input id="p-badge" className="input" value={p.badge} onChange={(e) => set('badge', e.target.value)} maxLength={20} /></div>
        <div>
          <p className="label">Foto</p>
          <div className="flex items-center gap-3">
            <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-xl bg-creme-2">{p.image_url ? <img src={asset(p.image_url)} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-5 w-5 text-choco-3" />}</span>
            <label className="btn-line cursor-pointer">
              {p.image_url ? 'Trocar foto' : 'Enviar foto'}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                try {
                  set('image_url', await repo.uploadImage(f));
                } catch (x) {
                  setErr((x as Error).message);
                }
              }} />
            </label>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#1E4630]" checked={p.available} onChange={(e) => set('available', e.target.checked)} /> Disponível para pedido</label>
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#1E4630]" checked={p.active} onChange={(e) => set('active', e.target.checked)} /> Aparece no cardápio</label>
        {err && <p role="alert" className="text-sm font-semibold text-laranja-deep">{err}</p>}
      </div>
    </Sheet>
  );
}
