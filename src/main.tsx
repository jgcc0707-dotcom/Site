import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/manrope';
import './styles/index.css';

import { MotionConfig } from 'framer-motion';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ToastProvider } from '@/components/ui/Toast';
import { CartProvider } from '@/modules/cart/CartContext';

const root = document.getElementById('root')!;

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </ToastProvider>
        </MotionConfig>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

// Páginas pré-renderizadas são hidratadas: o React reaproveita o HTML existente
// (sem repintar a imagem LCP). Sem pré-renderização, renderiza do zero.
if (root.hasChildNodes()) {
  hydrateRoot(root, app, {
    onRecoverableError: (err) => {
      if (import.meta.env.DEV) console.warn('[hidratação]', err);
    },
  });
} else {
  createRoot(root).render(app);
}
