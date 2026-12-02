import { useEffect } from 'react';
import { asset } from './image';
import type { Catalog } from './types';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Título, descrição, Open Graph e Schema.org (Restaurant) a partir das configurações da loja. */
export function useSeo(catalog: Catalog | null) {
  useEffect(() => {
    if (!catalog) return;
    const s = catalog.settings;
    document.title = `${s.storeName} | Cardápio e pedidos`;
    const meta = (sel: string, attr: string, key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(sel);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };
    const desc = `${s.heroTitle} ${s.city}. Veja o cardápio e faça seu pedido pelo WhatsApp.`;
    meta('meta[name="description"]', 'name', 'description', desc);
    meta('meta[property="og:title"]', 'property', 'og:title', s.storeName);
    meta('meta[property="og:description"]', 'property', 'og:description', desc);
    if (s.heroImage) meta('meta[property="og:image"]', 'property', 'og:image', new URL(asset(s.heroImage), location.href).href);

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: s.storeName,
      servesCuisine: 'Pizza',
      telephone: s.phone,
      address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: s.city, addressCountry: 'BR' },
      hasMenu: new URL(`${import.meta.env.BASE_URL}cardapio`, location.origin).href,
      openingHoursSpecification: s.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[h.weekday], opens: h.opens, closes: h.closes })),
      ...(s.rating && s.ratingCount ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: s.rating, reviewCount: s.ratingCount } } : {}),
    };
    let tag = document.getElementById('ld-restaurant');
    if (!tag) {
      tag = document.createElement('script');
      tag.id = 'ld-restaurant';
      tag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(tag);
    }
    tag.textContent = JSON.stringify(ld);
  }, [catalog]);
}
