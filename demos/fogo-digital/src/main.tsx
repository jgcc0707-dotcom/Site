import '@fontsource/anton/400.css';
import '@fontsource-variable/inter';
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { restaurant } from './config/restaurant';

// SEO local: Schema.org Restaurant gerado a partir do arquivo de configuração.
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: restaurant.name,
  telephone: restaurant.phone.display,
  servesCuisine: ['Brasileira', 'Massas', 'Grelhados'],
  address: { '@type': 'PostalAddress', streetAddress: restaurant.address, addressLocality: restaurant.city, addressRegion: restaurant.state, addressCountry: 'BR' },
  sameAs: [restaurant.instagram.url],
});
document.head.appendChild(ld);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
