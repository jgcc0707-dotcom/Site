import { ArrowRight, Bike, ChevronRight, Clock, MapPin, MessageCircle, Navigation, Phone, Star, Store, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PriceLines } from '../components/ProductCard';
import { Skel } from '../components/ui';
import { brl, telHref } from '../lib/format';
import { hoursFor, nowBR, openStatus, weekdays } from '../lib/hours';
import { asset } from '../lib/image';
import { isPromoLive } from '../lib/pricing';
import { useCart } from '../state/cart';
import { useCatalog } from '../state/catalog';


function Stars({ value = 5, small = false }: { value?: number; small?: boolean }) {
  return (
    <span role="img" aria-label={`${value.toLocaleString('pt-BR')} de 5 estrelas`} className="inline-flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${small ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${i < Math.round(value) ? 'fill-accent text-accent' : 'text-line'}`} />
      ))}
    </span>
  );
}

function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Carregando">
      <div className="h-[78svh] bg-brand/90" />
      <div className="mx-auto grid max-w-[1180px] gap-3 px-4 py-8 sm:grid-cols-4 sm:px-6">
        {[0, 1, 2, 3].map((i) => <Skel key={i} className="h-20" />)}
      </div>
    </div>
  );
}

export default function Home() {
  const { catalog, error, reload } = useCatalog();
  if (error) return <LoadError error={error} retry={reload} />;
  if (!catalog) return <HomeSkeleton />;
  const s = catalog.settings;
  const status = openStatus(s.hours);
  const today = nowBR().getDay();
  const todayHours = hoursFor(s.hours, today);
  const featured = catalog.products.filter((p) => p.featured).slice(0, 6);
  const promos = catalog.promotions.filter((p) => p.active && (p.kind === 'banner' || isPromoLive(p)));
  const modes = [s.deliveryEnabled && 'Entrega', s.pickupEnabled && 'Retirada'].filter(Boolean).join(' e ');

  return (
    <>
      {/* ---------------- Banner principal ---------------- */}
      <section className="relative isolate overflow-hidden bg-brand text-white" aria-labelledby="hero-t">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_45%,rgb(255_255_255/0.16),transparent_60%)]" />
        <div className="mx-auto grid min-h-[86svh] max-w-[1180px] items-center gap-6 px-4 pb-14 pt-24 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-28">
          <div className="relative z-10 animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-[0.8rem] font-medium backdrop-blur">
              <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-[#5BE38F]' : 'bg-white/50'}`} /> {status.text}
            </p>
            <p className="mt-6 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-white/70">{s.storeName}</p>
            <h1 id="hero-t" className="mt-2 font-serif text-[clamp(2.9rem,7.2vw,5.6rem)] leading-[0.95] tracking-[-0.01em]">{s.heroTitle}</h1>
            <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-white/85">{s.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/cardapio" className="btn-accent h-12 px-6 text-[0.95rem] uppercase tracking-[0.04em]">Fazer meu pedido <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/cardapio" className="btn-light h-12 px-6">Ver cardápio</Link>
            </div>
            {s.rating && (
              <p className="mt-8 inline-flex items-center gap-3 text-[0.88rem] text-white/85">
                <Stars value={s.rating} />
                <span><b className="text-white">{s.rating.toLocaleString('pt-BR')}</b> · {s.ratingCount} avaliações no Google</span>
              </p>
            )}
          </div>
          <div className="relative h-[46svh] md:h-[70svh]" aria-hidden>
            {s.heroImage && <img src={asset(s.heroImage)} alt="" fetchPriority="high" className="absolute right-[-18%] top-1/2 h-[120%] max-w-none -translate-y-1/2 drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)] md:right-[-30%] md:h-[115%]" />}
          </div>
        </div>
      </section>

      {/* ---------------- Informações rápidas ---------------- */}
      <section aria-label="Informações da loja" className="relative z-10 mx-auto -mt-10 max-w-[1180px] px-4 sm:px-6">
        <ul className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-lift sm:grid-cols-2 lg:grid-cols-4">
          <Info icon={<Clock className="h-5 w-5" />} title={todayHours.length ? `Hoje: ${todayHours.map((h) => `${h.opens}–${h.closes}`).join(', ')}` : 'Hoje: fechado'} sub={status.text} accent={status.open} />
          <Info icon={<Bike className="h-5 w-5" />} title={modes || 'Consulte a loja'} sub={s.deliveryFeeMode === 'fixed' ? `Taxa de entrega ${brl(s.deliveryFee)}` : s.deliveryFeeMode === 'by_neighborhood' ? 'Taxa conforme o bairro' : 'Taxa de entrega a combinar'} />
          <Info icon={<MessageCircle className="h-5 w-5" />} title="Pedido pelo WhatsApp" sub="Monte aqui e envie pronto" />
          <Info icon={<Phone className="h-5 w-5" />} title={s.phone} sub="Ligue ou chame no WhatsApp" href={telHref(s.phone)} />
        </ul>
      </section>

      {/* ---------------- Promoções ---------------- */}
      {promos.length > 0 && (
        <section aria-labelledby="promo-t" className="mx-auto mt-16 max-w-[1180px] px-4 sm:px-6">
          <h2 id="promo-t" className="h-section">Promoções</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {promos.map((p) => (
              <li key={p.id} className="card flex gap-4 overflow-hidden p-0">
                {p.imageUrl && <img src={asset(p.imageUrl)} alt="" className="h-auto w-36 shrink-0 object-cover" />}
                <div className="p-5">
                  {p.kind !== 'banner' && <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-[0.75rem] font-bold"><Tag className="h-3.5 w-3.5" /> -{p.value}%</span>}
                  <h3 className="mt-2 font-serif text-[1.6rem] leading-none">{p.title}</h3>
                  {p.description && <p className="mt-2 text-[0.88rem] text-ink-2">{p.description}</p>}
                  {p.endsAt && <p className="mt-2 text-[0.75rem] text-ink-3">Válida até {new Date(p.endsAt + 'T12:00:00').toLocaleDateString('pt-BR')}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------------- Destaques ---------------- */}
      {featured.length > 0 && (
        <section aria-labelledby="dest-t" className="mx-auto mt-16 max-w-[1180px] px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Da nossa vitrine</p>
              <h2 id="dest-t" className="h-section mt-1">Destaques</h2>
            </div>
            <Link to="/cardapio" className="hidden items-center gap-1 text-[0.9rem] font-semibold text-brand hover:underline sm:inline-flex">Cardápio completo <ChevronRight className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.id}>
                <ProductCardLarge productId={p.id} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------------- Horários e localização ---------------- */}
      <section id="contato" aria-labelledby="ct-t" className="mx-auto mt-16 max-w-[1180px] scroll-mt-24 px-4 sm:px-6">
        <p className="eyebrow">Onde estamos</p>
        <h2 id="ct-t" className="h-section mt-1">Horários e localização</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-semibold"><Clock className="h-4 w-4 text-brand" /> Horário de funcionamento</h3>
            <table className="mt-3 w-full text-[0.92rem]">
              <caption className="sr-only">Horário de funcionamento</caption>
              <tbody className="divide-y divide-line">
                {weekdays.map((d, i) => {
                  const h = hoursFor(s.hours, i);
                  return (
                    <tr key={d} className={i === today ? 'font-semibold' : ''}>
                      <th scope="row" className="py-2.5 text-left font-[inherit]">{d}{i === today && <span className="ml-2 rounded bg-brand-soft px-1.5 py-0.5 text-[0.7rem] font-semibold text-brand">hoje</span>}</th>
                      <td className={`py-2.5 text-right ${h.length ? '' : 'text-ink-3'}`}>{h.length ? h.map((x) => `${x.opens} às ${x.closes}`).join(', ') : 'Fechado'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="mt-5 flex flex-wrap gap-2 text-[0.82rem]">
              {s.deliveryEnabled && <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5"><Bike className="h-3.5 w-3.5" /> Entrega</span>}
              {s.pickupEnabled && <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5"><Store className="h-3.5 w-3.5" /> Retirada no local</span>}
            </div>
          </div>
          <div className="card flex flex-col justify-between gap-6 p-5">
            <div>
              <h3 className="flex items-center gap-2 font-semibold"><MapPin className="h-4 w-4 text-brand" /> Localização</h3>
              <p className="mt-4 font-serif text-[clamp(1.7rem,3.5vw,2.3rem)] leading-[1.05]">{s.address}</p>
              <p className="mt-2 text-[0.95rem] text-ink-2">{s.city}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.mapsQuery)}`} target="_blank" rel="noopener noreferrer" className="btn-primary"><Navigation className="h-4 w-4" /> Como chegar</a>
              {s.phone && <a href={telHref(s.phone)} className="btn-ghost"><Phone className="h-4 w-4" /> {s.phone}</a>}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Chamada final ---------------- */}
      <section className="mx-auto mt-16 max-w-[1180px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-none">Bateu a fome?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/75">Monte seu pedido em poucos toques e envie direto para o nosso WhatsApp.</p>
          <Link to="/cardapio" className="btn-accent mt-7 h-12 px-7 uppercase tracking-[0.04em]">Fazer meu pedido</Link>
        </div>
      </section>
    </>
  );
}

function Info({ icon, title, sub, href, accent }: { icon: React.ReactNode; title: string; sub: string; href?: string; accent?: boolean }) {
  const inner = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-[0.92rem] font-semibold">{title}</span>
        <span className={`block truncate text-[0.8rem] ${accent ? 'font-medium text-ok' : 'text-ink-3'}`}>{sub}</span>
      </span>
    </>
  );
  return (
    <li className="border-b border-line last:border-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
      {href ? <a href={href} className="flex items-center gap-3 px-5 py-4 transition hover:bg-paper">{inner}</a> : <div className="flex items-center gap-3 px-5 py-4">{inner}</div>}
    </li>
  );
}

function ProductCardLarge({ productId }: { productId: string }) {
  const { catalog } = useCatalog();
  const { openProduct } = useCart();
  const p = catalog!.products.find((x) => x.id === productId)!;
  const cat = catalog!.categories.find((c) => c.id === p.categoryId);
  return (
    <button type="button" onClick={() => openProduct(p)} className="group block h-full w-full overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <span className="block aspect-[4/3] overflow-hidden bg-paper-2">
        {p.imageUrl ? <img src={asset(p.imageUrl)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" /> : null}
      </span>
      <span className="flex items-end justify-between gap-3 p-4">
        <span className="min-w-0">
          <span className="block text-[0.75rem] text-ink-3">{cat?.name}</span>
          <span className="block font-serif text-[1.6rem] leading-none">{p.name}</span>
        </span>
        <PriceLines product={p} cat={catalog!} />
      </span>
    </button>
  );
}

export function LoadError({ error, retry }: { error: string; retry: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-md px-6 pb-20 pt-32 text-center">
      <h1 className="font-serif text-[2rem] leading-none">Não foi possível carregar o cardápio</h1>
      <p className="mt-3 text-[0.9rem] text-ink-2">{error}</p>
      <button type="button" onClick={retry} className="btn-primary mt-6">Tentar novamente</button>
    </div>
  );
}

