import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/schibsted-grotesk';
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { brasita } from './data/brasita';

const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: brasita.name,
  servesCuisine: 'Pizza',
  telephone: '+551839083800',
  address: { '@type': 'PostalAddress', streetAddress: 'R. Cristo Redentor, 615 – Jardim Caiçara', addressLocality: 'Presidente Prudente', addressRegion: 'SP', postalCode: '19050-640', addressCountry: 'BR' },
  sameAs: [brasita.instagram.url],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: brasita.rating.count },
  openingHoursSpecification: brasita.hours
    .map((h, i) => h && { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][i], opens: h[0], closes: h[1] })
    .filter(Boolean),
});
document.head.appendChild(ld);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
