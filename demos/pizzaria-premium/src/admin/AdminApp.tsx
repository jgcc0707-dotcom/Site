import { AlertTriangle, ExternalLink, LogOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useToast } from '../components/ui';
import { repo } from '../data';
import type { Entity, EntityMap } from '../data/repo';
import type { Catalog, Settings } from '../lib/types';
import { useCatalog } from '../state/catalog';
import { CategoriesAdmin, CrustsAdmin, ExtrasAdmin, PromotionsAdmin, SizesAdmin } from './entities';
import { Overview } from './Overview';
import { ProductsAdmin } from './ProductsAdmin';
import { DeliveryAdmin, HoursAdmin, StoreAdmin } from './settings';

export interface AdminCtx {
  cat: Catalog;
  saveSettings: (s: Settings) => Promise<boolean>;
  upsert: <K extends Entity>(table: K, row: EntityMap[K]) => Promise<boolean>;
  remove: (table: Entity, id: string) => Promise<boolean>;
  upload: (f: File) => Promise<string | null>;
}

const tabs = [
  ['', 'Visão geral'],
  ['produtos', 'Produtos'],
  ['categorias', 'Categorias'],
  ['tamanhos', 'Tamanhos'],
  ['bordas', 'Bordas'],
  ['adicionais', 'Adicionais'],
  ['promocoes', 'Promoções'],
  ['entrega', 'Entrega e pagamento'],
  ['horarios', 'Horários'],
  ['loja', 'Loja e WhatsApp'],
] as const;

type Gate = 'checking' | 'login' | 'denied' | 'unavailable' | 'ok';

export default function AdminApp() {
  const [gate, setGate] = useState<Gate>('checking');
  const [email, setEmail] = useState('');

  const check = useCallback(async () => {
    const session = await repo.getSession();
    if (!session) return setGate(repo.mode === 'local' ? 'unavailable' : 'login');
    setEmail(session.email);
    setGate((await repo.isAdmin()) ? 'ok' : 'denied');
  }, []);
  useEffect(() => {
    check();
  }, [check]);

  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    document.title = 'Painel | Cardápio';
    return () => m.remove();
  }, []);

  if (gate === 'checking') return <p className="p-10 text-center text-ink-3">Verificando acesso…</p>;
  if (gate === 'login') return <Login onDone={check} />;
  if (gate === 'unavailable')
    return (
      <Center title="Painel indisponível">
        O painel precisa do Supabase (banco de dados e login). Defina <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> e rode <code>supabase/schema.sql</code>. Veja o README.
      </Center>
    );
  if (gate === 'denied')
    return (
      <Center title="Sem permissão">
        A conta <b>{email}</b> entrou, mas não é administradora desta loja. Peça ao responsável para cadastrá-la na tabela <code>admins</code>.
        <button type="button" className="btn-ghost mt-5" onClick={async () => (await repo.signOut(), setGate('login'))}>Sair</button>
      </Center>
    );
  return <Panel email={email} onSignOut={async () => (await repo.signOut(), setGate(repo.mode === 'local' ? 'unavailable' : 'login'))} />;
}

