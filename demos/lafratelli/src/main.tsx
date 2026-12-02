import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/inter';
import '@fontsource/kaushan-script/400.css';
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { brand, pizzas } from './data/lafratelli';

// Dados estruturados apenas com informações confirmadas no cardápio
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: brand.name,
  servesCuisine: 'Pizza',
  sameAs: [brand.instagram.url],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '19:00', closes: '23:00' }],
  address: { '@type': 'PostalAddress', addressLocality: 'Presidente Prudente', addressRegion: 'SP', addressCountry: 'BR', ...(brand.address ? { streetAddress: brand.address } : {}) },
  hasMenu: {
    '@type': 'Menu',
    hasMenuSection: [{ '@type': 'MenuSection', name: 'Especialidades La Fratelli', hasMenuItem: pizzas.map((p) => ({ '@type': 'MenuItem', name: p.name, description: p.desc, offers: { '@type': 'Offer', price: p.price, priceCurrency: 'BRL' } })) }],
  },
});
document.head.appendChild(ld);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
