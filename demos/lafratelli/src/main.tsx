import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource/parisienne/400.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/kaushan-script/400.css';
import '@fontsource-variable/archivo';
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
  name: `${brand.name} ${brand.tagline}`,
  servesCuisine: 'Pizza',
  sameAs: [brand.instagram.url],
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
