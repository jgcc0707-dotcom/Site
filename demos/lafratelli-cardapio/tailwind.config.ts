import type { Config } from 'tailwindcss';

/** Cardápio digital La Fratelli Pizza — interface clara de app de pedido, com o vinho e o creme da marca. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#F4F0EA',
        tinta: { DEFAULT: '#1D1416', 2: '#4A3F41', 3: '#857A7B' },
        linha: '#E6DED3',
        vinho: { DEFAULT: '#8E2433', deep: '#701A28', soft: '#F6E9EA' },
        creme: '#F7E8D0',
        aberto: '#1E7F48',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        marca: ['"Fraunces Variable"', 'Georgia', 'serif'],
      },
      boxShadow: { barra: '0 -1px 0 #E6DED3, 0 -8px 24px -12px rgba(29,20,22,0.18)' },
    },
  },
} satisfies Config;
