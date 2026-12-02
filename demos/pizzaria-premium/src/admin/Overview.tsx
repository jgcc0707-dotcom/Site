import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AdminCtx } from './AdminApp';
import { Section } from './kit';

/** Visão geral: números do cardápio e o que ainda falta configurar. */
export function Overview({ ctx }: { ctx: AdminCtx }) {
  const { cat } = ctx;
  const s = cat.settings;
  const active = cat.products.filter((p) => p.active);
  const pizzaCats = cat.categories.filter((c) => c.kind === 'pizza').map((c) => c.id);
  const noPrice = active.filter((p) => (pizzaCats.includes(p.categoryId) ? !Object.keys(p.sizePrices).length : p.price == null));
  const noPhoto = active.filter((p) => !p.imageUrl);

  const checks: { ok: boolean; text: string; to: string }[] = [
    { ok: /^55\d{10,11}$/.test(s.whatsapp), text: 'WhatsApp que recebe os pedidos', to: 'loja' },
    { ok: s.paymentMethods.length > 0, text: 'Formas de pagamento (hoje: combinado pelo WhatsApp)', to: 'entrega' },
    { ok: s.deliveryFeeMode !== 'none', text: 'Taxa de entrega (hoje: a combinar)', to: 'entrega' },
    { ok: cat.sizes.some((z) => z.maxFlavors > 1), text: 'Pizza com mais de um sabor (hoje: 1 sabor por pizza)', to: 'tamanhos' },
    { ok: cat.crusts.length > 0, text: 'Bordas recheadas', to: 'bordas' },
    { ok: cat.extras.length > 0, text: 'Ingredientes adicionais', to: 'adicionais' },
    { ok: s.hours.length > 0, text: 'Horário de funcionamento', to: 'horarios' },
    { ok: noPrice.length === 0, text: `Produtos sem preço: ${noPrice.map((p) => p.name).join(', ') || 'nenhum'}`, to: 'produtos' },
  ];

  const stats = [
    ['Produtos ativos', active.length],
    ['Categorias', cat.categories.filter((c) => c.active).length],
    ['Sem foto', noPhoto.length],
    ['Promoções ativas', cat.promotions.filter((p) => p.active).length],
  ] as const;

  return (
    <>
      <Section title="Visão geral">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([l, v]) => (
            <li key={l} className="card p-4">
              <p className="text-[0.8rem] text-ink-3">{l}</p>
              <p className="mt-1 font-serif text-[2.4rem] leading-none">{v}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Configuração" desc="Itens pendentes ficam desligados no site até serem configurados — nada é inventado.">
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {checks.map((c) => (
            <li key={c.text}>
              <Link to={c.to} className="flex items-center gap-3 px-4 py-3 hover:bg-paper">
                {c.ok ? <CheckCircle2 className="h-5 w-5 shrink-0 text-ok" /> : <AlertCircle className="h-5 w-5 shrink-0 text-accent" />}
                <span className="flex-1 text-[0.9rem]">{c.text}</span>
                <span className="text-[0.8rem] font-semibold text-brand">{c.ok ? 'Revisar' : 'Configurar'}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
