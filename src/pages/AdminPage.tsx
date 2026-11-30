import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  ClipboardCopy,
  Download,
  FileUp,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Seo } from '@/components/Seo';
import { LogoMark } from '@/components/brand/Emblem';
import { ProductCard } from '@/components/menu/ProductCard';
import { Button } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { useToast } from '@/components/ui/Toast';
import manifest from '@/data/images.generated.json';
import { cn } from '@/lib/format';
import type { Menu, MenuCategory, Product, ProductSize } from '@/modules/menu/types';
import { parseMenu } from '@/modules/menu/validate';
import { useMenu } from '@/modules/menu/useMenu';

/**
 * Painel do cardápio (/admin).
 * Edita o cardápio no navegador e exporta o cardapio.json — que substitui o
 * arquivo em public/ (sem mexer no código). O rascunho fica salvo no aparelho.
 */

const DRAFT_KEY = 'tramonti:admin:rascunho:v1';
const imageKeys = Object.keys(manifest).sort();

const slug = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'item';

const uniqueId = (base: string, taken: Set<string>) => {
  let id = slug(base);
  let n = 2;
  while (taken.has(id)) id = `${slug(base)}-${n++}`;
  return id;
};

const input =
  'w-full border border-cream/15 bg-graphite/60 px-3 py-2.5 text-sm text-cream placeholder:text-cream/40 transition focus:border-flame focus:outline-none focus:ring-1 focus:ring-flame';
const label = 'mb-1.5 block text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-cream/60';

function toJson(menu: Menu) {
  return JSON.stringify(
    {
      status: menu.status,
      updatedAt: new Date().toISOString().slice(0, 10),
      notice: menu.notice ?? '',
      halfAndHalf: menu.halfAndHalf ?? { enabled: false, groups: [], pricing: 'maior' },
      categories: menu.categories,
      products: menu.products.map(({ tags, featured, available, ...p }) => ({
        ...p,
        ...(tags && tags.length ? { tags } : {}),
        ...(featured ? { featured: true } : {}),
        ...(available === false ? { available: false } : {}),
      })),
    },
    null,
    2,
  );
}

/** Problemas que impedem ou prejudicam a publicação. */
function audit(menu: Menu) {
  const issues: { level: 'erro' | 'aviso'; text: string; productId?: string }[] = [];
  const ids = new Set<string>();
  menu.products.forEach((p) => {
    if (ids.has(p.id)) issues.push({ level: 'erro', text: `ID repetido: ${p.id}`, productId: p.id });
    ids.add(p.id);
    if (!p.name.trim()) issues.push({ level: 'erro', text: 'Produto sem nome', productId: p.id });
    if (!p.sizes.length) issues.push({ level: 'erro', text: `${p.name || p.id}: sem tamanhos`, productId: p.id });
    if (p.sizes.some((s) => !s.label.trim())) issues.push({ level: 'erro', text: `${p.name}: tamanho sem nome`, productId: p.id });
    if (new Set(p.sizes.map((s) => s.id)).size !== p.sizes.length)
      issues.push({ level: 'erro', text: `${p.name}: dois tamanhos com o mesmo nome`, productId: p.id });
    if (p.sizes.some((s) => s.price == null))
      issues.push({ level: 'aviso', text: `${p.name}: preço "sob consulta"`, productId: p.id });
    if (!p.image) issues.push({ level: 'aviso', text: `${p.name}: sem foto`, productId: p.id });
  });
  menu.categories.forEach((c) => {
    if (!menu.products.some((p) => p.category === c.id)) issues.push({ level: 'aviso', text: `Categoria "${c.name}" está vazia (não aparece no site)` });
  });
  if (menu.status === 'exemplo') issues.push({ level: 'aviso', text: 'Status "exemplo": o aviso de demonstração aparece no site' });
  return issues;
}

