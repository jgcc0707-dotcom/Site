import { AlertTriangle, Bell, BellOff, LogOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { Logo } from '../components/Layout';
import { repo, UserError } from '../data';
import { History, OrdersBoard } from './Orders';
import { Products } from './Products';
import { StoreSettings } from './StoreSettings';
import { useOrdersFeed } from './useOrdersFeed';

type Gate = 'checking' | 'login' | 'denied' | 'demo-off' | 'ok';

export default function AdminApp() {
  const [gate, setGate] = useState<Gate>('checking');
  const [email, setEmail] = useState('');
  const check = useCallback(async () => {
    const s = await repo.session();
    if (!s) return setGate(repo.mode === 'demo' ? 'demo-off' : 'login');
    setEmail(s.email);
    setGate((await repo.isAdmin()) ? 'ok' : 'denied');
  }, []);
  useEffect(() => {
    check();
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.appendChild(m);
    return () => m.remove();
  }, [check]);

  if (gate === 'checking') return <p className="p-10 text-center">Verificando acesso…</p>;
  if (gate === 'login') return <Login onDone={check} />;
  if (gate === 'demo-off')
    return <Center title="Painel indisponível">O painel precisa do Supabase configurado (banco, login e tempo real). Veja o README.</Center>;
  if (gate === 'denied')
    return (
      <Center title="Sem permissão">
        A conta {email} não é administradora da Mille Cuca.
        <button type="button" className="btn-line mt-4" onClick={async () => (await repo.signOut(), setGate('login'))}>Sair</button>
      </Center>
    );
  return <Panel email={email} onOut={async () => (await repo.signOut(), check())} />;
}

function Center({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="font-serif text-3xl font-semibold">{title}</h1>
      <div className="mt-3 text-sm text-choco-2">{children}</div>
      <Link to="/" className="mt-6 inline-block text-sm font-bold text-laranja-deep">Voltar ao site</Link>
    </div>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <div className="paper grid min-h-svh place-items-center px-4">
      <form
        className="card w-full max-w-sm p-7"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr('');
          try {
            await repo.signIn(email.trim(), pw);
            onDone();
          } catch (x) {
            setErr(x instanceof UserError ? x.message : 'Não foi possível entrar. Tente de novo.');
          } finally {
            setBusy(false);
          }
        }}
      >
        <Logo />
        <h1 className="mt-6 font-serif text-2xl font-semibold">Painel da loja</h1>
        <label className="label mt-5" htmlFor="a-email">E-mail</label>
        <input id="a-email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label className="label mt-3" htmlFor="a-pw">Senha</label>
        <input id="a-pw" type="password" autoComplete="current-password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} required />
        {err && <p role="alert" className="mt-3 text-sm font-semibold text-laranja-deep">{err}</p>}
        <button className="btn-laranja mt-5 w-full" disabled={busy || !email || !pw}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </div>
  );
}

function Panel({ email, onOut }: { email: string; onOut: () => void }) {
  const feed = useOrdersFeed();
  const tabs = [
    ['', `Pedidos${feed.pending ? ` (${feed.pending})` : ''}`],
    ['historico', 'Histórico'],
    ['produtos', 'Produtos'],
    ['loja', 'Loja'],
  ] as const;
  return (
    <div className="min-h-svh bg-creme">
      {repo.mode === 'demo' && (
        <p className="flex items-center justify-center gap-2 bg-laranja px-4 py-2 text-center text-[0.8rem] font-semibold text-white">
          <AlertTriangle className="h-4 w-4 shrink-0" /> Demonstração sem banco: mostra só os pedidos feitos NESTE navegador. Em produção, configure o Supabase.
        </p>
      )}
      <header className="sticky top-0 z-30 border-b border-linha bg-white">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-4">
          <Logo />
          <div className="flex items-center gap-2 text-xs">
            <span className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold sm:inline-flex ${feed.live === 'conectado' ? 'bg-verde-soft text-verde' : 'bg-laranja-soft text-laranja-deep'}`}>
              <span className={`h-2 w-2 rounded-full ${feed.live === 'conectado' ? 'bg-verde' : 'bg-laranja'}`} /> {feed.live === 'conectado' ? 'Tempo real ativo' : 'Reconectando…'}
            </span>
            <button type="button" onClick={feed.toggleSound} className={`btn h-9 px-3 ${feed.sound ? 'bg-verde text-creme' : 'animate-ring bg-laranja text-white'}`} aria-pressed={feed.sound}>
              {feed.sound ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />} <span className="hidden sm:inline">{feed.sound ? 'Som ligado' : 'Ativar som'}</span>
            </button>
            <span className="hidden text-choco-3 md:inline">{email}</span>
            <button type="button" onClick={onOut} aria-label="Sair" className="btn-line h-9 px-3"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto flex max-w-[1180px] gap-1 overflow-x-auto px-2" aria-label="Seções do painel">
          {tabs.map(([to, l]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `shrink-0 border-b-2 px-3 py-3 text-sm font-bold ${isActive ? 'border-laranja text-choco' : 'border-transparent text-choco-3'}`}>{l}</NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-[1180px] px-4 py-6">
        <Routes>
          <Route index element={<OrdersBoard feed={feed} />} />
          <Route path="historico" element={<History />} />
          <Route path="produtos" element={<Products />} />
          <Route path="loja" element={<StoreSettings />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Routes>
      </main>
    </div>
  );
}
