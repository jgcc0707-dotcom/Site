import '@fontsource/gilda-display/400.css';
import '@fontsource/marcellus/400.css';
import '@fontsource/ultra/400.css';
import '@fontsource-variable/crimson-pro';
import '@fontsource-variable/crimson-pro/wght-italic.css';
import '@fontsource-variable/inter';
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { astrud } from './config/astrud';
import { aLaCarte } from './data/menu';

// Schema.org apenas com dados confirmados no cardápio
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: astrud.name,
  slogan: astrud.signature,
  description: `${astrud.kind}. ${astrud.tagline}`,
  telephone: astrud.phone.href.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: astrud.address,
    addressLocality: astrud.city,
    addressRegion: astrud.state,
    postalCode: astrud.cep,
    addressCountry: 'BR',
  },
  ...(astrud.instagram.url ? { sameAs: [astrud.instagram.url] } : {}),
  hasMenu: {
    '@type': 'Menu',
    hasMenuSection: [
      {
        '@type': 'MenuSection',
        name: 'À la carte',
        hasMenuItem: aLaCarte.dishes.map((d) => ({ '@type': 'MenuItem', name: d.name, offers: { '@type': 'Offer', price: d.price, priceCurrency: 'BRL' } })),
      },
    ],
  },
});
document.head.appendChild(ld);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
