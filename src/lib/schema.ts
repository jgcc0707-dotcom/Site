import { site } from '@/config/site';

const dayMap = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Schema.org Restaurant — só publica dados reais configurados em config/site.ts. */
export function restaurantSchema() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${site.url}/#restaurant`,
    name: site.name,
    url: site.url,
    image: [`${site.url}${site.seo.ogImage}`],
    logo: `${site.url}/icon-512.png`,
    telephone: site.phone.e164,
    servesCuisine: ['Pizza', 'Italiana'],
    hasMenu: `${site.url}/cardapio`,
    acceptsReservations: false,
    sameAs: [site.instagram.url],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      addressCountry: site.address.country,
    },
    areaServed: { '@type': 'City', name: `${site.city} - ${site.state}` },
    potentialAction: {
      '@type': 'OrderAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${site.url}/cardapio`, inLanguage: 'pt-BR' },
      deliveryMethod: ['http://purl.org/goodrelations/v1#DeliveryModeOwnFleet', 'http://purl.org/goodrelations/v1#DeliveryModePickUp'],
    },
  };
  if (site.openingHours.length) {
    schema.openingHoursSpecification = site.openingHours.map((p) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: p.days.map((d) => `https://schema.org/${dayMap[d]}`),
      opens: p.opens,
      closes: p.closes,
    }));
  }
  return schema;
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