function Center({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="font-serif text-[2.2rem] leading-none">{title}</h1>
      <div className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">{children}</div>
      <Link to="/" className="mt-6 inline-block text-[0.9rem] font-semibold text-brand">Voltar ao site</Link>
    </div>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await repo.signIn(email.trim(), pw);
      onDone();
    } catch (x) {
      setErr((x as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="grid min-h-svh place-items-center bg-paper px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-6" noValidate>
        <h1 className="font-serif text-[2rem] leading-none">Painel da loja</h1>
        <p className="mt-1 text-[0.85rem] text-ink-3">Entre com a conta de administrador.</p>
        <label className="label mt-5 block" htmlFor="ad-email">E-mail</label>
        <input id="ad-email" type="email" autoComplete="username" required className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="label mt-3 block" htmlFor="ad-pw">Senha</label>
        <input id="ad-pw" type="password" autoComplete="current-password" required className="input mt-1" value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p role="alert" className="mt-3 text-[0.85rem] font-medium text-brand">{err}</p>}
        <button type="submit" disabled={busy || !email || !pw} className="btn-primary mt-5 w-full">{busy ? 'Entrando…' : 'Entrar'}</button>
        <Link to="/" className="mt-4 block text-center text-[0.85rem] text-ink-3 hover:text-ink">Voltar ao site</Link>
      </form>
    </div>
  );
}

function Panel({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  const { reload: reloadPublic } = useCatalog();
  const toast = useToast();
  const [cat, setCat] = useState<Catalog | null>(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const c = await repo.loadCatalog({ includeInactive: true });
      [c.categories, c.products, c.sizes, c.crusts, c.extras].forEach((l) => (l as { sort: number }[]).sort((a, b) => a.sort - b.sort));
      setCat(c);
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const run = async (fn: () => Promise<void>, ok: string) => {
    try {
      await fn();
      await load();
      reloadPublic();
      toast({ text: ok });
      return true;
    } catch (e) {
      toast({ text: (e as Error).message, tone: 'error' });
      return false;
    }
  };

  if (error) return <Center title="Erro ao carregar">{error}</Center>;
  if (!cat) return <p className="p-10 text-center text-ink-3">Carregando dados…</p>;

  const ctx: AdminCtx = {
    cat,
    saveSettings: (s) => run(() => repo.saveSettings(s), 'Configurações salvas'),
    upsert: (t, r) => run(() => repo.upsert(t, r), 'Salvo'),
    remove: (t, id) => run(() => repo.remove(t, id), 'Excluído'),
    upload: async (f) => {
      try {
        return await repo.uploadImage(f);
      } catch (e) {
        toast({ text: (e as Error).message, tone: 'error' });
        return null;
      }
    },
  };

  return (
    <div className="min-h-svh bg-paper">
      {repo.mode === 'local' && (
        <p role="note" className="flex items-center justify-center gap-2 bg-accent px-4 py-2 text-center text-[0.82rem] font-medium text-ink">
          <AlertTriangle className="h-4 w-4 shrink-0" /> Modo local de prévia: sem login e sem banco — as alterações ficam só neste navegador. Em produção, configure o Supabase.
        </p>
      )}
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-4 px-4">
          <p className="font-serif text-[1.4rem] leading-none">Painel · {cat.settings.storeName}</p>
          <div className="flex items-center gap-2 text-[0.82rem]">
            <span className="hidden text-ink-3 sm:inline">{email}</span>
            <Link to="/" target="_blank" className="btn-ghost h-9 px-3"><ExternalLink className="h-4 w-4" /> Ver site</Link>
            <button type="button" onClick={onSignOut} className="btn-ghost h-9 px-3" aria-label="Sair"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
        <nav aria-label="Seções do painel" className="no-scrollbar mx-auto flex max-w-[1180px] gap-1 overflow-x-auto px-2">
          {tabs.map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `shrink-0 border-b-2 px-3 py-3 text-[0.88rem] ${isActive ? 'border-brand font-semibold' : 'border-transparent text-ink-3 hover:text-ink'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-[1180px] px-4 py-6">
        <Routes>
          <Route index element={<Overview ctx={ctx} />} />
          <Route path="produtos" element={<ProductsAdmin ctx={ctx} />} />
          <Route path="categorias" element={<CategoriesAdmin ctx={ctx} />} />
          <Route path="tamanhos" element={<SizesAdmin ctx={ctx} />} />
          <Route path="bordas" element={<CrustsAdmin ctx={ctx} />} />
          <Route path="adicionais" element={<ExtrasAdmin ctx={ctx} />} />
          <Route path="promocoes" element={<PromotionsAdmin ctx={ctx} />} />
          <Route path="entrega" element={<DeliveryAdmin ctx={ctx} />} />
          <Route path="horarios" element={<HoursAdmin ctx={ctx} />} />
          <Route path="loja" element={<StoreAdmin ctx={ctx} />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Routes>
      </main>
    </div>
  );
}