export default function AdminPage() {
  const { menu: published, status } = useMenu();
  const toast = useToast();
  const [menu, setMenu] = useState<Menu | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // carrega rascunho salvo ou o cardápio publicado
  useEffect(() => {
    if (menu || !published) return;
    try {
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        setMenu(parseMenu(JSON.parse(draft)));
        return;
      }
    } catch {
      /* rascunho inválido: ignora */
    }
    setMenu(structuredClone(published));
  }, [published, menu]);

  // salva o rascunho a cada alteração
  useEffect(() => {
    if (!menu) return;
    try {
      localStorage.setItem(DRAFT_KEY, toJson(menu));
    } catch {
      /* sem armazenamento */
    }
  }, [menu]);

  const issues = useMemo(() => (menu ? audit(menu) : []), [menu]);
  const errors = issues.filter((i) => i.level === 'erro');
  const product = menu?.products.find((p) => p.id === selected) ?? null;

  if (!menu) {
    return (
      <div className="grid min-h-[100svh] place-items-center bg-ink pt-20 text-cream/60">
        {status === 'error' ? 'Não foi possível carregar o cardápio.' : 'Carregando cardápio…'}
      </div>
    );
  }

  const update = (fn: (m: Menu) => Menu) => setMenu((m) => (m ? fn(structuredClone(m)) : m));
  const updateProduct = (id: string, patch: Partial<Product>) =>
    update((m) => ({ ...m, products: m.products.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));

  // ---------- categorias ----------
  const addCategory = () =>
    update((m) => {
      const id = uniqueId('nova-categoria', new Set(m.categories.map((c) => c.id)));
      return { ...m, categories: [...m.categories, { id, name: 'Nova categoria', description: '' }] };
    });
  const moveCategory = (i: number, d: -1 | 1) =>
    update((m) => {
      const c = [...m.categories];
      const j = i + d;
      if (j < 0 || j >= c.length) return m;
      [c[i], c[j]] = [c[j], c[i]];
      return { ...m, categories: c };
    });
  const removeCategory = (id: string) => {
    if (menu.products.some((p) => p.category === id)) {
      toast({ tone: 'error', title: 'Categoria com produtos', description: 'Mova ou exclua os produtos antes de remover a categoria.' });
      return;
    }
    update((m) => ({ ...m, categories: m.categories.filter((c) => c.id !== id) }));
  };
  const patchCategory = (id: string, patch: Partial<MenuCategory>) =>
    update((m) => ({ ...m, categories: m.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));

  // grupos de meio a meio: cada categoria recebe um número de grupo (ou nenhum)
  const groupOf = (catId: string) => {
    const idx = menu.halfAndHalf?.groups.findIndex((g) => g.includes(catId)) ?? -1;
    return idx;
  };
  const setGroup = (catId: string, groupIdx: number) =>
    update((m) => {
      const cfg = m.halfAndHalf ?? { enabled: true, groups: [], pricing: 'maior' as const };
      const groups = cfg.groups.map((g) => g.filter((c) => c !== catId));
      if (groupIdx >= 0) {
        while (groups.length <= groupIdx) groups.push([]);
        groups[groupIdx].push(catId);
      }
      return { ...m, halfAndHalf: { ...cfg, groups: groups.filter((g) => g.length) } };
    });

  // ---------- produtos ----------
  const addProduct = (category: string) => {
    const id = uniqueId('novo-produto', new Set(menu.products.map((p) => p.id)));
    update((m) => ({
      ...m,
      products: [
        ...m.products,
        {
          id,
          category,
          name: 'Novo produto',
          description: '',
          ingredients: [],
          sizes: [{ id: 'unico', label: 'Único', price: null }],
          tags: [],
        },
      ],
    }));
    setSelected(id);
  };
  const duplicate = (p: Product) => {
    const id = uniqueId(p.id, new Set(menu.products.map((x) => x.id)));
    update((m) => {
      const i = m.products.findIndex((x) => x.id === p.id);
      const copy = { ...structuredClone(p), id, name: `${p.name} (cópia)` };
      const products = [...m.products];
      products.splice(i + 1, 0, copy);
      return { ...m, products };
    });
    setSelected(id);
  };
  const removeProduct = (id: string) => {
    const snapshot = menu;
    update((m) => ({ ...m, products: m.products.filter((p) => p.id !== id) }));
    setSelected(null);
    toast({ tone: 'info', title: 'Produto removido', action: { label: 'Desfazer', onClick: () => setMenu(snapshot) } });
  };
  const moveProduct = (id: string, d: -1 | 1) =>
    update((m) => {
      const list = [...m.products];
      const i = list.findIndex((p) => p.id === id);
      const cat = list[i].category;
      let j = i + d;
      while (j >= 0 && j < list.length && list[j].category !== cat) j += d;
      if (j < 0 || j >= list.length) return m;
      [list[i], list[j]] = [list[j], list[i]];
      return { ...m, products: list };
    });

  const patchSize = (pid: string, idx: number, patch: Partial<ProductSize>) => {
    const p = menu.products.find((x) => x.id === pid)!;
    updateProduct(pid, { sizes: p.sizes.map((s, i) => (i === idx ? { ...s, ...patch } : s)) });
  };

  // ---------- exportar / importar ----------
  const json = () => toJson(menu);
  const download = () => {
    if (errors.length) {
      toast({ tone: 'error', title: 'Corrija os erros antes de exportar', description: errors[0].text });
      return;
    }
    const blob = new Blob([json()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cardapio.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast({ tone: 'success', title: 'cardapio.json baixado', description: 'Substitua o arquivo public/cardapio.json do site.' });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json());
      toast({ tone: 'success', title: 'JSON copiado' });
    } catch {
      toast({ tone: 'error', title: 'Não foi possível copiar', description: 'Use "Baixar cardapio.json".' });
    }
  };
  const importFile = async (f: File) => {
    try {
      const parsed = parseMenu(JSON.parse(await f.text()));
      setMenu(parsed);
      setSelected(null);
      toast({ tone: 'success', title: 'Cardápio importado', description: `${parsed.products.length} produtos` });
    } catch (e) {
      toast({ tone: 'error', title: 'Arquivo inválido', description: e instanceof Error ? e.message : 'Verifique o JSON.' });
    }
  };
  const resetToPublished = () => {
    if (!published) return;
    setMenu(structuredClone(published));
    setSelected(null);
    setConfirmReset(false);
    toast({ tone: 'info', title: 'Rascunho descartado', description: 'Voltou ao cardápio publicado.' });
  };

  const q = filter.trim().toLowerCase();
  const visible = (p: Product) => !q || p.name.toLowerCase().includes(q) || p.ingredients.join(' ').toLowerCase().includes(q);

  return (
    <>
      <Seo title="Painel do cardápio" path="/admin" noindex />
      <div className="min-h-[100svh] bg-ink pb-24 pt-24 lg:pt-28">
        <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10">
          {/* Cabeçalho do painel */}
          <header className="flex flex-col gap-6 border-b border-cream/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-center gap-4">
              <LogoMark className="h-14 w-14" />
              <div>
                <p className="text-eyebrow font-semibold uppercase text-flame">Painel</p>
                <h1 className="mt-2 font-display text-4xl text-cream">Cardápio</h1>
                <p className="mt-1 text-sm text-cream/60">
                  {menu.products.length} produtos · {menu.categories.length} categorias · rascunho salvo neste aparelho
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
              <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                <FileUp className="h-4 w-4" /> Importar
              </Button>
              <Button variant="outline" size="sm" onClick={copy}>
                <ClipboardCopy className="h-4 w-4" /> Copiar JSON
              </Button>
              <Button size="sm" onClick={download}>
                <Download className="h-4 w-4" /> Baixar cardapio.json
              </Button>
            </div>
          </header>

          <div className="mt-8 grid gap-8 xl:grid-cols-[22rem_1fr]">
            {/* Coluna esquerda: configurações + lista */}
            <aside className="space-y-8">
              <section className="space-y-4 border border-cream/10 bg-graphite/40 p-5">
                <h2 className="font-display text-2xl text-cream">Publicação</h2>
                <div>
                  <span className={label}>Status do cardápio</span>
                  <div className="flex gap-2">
                    {(['oficial', 'exemplo'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={menu.status === s}
                        onClick={() => update((m) => ({ ...m, status: s }))}
                        className={cn(
                          'h-10 flex-1 border text-xs font-semibold uppercase tracking-[0.16em] transition',
                          menu.status === s ? 'border-flame bg-flame text-ink' : 'border-cream/15 text-cream/70 hover:border-cream/40',
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                {menu.status === 'exemplo' && (
                  <div>
                    <label htmlFor="adm-notice" className={label}>Aviso de demonstração</label>
                    <textarea id="adm-notice" rows={3} className={input} value={menu.notice ?? ''} onChange={(e) => update((m) => ({ ...m, notice: e.target.value }))} />
                  </div>
                )}
              </section>

              <section className="space-y-4 border border-cream/10 bg-graphite/40 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-cream">Meio a meio</h2>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-cream/75">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[#3F8A5E]"
                      checked={!!menu.halfAndHalf?.enabled}
                      onChange={(e) =>
                        update((m) => ({ ...m, halfAndHalf: { groups: [], pricing: 'maior', ...m.halfAndHalf, enabled: e.target.checked } }))
                      }
                    />
                    Ativo
                  </label>
                </div>
                {menu.halfAndHalf?.enabled && (
                  <>
                    <div>
                      <span className={label}>Regra de preço</span>
                      <div className="flex gap-2">
                        {([
                          ['maior', 'Sabor mais caro'],
                          ['media', 'Média dos dois'],
                        ] as const).map(([v, t]) => (
                          <button
                            key={v}
                            type="button"
                            aria-pressed={menu.halfAndHalf?.pricing === v}
                            onClick={() => update((m) => ({ ...m, halfAndHalf: { ...m.halfAndHalf!, pricing: v } }))}
                            className={cn(
                              'h-10 flex-1 border px-2 text-xs font-semibold transition',
                              menu.halfAndHalf?.pricing === v ? 'border-flame bg-flame/10 text-flame' : 'border-cream/15 text-cream/70 hover:border-cream/40',
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-cream/55">Categorias do mesmo grupo podem ser combinadas entre si.</p>
                  </>
                )}
              </section>

              <section className="border border-cream/10 bg-graphite/40 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-cream">Categorias</h2>
                  <button type="button" onClick={addCategory} className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-flame hover:text-flame-soft">
                    <Plus className="h-3.5 w-3.5" /> Nova
                  </button>
                </div>
                <ul className="mt-4 space-y-3">
                  {menu.categories.map((c, i) => (
                    <li key={c.id} className="space-y-2 border border-cream/10 p-3">
                      <div className="flex gap-2">
                        <input aria-label="Nome da categoria" className={input} value={c.name} onChange={(e) => patchCategory(c.id, { name: e.target.value })} />
                        <div className="flex shrink-0">
                          <button type="button" aria-label="Subir categoria" onClick={() => moveCategory(i, -1)} className="grid h-10 w-8 place-items-center text-cream/60 hover:text-flame">
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button type="button" aria-label="Descer categoria" onClick={() => moveCategory(i, 1)} className="grid h-10 w-8 place-items-center text-cream/60 hover:text-flame">
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button type="button" aria-label="Remover categoria" onClick={() => removeCategory(c.id)} className="grid h-10 w-8 place-items-center text-cream/60 hover:text-[#f0a3ad]">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <input aria-label="Descrição da categoria" placeholder="Descrição (opcional)" className={input} value={c.description ?? ''} onChange={(e) => patchCategory(c.id, { description: e.target.value })} />
                      {menu.halfAndHalf?.enabled && (
                        <label className="flex items-center justify-between gap-3 text-xs text-cream/65">
                          Grupo meio a meio
                          <select value={groupOf(c.id)} onChange={(e) => setGroup(c.id, Number(e.target.value))} className="border border-cream/15 bg-graphite px-2 py-1.5 text-cream">
                            <option value={-1}>Não combina</option>
                            <option value={0}>Grupo 1</option>
                            <option value={1}>Grupo 2</option>
                            <option value={2}>Grupo 3</option>
                          </select>
                        </label>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border border-cream/10 bg-graphite/40 p-5">
                <h2 className="font-display text-2xl text-cream">Revisão</h2>
                {issues.length === 0 ? (
                  <p className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
                    <Check className="h-4 w-4" /> Tudo certo para publicar.
                  </p>
                ) : (
                  <ul className="mt-3 max-h-60 space-y-2 overflow-y-auto text-sm">
                    {issues.map((i, k) => (
                      <li key={k}>
                        <button
                          type="button"
                          disabled={!i.productId}
                          onClick={() => i.productId && setSelected(i.productId)}
                          className={cn('flex gap-2 text-left', i.level === 'erro' ? 'text-[#f0a3ad]' : 'text-flame/90', i.productId && 'hover:underline')}
                        >
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {i.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 border-t border-cream/10 pt-4">
                  {confirmReset ? (
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="text-cream/70">Descartar o rascunho?</span>
                      <button type="button" onClick={resetToPublished} className="font-semibold text-[#f0a3ad] hover:underline">
                        Sim, descartar
                      </button>
                      <button type="button" onClick={() => setConfirmReset(false)} className="text-cream/60 hover:underline">
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setConfirmReset(true)} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cream/55 hover:text-cream">
                      <RotateCcw className="h-3.5 w-3.5" /> Voltar ao cardápio publicado
                    </button>
                  )}
                </div>
              </section>
            </aside>

            {/* Coluna direita: produtos e editor */}
            <main className="min-w-0 space-y-8">
              <div className="relative max-w-md">
                <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/45" />
                <input aria-label="Filtrar produtos" placeholder="Filtrar produtos" value={filter} onChange={(e) => setFilter(e.target.value)} className={cn(input, 'pl-9')} />
              </div>

              {product && (
                <ProductEditor
                  key={product.id}
                  product={product}
                  menu={menu}
                  onPatch={(patch) => updateProduct(product.id, patch)}
                  onPatchSize={(i, patch) => patchSize(product.id, i, patch)}
                  onClose={() => setSelected(null)}
                  onDuplicate={() => duplicate(product)}
                  onRemove={() => removeProduct(product.id)}
                />
              )}

              {menu.categories.map((c) => {
                const list = menu.products.filter((p) => p.category === c.id && visible(p));
                return (
                  <section key={c.id}>
                    <div className="mb-3 flex items-end justify-between border-b border-cream/10 pb-2">
                      <h2 className="font-display text-2xl text-cream">{c.name}</h2>
                      <button type="button" onClick={() => addProduct(c.id)} className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-flame hover:text-flame-soft">
                        <Plus className="h-3.5 w-3.5" /> Produto
                      </button>
                    </div>
                    {list.length === 0 ? (
                      <p className="py-4 text-sm text-cream/50">Nenhum produto{q ? ' com esse filtro' : ''}.</p>
                    ) : (
                      <ul className="divide-y divide-cream/5">
                        {list.map((p) => {
                          const prices = p.sizes.map((s) => (s.price == null ? '—' : `R$ ${s.price.toFixed(2).replace('.', ',')}`)).join(' · ');
                          return (
                            <li key={p.id} className={cn('flex items-center gap-3 py-2', selected === p.id && 'bg-flame/[0.06]')}>
                              <Picture src={p.image} alt="" aspect="1/1" sizes="48px" className="h-12 w-12 shrink-0" />
                              <button type="button" onClick={() => setSelected(p.id)} className="min-w-0 flex-1 text-left">
                                <span className={cn('block truncate font-medium', p.available === false ? 'text-cream/45 line-through' : 'text-cream')}>{p.name}</span>
                                <span className="block truncate text-xs text-cream/55">{prices}</span>
                              </button>
                              {p.featured && <span className="hidden text-[0.6rem] font-bold uppercase tracking-[0.16em] text-flame sm:inline">Destaque</span>}
                              <div className="flex shrink-0">
                                <button type="button" aria-label={`Subir ${p.name}`} onClick={() => moveProduct(p.id, -1)} className="grid h-9 w-8 place-items-center text-cream/50 hover:text-flame">
                                  <ArrowUp className="h-4 w-4" />
                                </button>
                                <button type="button" aria-label={`Descer ${p.name}`} onClick={() => moveProduct(p.id, 1)} className="grid h-9 w-8 place-items-center text-cream/50 hover:text-flame">
                                  <ArrowDown className="h-4 w-4" />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </section>
                );
              })}

              <section className="border border-cream/10 bg-graphite/40 p-5 text-sm leading-relaxed text-cream/70">
                <h2 className="font-display text-2xl text-cream">Como publicar</h2>
                <ol className="mt-3 list-decimal space-y-1 pl-5">
                  <li>Edite os produtos aqui (o rascunho fica salvo neste aparelho).</li>
                  <li>
                    Clique em <strong className="text-cream">Baixar cardapio.json</strong>.
                  </li>
                  <li>
                    Substitua o arquivo <code className="text-flame">public/cardapio.json</code> do site (ou envie para quem cuida da hospedagem). O site atualiza
                    sem precisar de programação.
                  </li>
                </ol>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

function ProductEditor({
  product,
  menu,
  onPatch,
  onPatchSize,
  onClose,
  onDuplicate,
  onRemove,
}: {
  product: Product;
  menu: Menu;
  onPatch: (p: Partial<Product>) => void;
  onPatchSize: (i: number, p: Partial<ProductSize>) => void;
  onClose: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  const [ingredients, setIngredients] = useState(product.ingredients.join(', '));
  const [confirmDelete, setConfirmDelete] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div ref={ref} className="scroll-mt-28 border border-flame/30 bg-graphite/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-3xl text-cream">Editar produto</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onDuplicate}>
            Duplicar
          </Button>
          <Button size="sm" onClick={onClose}>
            <Check className="h-4 w-4" /> Concluir
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ed-name" className={label}>Nome</label>
              <input id="ed-name" className={input} value={product.name} onChange={(e) => onPatch({ name: e.target.value })} />
            </div>
            <div>
              <label htmlFor="ed-cat" className={label}>Categoria</label>
              <select id="ed-cat" className={input} value={product.category} onChange={(e) => onPatch({ category: e.target.value })}>
                {menu.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="ed-desc" className={label}>Descrição</label>
            <textarea id="ed-desc" rows={2} className={input} value={product.description} onChange={(e) => onPatch({ description: e.target.value })} />
          </div>
          <div>
            <label htmlFor="ed-ing" className={label}>Ingredientes (separados por vírgula)</label>
            <input
              id="ed-ing"
              className={input}
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              onBlur={() => onPatch({ ingredients: ingredients.split(',').map((s) => s.trim()).filter(Boolean) })}
            />
          </div>

          <div>
            <span className={label}>Tamanhos e preços (R$)</span>
            <div className="space-y-2">
              {product.sizes.map((s, i) => (
                <div key={`${i}-${product.sizes.length}`} className="grid grid-cols-[1fr_1fr_6.5rem_auto] gap-2">
                  <input aria-label="Nome do tamanho" placeholder="Média" className={input} value={s.label} onChange={(e) => onPatchSize(i, { label: e.target.value, id: slug(e.target.value) })} />
                  <input aria-label="Detalhe do tamanho" placeholder="6 fatias" className={input} value={s.detail ?? ''} onChange={(e) => onPatchSize(i, { detail: e.target.value })} />
                  <input
                    aria-label="Preço"
                    placeholder="Sob consulta"
                    inputMode="decimal"
                    className={cn(input, 'tabular-nums')}
                    defaultValue={s.price == null ? '' : String(s.price).replace('.', ',')}
                    onBlur={(e) => {
                      const v = e.target.value.trim().replace(/\./g, '').replace(',', '.');
                      const n = v === '' ? null : Number(v);
                      onPatchSize(i, { price: n != null && Number.isFinite(n) && n >= 0 ? n : null });
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Remover tamanho"
                    disabled={product.sizes.length === 1}
                    onClick={() => onPatch({ sizes: product.sizes.filter((_, k) => k !== i) })}
                    className="grid w-9 place-items-center text-cream/50 hover:text-[#f0a3ad] disabled:opacity-30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onPatch({ sizes: [...product.sizes, { id: `tamanho-${product.sizes.length + 1}`, label: '', price: null }] })}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-flame hover:text-flame-soft"
            >
              <Plus className="h-3.5 w-3.5" /> Tamanho
            </button>
            <p className="mt-2 text-xs text-cream/50">Deixe o preço vazio para "Sob consulta". Use vírgula para centavos (ex.: 59,90).</p>
          </div>

          <div>
            <label htmlFor="ed-img" className={label}>Foto</label>
            <select id="ed-img" className={input} value={product.image ?? ''} onChange={(e) => onPatch({ image: e.target.value || undefined })}>
              <option value="">Sem foto</option>
              {imageKeys.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-cream/50">Fotos novas: coloque em assets/photos e rode "npm run images".</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cream/80">
            {[
              ['Destaque na home', !!product.featured, (v: boolean) => onPatch({ featured: v })],
              ['Disponível', product.available !== false, (v: boolean) => onPatch({ available: v })],
              [
                'Vegetariana',
                !!product.tags?.includes('vegetariana'),
                (v: boolean) => onPatch({ tags: v ? [...(product.tags ?? []), 'vegetariana'] : (product.tags ?? []).filter((t) => t !== 'vegetariana') }),
              ],
            ].map(([t, checked, fn]) => (
              <label key={t as string} className="inline-flex cursor-pointer items-center gap-2">
                <input type="checkbox" className="h-4 w-4 accent-[#E6C84F]" checked={checked as boolean} onChange={(e) => (fn as (v: boolean) => void)(e.target.checked)} />
                {t as string}
              </label>
            ))}
          </div>

          <div className="border-t border-cream/10 pt-4">
            {confirmDelete ? (
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="text-cream/70">Excluir "{product.name}"?</span>
                <button type="button" onClick={onRemove} className="font-semibold text-[#f0a3ad] hover:underline">
                  Sim, excluir
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="text-cream/60 hover:underline">
                  Cancelar
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cream/50 hover:text-[#f0a3ad]">
                <Trash2 className="h-3.5 w-3.5" /> Excluir produto
              </button>
            )}
          </div>
        </div>

        <div>
          <span className={label}>Prévia no site</span>
          <div className="pointer-events-none">
            <ProductCard product={product} onSelect={() => undefined} />
          </div>
        </div>
      </div>
    </div>
  );
}
